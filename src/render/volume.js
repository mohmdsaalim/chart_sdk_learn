// Volume bars at the foot of the main pane. Source: draw() "volume".
import { px } from '../core/scale.js';
import { easeOut } from '../core/utils.js';
import { isFootprint } from '../orderflow/footprint.js';

export function drawVolume(ch, f){
  const { c, a, b, d, prog, barAt, UP, DN } = f, { mh } = ch.L, bw = ch.S.view.barW;
  let vm = 0; for(let i = a; i <= b; i++) if(d[i].v > vm) vm = d[i].v;
  const vw = Math.max(1, Math.floor(isFootprint(ch.S.type) ? Math.min(bw * .72, 6) : bw * .72)), vh = mh * .15;   // footprint: thin strips
  for(let i = a; i <= b; i++){
    const p = prog(i), s = easeOut(p); if(p <= 0) continue;
    const vb = barAt(i), h = Math.max(1, vb.v / vm * vh * s);
    c.globalAlpha = (ch.S.cfg.vol.op / 100) * Math.min(1, p * 1.6);
    c.fillStyle = vb.c >= vb.o ? UP : DN;
    c.fillRect(Math.round(px(ch, i) - vw / 2), mh - h, vw, h);
  }
  c.globalAlpha = 1;
}
