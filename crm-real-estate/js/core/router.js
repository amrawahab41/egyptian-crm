// js/core/router.js — hash router
import { eventBus } from './event-bus.js';

const routes = {};
let current = null;
export const router = {
  register(path, handler) { routes[path] = handler; },
  navigate(path, params={}) {
    const q = new URLSearchParams(params).toString();
    const hash = q ? `${path}?${q}` : path;
    if (location.hash !== '#'+hash) location.hash = hash;
    else this.resolve();
  },
  resolve() {
    const raw = location.hash.replace(/^#/,'') || '/';
    const [path, qs] = raw.split('?');
    const params = Object.fromEntries(new URLSearchParams(qs||''));
    // match exact or pattern with :id
    let handler = routes[path];
    let matchParams = params;
    if (!handler) {
      for (const p of Object.keys(routes)) {
        const re = new RegExp('^'+p.replace(/:[\w]+/g,'([^/]+)')+'$');
        const m = path.match(re);
        if (m) {
          handler = routes[p];
          const names = [...p.matchAll(/:([\w]+)/g)].map(x=>x[1]);
          names.forEach((n,i)=> matchParams[n]=m[i+1]);
          break;
        }
      }
    }
    current = { path, params: matchParams };
    eventBus.emit('route:change', current);
    if (handler) handler(matchParams);
    else if (routes['/404']) routes['/404'](matchParams);
  },
  current() { return current; },
  start() {
    window.addEventListener('hashchange', () => this.resolve());
    this.resolve();
  },
};
export default router;
