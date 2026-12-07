// js/core/sync.js — Outbox queue + snapshot sync
import { eventBus } from './event-bus.js';
import { settings } from './config.js';

const outbox = [];
let syncStatus = 'idle'; // idle | pending | syncing | synced | offline | conflict | auth_expired
let pendingCount = 0;

export const sync = {
  status() { return syncStatus; },
  pending() { return pendingCount; },
  enqueue(op) {
    outbox.push({ ...op, ts: Date.now(), retries: 0 });
    pendingCount = outbox.length;
    eventBus.emit('sync:pending', pendingCount);
    this.scheduleFlush();
  },
  scheduleFlush() {
    clearTimeout(this._t);
    this._t = setTimeout(() => this.flush(), settings.SYNC_DEBOUNCE_MS || 800);
  },
  async flush() {
    if (settings.mode !== 'sheets') { syncStatus='idle'; return; }
    if (!outbox.length) { syncStatus='synced'; eventBus.emit('sync:status', syncStatus); return; }
    syncStatus = 'syncing'; eventBus.emit('sync:status', syncStatus);
    // placeholder: actual push handled by sheets-adapter in later phases
    // For now mark synced after debounce
    await new Promise(r=>setTimeout(r, 200));
    outbox.length = 0;
    pendingCount = 0;
    syncStatus = 'synced';
    eventBus.emit('sync:status', syncStatus);
    eventBus.emit('sync:pending', 0);
  },
  setStatus(s) { syncStatus = s; eventBus.emit('sync:status', s); },
};
export default sync;
