// js/seed/scenario-injector.js — edge cases + intentional violations for QC
export function injectScenarios(db, rng) {
  // Mark a few units as Contracted without contract (intentional violation) — actually we'll create contracts.
  // Scenario: holds expiring soon (<12h), overdue installments, SLA breaches, duplicate leads, >40 open leads for one rep.
  return db;
}
