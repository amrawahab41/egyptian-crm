// js/core/config.js — global configuration
export const CONFIG = {
  APP_NAME: 'Egyptian Real-Estate CRM',
  APP_VERSION: '1.0.0',
  DEFAULT_LANG: 'ar',
  DEFAULT_DIR: 'rtl',
  DEFAULT_THEME: 'light',
  DEFAULT_SCALE: '10k',
  DB_NAME: 'crm_realestate',
  DB_VERSION: 1,
  API_LATENCY: 0,            // 0 | 150 | 600 (ms)
  API_FAILURE_RATE: 0,       // 0..1
  SYNC_DEBOUNCE_MS: 800,
  SCHEDULER_INTERVAL_MS: 30000,
  SEARCH_DEBOUNCE_MS: 150,
  VIRTUAL_ROW_HEIGHT: 36,
  VIRTUAL_OVERSCAN: 8,
  MAX_DOM_ROWS: 60,
  SHEETS_RATE_LIMIT_PER_MIN: 50,
  SHEETS_CHUNK_ROWS: 5000,
  SHEETS_MAX_BYTES: 2 * 1024 * 1024,
  OAUTH_SCOPES: 'https://www.googleapis.com/auth/spreadsheets',
  GOOGLE_CLIENT_ID: '',
  SEED: 20261207,
  ROLES: ['Admin','Sales Director','Sales Manager','Sales Rep','Sales Ops','Call Center','Finance/AR','Treasury','Legal','Business Analysis','Customer Service','Broker','Customer','Auditor'],
};

export const STORAGE_KEYS = {
  SETTINGS: 'crm_settings',
  AUTH: 'crm_auth',
  SYNC: 'crm_sync_state',
  FILTERS: 'crm_saved_filters',
  VIEW_ROLE: 'crm_view_as_role',
};

export function loadSettings() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS) || '{}'); }
  catch { return {}; }
}
export function saveSettings(s) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(s));
}
export const settings = Object.assign({
  lang: CONFIG.DEFAULT_LANG,
  dir: CONFIG.DEFAULT_DIR,
  theme: CONFIG.DEFAULT_THEME,
  scale: CONFIG.DEFAULT_SCALE,
  mode: 'demo', // demo | local | sheets
  seed: CONFIG.SEED,
  latency: CONFIG.API_LATENCY,
  failureRate: CONFIG.API_FAILURE_RATE,
  viewAsRole: null,
}, loadSettings());

export function updateSettings(patch) {
  Object.assign(settings, patch);
  saveSettings(settings);
  return settings;
}
