// Built-in indicators + the script sandbox. Source: recalc(), iname(), idot(), evalScript(), SW.
import { sma, ema, boll, rsi, HLP } from './math.js';

export const IND_KEYS = ['vol', 'sma', 'ema', 'bb', 'rsi'];

/** Default colours for script plots without a valid #rrggbb colour (source: SW). */
export const SW = ['#e9b44c','#6ea8ff','#b393ff','#2fb58a','#e2556a','#f08d49','#4fc3d9','#9aa3b2'];

/** Example scripts from the source's Script panel. */
export const SCRIPT_EXAMPLES = {
  'EMA cross': `const fast = ema(close, 12);
const slow = ema(close, 26);
plot(fast, "EMA 12", "#6ea8ff");
plot(slow, "EMA 26", "#f08d49");`,
  'Donchian 20': `const hi = highest(high, 20), lo = lowest(low, 20);
plot(hi, "Upper 20", "#2fb58a");
plot(lo, "Lower 20", "#e2556a");
plot(hi.map((v, i) => v == null ? null : (v + lo[i]) / 2), "Mid", "#9aa3b2");`,
  'Bands ±2σ': `const mid = sma(close, 30), sd = stdev(close, 30);
plot(mid, "Basis", "#e9b44c");
plot(mid.map((v, i) => v == null ? null : v + 2 * sd[i]), "Upper", "#b393ff");
plot(mid.map((v, i) => v == null ? null : v - 2 * sd[i]), "Lower", "#b393ff");`
};

/** Legend name of a built-in indicator. */
export const iname = (k, cfg) => { const c = cfg[k]; return k === 'vol' ? 'Volume' : k === 'sma' ? `SMA ${c.p}` : k === 'ema' ? `EMA ${c.p}` : k === 'bb' ? `BB ${c.p} · ${c.m}` : `RSI ${c.p}`; };
/** Legend dot of a built-in indicator. */
export const idot = (k, cfg, up, dn) => k === 'vol' ? `linear-gradient(135deg,${up} 50%,${dn} 50%)` : cfg[k].col;

/** All built-in series for the current bars. */
export function computeCache(d, g){
  return {sma: sma(d, g.sma.p), ema: ema(d, g.ema.p), bb: boll(d, g.bb.p, g.bb.m), rsi: rsi(d, g.rsi.p)};
}

/** Run user code against the bars. Returns [{name, col, vals}]; throws on error. */
export function evalScript(src, d){
  const out = [];
  const plot = (vals, name, col) => {
    if(!Array.isArray(vals) || vals.length !== d.length) throw new Error('plot() needs a series with one value per bar');
    out.push({name: String(name || 'Plot ' + (out.length + 1)), col: /^#[0-9a-f]{6}$/i.test(col) ? col : SW[out.length % SW.length], vals});
  };
  new Function('open', 'high', 'low', 'close', 'volume', 'plot', ...Object.keys(HLP), '"use strict";\n' + src)
    (d.map(b => b.o), d.map(b => b.h), d.map(b => b.l), d.map(b => b.c), d.map(b => b.v), plot, ...Object.values(HLP));
  return out;
}

export { sma, ema, boll, rsi, HLP };
