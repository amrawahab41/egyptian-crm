// js/core/audit.js
import { repo } from './repository.js';
import { nowISO } from './utils.js';
import { eventBus } from './event-bus.js';

export const AUDIT_ACTIONS = ['Create','Update','Status','Approval','Delete','Login','Export','Job','Sync'];

export async function logAudit({ entity, record_id, action, user='system', before=null, after=null, reason='', meta={} }) {
  const rec = await repo.create('audit_log', {
    entity, record_id, action, user,
    before: before ? JSON.stringify(before) : null,
    after: after ? JSON.stringify(after) : null,
    reason, meta: JSON.stringify(meta),
    timestamp: nowISO(),
  });
  eventBus.emit('audit:logged', rec);
  return rec;
}
export function auditMiddleware() {
  return async (ctx, next) => {
    const res = await next();
    if (ctx.audit) {
      await logAudit({ entity: ctx.entity, record_id: ctx.id, action: ctx.action, user: ctx.user, before: ctx.before, after: ctx.after, reason: ctx.reason });
    }
    return res;
  };
}
