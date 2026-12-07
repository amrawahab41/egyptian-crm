// js/seed/seed-worker.js — deterministic seed generator
import { PRNG } from './prng.js';
import * as D from './datasets-eg.js';
import { repo, registerStore, migrate, setAdapter } from '../core/repository.js';
import { MemoryAdapter } from '../core/memory-adapter.js';
import { IdbAdapter } from '../core/idb-adapter.js';
import { settings } from '../core/config.js';
import { nextId, resetCounters, seedCounter } from '../core/ids.js';
import { calc } from '../calc/calculations.js';

const SCALE = { '1k':1000, '10k':10000, '50k':50000 };

export async function generateSeed({ scale='10k', seed=20261207, onProgress } = {}) {
  resetCounters();
  const rng = new PRNG(seed);
  const n = SCALE[scale] || 10000;
  const unitsCount = n;
  const leadsCount = n;
  const customersCount = Math.round(n*0.45);
  const contractsCount = Math.round(n*0.26);

  // register stores
  const stores = ['companies','projects','phases','units','leads','lead_activities','customers','co_buyers','eoi','holds','bookings','reservations','contracts','contract_signoffs','installments','brokers','broker_contracts','sales_commissions','leases','owner_roi','tickets','ticket_comments','tasks','audit_log','users','roles','fees','settlements','payment_plans','campaigns','ownership_transfers','relocations','upgrades','downgrades','consolidations','reinstatements','cancellations','terminations','call_logs'];
  stores.forEach(s => registerStore({ name: s, keyPath:'id', indexes:[{name:'status',keyPath:'status'},{name:'created_at',keyPath:'created_at'}] }));
  await migrate();

  const progress = (pct, msg) => { if (onProgress) onProgress(pct, msg); };

  // Companies
  progress(2, 'Companies');
  const companies = [];
  for (let i=0;i<3;i++) {
    const c = await repo.create('companies', { name_en: 'Developer '+ (i+1), name_ar: 'شركة '+(i+1), cr: 'CR'+(100000+i), tax_id: 'TAX'+i, capital: 500000000, address: D.AREAS[i%D.AREAS.length] }, 'seed');
    companies.push(c);
  }
  // Projects
  progress(4, 'Projects');
  const projects = [];
  for (let i=0;i<12;i++) {
    const p = await repo.create('projects', { name: D.PROJECTS[i % D.PROJECTS.length] + ' ' + i, company_id: companies[i%companies.length].id, status: 'Active', ready_for_sales: i < 8 }, 'seed');
    projects.push(p);
  }
  // Phases
  progress(6, 'Phases');
  const phases = [];
  for (let i=0;i<48;i++) {
    const ph = await repo.create('phases', { name: 'Phase '+(i%4+1), project_id: projects[i%projects.length].id }, 'seed');
    phases.push(ph);
  }

  // Units
  progress(8, 'Units');
  const units = [];
  const batchSize = 500;
  for (let i=0;i<unitsCount;i++) {
    const proj = rng.pick(projects);
    const phase = rng.pick(phases.filter(p=>p.project_id===proj.id) || phases);
    const indoorArea = rng.int(40, 250);
    const outdoorArea = rng.bool(0.4) ? rng.int(0, 60) : 0;
    const indoorPrice = rng.pick([35000,45000,55000,65000,80000,100000]);
    const outdoorPrice = Math.round(indoorPrice * (rng.bool(0.3) ? 0.35 : 0.4));
    const originalPrice = calc.originalPrice(indoorArea, indoorPrice, outdoorArea, outdoorPrice, false);
    const status = rng.pick(['Available','Hold','Booked','Reserved','Sold','Blocked']);
    const u = await repo.create('units', {
      code: 'U-'+proj.name.slice(0,3).toUpperCase()+'-'+String(i+1).padStart(5,'0'),
      project_id: proj.id, phase_id: phase.id,
      type: rng.pick(D.UNIT_TYPES), status, status_reason: status,
      indoor_area: indoorArea, outdoor_area: outdoorArea,
      indoor_price: indoorPrice, outdoor_price: outdoorPrice,
      original_price: originalPrice, current_price: originalPrice,
      bedrooms: rng.int(0,4), bathrooms: rng.int(1,3),
      floor: rng.int(1,15), building: 'B'+rng.int(1,6),
      finishing: rng.pick(['Fully Finished','Semi Finished','Core & Shell']),
      area: D.AREAS[rng.int(0,D.AREAS.length-1)],
    }, 'seed');
    units.push(u);
    if (i % 2000 === 0) progress(8 + (i/unitsCount)*30, 'Units '+i);
  }

  // Leads
  progress(40, 'Leads');
  const leads = [];
  for (let i=0;i<leadsCount;i++) {
    const l = await repo.create('leads', {
      name: D.genName(rng), phone: D.genPhone(rng), email: 'lead'+i+'@example.com',
      source: rng.pick(D.SOURCES), channel: rng.pick(['CIL','Walk-in','Online']),
      status: rng.pick(['New','Assigned','Processing','Qualified','Converted','Lost']),
      project_id: rng.pick(projects).id,
      assigned_to: null, bant_score: rng.int(0,100),
      created_at: new Date(Date.now() - rng.int(0,730)*86400000).toISOString(),
    }, 'seed');
    leads.push(l);
  }

  // Customers
  progress(60, 'Customers');
  const customers = [];
  for (let i=0;i<customersCount;i++) {
    const c = await repo.create('customers', {
      name: D.genName(rng), phone: D.genPhone(rng), email: 'cust'+i+'@example.com',
      national_id: D.genNID(rng), area: D.AREAS[rng.int(0,D.AREAS.length-1)],
    }, 'seed');
    customers.push(c);
  }

  // Contracts (link to sold units)
  progress(75, 'Contracts');
  const soldUnits = units.filter(u => u.status === 'Sold').slice(0, contractsCount);
  // if not enough sold, mark some as sold
  let ci = 0;
  const contracts = [];
  for (let i=0;i<contractsCount;i++) {
    const unit = (soldUnits[i]) || units[i % units.length];
    if (unit.status !== 'Sold') { unit.status = 'Sold'; await repo.update('units', unit.id, { status:'Sold' }, 'seed'); }
    const cust = rng.pick(customers);
    const finalPrice = unit.current_price || unit.original_price;
    const c = await repo.create('contracts', {
      unit_id: unit.id, customer_id: cust.id, project_id: unit.project_id,
      final_price: finalPrice, status: rng.pick(['Active','Signed','Completed']),
      signed_at: new Date(Date.now() - rng.int(0,365)*86400000).toISOString(),
    }, 'seed');
    contracts.push(c);
    // installments
    const dp = calc.bookingAmount(finalPrice, 0.10);
    const instAmt = calc.installmentAmount(finalPrice, dp);
    const nInst = rng.int(20,40);
    const perInst = calc.round2 ? calc.round2(instAmt / nInst) : Math.round(instAmt/nInst*100)/100;
    for (let j=0;j<nInst;j++) {
      await repo.create('installments', {
        contract_id: c.id, unit_id: unit.id, customer_id: cust.id,
        installment_no: j+1, amount: perInst,
        due_date: new Date(Date.now() + (j*90)*86400000).toISOString().slice(0,10),
        status: j < 3 ? 'Paid' : (j < 5 ? 'Overdue' : 'Pending'),
      }, 'seed');
    }
  }

  // Brokers
  progress(88, 'Brokers');
  const brokers = [];
  for (let i=0;i<180;i++) {
    const b = await repo.create('brokers', { name: D.genName(rng), phone: D.genPhone(rng), company: 'Broker Co '+(i%20), status:'Active' }, 'seed');
    brokers.push(b);
  }

  // Tickets
  progress(92, 'Tickets');
  for (let i=0;i<1500;i++) {
    await repo.create('tickets', {
      subject: 'Service request '+i, status: rng.pick(['Open','In Progress','Resolved','Closed']),
      priority: rng.pick(['Low','Medium','High','Critical']),
      customer_id: rng.pick(customers).id,
      assigned_to: null,
      sla_due: new Date(Date.now() + rng.int(-5,10)*86400000).toISOString(),
      created_at: new Date(Date.now() - rng.int(0,180)*86400000).toISOString(),
    }, 'seed');
  }

  // Tasks
  progress(95, 'Tasks');
  for (let i=0;i<3000;i++) {
    await repo.create('tasks', { title:'Task '+i, status: rng.pick(['Open','Done','Overdue']), assigned_to: null, due_date: new Date(Date.now()+rng.int(-10,30)*86400000).toISOString().slice(0,10) }, 'seed');
  }

  // Users
  progress(97, 'Users');
  const roles = ['Admin','Sales Director','Sales Manager','Sales Rep','Sales Ops','Call Center','Finance/AR','Treasury','Legal','Business Analysis','Customer Service','Broker','Customer','Auditor'];
  for (let i=0;i<60;i++) {
    await repo.create('users', { name: D.genName(rng), email:'user'+i+'@crm.local', role: roles[i % roles.length], status:'Active' }, 'seed');
  }

  progress(99, 'Audit');
  await repo.create('audit_log', { entity:'system', record_id:'SEED', action:'Seed', user:'system', reason:'Initial seed '+scale, timestamp: new Date().toISOString() }, 'seed');

  progress(100, 'Done');
  return { units: units.length, leads: leads.length, customers: customers.length, contracts: contracts.length };
}
