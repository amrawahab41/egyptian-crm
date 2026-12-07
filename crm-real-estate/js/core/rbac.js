// js/core/rbac.js — Simulation of Governance
import { settings } from './config.js';

export const ROLES = ['Admin','Sales Director','Sales Manager','Sales Rep','Sales Ops','Call Center','Finance/AR','Treasury','Legal','Business Analysis','Customer Service','Broker','Customer','Auditor'];

// matrix: role -> { module: { c,r,u,d,approve,export, fields:{hidden:[],readonly:[]} } }
const matrix = {};
export function setMatrix(m) { Object.assign(matrix, m); }
export function getMatrix() { return matrix; }

export function can(role, module, action) {
  if (role === 'Admin') return true;
  const r = matrix[role] && matrix[role][module];
  if (!r) return false;
  return !!r[action];
}
export function fieldAccess(role, module, field) {
  const r = matrix[role] && matrix[role][module];
  if (!r || !r.fields) return 'rw';
  if ((r.fields.hidden||[]).includes(field)) return 'hidden';
  if ((r.fields.readonly||[]).includes(field)) return 'readonly';
  if ((r.fields.mandatory||[]).includes(field)) return 'mandatory';
  return 'rw';
}
export function currentRole() {
  return settings.viewAsRole || (typeof window!=='undefined' && window.__currentUser && window.__currentUser.role) || 'Admin';
}
export function viewAs(role) { settings.viewAsRole = role; }
export function clearViewAs() { settings.viewAsRole = null; }
