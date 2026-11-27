// Footprint chart types: footprint (bid × ask), fpdelta, fpvolume, fpprofile.
// Each bar becomes a column of price rows. Colours come from the chart itself — candle colours from the
// settings, accent / text from the active theme — so every terminal theme gets its own footprint look.
// Narrow bars fall back to plain candles (returns false), so zooming out stays readable.
import { px, py } from '../core/scale.js';
import { clamp, rgba, hex6 } from '../core/utils.js';
import { barRows, stackedZones } from '../orderflow/compute.js';
import { baseTick, footprintBar } from '../orderflow/footprint.js';

/** Narrowest bar (px) that is drawn as a footprint column. */
export const FP_MIN_BAR = 22;
const MULTS = [1, 2, 4, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
const OPT = {ratio: 3, minImb: 0, minFrac: .004, va: .7};
const FONT = 'Inter, system-ui, sans-serif';

const fmtQ = v => {
  const a = Math.abs(v);
  return a >= 1e9 ? (v / 1e9).toFixed(1) + 'B' : a >= 1e6 ? (v / 1e6).toFixed(1) + 'M' : a >= 1e4 ? Math.round(v / 1e3) + 'K'
    : a >= 1e3 ? (v / 1e3).toFixed(1) + 'K' : a >= 10 || a === 0 ? String(Math.round(v)) : v.toFixed(1);
};
const fmtS = v => (v > 0 ? '+' : '') + fmtQ(v);

/** Per-chart footprint cache, rebuilt when the data set or symbol changes. */
function state(ch){
  const S = ch.S, tickSet = +ch.ST.fpTick || 0;
  let st = ch._fp;
  if(!st || st.data !== S.data || st.sym !== S.sym.s || st.tickSet !== tickSet){
    st = ch._fp = {data: S.data, sym: S.sym.s, tickSet, tick: tickSet > 0 ? tickSet : baseTick(S.data), bars: new Map(), mult: 0};
  }
  return st;
}

function fpBar(st, b){
  const sig = b.o + '|' + b.h + '|' + b.l + '|' + b.c + '|' + b.v + '|' + (b.levels ? b.levels.length : 0);
  let e = st.bars.get(b.t);
  if(!e || e.sig !== sig){ e = {sig, bar: footprintBar(b, st.tick)}; st.bars.set(b.t, e); }
  return e.bar;
}

/** Row size (in ticks) so a row is a readable height; sticky inside a band so it does not flicker while scaling. */
function rowMult(ch, st){
  const d = ch.S.data, p = d[d.length - 1].c;
  const unit = Math.abs(py(ch, p) - py(ch, p + st.tick)) || 1e-6;
  const ok = m => unit * m >= 12 && unit * m <= 40;
  if(!st.mult || !ok(st.mult)) st.mult = MULTS.find(m => unit * m >= 15) || MULTS[MULTS.length - 1];
  return {mult: st.mult, rowPx: unit * st.mult};
}

/**
 * Footprint figures for bar `i` at `price`, with the row size currently on screen (for the hover card).
 * @returns {{R, row, step, bar, tick}|null}  row is null when the price is outside the bar's rows
 */
export function footprintAt(ch, i, price){
  const d = ch.S.data, b = d[i];
  if(!b || ch.S.view.barW < FP_MIN_BAR) return null;
  const st = state(ch);
  if(!st.mult) rowMult(ch, st);
  const step = st.tick * st.mult, fb = fpBar(st, b), R = barRows(fb, st.mult, OPT);
  const row = price == null ? null : R.byR.get(Math.floor(price / step)) || null;
  return {R, row, step, bar: fb, tick: st.tick, ratio: OPT.ratio};
}

export function drawFootprint(ch, f){
  const bw = ch.S.view.barW;
  if(bw < FP_MIN_BAR) return false;
  const {c, a, b, d, prog, anim, bgFill} = f, {pw, mh} = ch.L, C = ch.C, M = ch.M, type = ch.S.type;
  const st = state(ch), {mult, rowPx} = rowMult(ch, st), step = st.tick * mult;
  const UP = hex6(f.UP), DN = hex6(f.DN), ACC = hex6(C.acc), TXT = hex6(C.txt), MUT = hex6(C.mut || C.txt);
  const Y = r => Math.round(py(ch, r * step));            // bottom edge of row r; top edge is Y(r + 1)
  const gapR = rowPx > 6 ? 1 : 0;
  const fs = clamp(rowPx * .64, 8.5, 12);
  const heat = x => .07 + .5 * Math.pow(clamp(x, 0, 1), .8);

  /* stacked imbalances: 3+ imbalanced rows in a row, extended right until a later bar trades through */
  const a0 = Math.max(0, a - 80), fps = [];
  for(let i = a0; i <= b; i++) fps.push(fpBar(st, d[i]));
  for(const z of stackedZones(fps, mult, OPT)){
    const zi = z.i + a0, end = z.end >= 0 ? z.end + a0 : -1;
    if(end >= 0 && end < a) continue;
    const x0 = px(ch, zi) + bw / 2, x1 = end >= 0 ? px(ch, end) : pw;
    if(x1 <= x0 || x0 > pw) continue;
    const yT = Y(z.hi + 1), yB = Y(z.lo), col = z.buy ? UP : DN;
    const gr = c.createLinearGradient(x0, 0, x1, 0);
    gr.addColorStop(0, rgba(col, .16)); gr.addColorStop(1, rgba(col, end >= 0 ? .03 : .07));
    c.fillStyle = gr; c.fillRect(x0, yT, x1 - x0, yB - yT);
    c.fillStyle = rgba(col, .5);
    c.fillRect(x0, yT, x1 - x0, 1); c.fillRect(x0, yB - 1, x1 - x0, 1); c.fillRect(x0, yT, 2, yB - yT);
  }

  for(let i = a; i <= b; i++){
    const p = prog(i); if(p <= 0) continue;
    if(anim) c.globalAlpha = Math.min(1, p * 1.6);
    const bar = d[i], fb = fpBar(st, bar), R = barRows(fb, mult, OPT);
    const up = bar.c >= bar.o, col = up ? UP : DN;
    const gap = clamp(bw * .1, 2, 12), sx = px(ch, i) - bw / 2 + gap / 2, cw = bw - gap;
    const stripW = clamp(cw * .06, 2, 5), cx = Math.round(sx + stripW + 3), cW = Math.round(sx + cw) - cx, half = cW / 2;
    const text = rowPx >= 10 && (type === 'footprint' ? cW >= 58 : cW >= 30);

    // candle strip at the real OHLC prices
    const xs = Math.round(sx + stripW / 2);
    c.fillStyle = rgba(col, .85);
    c.fillRect(xs, Math.round(py(ch, bar.h)), 1, Math.max(1, Math.round(py(ch, bar.l) - py(ch, bar.h))));
    c.fillStyle = col;
    const bt = Math.round(py(ch, Math.max(bar.o, bar.c))), bb = Math.round(py(ch, Math.min(bar.o, bar.c)));
    c.fillRect(Math.round(sx), bt, Math.max(1, Math.round(stripW)), Math.max(1, bb - bt));

    c.font = '500 ' + fs + 'px ' + FONT; c.textBaseline = 'middle';
    for(const o of R.rows){
      const top = Y(o.r + 1), bot = Y(o.r);
      if(bot < 0 || top > mh) continue;
      const hh = Math.max(1, bot - top - gapR), ym = top + (bot - top) / 2 + .5;
      const inVA = o.r <= R.vah && o.r >= R.val;
      if(inVA){ c.fillStyle = rgba(TXT, .035); c.fillRect(cx, top, cW, hh); }

      if(type === 'footprint'){
        c.fillStyle = rgba(DN, heat(o.b / R.max)); c.fillRect(cx, top, half - .5, hh);
        c.fillStyle = rgba(UP, heat(o.a / R.max)); c.fillRect(cx + half + .5, top, half - .5, hh);
        if(text){
          c.font = (o.bi ? '700 ' : '500 ') + fs + 'px ' + FONT; c.textAlign = 'right';
          c.fillStyle = o.b ? rgba(TXT, o.bi ? 1 : .82) : rgba(TXT, .3);
          c.fillText(fmtQ(o.b), cx + half - 5, ym);
          c.font = (o.ai ? '700 ' : '500 ') + fs + 'px ' + FONT; c.textAlign = 'left';
          c.fillStyle = o.a ? rgba(TXT, o.ai ? 1 : .82) : rgba(TXT, .3);
          c.fillText(fmtQ(o.a), cx + half + 5, ym);
        }
      } else if(type === 'fpdelta'){
        c.fillStyle = rgba(o.d >= 0 ? UP : DN, heat(Math.abs(o.d) / R.maxD)); c.fillRect(cx, top, cW, hh);
        if(text){ c.textAlign = 'center'; c.fillStyle = rgba(TXT, o.d ? .9 : .3); c.fillText(fmtS(o.d), cx + half, ym); }
      } else if(type === 'fpvolume'){
        c.fillStyle = rgba(ACC, heat(o.v / R.max) * .85); c.fillRect(cx, top, cW, hh);
        if(text){ c.textAlign = 'center'; c.fillStyle = rgba(TXT, o.v ? .9 : .3); c.fillText(fmtQ(o.v), cx + half, ym); }
      } else {                                                   // fpprofile
        const bl = o.b / R.max * cW, al = o.a / R.max * cW;
        c.fillStyle = rgba(DN, inVA ? .72 : .38); c.fillRect(cx, top, bl, hh);
        c.fillStyle = rgba(UP, inVA ? .72 : .38); c.fillRect(cx + bl, top, al, hh);
        if(text && o.v){
          const t = fmtQ(o.v), end = cx + bl + al;
          c.fillStyle = rgba(TXT, .85);
          if(end + c.measureText(t).width + 6 < cx + cW){ c.textAlign = 'left'; c.fillText(t, end + 4, ym); }
          else { c.textAlign = 'right'; c.fillStyle = bgFill || '#000'; c.fillText(t, end - 4, ym); }
        }
      }
      if(o.ai){ c.fillStyle = UP; c.fillRect(cx + cW - 2, top, 2, hh); }
      if(o.bi){ c.fillStyle = DN; c.fillRect(cx, top, 2, hh); }
    }

    // open → close outline, point of control
    const oT = Y(Math.max(R.o, R.c) + 1), oB = Y(Math.min(R.o, R.c));
    c.strokeStyle = rgba(col, .45); c.lineWidth = 1;
    c.strokeRect(cx - .5, oT - .5, cW + 1, oB - oT);
    const pT = Y(R.poc + 1), pB = Y(R.poc);
    c.strokeStyle = ACC; c.lineWidth = 1.3;
    c.strokeRect(cx + .65, pT + .65, cW - 1.3, Math.max(1, pB - pT - gapR - 1.3));

    // hovered cell
    if(M.in && M.x >= cx && M.x <= cx + cW && M.y < mh){
      const r = R.byR.get(Math.floor(ch.R.inv(ch.R.mx - M.y / mh * (ch.R.mx - ch.R.mn)) / step));
      if(r){ const t = Y(r.r + 1); c.strokeStyle = rgba(TXT, .75); c.lineWidth = 1; c.strokeRect(cx + .5, t + .5, cW - 1, Y(r.r) - t - gapR - 1); }
    }

    // bar totals under the column
    const yS = Y(R.l) + 6;
    if(bw >= 46 && yS + 22 < mh){
      c.textAlign = 'center'; c.font = '500 ' + Math.min(10.5, fs) + 'px ' + FONT;
      c.fillStyle = rgba(MUT, .9); c.fillText(fmtQ(fb.v), cx + half, yS + 3);
      c.fillStyle = fb.d >= 0 ? UP : DN; c.fillText(fmtS(fb.d), cx + half, yS + 16);
    }
    if(anim) c.globalAlpha = 1;
  }
  c.textAlign = 'left';
  return true;
}
