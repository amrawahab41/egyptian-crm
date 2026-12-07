// js/engine/detail-engine.js
import { api } from '../api/api.js';
import { el } from '../core/utils.js';
import { tabs as tabsComp, badge, toast } from '../ui/ui-components.js';

export function renderDetailScreen(container, schema, id, opts={}) {
  container.innerHTML = '';
  const entity = schema.entity;
  (async () => {
    try {
      const rec = await api.get('/'+entity+'/'+id);
      const header = el('div', { class:'card' });
      header.appendChild(el('h2', {}, rec[schema.titleField||'name'] || rec.id));
      header.appendChild(el('div', {}, badge(rec.status || rec.status_reason || 'Active', 'info')));
      container.appendChild(header);
      const tabsDef = schema.views?.detail?.tabs || [{ key:'overview', label:'Overview' }];
      const tabsWrap = el('div', { class:'tabs' });
      const content = el('div', { class:'card' });
      container.appendChild(tabsWrap);
      container.appendChild(content);
      function renderTab(key) {
        content.innerHTML = '';
        const tab = tabsDef.find(t=>t.key===key) || tabsDef[0];
        const grid = el('div', { class:'form-grid' });
        const fields = (tab.fields) ? (schema.fields||[]).filter(f=>tab.fields.includes(f.key)) : (schema.fields||[]);
        fields.forEach(f => {
          const g = el('div', { class:'form-group' });
          g.appendChild(el('label', {}, f.label || f.key));
          g.appendChild(el('div', {}, String(rec[f.key] ?? '—')));
          grid.appendChild(g);
        });
        content.appendChild(grid);
      }
      tabsDef.forEach((td,i) => {
        const tab = el('div', { class:'tab'+(i===0?' active':''), onclick: () => {
          tabsWrap.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
          tab.classList.add('active');
          renderTab(td.key);
        }}, td.label);
        tabsWrap.appendChild(tab);
      });
      renderTab(tabsDef[0].key);
      // audit timeline placeholder
    } catch (e) { toast(e.message, 'error'); }
  })();
}
