// pages/qc-report.js
import { api } from '../js/api/api.js';
import { el } from '../js/core/utils.js';
import { badge } from '../js/ui/ui-components.js';

export async function renderQC(container) {
  container.innerHTML = '';
  container.appendChild(el('h1', {}, 'QC-Report'));
  const list = el('div');
  container.appendChild(list);
  const checks = [];
  async function addCheck(name, fn) {
    try {
      const r = await fn();
      checks.push({ name, ...r });
    } catch (e) { checks.push({ name, status:'error', detail: e.message }); }
  }
  await addCheck('Contracted units without contract', async () => {
    const units = await api.get('/units?status=Contracted&pageSize=10000');
    const contracts = await api.get('/contracts?pageSize=10000');
    const cids = new Set((contracts.data||[]).map(c=>c.unit_id));
    const missing = (units.data||[]).filter(u=>!cids.has(u.id));
    return { status: missing.length?'fail':'pass', count: missing.length, detail: missing.length+' units' };
  });
  await addCheck('Contracts without installments', async () => {
    const contracts = await api.get('/contracts?pageSize=10000');
    const inst = await api.get('/installments?pageSize=10000');
    const byContract = new Set((inst.data||[]).map(i=>i.contract_id));
    const missing = (contracts.data||[]).filter(c=>!byContract.has(c.id));
    return { status: missing.length?'fail':'pass', count: missing.length, detail: missing.length+' contracts' };
  });
  await addCheck('Expired holds not released', async () => {
    const holds = await api.get('/holds?pageSize=10000');
    const now = new Date();
    const expired = (holds.data||[]).filter(h => h.status==='Active' && h.expiry_date && new Date(h.expiry_date) < now);
    return { status: expired.length?'warn':'pass', count: expired.length, detail: expired.length+' holds' };
  });
  await addCheck('Broker commissions without contract', async () => {
    const bc = await api.get('/broker_contracts?pageSize=10000');
    const contracts = await api.get('/contracts?pageSize=10000');
    const cids = new Set((contracts.data||[]).map(c=>c.id));
    const missing = (bc.data||[]).filter(b=>b.contract_id && !cids.has(b.contract_id));
    return { status: missing.length?'fail':'pass', count: missing.length, detail: missing.length+' records' };
  });
  await addCheck('Leads with duplicate phone', async () => {
    const leads = await api.get('/leads?pageSize=10000');
    const seen = new Set(); let dup=0;
    (leads.data||[]).forEach(l => { if (seen.has(l.phone)) dup++; seen.add(l.phone); });
    return { status: dup?'warn':'pass', count: dup, detail: dup+' duplicates' };
  });
  // render
  checks.forEach(c => {
    const row = el('div', { class:'card', style:{marginBottom:'8px',display:'flex',justifyContent:'space-between',alignItems:'center'} });
    row.appendChild(el('span', {}, c.name));
    const btype = c.status==='pass'?'success':(c.status==='warn'?'warning':'danger');
    row.appendChild(badge(c.status.toUpperCase()+' ('+c.count+')', btype));
    row.appendChild(el('span', { style:{color:'var(--text-3)',fontSize:'12px'} }, c.detail));
    list.appendChild(row);
  });
  // conflicts from Excel
  const ccard = el('div', { class:'card' });
  ccard.appendChild(el('h3', {}, 'Conflicts (from Excel QC-Report)'));
  const conflicts = [
    'M01: legal subsidiary vs project-level subsidiary entity distinction',
    'M02: closing-price freeze timing (at booking vs contract) — needs business confirmation',
    'M03: fee override owner + internal approval before posting — needs confirmation',
    'M09: protection/renewal on expiry — needs confirmation',
    'M28: escalation monetary threshold undefined — needs confirmation',
  ];
  conflicts.forEach(c => ccard.appendChild(el('p', {}, '• '+c)));
  container.appendChild(ccard);
}
