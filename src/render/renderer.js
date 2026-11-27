// draw(): runs the layers in the same order as the source's draw().
import { calcRange, visRange, isOn } from '../core/scale.js';
import { clamp } from '../core/utils.js';
import { drawBackground } from './background.js';
import { drawGrid } from './grid.js';
import { drawAxes } from './axes.js';
import { drawVolume } from './volume.js';
import { drawSeries } from './series.js';
import { drawOverlays } from './overlays.js';
import { drawRsiPane } from './rsi-pane.js';
import { drawLastLine, drawLastLabel, drawPriceLines, drawAxisChips } from './price-lines.js';
import { drawObj } from '../drawings/tools.js';
import { cur } from '../drawings/hit-test.js';
import { drawCrosshair } from './crosshair.js';
import { isFootprint } from '../orderflow/footprint.js';

export function draw(ch, now){
  const L = ch.L, S = ch.S, ST = ch.ST, sp = ch.sp, d = S.data, n = d.length;
  if(!L.W || !n) return;
  // switching between a footprint type and a normal type re-zooms (the terminal sets S.type directly)
  const fp = isFootprint(S.type);
  if(ch._wasFp !== fp){ const first = ch._wasFp === undefined; ch._wasFp = fp; if(fp || !first) ch._fitType(fp, first); }
  sp.fr++;
  const c = ch.ctx, { pw, mh, rsiH } = L;
  const T = now - S.t0;
  if(S.intro && T > 2400) S.intro = false;
  const anim = S.intro;

  // the live bar is built from springs, so it grows / shrinks smoothly between ticks
  const lb = d[n - 1];
  if(S.liveT !== lb.t){ S.liveT = lb.t; for(const k of ['c', 'h', 'l', 'v']) sp.delete(k); }
  const lC = ST.aPrice ? sp.sm('c', lb.c) : lb.c;
  const LB = ST.aPrice ? {t: lb.t, o: lb.o, c: lC, h: Math.max(sp.sm('h', lb.h), lC, lb.o), l: Math.min(sp.sm('l', lb.l), lC, lb.o), v: Math.max(0, sp.sm('v', lb.v, 30))} : lb;
  const barAt = i => i === n - 1 ? LB : d[i];
  const ov = (arr, i, key) => { const val = arr[i]; return val != null && key && ST.aPrice && i === n - 1 ? sp.sm(key, val) : val; };

  const f = {c, T, anim, d, n, LB, barAt, ov, UP: ST.upCol, DN: ST.dnCol};

  drawBackground(ch, f);
  calcRange(ch);
  const [a, b] = visRange(ch);
  f.a = a; f.b = b;
  f.gA = anim ? clamp(T / 380, 0, 1) : 1;
  const vis = Math.max(1, b - a + 1), per = Math.min(16, 560 / vis);
  f.prog = i => anim ? clamp((T - 140 - (i - a) * per) / 430, 0, 1) : 1;

  c.font = ST.axisSize + 'px Inter, system-ui, sans-serif';
  drawGrid(ch, f);
  drawAxes(ch, f);

  /* main pane */
  c.save(); c.beginPath(); c.rect(0, 0, pw, mh); c.clip();
  if(isOn(ch, 'vol')) drawVolume(ch, f);
  drawSeries(ch, f);
  drawOverlays(ch, f);
  // drawings
  const axisChips = [];
  if(!S.hide){
    for(const o of cur(ch)) drawObj(ch, c, o, o === S.sel, axisChips);
    if(S.creating) drawObj(ch, c, S.creating, false, axisChips, true);
  }
  drawPriceLines(ch, f, axisChips);
  for(const fn of ch._layers){ c.save(); try{ fn(c, {chips: axisChips, now, chart: ch}); }catch(err){ console.error(err); } c.restore(); }
  drawLastLine(ch, f);
  c.restore();

  if(rsiH) drawRsiPane(ch, f);
  drawAxisChips(ch, f, axisChips);
  drawLastLabel(ch, f);
  drawCrosshair(ch);
  c.textAlign = 'left';
}
