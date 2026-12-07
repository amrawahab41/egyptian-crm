// js/ui/ui-components.js
import { el, escapeHtml } from '../core/utils.js';
import { t } from '../core/i18n.js';

export function toast(msg, type='info', ms=3000) {
  const d = el('div', { class: 'toast ' + type }, msg);
  document.body.appendChild(d);
  setTimeout(() => d.remove(), ms);
}
export function modal(title, bodyNode, actions=[]) {
  const backdrop = el('div', { class:'modal open' });
  const panel = el('div', { class:'panel' });
  const h = el('h3', {}, title); panel.appendChild(h);
  panel.appendChild(bodyNode);
  const act = el('div', { style:{display:'flex',gap:'8px',marginTop:'12px',justifyContent:'flex-end'} });
  actions.forEach(a => { const b = el('button', { class: a.class||'btn secondary', onclick: a.onClick }, a.label); act.appendChild(b); });
  panel.appendChild(act);
  backdrop.appendChild(panel);
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) backdrop.remove(); });
  document.body.appendChild(backdrop);
  return backdrop;
}
export function drawer(title, bodyNode) {
  const d = el('div', { class:'drawer open' });
  const panel = el('div', { class:'panel' });
  const h = el('h3', {}, title); panel.appendChild(h);
  const close = el('button', { class:'btn ghost', style:{position:'absolute',top:'12px',insetInlineEnd:'12px'}, onclick:()=>d.remove() }, '✕');
  panel.appendChild(close);
  panel.appendChild(bodyNode);
  d.appendChild(panel);
  d.addEventListener('click', (e) => { if (e.target === d) d.remove(); });
  document.body.appendChild(d);
  return d;
}
export function badge(text, type='neutral') { return el('span', { class:'badge '+type }, text); }
export function spinner() { return el('span', { class:'spinner' }); }
export function emptyState(msg) { return el('div', { class:'empty' }, msg || t('noRecords')); }
export function kpiCard(label, value) {
  const d = el('div', { class:'kpi' });
  d.appendChild(el('div', { class:'label' }, label));
  d.appendChild(el('div', { class:'value' }, value));
  return d;
}
export function tabs(defs, onChange) {
  const wrap = el('div', { class:'tabs' });
  defs.forEach((d,i) => {
    const t = el('div', { class:'tab' + (i===0?' active':''), onclick:() => {
      wrap.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
      t.classList.add('active');
      onChange(d.key);
    }}, d.label);
    wrap.appendChild(t);
  });
  return wrap;
}
export function stepper(steps, current) {
  const wrap = el('div', { class:'stepper' });
  steps.forEach((s,i) => {
    const cls = i < current ? 'done' : (i === current ? 'active' : '');
    wrap.appendChild(el('div', { class:'step '+cls }, s));
  });
  return wrap;
}
export function formField(def, value, onChange) {
  const g = el('div', { class:'form-group' + (def.full?' full':'') });
  const label = el('label', {}, def.label + (def.required?' *':''));
  g.appendChild(label);
  let input;
  if (def.type === 'select' || def.enum) {
    input = el('select', { onchange: e => onChange(e.target.value) });
    (def.enum||[]).forEach(opt => {
      const o = el('option', { value: opt }, opt);
      if (opt === value) o.selected = true;
      input.appendChild(o);
    });
  } else if (def.type === 'textarea') {
    input = el('textarea', { oninput: e => onChange(e.target.value) }, value ?? '');
  } else if (def.type === 'checkbox') {
    input = el('input', { type:'checkbox' });
    input.checked = !!value;
    input.addEventListener('change', e => onChange(e.target.checked));
  } else {
    input = el('input', { type: def.type||'text', value: value ?? '', oninput: e => onChange(e.target.value) });
  }
  if (def.readonly) input.disabled = true;
  g.appendChild(input);
  return g;
}
export function confirmDialog(msg) {
  return new Promise(resolve => {
    const body = el('p', {}, msg);
    const m = modal('تأكيد', body, [
      { label:'إلغاء', class:'btn secondary', onClick: () => { m.remove(); resolve(false); } },
      { label:'تأكيد', class:'btn', onClick: () => { m.remove(); resolve(true); } },
    ]);
  });
}
