// SMA / EMA / Bollinger lines and script plots on the main pane. Source: draw() "overlays".
import { px, py, isOn } from '../core/scale.js';
import { clamp, rgba } from '../core/utils.js';

export function drawOverlays(ch, f){
  const { c, a, b, n, T, anim, ov } = f, S = ch.S;
  const iA = anim ? clamp((T - 400) / 700, 0, 1) : 1;
  f.iA = iA;
  c.globalAlpha = iA; c.lineJoin = 'round';
  const line = (arr, col, w = 1.2, key) => {
    c.beginPath(); let on = false;
    for(let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++){
      const val = ov(arr, i, key); if(val == null){ on = false; continue; }
      const x = px(ch, i), y = py(ch, val); on ? c.lineTo(x, y) : c.moveTo(x, y); on = true;
    }
    c.strokeStyle = col; c.lineWidth = w; c.stroke();
  };
  if(isOn(ch, 'bb')){
    const bb = S.cache.bb, bc = S.cfg.bb;
    c.beginPath(); let on = false;
    for(let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++){ if(bb.U[i] == null) continue; const x = px(ch, i), y = py(ch, ov(bb.U, i, 'bbU')); on ? c.lineTo(x, y) : c.moveTo(x, y); on = true; }
    for(let i = Math.min(n - 1, b + 1); i >= Math.max(0, a - 1); i--){ if(bb.L[i] == null) continue; c.lineTo(px(ch, i), py(ch, ov(bb.L, i, 'bbL'))); }
    c.closePath(); c.fillStyle = rgba(bc.col, .07); c.fill();
    line(bb.U, rgba(bc.col, .75), bc.w, 'bbU'); line(bb.L, rgba(bc.col, .75), bc.w, 'bbL'); line(bb.M, rgba(bc.col, .45), bc.w, 'bbM');
  }
  if(isOn(ch, 'sma')) line(S.cache.sma, S.cfg.sma.col, S.cfg.sma.w, 'sma');
  if(isOn(ch, 'ema')) line(S.cache.ema, S.cfg.ema.col, S.cfg.ema.w, 'ema');
  for(const p of S.plots) line(p.vals, p.col, 1.4, p.key);
  c.globalAlpha = 1;
}
