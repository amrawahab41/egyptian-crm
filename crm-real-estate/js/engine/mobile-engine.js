// js/engine/mobile-engine.js
import { el } from '../core/utils.js';
export function renderMobileCards(container, rows, fields) {
  container.innerHTML = '';
  rows.forEach(r => {
    const card = el('div', { class:'card', style:{marginBottom:'8px'} });
    fields.forEach(f => {
      const row = el('div', { style:{display:'flex',justifyContent:'space-between',padding:'4px 0',borderBottom:'1px solid var(--border)'} });
      row.appendChild(el('span', { style:{color:'var(--text-3)',fontSize:'12px'} }, f.label));
      row.appendChild(el('span', {}, String(r[f.key] ?? '')));
      card.appendChild(row);
    });
    container.appendChild(card);
  });
}
