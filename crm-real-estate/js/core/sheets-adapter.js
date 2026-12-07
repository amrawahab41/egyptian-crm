// js/core/sheets-adapter.js — Google Sheets sync target adapter
import * as auth from './auth.js';
import { CONFIG } from './config.js';

const BASE = 'https://sheets.googleapis.com/v4/spreadsheets';

async function apiFetch(url, opts={}) {
  const token = await auth.ensureToken();
  const res = await fetch(url, {
    ...opts,
    headers: { ...(opts.headers||{}), Authorization: 'Bearer '+token, 'Content-Type':'application/json' },
  });
  if (res.status === 401) {
    await auth.requestAccessToken('');
    return apiFetch(url, opts);
  }
  if (res.status === 429 || res.status >= 500) {
    // backoff retry
    await new Promise(r=>setTimeout(r, 1000 + Math.random()*1000));
    return apiFetch(url, opts);
  }
  return res;
}

export class SheetsAdapter {
  constructor(spreadsheetId) { this.spreadsheetId = spreadsheetId; this.rateBucket = []; }
  async getSpreadsheet() {
    const res = await apiFetch(`${BASE}/${this.spreadsheetId}?includeGridData=false`);
    if (!res.ok) throw new Error('Sheets get failed: '+res.status);
    return res.json();
  }
  async ensureTabs(tabNames) {
    const ss = await this.getSpreadsheet();
    const existing = (ss.sheets||[]).map(s=>s.properties.title);
    const toCreate = tabNames.filter(t=>!existing.includes(t));
    if (!toCreate.length) return;
    const requests = toCreate.map(t => ({ addSheet: { properties: { title: t } } }));
    await apiFetch(`${BASE}/${this.spreadsheetId}:batchUpdate`, {
      method:'POST', body: JSON.stringify({ requests }),
    });
  }
  async setHeaders(tab, headers) {
    const range = `${tab}!A1:${colLetter(headers.length)}1`;
    await apiFetch(`${BASE}/${this.spreadsheetId}/values/${encodeURIComponent(range)}?valueInputOption=RAW`, {
      method:'PUT', body: JSON.stringify({ values: [headers] }),
    });
  }
  async batchUpdateValues(updates) {
    // updates: [{range, values}]
    const res = await apiFetch(`${BASE}/${this.spreadsheetId}/values:batchUpdate`, {
      method:'POST', body: JSON.stringify({ valueInputOption:'RAW', data: updates }),
    });
    return res.json();
  }
  async batchGet(ranges) {
    const params = ranges.map(r=>`ranges=${encodeURIComponent(r)}`).join('&');
    const res = await apiFetch(`${BASE}/${this.spreadsheetId}/values:batchGet?${params}`);
    return res.json();
  }
  async appendRows(tab, rows) {
    const res = await apiFetch(`${BASE}/${this.spreadsheetId}/values/${encodeURIComponent(tab)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
      method:'POST', body: JSON.stringify({ values: rows }),
    });
    return res.json();
  }
  async clearTab(tab) {
    await apiFetch(`${BASE}/${this.spreadsheetId}/values/${encodeURIComponent(tab)}:clear`, { method:'POST', body:'{}' });
  }
}
function colLetter(n) {
  let s=''; while (n>0){ n--; s = String.fromCharCode(65+(n%26)) + s; n = Math.floor(n/26); } return s;
}
export default SheetsAdapter;
