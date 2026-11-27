// Start-up loading screen for the terminal: a plain black page with a small candlestick animation in the centre
// (black candles, white outlines). The candles rise in one after another with a soft spring, a glowing trend line
// draws through their closes, and the line's head pulses. Loops while the loader is up. Hand-written, not generated.

const CSS = `
.csdk-loader{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;
  align-items:center;justify-content:center;opacity:1;
  transition:opacity .5s cubic-bezier(.4,0,.2,1),visibility 0s linear .5s}
.csdk-loader.out{opacity:0;visibility:hidden;pointer-events:none}
.csdk-loader canvas{display:block;width:160px;height:124px;transition:transform .55s cubic-bezier(.4,0,.2,1)}
.csdk-loader.out canvas{transform:scale(1.08)}
`;

// a rising market with pullbacks: [open, close, high, low] on a 0–10 scale
const BARS = [
  [3.0, 2.0, 3.5, 1.3], [2.0, 3.4, 3.9, 1.6], [3.4, 2.8, 4.0, 2.3], [2.8, 4.6, 5.0, 2.5],
  [4.6, 4.0, 5.2, 3.5], [4.0, 5.9, 6.4, 3.8], [5.9, 5.2, 6.2, 4.6], [5.2, 7.1, 7.7, 5.0], [7.1, 8.6, 9.2, 6.7],
];
const clamp = t => t < 0 ? 0 : t > 1 ? 1 : t;
const outBack = t => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const outCubic = t => 1 - Math.pow(1 - t, 3);
const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Show the loader. Returns {done()} — call it when the app is ready; the loader stays at least `duration` ms
 * and then fades out. `onHide` runs as the fade starts.
 */
export function showLoader({ duration = 2000, onHide } = {}){
  const doc = document;
  if(!doc.getElementById('csdk-loader-css')){
    const st = doc.createElement('style'); st.id = 'csdk-loader-css'; st.textContent = CSS; doc.head.appendChild(st);
  }
  const el = doc.createElement('div');
  el.className = 'csdk-loader'; el.setAttribute('role', 'progressbar'); el.setAttribute('aria-label', 'Loading chart');
  el.innerHTML = '<canvas></canvas>';
  doc.body.appendChild(el);

  const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
  const W = 160, H = 124, dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const STEP = 16, BODY = 6, X0 = (W - STEP * (BARS.length - 1)) / 2;
  const y = v => H - 10 - v / 10 * (H - 20);
  const snap = v => Math.round(v * dpr) / dpr + 0.5 / dpr;
  const pts = BARS.map((b, i) => [X0 + i * STEP, y(b[1])]);
  const CYCLE = 2.4;   // seconds per loop
  let raf = 0; const t0 = performance.now();

  /* traces the smoothed close line up to fraction f (0–1); returns the head point */
  function linePath(f){
    const n = pts.length - 1, end = f * n;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    let head = pts[0];
    for(let i = 0; i < n && i < end; i++){
      const a = pts[i], b = pts[i + 1], s = Math.min(1, end - i);
      // cubic segment with horizontal tangents → smooth curve; sample up to s
      const c1 = [a[0] + STEP / 2, a[1]], c2 = [b[0] - STEP / 2, b[1]];
      const steps = 12;
      for(let k = 1; k <= steps; k++){
        const t = s * k / steps, u = 1 - t;
        const px = u*u*u*a[0] + 3*u*u*t*c1[0] + 3*u*t*t*c2[0] + t*t*t*b[0];
        const py = u*u*u*a[1] + 3*u*u*t*c1[1] + 3*u*t*t*c2[1] + t*t*t*b[1];
        ctx.lineTo(px, py); head = [px, py];
      }
    }
    return head;
  }

  function frame(now){
    const t = reduce ? 1.6 : ((now - t0) / 1000) % CYCLE;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    // whole scene fades out at the end of each loop, then rebuilds
    ctx.globalAlpha = 1 - inOut(clamp((t - 2.05) / 0.3));

    // 1 · candles rise from their midpoint, one after another
    ctx.lineWidth = 1; ctx.strokeStyle = '#fff'; ctx.fillStyle = '#000';
    BARS.forEach(([o, c, h, l], i) => {
      const p = clamp((t - i * 0.07) / 0.55);
      if(p <= 0) return;
      const s = outBack(p), a = clamp(p * 3);
      const mid = y((o + c) / 2), cx = snap(X0 + i * STEP);
      const top = mid + (y(Math.max(o, c)) - mid) * s, bot = mid + (y(Math.min(o, c)) - mid) * s;
      const hi = mid + (y(h) - mid) * s, lo = mid + (y(l) - mid) * s;
      const prev = ctx.globalAlpha; ctx.globalAlpha = prev * a;
      ctx.beginPath(); ctx.moveTo(cx, hi); ctx.lineTo(cx, top); ctx.moveTo(cx, bot); ctx.lineTo(cx, lo); ctx.stroke();
      ctx.beginPath(); ctx.rect(snap(cx - BODY / 2) - 0.5 / dpr, top, BODY, Math.max(1, bot - top)); ctx.fill(); ctx.stroke();
      ctx.globalAlpha = prev;
    });

    // 2 · a glowing trend line draws through the closes
    const lp = inOut(clamp((t - 0.55) / 0.8));
    if(lp > 0){
      ctx.save();
      ctx.lineWidth = 1.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.shadowColor = 'rgba(255,255,255,.75)'; ctx.shadowBlur = 8;
      ctx.strokeStyle = 'rgba(255,255,255,.95)';
      const head = linePath(lp); ctx.stroke();
      // 3 · head dot, then a soft pulse ring when the line arrives
      ctx.shadowBlur = 10; ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(head[0], head[1], 2.2, 0, Math.PI * 2); ctx.fill();
      const rp = clamp((t - 1.35) / 0.7);
      if(rp > 0 && rp < 1){
        ctx.shadowBlur = 0; ctx.lineWidth = 1;
        ctx.strokeStyle = `rgba(255,255,255,${(1 - rp) * 0.8})`;
        ctx.beginPath(); ctx.arc(head[0], head[1], 2.2 + outCubic(rp) * 10, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if(!reduce) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  let ready = false, hidden = false;
  const hide = () => {
    if(hidden) return; hidden = true;
    el.classList.add('out');
    try{ onHide && onHide(); }catch(_){}
    setTimeout(() => { cancelAnimationFrame(raf); el.remove(); }, 560);
  };
  setTimeout(() => { if(ready) hide(); else ready = true; }, duration);
  return { el, done(){ if(ready) hide(); else ready = true; }, hide };
}
