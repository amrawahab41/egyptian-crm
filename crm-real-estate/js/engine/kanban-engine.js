// js/engine/kanban-engine.js
import { el } from '../core/utils.js';
export function renderKanban(container, rows, groupField, columns) {
  container.innerHTML = '';
  const groups = {};
  rows.forEach(r => { const k = r[groupField] || 'Unknown'; (groups[k]??=[]).push(r); });
  const wrap = el('div', { style:{display:'flex',gap:'12px',overflowX:'auto'} });
  Object.keys(groups).forEach(g => {
    const col = el('div', { style:{minWidth:'220px',background:'var(--bg-2)',borderRadius:'var(--radius)',padding:'8px'} });
    col.appendChild(el('div', { style:{fontWeight:600,marginBottom:'8px'} }, g + ' ('+groups[g].length+')'));
    groups[g].forEach(r => {
      const card = el('div', { style:{background:'var(--surface)',padding:'8px',borderRadius:'6px',marginBottom:'6px',boxShadow:'var(--shadow)'} });
      card.textContent = r[columns[0]] || r.id;
      col.appendChild(card);
    });
    wrap.appendChild(col);
  });
  container.appendChild(wrap);
}
