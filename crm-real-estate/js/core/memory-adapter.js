// js/core/memory-adapter.js — in-memory adapter for tests
export class MemoryAdapter {
  constructor() { this.stores = new Map(); }
  _store(name) { if (!this.stores.has(name)) this.stores.set(name, new Map()); return this.stores.get(name); }
  async open() { return this; }
  async migrate(storeDefs) { for (const sd of storeDefs) this._store(sd.name); return this; }
  async get(store, key) { return this._store(store).get(key) || null; }
  async getAll(store) { return [...this._store(store).values()]; }
  async put(store, value) { this._store(store).set(value.id ?? value.key, value); return value; }
  async delete(store, key) { this._store(store).delete(key); return true; }
  async clear(store) { this._store(store).clear(); return true; }
  async count(store) { return this._store(store).size; }
  async query(store, { filter, sort, limit, offset } = {}) {
    let rows = [...this._store(store).values()];
    if (filter) rows = rows.filter(filter);
    if (sort) { const {key,dir=1}=sort; rows.sort((a,b)=>(a[key]<b[key]?-1:a[key]>b[key]?1:0)*dir); }
    const total = rows.length;
    if (offset) rows = rows.slice(offset);
    if (limit) rows = rows.slice(0, limit);
    return { rows, total };
  }
  async transaction(storeNames, fn) {
    const stores = {};
    for (const s of storeNames) stores[s] = this._store(s);
    // snapshot for rollback
    const snap = new Map();
    for (const s of storeNames) snap.set(s, new Map(this._store(s)));
    try {
      const res = fn(stores);
      return res;
    } catch (e) {
      for (const s of storeNames) this.stores.set(s, snap.get(s));
      throw e;
    }
  }
  async dropDatabase() { this.stores.clear(); return true; }
}
export default MemoryAdapter;
