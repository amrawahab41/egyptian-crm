// js/ui/print-pdf.js
export function printElement(el) {
  const w = window.open('', '_blank');
  w.document.write('<html><head><title>Print</title></head><body>');
  w.document.write(el.outerHTML);
  w.document.write('</body></html>');
  w.document.close();
  w.focus();
  setTimeout(() => { w.print(); }, 300);
}
