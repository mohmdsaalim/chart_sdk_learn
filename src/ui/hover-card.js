// Hover card: a trader's read-out of the candle (and footprint cell) under the pointer.
// Shows price action, candle anatomy, volume / volatility context, momentum, patterns and — on the
// footprint types — the order flow of the row and bar. Styled only with the theme's CSS variables
// (--tipbg, --txt, --mut, --acc, --up, --dn …), so it follows every theme and template.
import { px, py } from '../core/scale.js';
import { fmtP, fmtV, fmtFull } from '../core/format.js';
import { clamp, AXW } from '../core/utils.js';
import { rsi, sma } from '../indicators/math.js';
import { isFootprint } from '../orderflow/footprint.js';
import { footprintAt } from '../render/footprint.js';

const pct = (v, d = 2) => (v > 0 ? '+' : '') + v.toFixed(d) + '%';
const cls = v => v > 0 ? 'hc-u' : v < 0 ? 'hc-d' : '';
const row = (l, v, c = '') => `<div class="hc-r"><span>${l}</span><b class="${c}">${v}</b></div>`;
const sec = t => `<div class="hc-s">${t}</div>`;

/** Rolling studies for the whole data set, cached until the data (or the live bar) changes. */
function studies(ch){
  const d = ch.S.data, n = d.length, last = d[n - 1];
  const key = n + '|' + last.t + '|' + last.c + '|' + last.h + '|' + last.l + '|' + last.v;
  const c = ch._hcStudies;
  if(c && c.data === d && c.key === key) return c;
  const atr = new Array(n).fill(null), vavg = new Array(n).fill(null);
  let a = 0, vs = 0;
  for(let i = 0; i < n; i++){
    const b = d[i], p = d[i - 1];
    const tr = p ? Math.max(b.h - b.l, Math.abs(b.h - p.c), Math.abs(b.l - p.c)) : b.h - b.l;
    if(i < 14){ a += tr / 14; if(i === 13) atr[i] = a; } else { a = (a * 13 + tr) / 14; atr[i] = a; }
    vs += b.v; if(i >= 20) vs -= d[i - 20].v;
    if(i >= 19) vavg[i] = vs / 20;
  }
  return ch._hcStudies = {data: d, key, atr, vavg, rsi: rsi(d, 14), sma: sma(d, 20)};
}

/** Candlestick patterns and range breaks at bar i: [label, 'u' | 'd' | ''] */
function patterns(d, i){
  const b = d[i], p = d[i - 1], rg = b.h - b.l || 1e-12, body = Math.abs(b.c - b.o), up = b.c >= b.o;
  const uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l, out = [];
  if(p){
    const pb = Math.abs(p.c - p.o), pUp = p.c >= p.o;
    if(up && !pUp && b.c >= p.o && b.o <= p.c && body > pb) out.push(['Bullish engulfing', 'u']);
    else if(!up && pUp && b.o >= p.c && b.c <= p.o && body > pb) out.push(['Bearish engulfing', 'd']);
    else if(b.h <= p.h && b.l >= p.l) out.push(['Inside bar', '']);
    else if(b.h > p.h && b.l < p.l) out.push(['Outside bar', '']);
  }
  if(body <= rg * .1) out.push(['Doji', '']);
  else if(body >= rg * .85) out.push([up ? 'Bullish marubozu' : 'Bearish marubozu', up ? 'u' : 'd']);
  else if(lw >= body * 2 && uw <= rg * .25) out.push(['Hammer', 'u']);
  else if(uw >= body * 2 && lw <= rg * .25) out.push(['Shooting star', 'd']);
  if(i >= 20){
    let hh = -Infinity, ll = Infinity;
    for(let j = i - 20; j < i; j++){ if(d[j].h > hh) hh = d[j].h; if(d[j].l < ll) ll = d[j].l; }
    if(b.h > hh) out.push(['20-bar high', 'u']);
    if(b.l < ll) out.push(['20-bar low', 'd']);
  }
  return out.slice(0, 3);
}

function streak(d, i){
  const up = d[i].c >= d[i].o;
  let k = 0;
  while(i - k >= 0 && (d[i - k].c >= d[i - k].o) === up) k++;
  return {up, k};
}

const ord = n => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');

