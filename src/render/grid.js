// Grid lines. Also collects the time-axis ticks (the source does both in one pass).
import { px, py, priceAt, niceTicks, timeAt } from '../core/scale.js';
import { fmtTick } from '../core/format.js';
import { gridDash } from '../core/state.js';

export function drawGrid(ch, f){
  const { c, gA } = f, { pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, v = ch.S.view, bw = v.barW;
  const pTicks = niceTicks(priceAt(ch, mh), priceAt(ch, 0), Math.max(2, Math.floor(mh / 58)));
  c.globalAlpha = gA;
  c.lineWidth = 1; c.strokeStyle = ST.gridCol || C.grid; c.beginPath();
  if(ST.gridCol) c.globalAlpha = gA * ST.gridOp / 100;
  c.setLineDash(gridDash(ST));
  if(ST.gridH) for(const p of pTicks){ const y = Math.round(py(ch, p)) + .5; c.moveTo(0, y); c.lineTo(pw, y); }
  const step = Math.max(1, Math.ceil(120 / bw));
  const i0 = Math.floor(v.start / step) * step, iEnd = v.start + pw / bw;
  const tickList = [];
  let prevT = null;
  for(let i = i0; i <= iEnd; i += step){
    const x = px(ch, i); if(x < 10 || x > pw - 18) continue;
    const t = timeAt(ch, i); tickList.push([x, fmtTick(t, prevT, ch.S.tf, ST)]); prevT = t;
    if(ST.gridV){ const xr = Math.round(x) + .5; c.moveTo(xr, 0); c.lineTo(xr, mh + rsiH); }
  }
  c.stroke(); c.setLineDash([]); c.globalAlpha = gA;
  f.pTicks = pTicks; f.tickList = tickList;
}
