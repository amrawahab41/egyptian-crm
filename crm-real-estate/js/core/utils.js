// js/core/utils.js
export const $ = (sel, root=document) => root.querySelector(sel);
export const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
export const el = (tag, attrs={}, ...children) => {
  const e = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})) {
    if (k === 'class') e.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2).toLowerCase(), v);
    else if (v !== null && v !== undefined) e.setAttribute(k, v);
  }
  for (const c of children.flat()) {
    if (c === null || c === undefined) continue;
    e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return e;
};
export const uid = () => crypto.randomUUID ? crypto.randomUUID() : (Date.now().toString(36)+Math.random().toString(36).slice(2));
export const nowISO = () => new Date().toISOString();
export const today = () => new Date().toISOString().slice(0,10);
export const fmtDate = (d, lang='ar') => {
  if (!d) return '';
  const dt = new Date(d);
  if (isNaN(dt)) return String(d);
  return dt.toLocaleDateString(lang==='ar'?'ar-EG':'en-GB');
};
export const fmtMoney = (n, currency='EGP') => {
  if (n === null || n === undefined || isNaN(n)) return '';
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n) + ' ' + currency;
};
export const fmtNum = (n, dec=2) => {
  if (n === null || n === undefined || isNaN(n)) return '';
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }).format(n);
};
export const clamp = (v,min,max) => Math.max(min, Math.min(max, v));
export const debounce = (fn, ms=150) => {
  let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
};
export const throttle = (fn, ms=100) => {
  let last=0; return (...a) => { const now=Date.now(); if (now-last>=ms){last=now; fn(...a);} };
};
export const deepClone = (o) => JSON.parse(JSON.stringify(o));
export const deepEqual = (a,b) => JSON.stringify(a)===JSON.stringify(b);
export const groupBy = (arr, key) => arr.reduce((acc,x)=>{ (acc[x[key]]??=[]).push(x); return acc; }, {});
export const sortBy = (arr, key, dir=1) => [...arr].sort((a,b) => {
  const va=a[key], vb=b[key];
  if (va<vb) return -1*dir; if (va>vb) return 1*dir; return 0;
});
export const uniq = (arr) => [...new Set(arr)];
export const chunk = (arr, size) => {
  const out=[]; for (let i=0;i<arr.length;i+=size) out.push(arr.slice(i,i+size)); return out;
};
export const sleep = (ms) => new Promise(r=>setTimeout(r,ms));
export const isArabic = (s) => /[\u0600-\u06FF]/.test(s);
export const normalizePhone = (p) => {
  if (!p) return '';
  let s = String(p).replace(/\D/g,'');
  if (s.startsWith('20')) s = '0'+s.slice(2);
  if (s.length === 10) s = '0'+s;
  return s;
};
export const normalizeText = (s) => String(s||'').toLowerCase().trim().replace(/\s+/g,' ');
export const round2 = (n) => Math.round((n+Number.EPSILON)*100)/100;
export const round4 = (n) => Math.round((n+Number.EPSILON)*10000)/10000;
export const sum = (arr, key) => arr.reduce((a,x)=>a+(key?x[key]:x),0);
export const pct = (a,b) => b? (a/b)*100 : 0;
export const escapeHtml = (s) => String(s??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const downloadBlob = (blob, filename) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href=url; a.download=filename; a.click();
  setTimeout(()=>URL.revokeObjectURL(url), 1000);
};
export const csvEscape = (v) => {
  const s = String(v??'');
  if (/[",\n]/.test(s)) return '"'+s.replace(/"/g,'""')+'"';
  return s;
};
export const toCSV = (rows, headers) => {
  const h = headers.join(',');
  const body = rows.map(r => headers.map(k => csvEscape(r[k])).join(',')).join('\n');
  return h + '\n' + body;
};
