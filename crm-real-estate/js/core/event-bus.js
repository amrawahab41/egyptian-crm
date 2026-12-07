// js/core/event-bus.js
const listeners = new Map();
export const eventBus = {
  on(event, cb) {
    if (!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(cb);
    return () => listeners.get(event)?.delete(cb);
  },
  off(event, cb) { listeners.get(event)?.delete(cb); },
  emit(event, payload) {
    const set = listeners.get(event);
    if (set) for (const cb of [...set]) { try { cb(payload); } catch(e){ console.error('event handler', event, e); } }
    // wildcard
    const w = listeners.get('*');
    if (w) for (const cb of [...w]) { try { cb(event, payload); } catch(e){} }
  },
  clear() { listeners.clear(); },
};
export default eventBus;
