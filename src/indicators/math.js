// Indicator maths, copied from chart (1).html.
// Bar-based studies (sma, ema, boll, rsi) take [{c}] bars; HLP takes plain number arrays (the Script helpers).

export function sma(d, p){ const o = new Array(d.length).fill(null); let s = 0; for(let i = 0; i < d.length; i++){ s += d[i].c; if(i >= p) s -= d[i - p].c; if(i >= p - 1) o[i] = s / p; } return o; }
export function ema(d, p){ const o = new Array(d.length).fill(null); const k = 2 / (p + 1); let e = null; for(let i = 0; i < d.length; i++){ e = e == null ? d[i].c : d[i].c * k + e * (1 - k); if(i >= p - 1) o[i] = e; } return o; }
export function boll(d, p, m){
  const U = [], M = [], Lw = [];
  for(let i = 0; i < d.length; i++){
    if(i < p - 1){ U.push(null); M.push(null); Lw.push(null); continue; }
    let s = 0; for(let j = i - p + 1; j <= i; j++) s += d[j].c; const mu = s / p;
    let q = 0; for(let j = i - p + 1; j <= i; j++) q += (d[j].c - mu) ** 2; const sd = Math.sqrt(q / p);
    U.push(mu + m * sd); M.push(mu); Lw.push(mu - m * sd);
  }
  return {U, M, L: Lw};
}
export function rsi(d, p){
  const o = new Array(d.length).fill(null); let ag = 0, al = 0;
  for(let i = 1; i < d.length; i++){
    const ch = d[i].c - d[i - 1].c, g = Math.max(ch, 0), l = Math.max(-ch, 0);
    if(i <= p){ ag += g / p; al += l / p; } else { ag = (ag * (p - 1) + g) / p; al = (al * (p - 1) + l) / p; }
    if(i >= p) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
  }
  return o;
}

/** Script helpers: sma, ema, rsi, highest, lowest, stdev over number arrays. */
export const HLP = {
  sma(a, n){ n = Math.max(1, n | 0); const o = Array(a.length).fill(null); let s = 0; for(let i = 0; i < a.length; i++){ s += a[i]; if(i >= n) s -= a[i - n]; if(i >= n - 1) o[i] = s / n; } return o; },
  ema(a, n){ n = Math.max(1, n | 0); const o = Array(a.length).fill(null), k = 2 / (n + 1); let e = null; for(let i = 0; i < a.length; i++){ e = e == null ? a[i] : a[i] * k + e * (1 - k); if(i >= n - 1) o[i] = e; } return o; },
  rsi(a, n){ n = Math.max(1, n | 0); const o = Array(a.length).fill(null); let ag = 0, al = 0; for(let i = 1; i < a.length; i++){ const ch = a[i] - a[i - 1], g = Math.max(ch, 0), l = Math.max(-ch, 0); if(i <= n){ ag += g / n; al += l / n; } else { ag = (ag * (n - 1) + g) / n; al = (al * (n - 1) + l) / n; } if(i >= n) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al); } return o; },
  highest(a, n){ n = Math.max(1, n | 0); return a.map((_, i) => { if(i < n - 1) return null; let m = -Infinity; for(let j = i - n + 1; j <= i; j++) if(a[j] > m) m = a[j]; return m; }); },
  lowest(a, n){ n = Math.max(1, n | 0); return a.map((_, i) => { if(i < n - 1) return null; let m = Infinity; for(let j = i - n + 1; j <= i; j++) if(a[j] < m) m = a[j]; return m; }); },
  stdev(a, n){ n = Math.max(1, n | 0); return a.map((_, i) => { if(i < n - 1) return null; let s = 0; for(let j = i - n + 1; j <= i; j++) s += a[j]; const mu = s / n; let q = 0; for(let j = i - n + 1; j <= i; j++) q += (a[j] - mu) ** 2; return Math.sqrt(q / n); }); }
};
