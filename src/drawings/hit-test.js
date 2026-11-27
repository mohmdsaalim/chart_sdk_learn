// Hit testing, anchors and magnet snap for drawings. Source: near(), hitTest(), dataAt(), anc().
import { px, py, priceAt } from '../core/scale.js';
import { dist, segDist } from '../core/utils.js';

/** Drawings of the current symbol (source: cur()). */
export const cur = ch => (ch.S.drawings[ch.S.sym.s] ||= []);

/** Bar index + price + the time it stands for. */
export const anc = (ch, i, p) => ({i, p, t: ch.S.data[0].t + i * ch.S.tf});

export function near(ch, o, x, y){
  const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
  switch(o.type){
    case 'trend': return segDist(x, y, x1, y1, x2, y2) < 7;
    case 'hline': return Math.abs(y - y1) < 6;
    case 'vline': return Math.abs(x - x1) < 6;
    case 'rect': case 'measure': return x >= Math.min(x1, x2) - 4 && x <= Math.max(x1, x2) + 4 && y >= Math.min(y1, y2) - 4 && y <= Math.max(y1, y2) + 4;
    case 'fib': return x >= Math.min(x1, x2) - 6 && x <= Math.max(x1, x2) + 6 && y >= Math.min(y1, y2) - 6 && y <= Math.max(y1, y2) + 6;
  }
  return false;
}

/** {d: drawing, h: 'a' | 'b' | null} under (x, y), or null. Handles of the selected drawing win. */
export function hitTest(ch, x, y){
  const S = ch.S;
  if(S.hide) return null;
  const s = S.sel;
  if(s && s.b){
    if(dist(px(ch, s.a.i), py(ch, s.a.p), x, y) < 9) return {d: s, h: 'a'};
    if(dist(px(ch, s.b.i), py(ch, s.b.p), x, y) < 9) return {d: s, h: 'b'};
  }
  const list = cur(ch);
  for(let k = list.length - 1; k >= 0; k--) if(near(ch, list[k], x, y)) return {d: list[k], h: null};
  return null;
}

/** Anchor under (x, y). snap → whole bar index, and with the magnet the nearest O/H/L/C within 24px. */
export function dataAt(ch, x, y, snap){
  const S = ch.S;
  let i = x / S.view.barW + S.view.start - .5, p = priceAt(ch, Math.min(y, ch.L.mh));
  if(snap){
    i = Math.round(i);
    if(S.magnet){
      const bar = S.data[i];
      if(bar){ let best = null, bd = 24; for(const k of ['o', 'h', 'l', 'c']){ const dd = Math.abs(py(ch, bar[k]) - y); if(dd < bd){ bd = dd; best = bar[k]; } } if(best != null) p = best; }
    }
  }
  return anc(ch, i, p);
}

/** Drawings are anchored to time, so they land on the same moment after new data / another timeframe. */
export function reanchor(ch){
  const S = ch.S; if(!S.data.length) return;
  for(const list of Object.values(S.drawings)) for(const o of list) for(const q of [o.a, o.b]) if(q && q.t != null) q.i = (q.t - S.data[0].t) / S.tf;
}
