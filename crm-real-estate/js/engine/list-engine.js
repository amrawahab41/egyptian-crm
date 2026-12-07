// js/engine/list-engine.js — schema-driven List screen
import { api } from '../api/api.js';
import { el } from '../core/utils.js';
import { VirtualTable } from '../ui/virtual-table.js';
import { kpiCard, emptyState, toast } from '../ui/ui-components.js';
import { debounce } from '../core/utils.js';
import { t } from '../core/i18n.js';

export function renderListScreen(container, schema, opts={}) {
  const entity = schema.entity;
  container.innerHTML = '';
  // KPI strip
  const kpiStrip = el('div', { class:'kpi-strip' });
  container.appendChild(kpiStrip);
  // toolbar
  const toolbar = el('div', { class:'toolbar' });
  const searchWrap = el('div', { class:'search-box' });
  const searchInput = el('input', { type:'text', placeholder: t('search')+'...' });
  searchWrap.appendChild(el('span', { class:'icon' }, '🔍'));
  searchWrap.appendChild(searchInput);
  toolbar.appendChild(searchWrap);
  const newBtn = el('button', { class:'btn', onclick: () => opts.onCreate && opts.onCreate() }, '+ '+t('new'));
  toolbar.appendChild(newBtn);
  const exportBtn = el('button', { class:'btn secondary', onclick: () => opts.onExport && opts.onExport() }, t('export'));
  toolbar.appendChild(exportBtn);
  container.appendChild(toolbar);
  // table
  const tableWrap = el('div', { class:'table-wrap' });
  container.appendChild(tableWrap);

  const columns = (schema.views?.list?.columns || []).map(c => ({ key: c.key, label: c.label, width: c.width||1, render: c.render }));
  const vt = new VirtualTable(tableWrap, { columns, rowHeight:36, onRowClick: (row) => opts.onRowClick && opts.onRowClick(row) });

  const state = { page:1, pageSize:50, search:'', filters:{}, sort:[] };

  async function load() {
    try {
      const params = { page: state.page, pageSize: state.pageSize };
      if (state.search) params.search = state.search;
      if (state.sort.length) params.sort = state.sort.map(s => (s.dir==='desc'?'-':'')+s.key).join(',');
      for (const [k,v] of Object.entries(state.filters)) if (v !== '' && v != null) params[k] = v;
      const res = await api.get('/'+entity, params);
      vt.setRows(res.data);
      // kpi
      kpiStrip.innerHTML = '';
      const kpis = schema.views?.list?.kpis || [];
      kpis.forEach(k => {
        const val = k.calc ? k.calc(res.data, res.total) : res.total;
        kpiStrip.appendChild(kpiCard(k.label, val));
      });
      if (!kpis.length) kpiStrip.appendChild(kpiCard(t('total'), res.total));
      if (!res.data.length) tableWrap.appendChild(emptyState());
    } catch (e) { toast(e.message, 'error'); }
  }

  const debouncedSearch = debounce((v) => { state.search = v; state.page = 1; load(); }, 150);
  searchInput.addEventListener('input', e => debouncedSearch(e.target.value));

  vt.onSort = (s) => { state.sort = s; load(); };

  // initial
  load();
  return { reload: load, state };
}
