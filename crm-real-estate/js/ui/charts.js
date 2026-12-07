// js/ui/charts.js — simple canvas bar/pie
export function barChart(canvas, data, opts={}) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0,0,w,h);
  const max = Math.max(...data.map(d=>d.value),1);
  const bw = w / data.length;
  data.forEach((d,i) => {
    const bh = (d.value/max)*(h-30);
    ctx.fillStyle = opts.color || '#D7263D';
    ctx.fillRect(i*bw+4, h-bh, bw-8, bh);
    ctx.fillStyle = '#444';
    ctx.font = '10px sans-serif';
    ctx.fillText(d.label, i*bw+4, h-4);
  });
}
export function lineChart(canvas, data) {
  const ctx = canvas.getContext('2d');
  const w=canvas.width,h=canvas.height;
  ctx.clearRect(0,0,w,h);
  if (!data.length) return;
  const max=Math.max(...data,1), min=Math.min(...data,0);
  const range=max-min||1;
  ctx.strokeStyle='#D7263D'; ctx.beginPath();
  data.forEach((v,i) => {
    const x = i*(w/(data.length-1||1));
    const y = h - ((v-min)/range)*(h-10);
    if (i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  });
  ctx.stroke();
}
