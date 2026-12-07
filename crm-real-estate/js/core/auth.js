// js/core/auth.js — simulated auth + Google OAuth token handling
import { settings, STORAGE_KEYS } from './config.js';
import { eventBus } from './event-bus.js';

let currentUser = null;
let accessToken = null;
let tokenExpiry = 0;

export function getCurrentUser() { return currentUser; }
export function setCurrentUser(u) { currentUser = u; window.__currentUser = u; eventBus.emit('auth:change', u); }
export function getAccessToken() { return accessToken; }
export function isTokenExpired() { return !accessToken || Date.now() >= tokenExpiry - 60000; }

export async function loginDemo(role='Admin') {
  const u = { id:'USR-0001', name:'Demo User', role, email:'demo@crm.local' };
  setCurrentUser(u);
  return u;
}
export function logout() { currentUser = null; accessToken = null; tokenExpiry = 0; eventBus.emit('auth:change', null); }

// Google Identity Services token client
let tokenClient = null;
export function initGoogleAuth(clientId) {
  if (!window.google || !google.accounts || !google.accounts.oauth2) return false;
  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    callback: (resp) => {
      if (resp.error) { eventBus.emit('auth:error', resp); return; }
      accessToken = resp.access_token;
      tokenExpiry = Date.now() + (resp.expires_in||3600)*1000;
      eventBus.emit('auth:token', accessToken);
    },
  });
  return true;
}
export function requestAccessToken(prompt='') {
  if (!tokenClient) return Promise.reject(new Error('Google auth not initialized'));
  return new Promise((resolve, reject) => {
    const off = eventBus.on('auth:token', (t) => { off(); resolve(t); });
    const off2 = eventBus.on('auth:error', (e) => { off2(); reject(e); });
    tokenClient.requestAccessToken({ prompt });
  });
}
export async function ensureToken() {
  if (isTokenExpired()) {
    try { await requestAccessToken(''); }
    catch { await requestAccessToken('consent'); }
  }
  return accessToken;
}
