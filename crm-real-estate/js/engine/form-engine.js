// js/engine/form-engine.js — schema-driven Form
import { api } from '../api/api.js';
import { el } from '../core/utils.js';
import { formField } from '../ui/ui-components.js';
import { toast } from '../ui/ui-components.js';

export function renderFormScreen(container, schema, record=null, opts={}) {
  container.innerHTML = '';
  const entity = schema.entity;
  const fields = schema.fields || [];
  const data = { ...(record || {}) };
  // tabs
  const tabsDef = schema.views?.form?.tabs || [{ key:'overview', label:'Overview' }];
  const tabsWrap = el('div', { class:'tabs' });
  const content = el('div');
  container.appendChild(tabsWrap);
  container.appendChild(content);

  function renderTab(key) {
    content.innerHTML = '';
    const tab = tabsDef.find(t=>t.key===key) || tabsDef[0];
    const grid = el('div', { class:'form-grid' });
    const tabFields = (tab.fields) ? fields.filter(f => tab.fields.includes(f.key)) : fields;
    tabFields.forEach(f => {
      const ff = formField(f, data[f.key], (v) => { data[f.key] = v; });
      grid.appendChild(ff);
    });
    content.appendChild(grid);
    // actions
    const actions = el('div', { style:{display:'flex',gap:'8px',marginTop:'16px'} });
    const saveBtn = el('button', { class:'btn', onclick: async () => {
      try {
        let res;
        if (record && record.id) res = await api.patch('/'+entity+'/'+record.id, data);
        else res = await api.post('/'+entity, data);
        toast('Saved', 'success');
        if (opts.onSave) opts.onSave(res);
      } catch (e) { toast(e.message, 'error'); }
    }}, '💾 Save');
    actions.appendChild(saveBtn);
    const cancelBtn = el('button', { class:'btn secondary', onclick: () => opts.onCancel && opts.onCancel() }, 'Cancel');
    actions.appendChild(cancelBtn);
    content.appendChild(actions);
  }

  tabsDef.forEach((td,i) => {
    const tab = el('div', { class:'tab' + (i===0?' active':''), onclick: () => {
      tabsWrap.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
      tab.classList.add('active');
      renderTab(td.key);
    }}, td.label);
    tabsWrap.appendChild(tab);
  });
  renderTab(tabsDef[0].key);
  return { data };
}
