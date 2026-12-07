// js/engine/workflow-engine.js
import { eventBus } from '../core/event-bus.js';
export function createWorkflow(transitions) {
  return {
    canTransition(from, to) { return transitions.some(t => t.from===from && t.to===to); },
    transition(record, to, ctx={}) {
      const t = transitions.find(x => x.from===record.status && x.to===to);
      if (!t) throw new Error('Invalid transition: '+record.status+' -> '+to);
      if (t.guard && !t.guard(record, ctx)) throw new Error('Guard failed');
      const effects = t.effects || [];
      return { transition: t, effects };
    },
  };
}
