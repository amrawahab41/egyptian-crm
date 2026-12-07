// js/core/idb-adapter.js — IndexedDB primary adapter
export class IdbAdapter {
  constructor(dbName, version=1) {
    this.dbName = dbName;
    this.version = version;
    this.db = null;
    this.stores = new Map();
  }
  async open() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, this.version);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        // generic object stores created lazily via ensureStore
      };
      req.onsuccess = (e) => { this.db = e.target.result; resolve(this); };
      req.onerror = (e) => reject(e.target.error);
    });
  }
  ensureStore(name, keyPath='id', indexes=[]) {
    if (this.db.objectStoreNames.contains(name)) return;
    // need version bump; for simplicity recreate by closing+reopen with higher version
    // We'll handle via migrate()
  }
  async migrate(storeDefs) {
    // storeDefs: [{name, keyPath, indexes:[{name,keyPath,options}]}]
    const newVersion = this.version + 1;
    // close
    if (this.db) this.db.close();
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, newVersion);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        for (const sd of storeDefs) {
          if (!db.objectStoreNames.contains(sd.name)) {
            const os = db.createObjectStore(sd.name, { keyPath: sd.keyPath || 'id' });
            for (const idx of (sd.indexes||[])) {
              os.createIndex(idx.name, idx.keyPath, idx.options || {});
            }
          } else {
            const os = e.target.transaction.objectStore(sd.name);
            for (const idx of (sd.indexes||[])) {
              if (!os.indexNames.contains(idx.name)) os.createIndex(idx.name, idx.keyPath, idx.options||{});
            }
          }
        }
      };
      req.onsuccess = (e) => { this.db = e.target.result; this.version = newVersion; resolve(this); };
      req.onerror = (e) => reject(e.target.error);
    });
  }
  async get(store, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }
  async getAll(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }
  async put(store, value) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).put(value);
      req.onsuccess = () => resolve(value);
      req.onerror = () => reject(req.error);
    });
  }
  async delete(store, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).delete(key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
  async clear(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).clear();
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
  async count(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).count();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async query(store, { index, range, filter, sort, limit, offset } = {}) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const os = tx.objectStore(store);
      const src = index && os.indexNames.contains(index) ? os.index(index) : os;
      const req = (range) ? src.getAll(range) : src.getAll();
      req.onsuccess = () => {
        let rows = req.result || [];
        if (filter) rows = rows.filter(filter);
        if (sort) {
          const { key, dir=1 } = sort;
          rows.sort((a,b) => (a[key]<b[key]?-1:a[key]>b[key]?1:0)*dir);
        }
        const total = rows.length;
        if (offset) rows = rows.slice(offset);
        if (limit) rows = rows.slice(0, limit);
        resolve({ rows, total });
      };
      req.onerror = () => reject(req.error);
    });
  }
  async transaction(storeNames, fn) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeNames, 'readwrite');
      const stores = {};
      for (const s of storeNames) stores[s] = tx.objectStore(s);
      let result;
      tx.oncomplete = () => resolve(result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(new Error('transaction aborted'));
      try { result = fn(stores, tx); }
      catch (e) { tx.abort(); reject(e); }
    });
  }
  async dropDatabase() {
    if (this.db) this.db.close();
    return new Promise((resolve, reject) => {
      const req = indexedDB.deleteDatabase(this.dbName);
      req.onsuccess = () => resolve(true);
      req.onerror = () => reject(req.error);
    });
  }
}
export default IdbAdapter;
