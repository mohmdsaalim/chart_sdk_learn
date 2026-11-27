// Footprint data for the footprint chart types: per-price bid / ask volume for each bar.
//
// A bar may carry real order-flow data:  {t, o, h, l, c, v, levels: [{p, bid, ask}]}
//   bid = volume traded at the bid (aggressive sellers), ask = volume traded at the ask (aggressive buyers).
// Bars without `levels` get a deterministic synthesis from their OHLCV, so every symbol and the demo feed
// can show a footprint. The same bar always gives the same footprint.
import { hash, rng } from '../core/utils.js';

export const FP_TYPES = ['footprint', 'fpdelta', 'fpvolume', 'fpprofile'];
export const isFootprint = t => FP_TYPES.includes(t);

const NICE = [1, 2, 2.5, 5];
export function niceStep(x){
  if(!(x > 0)) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(x)));
  for(const m of NICE) if(m * p >= x * (1 - 1e-9)) return m * p;
  return 10 * p;
}

/** Base tick for a data set: about 1/50 of the median bar range, rounded to a nice step. */
export function baseTick(data){
  const n = data.length;
  if(!n) return 1;
  const rs = [];
  for(let i = Math.max(0, n - 300); i < n; i++) rs.push(data[i].h - data[i].l);
  rs.sort((x, y) => x - y);
  const med = rs[rs.length >> 1] || Math.abs(data[n - 1].c) * .001;
  return niceStep(Math.max(med / 50, Math.abs(data[n - 1].c) * 1e-7, 1e-9));
}

/**
 * Footprint bar at `tick`: prices become integer tick indexes (k = round(p / tick)).
 * @returns {{t, o, h, l, c, v, d, rows: Map<number, {b, a}>, ver, _c}}
 */
export function footprintBar(b, tick){
  const K = p => Math.round(p / tick);
  const bar = {t: b.t, o: K(b.o), h: K(b.h), l: K(b.l), c: K(b.c), v: 0, d: 0, rows: new Map(), ver: 0, _c: null};
  if(Array.isArray(b.levels) && b.levels.length){
    for(const lv of b.levels){
      const k = K(lv.p), r = bar.rows.get(k) || {b: 0, a: 0};
      r.b += +lv.bid || 0; r.a += +lv.ask || 0; bar.rows.set(k, r);
      if(k > bar.h) bar.h = k;
      if(k < bar.l) bar.l = k;
    }
  } else synth(b, bar);
  for(const r of bar.rows.values()){ bar.v += r.a + r.b; bar.d += r.a - r.b; }
  return bar;
}

/** Volume shaped like a real session around the body, aggressors leaning with the bar, plus one-sided clusters. */
function synth(b, bar){
  const r = rng(hash('fp' + b.t));
  const lo = bar.l, hi = bar.h, n = hi - lo + 1, range = Math.max(1, hi - lo);
  const center = (bar.o + bar.c) / 2 + (r() - .5) * range * .3;
  const sig = range * (.26 + r() * .2) + .6;
  const dir = Math.sign(bar.c - bar.o), strength = Math.min(1, Math.abs(bar.c - bar.o) / range);
  const ws = [];
  let tot = 0;
  for(let k = lo; k <= hi; k++){
    const z = (k - center) / sig;
    const w = (Math.exp(-z * z / 2) + .1) * (.5 + r()) * (k === bar.c || k === bar.o ? 1.25 : 1);
    ws.push(w); tot += w;
  }
  const V = b.v > 0 ? b.v : n * 50;
  for(let j = 0; j < n; j++){
    const vol = V * ws[j] / tot, pos = n > 1 ? j / (n - 1) : .5;      // pos: 0 = low, 1 = high
    let s = .5 + dir * strength * .16 + (pos - .5) * dir * .14 + (r() - .5) * .34;
    if(r() < .07) s = r() < .5 ? .1 : .9;
    s = Math.min(.95, Math.max(.05, s));
    bar.rows.set(lo + j, {a: vol * s, b: vol * (1 - s)});
  }
}