/** The card's HTML for bar i (and the footprint row at `price`). */
function render(ch, i, price){
  const S = ch.S, d = S.data, b = d[i], p = d[i - 1], dec = S.sym.dec, st = studies(ch);
  const P = v => fmtP(v, dec);
  const chg = p ? b.c - p.c : b.c - b.o, chgP = chg / (p ? p.c : b.o) * 100;
  const rg = b.h - b.l, body = Math.abs(b.c - b.o), uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l;
  const share = x => rg ? x / rg * 100 : 0;
  const clv = rg ? (b.c - b.l) / rg : .5;
  const relV = i > 0 && st.vavg[i - 1] ? b.v / st.vavg[i - 1] : null;
  const atr = st.atr[i], rv = st.rsi[i], sm = st.sma[i], gap = p ? b.o - p.c : 0;
  const up = b.c >= b.o, pats = patterns(d, i), sk = streak(d, i);
  const read = [];

  let h = `<div class="hc-h"><span class="hc-t">${fmtFull(b.t, S.tf, ch.ST)}</span><span class="hc-chg ${cls(chg)}">${pct(chgP)}</span></div>`;
  h += `<div class="hc-sub">${S.sym.s} · ${chg >= 0 ? '+' : ''}${P(chg)} vs prev close</div>`;
  if(pats.length) h += `<div class="hc-tags">${pats.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join('')}</div>`;
  h += `<div class="hc-ohlc">${[['Open', b.o], ['High', b.h], ['Low', b.l], ['Close', b.c]].map(([l, v]) => `<div><span>${l}</span><b>${P(v)}</b></div>`).join('')}</div>`;

  // anatomy
  h += sec('Candle');
  h += row('Range', P(rg) + ` <em>${(rg / b.l * 100).toFixed(2)}%</em>`);
  h += `<div class="hc-bar" title="lower wick · body · upper wick"><i style="width:${share(lw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i><i style="width:${share(body)}%;background:var(${up ? '--up' : '--dn'})"></i><i style="width:${share(uw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i></div>`;
  h += `<div class="hc-leg"><span>Wick ${share(lw).toFixed(0)}%</span><span>Body ${share(body).toFixed(0)}%</span><span>Wick ${share(uw).toFixed(0)}%</span></div>`;
  h += row('Close in range', (clv * 100).toFixed(0) + '%', clv >= .7 ? 'hc-u' : clv <= .3 ? 'hc-d' : '');
  h += `<div class="hc-trk"><i style="left:${clv * 100}%"></i></div>`;
  if(p && Math.abs(gap) > rg * .02) h += row('Gap', (gap > 0 ? '+' : '') + P(gap), cls(gap));

  // volume + volatility
  h += sec('Volume & volatility');
  h += row('Volume', fmtV(b.v) + (relV ? ` <em class="${relV >= 1.5 ? 'hc-a' : ''}">${relV.toFixed(2)}× avg</em>` : ''));
  if(atr) h += row('ATR 14', P(atr) + ` <em class="${rg / atr >= 1.5 ? 'hc-a' : ''}">range ${(rg / atr).toFixed(2)}×</em>`);

  // momentum + trend
  h += sec('Context');
  if(rv != null){
    h += row('RSI 14', rv.toFixed(1), rv >= 70 ? 'hc-d' : rv <= 30 ? 'hc-u' : '');
    h += `<div class="hc-trk rsi"><em style="left:0;width:30%"></em><em style="left:70%;width:30%"></em><i style="left:${clamp(rv, 0, 100)}%"></i></div>`;
  }
  if(sm != null){ const dv = (b.c - sm) / sm * 100; h += row('vs SMA 20', pct(dv), cls(dv)); }
  h += row('Streak', `${ord(sk.k)} ${sk.up ? 'green' : 'red'} in a row`, sk.k >= 3 ? (sk.up ? 'hc-u' : 'hc-d') : '');

  // order flow (footprint types)
  if(isFootprint(S.type)){
    const F = footprintAt(ch, i, price);
    if(F){
      const {R, row: o, step, bar: fb} = F, fdp = fb.v ? fb.d / fb.v * 100 : 0;
      if(o){
        const tot = o.a + o.b || 1;
        h += sec(`Row ${P(o.r * step)} – ${P((o.r + 1) * step)}`);
        h += row('Ask (buyers)', fmtV(o.a), 'hc-u') + row('Bid (sellers)', fmtV(o.b), 'hc-d');
        h += `<div class="hc-bar"><i style="width:${o.b / tot * 100}%;background:var(--dn)"></i><i style="width:${o.a / tot * 100}%;background:var(--up)"></i></div>`;
        h += row('Delta', (o.d > 0 ? '+' : '') + fmtV(o.d) + ` <em>${(o.a / tot * 100).toFixed(0)}% buy</em>`, cls(o.d));
        const tags = [];
        if(o.r === R.poc) tags.push(['POC', 'a']);
        else if(o.r <= R.vah && o.r >= R.val) tags.push(['Value area', '']);
        if(o.ai) tags.push([`Buy imbalance ${F.ratio}:1`, 'u']);
        if(o.bi) tags.push([`Sell imbalance ${F.ratio}:1`, 'd']);
        if(tags.length) h += `<div class="hc-tags">${tags.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join('')}</div>`;
      }
      h += sec('Bar order flow');
      h += row('Delta', (fb.d > 0 ? '+' : '') + fmtV(fb.d) + ` <em>${pct(fdp, 1)}</em>`, cls(fb.d));
      h += row('POC', P(R.poc * step + step / 2), 'hc-a');
      h += row('Value area', P(R.val * step) + ' – ' + P((R.vah + 1) * step));
      h += row('Imbalances', `<span class="hc-u">${R.imbA} buy</span> · <span class="hc-d">${R.imbB} sell</span>`);
      if(up && fb.d < 0) read.push(['d', 'Absorption: price rose on net selling']);
      if(!up && fb.d > 0) read.push(['u', 'Absorption: price fell on net buying']);
      if(R.imbA >= 3 && R.imbA > R.imbB * 2) read.push(['u', 'Aggressive buyers dominated the bar']);
      if(R.imbB >= 3 && R.imbB > R.imbA * 2) read.push(['d', 'Aggressive sellers dominated the bar']);
    }
  }

  // the read: a few plain-language takeaways
  if(clv >= .8) read.push(['u', 'Closed near the high — buyers in control']);
  else if(clv <= .2) read.push(['d', 'Closed near the low — sellers in control']);
  if(relV != null && relV >= 1.5) read.push(['a', `High participation: ${relV.toFixed(1)}× average volume`]);
  else if(relV != null && relV <= .6) read.push(['', 'Light volume — weak conviction']);
  if(atr && rg / atr >= 1.5) read.push(['a', `Wide-range bar (${(rg / atr).toFixed(1)}× ATR)`]);
  else if(atr && rg / atr <= .5) read.push(['', 'Narrow range — volatility compression']);
  if(rv != null && rv >= 70) read.push(['d', 'RSI overbought']);
  else if(rv != null && rv <= 30) read.push(['u', 'RSI oversold']);
  if(read.length) h += sec('Read') + `<div class="hc-read">${read.slice(0, 4).map(([c, t]) => `<div class="${c}">${t}</div>`).join('')}</div>`;
  return h;
}

