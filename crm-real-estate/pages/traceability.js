// pages/traceability.js
import { el } from '../js/core/utils.js';

export async function renderTraceability(container) {
  container.innerHTML = '';
  container.appendChild(el('h1', {}, 'Requirements Traceability (666)'));
  const info = el('p', {}, 'Loading requirements...');
  container.appendChild(info);
  let reqs = [];
  try {
    const res = await fetch('source/extract/requirements.json');
    reqs = await res.json();
  } catch (e) {
    info.textContent = 'Could not load requirements.json: ' + e.message;
    return;
  }
  info.textContent = 'Total requirements: ' + reqs.length;
  // gap list: requirements with status 'جديد' (new/unassessed)
  const gaps = reqs.filter(r => r.status === 'جديد');
  const gcard = el('div', { class:'card' });
  gcard.appendChild(el('h3', {}, 'Gaps / Unassessed (جديد): ' + gaps.length));
  const table = el('table', { class:'data' });
  const thead = el('thead');
  thead.innerHTML = '<tr><th>Module</th><th>Requirement</th><th>Status</th><th>Screen</th></tr>';
  table.appendChild(thead);
  const tbody = el('tbody');
  reqs.slice(0, 200).forEach(r => {
    const tr = el('tr');
    tr.innerHTML = `<td>${r.module}</td><td>${(r.requirement||'').slice(0,80)}</td><td>${r.status}</td><td>${r.screen||'—'}</td>`;
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  const wrap = el('div', { class:'table-wrap', style:{maxHeight:'400px',overflow:'auto'} });
  wrap.appendChild(table);
  container.appendChild(wrap);
  container.appendChild(el('p', { style:{color:'var(--text-3)',fontSize:'12px'} }, 'Showing first 200 of '+reqs.length+'. Full mapping in source/extract/requirements.json. Gap count (new/unassessed): '+gaps.length));
}
