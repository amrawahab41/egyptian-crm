// js/core/repository.js — CRUD, soft-delete, auto-id, optimistic lock, transactions
import { IdbAdapter } from './idb-adapter.js';
import { MemoryAdapter } from './memory-adapter.js';
import { settings } from './config.js';
import { nextId, prefixFor } from './ids.js';
import { eventBus } from './event-bus.js';
import { nowISO } from './utils.js';

let adapter = null;
export function getAdapter() { return adapter; }
export async function initAdapter(mode='demo') {
  if (mode === 'test') adapter = new MemoryAdapter();
  else adapter = new IdbAdapter('crm_realestate', 1);
  await adapter.open();
  return adapter;
}
export function setAdapter(a) { adapter = a; }

const STORES = []; // registered store defs
export function registerStore(def) { if (!STORES.find(s=>s.name===def.name)) STORES.push(def); }
export async function migrate() {
  if (adapter instanceof IdbAdapter) await adapter.migrate(STORES);
  else await adapter.migrate(STORES);
}

export const SYSTEM_FIELDS = ['id','version','created_at','created_by','updated_at','updated_by','is_deleted','deleted_at','deleted_by'];

export function stampCreate(record, entity, user='system') {
  const id = record.id || nextId(prefixFor(entity));
  return Object.assign({}, record, {
    id,
    version: 1,
    created_at: nowISO(),
    created_by: user,
    updated_at: nowISO(),
    updated_by: user,
    is_deleted: false,
    deleted_at: null,
    deleted_by: null,
  });
}
export function stampUpdate(record, user='system', expectedVersion) {
  if (expectedVersion !== undefined && record.version !== expectedVersion) {
    const err = new Error('Optimistic lock conflict');
    err.code = 'CONFLICT';
    err.expected = expectedVersion;
    err.actual = record.version;
    throw err;
  }
  return Object.assign({}, record, {
    version: (record.version||0) + 1,
    updated_at: nowISO(),
    updated_by: user,
  });
}

export const repo = {
  async get(entity, id) {
    const r = await adapter.get(entity, id);
    if (r && r.is_deleted) return null;
    return r;
  },
  async list(entity) {
    const all = await adapter.getAll(entity);
    return all.filter(r => !r.is_deleted);
  },
  async create(entity, data, user) {
    const rec = stampCreate(data, entity, user);
    await adapter.put(entity, rec);
    eventBus.emit(entity+':created', rec);
    return rec;
  },
  async update(entity, id, patch, user, expectedVersion) {
    const existing = await adapter.get(entity, id);
    if (!existing) throw new Error('Not found: '+id);
    if (existing.is_deleted) throw new Error('Deleted: '+id);
    const merged = Object.assign({}, existing, patch);
    const stamped = stampUpdate(merged, user, expectedVersion ?? existing.version);
    // preserve version check
    if (existing.version !== (expectedVersion ?? existing.version)) {
      const err = new Error('Optimistic lock conflict'); err.code='CONFLICT'; throw err;
    }
    stamped.version = existing.version + 1;
    await adapter.put(entity, stamped);
    eventBus.emit(entity+':updated', { before: existing, after: stamped });
    return stamped;
  },
  async softDelete(entity, id, user) {
    const existing = await adapter.get(entity, id);
    if (!existing) throw new Error('Not found');
    const rec = Object.assign({}, existing, {
      is_deleted: true, deleted_at: nowISO(), deleted_by: user,
      version: existing.version + 1, updated_at: nowISO(), updated_by: user,
    });
    await adapter.put(entity, rec);
    eventBus.emit(entity+':deleted', rec);
    return rec;
  },
  async hardDelete(entity, id) {
    return adapter.delete(entity, id);
  },
  async query(entity, opts) { return adapter.query(entity, opts); },
  async count(entity) { return adapter.count(entity); },
  async transaction(storeNames, fn) { return adapter.transaction(storeNames, fn); },
  async clear(entity) { return adapter.clear(entity); },
};
export default repo;
