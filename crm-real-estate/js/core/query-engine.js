// js/core/query-engine.js — filtering, sorting, search, pagination, aggregations
export function applyFilters(rows, filters=[]) {
  return rows.filter(r => filters.every(f => {
    const v = r[f.field];
    switch (f.op) {
      case 'eq': return v === f.value;
      case 'ne': return v !== f.value;
      case 'in': return (f.value||[]).includes(v);
      case 'nin': return !(f.value||[]).includes(v);
      case 'contains': return String(v||'').toLowerCase().includes(String(f.value||'').toLowerCase());
      case 'startsWith': return String(v||'').toLowerCase().startsWith(String(f.value||'').toLowerCase());
      case 'gt': return v > f.value;
      case 'gte': return v >= f.value;
      case 'lt': return v < f.value;
      case 'lte': return v <= f.value;
      case 'between': return v >= f.value && v <= f.value2;
      case 'isNull': return v === null || v === undefined || v === '';
      case 'isNotNull': return v !== null && v !== undefined && v !== '';
      default: return true;
    }
  }));
}
export function applySearch(rows, q, fields=[]) {
  if (!q) return rows;
  const needle = String(q).toLowerCase();
  const fs = fields.length ? fields : Object.keys(rows[0]||{});
  return rows.filter(r => fs.some(f => String(r[f]??'').toLowerCase().includes(needle)));
}
export function applySort(rows, sort) {
  if (!sort || !sort.length) return rows;
  return [...rows].sort((a,b) => {
    for (const s of sort) {
      const va = a[s.key], vb = b[s.key];
      let cmp = 0;
      if (va == null && vb == null) cmp = 0;
      else if (va == null) cmp = 1;
      else if (vb == null) cmp = -1;
      else if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
      else cmp = String(va).localeCompare(String(vb));
      if (cmp !== 0) return cmp * (s.dir === 'desc' ? -1 : 1);
    }
    return 0;
  });
}
export function paginate(rows, page=1, pageSize=50) {
  const total = rows.length;
  const pages = Math.max(1, Math.ceil(total/pageSize));
  const p = Math.min(Math.max(1, page), pages);
  const start = (p-1)*pageSize;
  return { rows: rows.slice(start, start+pageSize), total, page: p, pageSize, pages };
}
export function aggregate(rows, agg) {
  // agg: { field, op: 'sum'|'count'|'avg'|'min'|'max'|'distinct' }
  const out = {};
  for (const a of agg) {
    const vals = rows.map(r => r[a.field]);
    switch (a.op) {
      case 'sum': out[a.key||a.field+'_sum'] = vals.reduce((x,y)=>x+(Number(y)||0),0); break;
      case 'count': out[a.key||a.field+'_count'] = rows.length; break;
      case 'avg': out[a.key||a.field+'_avg'] = vals.length ? vals.reduce((x,y)=>x+(Number(y)||0),0)/vals.length : 0; break;
      case 'min': out[a.key||a.field+'_min'] = vals.length ? Math.min(...vals.map(Number)) : null; break;
      case 'max': out[a.key||a.field+'_max'] = vals.length ? Math.max(...vals.map(Number)) : null; break;
      case 'distinct': out[a.key||a.field+'_distinct'] = new Set(vals).size; break;
    }
  }
  return out;
}
export function kpiStrip(rows, defs) {
  return defs.map(d => ({ label: d.label, value: d.calc(rows), format: d.format||'number' }));
}
