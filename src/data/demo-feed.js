// Seeded random OHLCV generator + simulated live ticks, copied from chart (1).html (gen, liveTick).
// Same symbol + timeframe → same bars as the source, so the SDK can be compared side by side.
import { hash, rng, gauss } from '../core/utils.js';

/**
 * @param {{s:string, p:number, vol:number, v:number}} sym
 * @param {number} ms bar size in milliseconds
 * @returns {{t:number,o:number,h:number,l:number,c:number,v:number}[]}
 */
export function generateBars(sym, ms){
  const n = ms >= 6048e5 ? 320 : 900;
  const r = rng(hash(sym.s + ms));
  const sig = sym.vol * Math.sqrt(ms / 864e5);
  const end = Math.floor(Date.now() / ms) * ms;
  const out = [];
  let price = 100, g = 1, tr = 0;
  for(let i = 0; i < n; i++){
    g = .93 * g + .07 * (.4 + r() * 1.6);
    tr = .97 * tr + .03 * gauss(r) * sig * .9;
    const ret = tr + sig * g * gauss(r);
    const o = price, c = o * Math.exp(ret), w = sig * g;
    const h = Math.max(o, c) * (1 + Math.abs(gauss(r)) * w * .4);
    const l = Math.min(o, c) * (1 - Math.abs(gauss(r)) * w * .4);
    const v = sym.v * (.5 + r()) * (1 + Math.abs(ret) / sig * .7);
    out.push({t: end - (n - 1 - i) * ms, o, h, l, c, v});
    price = c;
  }
  const k = sym.p / out[n - 1].c;
  for(const b of out){ b.o *= k; b.h *= k; b.l *= k; b.c *= k; }
  return out;
}

// Symbols from outside SYMBOLS still work: sensible volatility / volume / price defaults.
const fill = sym => Object.assign({vol: .02, v: 1000, p: 100}, sym);

/**
 * Demo datafeed: generated history + simulated live prints (source: liveTick).
 * @param {{interval?: number}} [opts] ms between ticks (source: 700)
 */
export class DemoFeed {
  constructor({interval = 700} = {}){
    this.interval = interval;
    this._last = new Map();                        // symbol+tf → the latest bar handed out
  }
  getBars(sym, ms){
    const bars = generateBars(fill(sym), ms);
    this._last.set(sym.s + '|' + ms, {...bars[bars.length - 1]});
    return Promise.resolve(bars);
  }
  subscribe(sym, ms, onTick){
    const s = fill(sym), key = s.s + '|' + ms;
    let b = this._last.get(key);
    if(!b){ const g = generateBars(s, ms); b = {...g[g.length - 1]}; }
    let tv = 1;
    const tick = () => {
      const now = Date.now(), r = Math.random;
      while(now >= b.t + ms){                      // one bar per elapsed period, so time spacing stays exact
        b = {t: b.t + ms, o: b.c, h: b.c, l: b.c, c: b.c, v: 0};
        onTick({...b});
      }
      const g = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
      // realistic prints: mostly small steps, activity that ebbs and flows, the odd bigger trade
      tv = tv * .92 + .08 * (.4 + r() * 1.6);
      let mv = g * s.vol * .0055 * tv;
      if(r() < .06) mv *= 3.5;
      b.c = Math.max(b.c * Math.exp(mv), 1e-6);
      b.h = Math.max(b.h, b.c); b.l = Math.min(b.l, b.c); b.v += s.v * r() * .01;
      this._last.set(key, {...b});
      onTick({...b});
    };
    const id = setInterval(tick, this.interval);
    return () => clearInterval(id);
  }
}
