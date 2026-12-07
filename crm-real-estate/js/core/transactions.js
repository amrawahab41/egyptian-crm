// js/core/transactions.js — multi-entity transaction helper
import { getAdapter } from './repository.js';

export async function runTransaction(storeNames, fn, auditCtx) {
  const adapter = getAdapter();
  // snapshot for rollback
  const snap = {};
  for (const s of storeNames) {
    const all = await adapter.getAll(s);
    snap[s] = JSON.parse(JSON.stringify(all));
  }
  try {
    const res = await adapter.transaction(storeNames, (stores, tx) => fn(stores, tx));
    return res;
  } catch (e) {
    // rollback
    for (const s of storeNames) {
      await adapter.clear(s);
      for (const r of snap[s]) await adapter.put(s, r);
    }
    throw e;
  }
}
export default { runTransaction };
