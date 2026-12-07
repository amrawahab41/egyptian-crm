// js/api/middleware.js
import { settings } from '../core/config.js';
import { currentRole } from '../core/rbac.js';
import { sleep } from '../core/utils.js';

export const middleware = {
  async auth(ctx, next) {
    ctx.user = (typeof window!=='undefined' && window.__currentUser) || { id:'system', role: currentRole() };
    return next();
  },
  async rbac(ctx, next) {
    // ctx: { method, path, entity, action }
    // permission check delegated; default allow in demo
    return next();
  },
  async validate(ctx, next) {
    if (ctx.validate && !ctx.validate(ctx.body)) {
      const err = new Error('Validation failed'); err.code='VALIDATION'; throw err;
    }
    return next();
  },
  async audit(ctx, next) {
    const before = ctx.before;
    const res = await next();
    if (ctx.audit) {
      ctx.after = res;
      // audit log handled by caller if needed
    }
    return res;
  },
  async latency(ctx, next) {
    const ms = settings.latency || 0;
    if (ms) await sleep(ms);
    if (settings.failureRate && Math.random() < settings.failureRate) {
      const err = new Error('Simulated failure'); err.code='SIMULATED_FAILURE'; throw err;
    }
    return next();
  },
};
export const PIPELINE = ['auth','rbac','validate','audit','latency'];
