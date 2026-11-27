// Layout and coordinate maths, copied from chart (1).html.
// Every function takes the chart instance `ch` (ch.S state, ch.ST settings, ch.L layout, ch.R range, ch.sp springs).
import { clamp, AXW, AXH } from './utils.js';
import { isFootprint } from '../orderflow/footprint.js';

/** Widest bar the user can zoom to: footprint columns need room for numbers. */
export const maxBarW = ch => isFootprint(ch.S.type) ? 260 : 44;

export const isOn = (ch, k) => !!ch.S.ind[k] && !ch.S.hid[k];

export function layout(ch){
  const L = ch.L, cv = ch.canvas;
  L.W = cv.clientWidth; L.H = cv.clientHeight; L.pw = L.W - AXW;
  const area = L.H - AXH;
  L.rsiH = isOn(ch, 'rsi') ? Math.round(area * .2) : 0;
  L.mh = area - L.rsiH;
}

export const px = (ch, i) => (i + .5 - ch.S.view.start) * ch.S.view.barW;
export const py = (ch, p) => { const R = ch.R; return (R.mx - R.f(p)) / (R.mx - R.mn) * ch.L.mh; };
export const priceAt = (ch, y) => { const R = ch.R; return R.inv(R.mx - y / ch.L.mh * (R.mx - R.mn)); };

export function timeAt(ch, i){
  const d = ch.S.data, n = d.length, ms = ch.S.tf;
  return i < 0 ? d[0].t + i * ms : i < n ? d[i].t : d[n - 1].t + (i - (n - 1)) * ms;
}

export function visRange(ch){
  const v = ch.S.view, n = ch.S.data.length;
  return [Math.max(0, Math.floor(v.start)), Math.min(n - 1, Math.ceil(v.start + ch.L.pw / v.barW))];
}

export function calcRange(ch){
  const S = ch.S, ST = ch.ST, sp = ch.sp;
  const [a, b] = visRange(ch), d = S.data;
  let lo = Infinity, hi = -Infinity;
  for(let i = a; i <= b; i++){ if(d[i].l < lo) lo = d[i].l; if(d[i].h > hi) hi = d[i].h; }
  if(!isFinite(lo)){ const c = d[d.length - 1].c; lo = c * .99; hi = c * 1.01; }
  const f = S.log ? Math.log : x => x, inv = S.log ? Math.exp : x => x;
  let mn = f(lo), mx = f(hi);
  const rg = (mx - mn) || mx * .01;
  mx += rg * ST.padTop / 100; mn -= rg * (ST.padBot / 100 + (isOn(ch, 'vol') ? .17 : 0));
  if(S.yfix){                                      // manually adjusted price scale
    mn = S.yfix.mn; mx = S.yfix.mx;
    sp.pin('rmn', mn, 120); sp.pin('rmx', mx, 120);
  } else if(ST.aScale){ mn = sp.sm('rmn', mn, 120); mx = sp.sm('rmx', mx, 120); }   // auto scale eases instead of snapping
  ch.R = {mn, mx, f, inv};
}

export function niceTicks(lo, hi, cnt){
  const raw = (hi - lo) / cnt, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
  const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
  for(let v = Math.ceil(lo / st) * st; v <= hi; v += st) out.push(+v.toFixed(10));
  return out;
}

/** Show the latest `bars` bars (source: resetView). */
export function resetView(ch, bars){
  const S = ch.S, L = ch.L, n = S.data.length;
  const fp = isFootprint(S.type);
  bars = Math.min(n, bars || (fp ? Math.max(4, Math.round(L.pw / 130)) : L.pw && L.pw < 520 ? 55 : 120));
  const vis = bars + (fp ? 1.5 : 10);
  S.view.barW = clamp(L.pw / vis, 2, fp ? 260 : 40);
  S.view.start = n - bars;
  S.tween = null; S.yfix = null; ch.dirty = true;
}

export function clampView(ch){
  const v = ch.S.view, n = ch.S.data.length, vis = ch.L.pw / v.barW;
  v.start = clamp(v.start, -vis + 8, n - vis + vis * .6);
}
