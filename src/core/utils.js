// Small pure helpers, copied from chart (1).html.

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const pad = n => String(n).padStart(2, '0');

/** Price-axis width and time-axis height, in CSS pixels (source: AXW, AXH). */
export const AXW = 76, AXH = 24;

export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function hash(str){ let h = 2166136261; for(let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; }
export function rng(a){ return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function gauss(r){ let u = 0; while(!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * r()); }

export const easeBack = p => { const c1 = 1.05, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
export const easeOut = p => 1 - Math.pow(1 - p, 3);

export const dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);
export function segDist(x, y, x1, y1, x2, y2){
  const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
  let t = l ? ((x - x1) * dx + (y - y1) * dy) / l : 0; t = clamp(t, 0, 1);
  return dist(x, y, x1 + t * dx, y1 + t * dy);
}

export const rgba = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };

let hexCv = null;
/** Any CSS colour → #rrggbb (source: hex6). */
export function hex6(col){
  hexCv ||= document.createElement('canvas').getContext('2d');
  hexCv.fillStyle = '#000'; hexCv.fillStyle = col; const v = hexCv.fillStyle;
  if(v[0] === '#') return v;
  return '#' + v.match(/[\d.]+/g).slice(0, 3).map(n => (+n | 0).toString(16).padStart(2, '0')).join('');
}

const inkMemo = new Map();
/** White text on dark fills, near-black on light ones. */
export const inkFor = col => {
  let v = inkMemo.get(col); if(v) return v;
  const h = hex6(col), r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16);
  v = (.299 * r + .587 * g + .114 * b) / 255 > .62 ? '#16171b' : '#fff'; inkMemo.set(col, v); return v;
};

/** Rounded label on an axis (source: chip). */
export function chip(c, text, x, y, bg, fg, w = AXW - 6, h = 18){
  c.fillStyle = bg; c.beginPath(); c.roundRect(x, y - h / 2, w, h, 3); c.fill();
  c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x + w / 2, y + .5);
}
