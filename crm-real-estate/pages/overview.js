// pages/overview.js — Dashboard
import { api } from '../js/api/api.js';
import { el } from '../js/core/utils.js';
import { kpiCard } from '../js/ui/ui-components.js';

export async function renderOverview(container) {
  container.innerHTML = '';
  const title = el('h1', {}, 'لوحة التحكم');
  container.appendChild(title);
  const kpiStrip = el('div', { class:'kpi-strip' });
  container.appendChild(kpiStrip);
  try {
    const units = await api.get('/units?pageSize=1');
    const leads = await api.get('/leads?pageSize=1');
    const customers = await api.get('/customers?pageSize=1');
    const contracts = await api.get('/contracts?pageSize=1');
    kpiStrip.appendChild(kpiCard('الوحدات', units.total));
    kpiStrip.appendChild(kpiCard('الليدات', leads.total));
    kpiStrip.appendChild(kpiCard('العملاء', customers.total));
    kpiStrip.appendChild(kpiCard('العقود', contracts.total));
  } catch (e) {
    container.appendChild(el('p', {}, 'No data. Run seed from Setup.'));
  }
  const card = el('div', { class:'card' });
  card.innerHTML = '<h3>Quick actions</h3><p>Use sidebar to navigate modules.</p>';
  container.appendChild(card);
}
