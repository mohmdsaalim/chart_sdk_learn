// Price + time axis labels and the axis separator lines. Source: draw() "grid + axis labels".
import { py } from '../core/scale.js';
import { fmtP } from '../core/format.js';
import { AXH } from '../core/utils.js';

export function drawAxes(ch, f){
  const { c, pTicks, tickList } = f, { W, H, pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, dec = ch.S.sym.dec;
  c.fillStyle = ST.axisCol || C.mut; c.textAlign = 'left'; c.textBaseline = 'middle';
  if(ST.yLabels) for(const p of pTicks){ const y = py(ch, p); if(y > 8 && y < mh - 8) c.fillText(fmtP(p, dec), pw + 8, y + .5); }
  c.textAlign = 'center';
  if(ST.xLabels) for(const [x, t] of tickList) c.fillText(t, x, H - AXH / 2 + 1);
  c.strokeStyle = C.line; c.beginPath();
  c.moveTo(0, H - AXH + .5); c.lineTo(W, H - AXH + .5);
  c.moveTo(pw + .5, 0); c.lineTo(pw + .5, H - AXH);
  if(rsiH){ c.moveTo(0, mh + .5); c.lineTo(pw, mh + .5); }
  c.stroke();
  c.globalAlpha = 1;
}
