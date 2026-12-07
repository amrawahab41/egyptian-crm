// js/core/scheduler.js
import { eventBus } from './event-bus.js';
import { settings } from './config.js';

const jobs = new Map();
let timer = null;
let running = false;

export function registerJob(name, fn, intervalMs) {
  jobs.set(name, { name, fn, intervalMs: intervalMs || settings.SCHEDULER_INTERVAL_MS, lastRun: 0, runs: 0, errors: 0 });
}
export function unregisterJob(name) { jobs.delete(name); }
export async function runJob(name) {
  const j = jobs.get(name);
  if (!j) return;
  const start = Date.now();
  try {
    await j.fn();
    j.lastRun = Date.now();
    j.runs++;
    eventBus.emit('job:ran', { name, duration: Date.now()-start, ok: true });
  } catch (e) {
    j.errors++;
    eventBus.emit('job:failed', { name, error: e.message });
    console.error('job failed', name, e);
  }
}
export function startScheduler() {
  if (running) return;
  running = true;
  timer = setInterval(async () => {
    for (const j of jobs.values()) {
      if (Date.now() - j.lastRun >= j.intervalMs) await runJob(j.name);
    }
  }, 5000);
  // initial run
  for (const j of jobs.values()) runJob(j.name);
}
export function stopScheduler() {
  if (timer) clearInterval(timer);
  timer = null; running = false;
}
export function listJobs() { return [...jobs.values()]; }
