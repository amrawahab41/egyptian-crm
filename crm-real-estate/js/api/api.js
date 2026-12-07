// js/api/api.js — simulated REST layer
import { middleware, PIPELINE } from './middleware.js';
import { repo } from '../core/repository.js';
import { settings } from '../core/config.js';
import { eventBus } from '../core/event-bus.js';

// register query engine module-level (re-export)
import { applyFilters, applySearch, applySort, paginate, aggregate } from '../core/query-engine.js';

function parsePath(path) {
  // /units?status=Available&page=3
  const [p, qs] = path.split('?');
  const parts = p.replace(/^\/api\//,'').replace(/^\//,'').split('/');
  const entity = parts[0];
  const id = parts[1];
  const params = Object.fromEntries(new URLSearchParams(qs||''));
  return { entity, id, params };
}

async function runMiddleware(ctx, handler) {
  const chain = [...PIPELINE];
  let i = 0;
  const next = async () => {
    if (i < chain.length) {
      const name = chain[i++];
      return middleware[name](ctx, next);
    }
    return handler(ctx);
  };
  return next();
}

export const api = {
  async get(path) {
    const { entity, id, params } = parsePath(path);
    const ctx = { method:'GET', path, entity, id, params, action:'read' };
    return runMiddleware(ctx, async () => {
      if (id) {
        const r = await repo.get(entity, id);
        if (!r) { const e=new Error('Not found'); e.status=404; throw e; }
        return r;
      }
      // list with filters
      const all = await repo.list(entity);
      let rows = all;
      // filters from params (field=value, field__in=a,b, search=q)
      const filters = [];
      for (const [k,v] of Object.entries(params)) {
        if (k === 'search' || k === 'q') continue;
        if (k === 'sort') continue;
        if (k === 'page' || k === 'pageSize' || k === 'limit' || k === 'offset') continue;
        if (k.endsWith('__in')) { filters.push({ field: k.replace('__in',''), op:'in', value: v.split(',') }); }
        else if (k.endsWith('__contains')) { filters.push({ field: k.replace('__contains',''), op:'contains', value: v }); }
        else if (k.endsWith('__gt')) { filters.push({ field: k.replace('__gt',''), op:'gt', value: Number(v) }); }
        else if (k.endsWith('__lt')) { filters.push({ field: k.replace('__lt',''), op:'lt', value: Number(v) }); }
        else { filters.push({ field: k, op:'eq', value: v }); }
      }
      rows = applyFilters(rows, filters);
      if (params.search || params.q) rows = applySearch(rows, params.search||params.q);
      if (params.sort) {
        const sort = params.sort.split(',').map(s => {
          const desc = s.startsWith('-'); return { key: desc?s.slice(1):s, dir: desc?'desc':'asc' };
        });
        rows = applySort(rows, sort);
      }
      const page = Number(params.page||1);
      const pageSize = Number(params.pageSize||params.limit||50);
      const res = paginate(rows, page, pageSize);
      return { data: res.rows, total: res.total, page: res.page, pageSize: res.pageSize, pages: res.pages };
    });
  },
  async post(path, body) {
    const { entity } = parsePath(path);
    const ctx = { method:'POST', path, entity, body, action:'create', audit:true };
    return runMiddleware(ctx, async () => {
      const rec = await repo.create(entity, body, ctx.user?.id);
      eventBus.emit(entity+':created', rec);
      return rec;
    });
  },
  async patch(path, body) {
    const { entity, id } = parsePath(path);
    const ctx = { method:'PATCH', path, entity, id, body, action:'update', audit:true };
    return runMiddleware(ctx, async () => {
      const existing = await repo.get(entity, id);
      ctx.before = existing;
      const rec = await repo.update(entity, id, body, ctx.user?.id, body.version);
      eventBus.emit(entity+':updated', { before: existing, after: rec });
      return rec;
    });
  },
  async delete(path) {
    const { entity, id } = parsePath(path);
    const ctx = { method:'DELETE', path, entity, id, action:'delete', audit:true };
    return runMiddleware(ctx, async () => {
      const existing = await repo.get(entity, id);
      ctx.before = existing;
      const rec = await repo.softDelete(entity, id, ctx.user?.id);
      eventBus.emit(entity+':deleted', rec);
      return rec;
    });
  },
  async transaction(entities, fn) {
    return repo.transaction(entities, fn);
  },
};
export default api;
