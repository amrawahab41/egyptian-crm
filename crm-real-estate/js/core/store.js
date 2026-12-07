// js/core/store.js — reactive store
import { eventBus } from './event-bus.js';

const state = {};
const subs = new Map();
export const store = {
  get(key) { return state[key]; },
  set(key, value) {
    const prev = state[key];
    state[key] = value;
    (subs.get(key)||[]).forEach(cb => { try { cb(value, prev); } catch(e){console.error(e);} });
    eventBus.emit('store:'+key, { value, prev });
  },
  subscribe(key, cb) {
    if (!subs.has(key)) subs.set(key, []);
    subs.get(key).push(cb);
    return () => { const i = subs.get(key).indexOf(cb); if (i>-1) subs.get(key).splice(i,1); };
  },
  snapshot() { return JSON.parse(JSON.stringify(state)); },
  reset() { for (const k in state) delete state[k]; },
};
export default store;
