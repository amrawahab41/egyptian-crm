// js/ui/virtual-table.js
export class VirtualTable {
  constructor(container, opts={}) {
    this.container = container;
    this.columns = opts.columns || [];
    this.rowHeight = opts.rowHeight || 36;
    this.overscan = opts.overscan || 8;
    this.onRowClick = opts.onRowClick || null;
    this.selected = new Set();
    this.rows = [];
    this.sort = opts.sort || [];
    this.render();
  }
  setRows(rows) { this.rows = rows; this.update(); }
  setColumns(cols) { this.columns = cols; this.render(); this.update(); }
  render() {
    this.container.innerHTML = '';
    this.scroll = document.createElement('div');
    this.scroll.style.cssText = 'height:400px;overflow:auto;position:relative;';
    this.spacer = document.createElement('div');
    this.spacer.style.position = 'relative';
    this.content = document.createElement('div');
    this.content.style.position = 'absolute';
    this.content.style.top = '0';
    this.content.style.left = '0';
    this.content.style.right = '0';
    this.spacer.appendChild(this.content);
    this.scroll.appendChild(this.spacer);
    this.container.appendChild(this.scroll);
    // header
    this.header = document.createElement('div');
    this.header.style.cssText = 'display:flex;position:sticky;top:0;z-index:3;background:var(--bg-2);border-bottom:1px solid var(--border);font-weight:600;font-size:13px;';
    this.columns.forEach(c => {
      const th = document.createElement('div');
      th.style.cssText = `flex:${c.width||1};padding:8px 10px;white-space:nowrap;cursor:pointer;`;
      th.textContent = c.label;
      th.addEventListener('click', () => {
        const dir = (this.sort[0]?.key===c.key && this.sort[0].dir==='asc') ? 'desc' : 'asc';
        this.sort = [{ key: c.key, dir }];
        if (this.onSort) this.onSort(this.sort);
      });
      this.header.appendChild(th);
    });
    this.container.insertBefore(this.header, this.scroll);
    this.scroll.addEventListener('scroll', () => this.update());
  }
  update() {
    const scrollTop = this.scroll.scrollTop;
    const viewH = this.scroll.clientHeight;
    const totalH = this.rows.length * this.rowHeight;
    this.spacer.style.height = totalH + 'px';
    const startIdx = Math.max(0, Math.floor(scrollTop / this.rowHeight) - this.overscan);
    const endIdx = Math.min(this.rows.length, Math.ceil((scrollTop + viewH) / this.rowHeight) + this.overscan);
    this.content.style.transform = `translateY(${startIdx * this.rowHeight}px)`;
    // clear
    this.content.innerHTML = '';
    for (let i = startIdx; i < endIdx; i++) {
      const row = this.rows[i];
      const tr = document.createElement('div');
      tr.style.cssText = `display:flex;height:${this.rowHeight}px;align-items:center;border-bottom:1px solid var(--border);cursor:pointer;`;
      tr.addEventListener('click', () => { if (this.onRowClick) this.onRowClick(row); });
      this.columns.forEach(c => {
        const td = document.createElement('div');
        td.style.cssText = `flex:${c.width||1};padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;`;
        const val = c.render ? c.render(row) : (row[c.key] ?? '');
        if (val instanceof Node) td.appendChild(val); else td.textContent = val;
        tr.appendChild(td);
      });
      this.content.appendChild(tr);
    }
  }
}
