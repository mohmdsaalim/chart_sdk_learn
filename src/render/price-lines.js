// Last-price line + its axis label with the bar countdown (source: draw()), and generic price lines.
// Generic price lines reuse the source's position-line look (dashed line, filled label, coloured axis chip);
// alerts and positions in Phase 2 are built on them.
import { py } from '../core/scale.js';
import { fmtP, countdown } from '../core/format.js';
import { clamp, chip, inkFor, AXW } from '../core/utils.js';
import { lastDash } from '../core/state.js';

const DASH = {dashed: [5, 4], dotted: [1.5, 3], solid: []};

export function drawPriceLines(ch, f, chips){
  const { c } = f, { pw, mh } = ch.L, list = ch.S.priceLines;
  if(!list.length) return;
  c.save();
  for(const pl of list){
    const col = pl.color || ch.C.acc, y = py(ch, pl.price);
    if(pl.axisLabel !== false) chips.push({p: pl.price, bg: col, fg: inkFor(col)});
    if(y < 0 || y > mh) continue;
    const yy = Math.round(y) + .5;
    c.strokeStyle = col; c.lineWidth = pl.lineWidth || 1; c.setLineDash(DASH[pl.style] || DASH.dashed); c.globalAlpha = .9;
    c.beginPath(); c.moveTo(0, yy); c.lineTo(pw, yy); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
    if(pl.label){
      c.font = '500 11px Inter, system-ui, sans-serif';
      const x0 = 14, w = c.measureText(pl.label).width + 16, top = y - 10, ink = inkFor(col);
      c.fillStyle = col; c.beginPath(); c.roundRect(x0, top, w, 20, 3); c.fill();
      c.fillStyle = ink; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(pl.label, x0 + 8, y + .5);
    }
  }
  c.restore();
}

/** Axis chips for drawings and price lines (source: draw() "axis chips"). */
export function drawAxisChips(ch, f, chips){
  const { c } = f, { pw, mh } = ch.L, C = ch.C, dec = ch.S.sym.dec;
  c.font = '500 11px Inter, system-ui, sans-serif';
  for(const q of chips){ const y = py(ch, q.p); if(y > 9 && y < mh - 9) chip(c, fmtP(q.p, dec), pw + 3, y, q.bg || C.acc, q.fg || '#fff'); }
}

export function drawLastLine(ch, f){
  const { c, LB, T, anim, UP, DN } = f, { pw, mh } = ch.L, ST = ch.ST;
  const last = LB, lastUp = last.c >= last.o, lc = lastUp ? UP : DN, ly = py(ch, last.c);
  const lA = anim ? clamp((T - 900) / 400, 0, 1) : 1;
  f.lc = lc; f.ly = ly; f.lA = lA;
  if(ST.lastLine && ly >= 0 && ly <= mh && lA > 0){
    c.globalAlpha = lA; c.strokeStyle = lc; c.lineWidth = 1; c.setLineDash(lastDash(ST));
    c.beginPath(); const yy = Math.round(ly) + .5; c.moveTo(0, yy); c.lineTo(pw, yy); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
  }
}

export function drawLastLabel(ch, f){
  const { c, LB, lc, ly, lA } = f, { pw, mh } = ch.L, ST = ch.ST, S = ch.S, dec = S.sym.dec;
  c.font = '500 11px Inter, system-ui, sans-serif';
  if(ST.lastLabel && ly >= 9 && ly <= mh - 9 && lA > 0){
    c.globalAlpha = lA;
    if(ST.cd){
      c.fillStyle = lc; c.beginPath(); c.roundRect(pw + 3, ly - 15, AXW - 6, 30, 3); c.fill();
      c.fillStyle = inkFor(lc); c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(fmtP(LB.c, dec), pw + AXW / 2, ly - 4.5);
      c.globalAlpha = .8; c.font = '400 10px Inter, system-ui, sans-serif';
      c.fillText(countdown(S.data[S.data.length - 1].t, S.tf), pw + AXW / 2, ly + 8.5);
    } else chip(c, fmtP(LB.c, dec), pw + 3, ly, lc, inkFor(lc));
    c.globalAlpha = 1;
    c.font = '500 11px Inter, system-ui, sans-serif';
  }
}
