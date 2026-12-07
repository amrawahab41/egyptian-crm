// js/core/ids.js — Auto-ID generation inside transaction
import { CONFIG } from './config.js';

export const ID_PREFIXES = {
  CMP:'CMP', PRJ:'PRJ', PHZ:'PHZ', UNT:'UNT', PL:'PL', PO:'PO', FEE:'FEE', STL:'STL',
  PP:'PP', INS:'INS', RSC:'RSC', CMG:'CMG', AUC:'AUC', CL:'CL', LD:'LD', LA:'LA', LR:'LR',
  CUS:'CUS', EOI:'EOI', HLD:'HLD', BKG:'BKG', RES:'RES', CNT:'CNT', CXL:'CXL', TRM:'TRM',
  OWN:'OWN', REL:'REL', UPG:'UPG', DWN:'DWN', CON:'CON', RIN:'RIN', BRK:'BRK', 'BC-162':'BC',
  SCM:'SCM', LSE:'LSE', ROI:'ROI', TKT:'TKT', TSK:'TSK', USR:'USR', AUD:'AUD',
};

const counters = {};
export function nextId(prefix, seq=4) {
  if (!counters[prefix]) counters[prefix] = 0;
  counters[prefix]++;
  return prefix + '-' + String(counters[prefix]).padStart(seq,'0');
}
export function resetCounters() { for (const k in counters) delete counters[k]; }
export function seedCounter(prefix, value) { counters[prefix] = value; }
export function currentCounter(prefix) { return counters[prefix]||0; }

// Entity -> prefix mapping
export const ENTITY_PREFIX = {
  companies:'CMP', projects:'PRJ', phases:'PHZ', units:'UNT', price_lists:'PL', price_offers:'PO',
  fees:'FEE', settlements:'STL', payment_plans:'PP', installments:'INS', rescheduling:'RSC',
  campaigns:'CMG', auctions:'AUC', call_logs:'CL', leads:'LD', lead_activities:'LA',
  lead_routing:'LR', customers:'CUS', co_buyers:'CUS', eoi:'EOI', eoi_allocations:'EOI',
  holds:'HLD', bookings:'BKG', reservations:'RES', contracts:'CNT', contract_signoffs:'CNT',
  cancellations:'CXL', terminations:'TRM', ownership_transfers:'OWN', relocations:'REL',
  upgrades:'UPG', downgrades:'DWN', consolidations:'CON', reinstatements:'RIN',
  brokers:'BRK', broker_contracts:'BC', sales_commissions:'SCM', leases:'LSE',
  owner_roi:'ROI', tickets:'TKT', ticket_comments:'TKT', tasks:'TSK', users:'USR', audit:'AUD',
};
export function prefixFor(entity) { return ENTITY_PREFIX[entity] || 'ID'; }