export function createHoverCard(ch){
  const el = ch.doc.createElement('div');
  el.className = 'hc';
  el.setAttribute('role', 'tooltip');
  ch.root.appendChild(el);
  let key = '', shown = false;

  const hide = () => { if(shown){ el.classList.remove('show'); shown = false; } key = ''; };

  function update(hit){
    const S = ch.S, M = ch.M, L = ch.L;
    if(!hit || !ch.ST.hoverCard || S.drag || S.creating || S.tool !== 'cursor' || S.hov || !hit.bar || hit.price == null) return hide();
    const i = hit.index, b = S.data[i];
    if(!b) return hide();
    // only over the candle itself (its slot, between high and low), so the card never gets in the way
    const fp = isFootprint(S.type), x = px(ch, i), half = Math.max(S.view.barW / 2, 5), tol = fp ? 10 : 6;
    if(Math.abs(M.x - x) > half || M.y < py(ch, b.h) - tol || M.y > py(ch, b.l) + tol) return hide();
    const rowK = fp && ch._fp ? Math.floor(hit.price / (ch._fp.tick * (ch._fp.mult || 1))) : '';
    const k = i + '|' + S.type + '|' + rowK + '|' + b.o + b.h + b.l + b.c + b.v + '|' + ch.root.dataset.theme + (ch.ST.ui || '');
    if(k !== key){ key = k; el.innerHTML = render(ch, i, hit.price); }
    // place beside the candle, flipping to stay inside the plot
    const w = el.offsetWidth, hh = el.offsetHeight, plotR = L.W - AXW;
    let left = x + half + 14;
    if(left + w > plotR - 6) left = x - half - 14 - w;
    if(left < 6) left = clamp(M.x + 16, 6, plotR - w - 6);
    const top = clamp(M.y - hh / 2, 6, Math.max(6, L.H - hh - 30));
    el.style.transform = '';
    el.style.left = Math.round(left) + 'px'; el.style.top = Math.round(top) + 'px';
    if(!shown){ el.classList.add('show'); shown = true; }
  }

  ch.on('crosshair', update);
  ch.on('rangechange', () => { if(shown) update(ch._hit && ch._hit()); });
  ch.on('tick', () => { if(shown){ key = ''; update(ch._hit && ch._hit()); } });
  return {el, hide, update};
}
