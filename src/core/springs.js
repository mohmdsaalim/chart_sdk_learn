// Live smoothing: critically damped springs, so every tick glides instead of jumping.
// Source: SP / FR / sm() / stepSprings(). One Springs object per chart.

export class Springs {
  constructor(reduce = false){
    this.map = new Map();
    this.fr = 0;                                   // draw counter — a spring skipped for a frame is stale and snaps
    this.reduce = reduce;
  }
  /** Ease towards `target`; returns the current value. */
  sm(key, target, k = 45){
    const s = this.map.get(key);
    if(this.reduce || !s || this.fr - s.f > 1 || !isFinite(s.x)){ this.map.set(key, {x: target, v: 0, t: target, k, f: this.fr}); return target; }
    s.t = target; s.k = k; s.f = this.fr; return s.x;
  }
  /** Pin a spring at a value (no motion). */
  pin(key, x, k){ this.map.set(key, {x, v: 0, t: x, k, f: this.fr}); }
  delete(key){ this.map.delete(key); }
  clear(){ this.map.clear(); }
  /** Advance all springs by dt seconds. Returns true while any is still moving. */
  step(dt){
    let busy = false;
    const n = Math.ceil(dt * 240), h = dt / n;
    for(const s of this.map.values()){
      if(s.x === s.t && s.v === 0) continue;
      const dmp = 2 * Math.sqrt(s.k);
      for(let i = 0; i < n; i++){ s.v += (s.k * (s.t - s.x) - dmp * s.v) * h; s.x += s.v * h; }
      const eps = (Math.abs(s.t) + 1e-6) * 2e-7;
      if(Math.abs(s.t - s.x) < eps && Math.abs(s.v) < eps * 20){ s.x = s.t; s.v = 0; } else busy = true;
    }
    return busy;
  }
}
