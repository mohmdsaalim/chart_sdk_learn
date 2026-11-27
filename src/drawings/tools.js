// Drawing objects: trend, hline, vline, rect, fib, measure. Source: drawObj().
// A drawing is {id, type, a: {i, p, t}, b?: {i, p, t}} — bar index, price, and the time the index stands for.
import { px, py } from '../core/scale.js';
import { fmtP } from '../core/format.js';

export const TOOLS = ['cursor', 'trend', 'hline', 'vline', 'rect', 'fib', 'measure'];
export const DRAW_TYPES = ['trend', 'hline', 'vline', 'rect', 'fib', 'measure'];

export function drawObj(ch, c, o, sel, chips, preview){
  const S = ch.S, C = ch.C, { pw, mh } = ch.L, dec = S.sym.dec, UP = ch.ST.upCol, DN = ch.ST.dnCol;
  const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
  const col = C.acc, hot = !sel && !preview && o === S.hov;
  c.lineWidth = sel ? 2.2 : hot ? 2.1 : 1.7; c.strokeStyle = col; c.fillStyle = col;
  c.lineJoin = 'round'; c.lineCap = 'round';
  c.font = '11px Inter, system-ui, sans-serif';
  if(o.type === 'trend'){
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  } else if(o.type === 'hline'){
    c.beginPath(); const y = Math.round(y1) + .5; c.moveTo(0, y); c.lineTo(pw, y); c.stroke(); chips.push({p: o.a.p});
  } else if(o.type === 'vline'){
    c.beginPath(); const x = Math.round(x1) + .5; c.moveTo(x, 0); c.lineTo(x, mh); c.stroke();
  } else if(o.type === 'rect'){
    c.globalAlpha = .09; c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)); c.globalAlpha = 1;
    c.strokeRect(Math.min(x1, x2) + .5, Math.min(y1, y2) + .5, Math.abs(x2 - x1), Math.abs(y2 - y1));
  } else if(o.type === 'fib'){
    const lv = [0, .236, .382, .5, .618, .786, 1], xa = Math.min(x1, x2), xb = Math.max(x1, x2);
    const pr = l => o.b.p + (o.a.p - o.b.p) * l;
    for(let k = 0; k < lv.length; k++){
      const y = py(ch, pr(lv[k]));
      if(k < lv.length - 1 && k % 2 === 0){ c.globalAlpha = .045; c.fillRect(xa, Math.min(y, py(ch, pr(lv[k + 1]))), xb - xa, Math.abs(py(ch, pr(lv[k + 1])) - y)); }
      c.globalAlpha = .75; c.beginPath(); c.moveTo(xa, Math.round(y) + .5); c.lineTo(xb, Math.round(y) + .5); c.stroke();
      c.globalAlpha = 1; c.fillStyle = C.mut; c.textAlign = 'left'; c.textBaseline = 'bottom';
      c.fillText(lv[k] + '  ' + fmtP(pr(lv[k]), dec), xa + 6, y - 3); c.fillStyle = col;
    }
    c.globalAlpha = .35; c.setLineDash([2, 4]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
  } else if(o.type === 'measure'){
    const dp = o.b.p - o.a.p, pc = dp / o.a.p * 100, nb = Math.round(o.b.i - o.a.i), mc = dp >= 0 ? UP : DN;
    c.strokeStyle = mc; c.fillStyle = mc;
    c.globalAlpha = .1; c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1)); c.globalAlpha = 1;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    const txt = (dp >= 0 ? '+' : '') + fmtP(dp, dec) + '  (' + (pc >= 0 ? '+' : '') + pc.toFixed(2) + '%)  ·  ' + Math.abs(nb) + ' bars';
    c.font = '500 11px Inter, system-ui, sans-serif';
    const tw = c.measureText(txt).width + 16, tx = (x1 + x2) / 2, ty = dp >= 0 ? Math.min(y1, y2) - 16 : Math.max(y1, y2) + 16;
    c.fillStyle = C.lbl; c.beginPath(); c.roundRect(tx - tw / 2, ty - 10, tw, 20, 4); c.fill();
    c.fillStyle = C.lbltx; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, tx, ty + .5);
  }
  if((sel || preview || hot) && o.b){
    if(hot) c.globalAlpha = .6;
    for(const [x, y] of [[x1, y1], [x2, y2]]){ c.fillStyle = C.panel; c.strokeStyle = o.type === 'measure' ? (o.b.p >= o.a.p ? UP : DN) : col; c.lineWidth = 1.3; c.beginPath(); c.arc(x, y, 4, 0, 6.2832); c.fill(); c.stroke(); }
    c.globalAlpha = 1;
  }
  c.textAlign = 'left';
}
