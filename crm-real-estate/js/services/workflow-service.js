// js/services/workflow-service.js — end-to-end transactional workflows
import { api } from '../api/api.js';
import { repo } from '../core/repository.js';
import { runTransaction } from '../core/transactions.js';
import { calc } from '../calc/calculations.js';
import { logAudit } from '../core/audit.js';
import { eventBus } from '../core/event-bus.js';

export const workflowService = {
  async leadToContract({ leadId, unitId, customerId, finalPrice, planId, user='system' }) {
    return runTransaction(['units','contracts','installments','audit_log'], async (stores) => {
      // 1. update unit -> Sold
      const unit = await repo.get('units', unitId);
      if (!unit) throw new Error('Unit not found');
      if (unit.status !== 'Available') throw new Error('Unit not available');
      await repo.update('units', unitId, { status:'Sold', status_reason:'Contracted' }, user);
      // 2. create contract
      const contract = await repo.create('contracts', {
        unit_id: unitId, customer_id: customerId, lead_id: leadId,
        final_price: finalPrice, status:'Active',
        signed_at: new Date().toISOString(),
      }, user);
      // 3. generate installments from plan (simplified)
      const dp = calc.bookingAmount(finalPrice, 0.10);
      const instAmt = calc.installmentAmount(finalPrice, dp);
      const n = 24;
      const per = Math.round(instAmt/n*100)/100;
      for (let i=0;i<n;i++) {
        await repo.create('installments', {
          contract_id: contract.id, unit_id: unitId, customer_id: customerId,
          installment_no: i+1, amount: per,
          due_date: new Date(Date.now() + (i+1)*30*86400000).toISOString().slice(0,10),
          status: 'Pending',
        }, user);
      }
      // 4. audit
      await logAudit({ entity:'contracts', record_id: contract.id, action:'Create', user, after: contract, reason:'Lead→Contract conversion' });
      eventBus.emit('lead.converted', { leadId, contractId: contract.id });
      eventBus.emit('unit.status_changed', { unitId, status:'Sold' });
      eventBus.emit('contract.signed', { contractId: contract.id });
      return contract;
    });
  },
};
export default workflowService;
