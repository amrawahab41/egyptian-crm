// js/ui/export.js
import { toCSV, downloadBlob } from '../core/utils.js';
export function exportCSV(rows, headers, filename='export.csv') {
  const csv = toCSV(rows, headers);
  downloadBlob(new Blob([csv], { type:'text/csv' }), filename);
}
export function exportJSON(data, filename='export.json') {
  downloadBlob(new Blob([JSON.stringify(data,null,2)], { type:'application/json' }), filename);
}
