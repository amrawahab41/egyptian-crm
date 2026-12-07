// js/engine/schema-registry.js
const registry = new Map();
export const schemaRegistry = {
  register(mod) { registry.set(mod.code, mod); if (mod.entity) registry.set('entity:'+mod.entity, mod); },
  get(code) { return registry.get(code); },
  getByEntity(entity) { return registry.get('entity:'+entity); },
  all() { return [...registry.values()].filter(m=>m.code && m.code.startsWith('M')); },
  entities() { return [...new Set([...registry.values()].map(m=>m.entity).filter(Boolean))]; },
};
export default schemaRegistry;
