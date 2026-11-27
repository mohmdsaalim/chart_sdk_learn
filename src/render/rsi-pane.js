// RSI sub-pane under the main pane. Source: draw() "RSI pane".
import { px } from '../core/scale.js';

export function drawRsiPane(ch, f){
  const { c, a, b, n, ov, iA } = f, { pw, mh, rsiH } = ch.L, S = ch.S, C = ch.C;
  const y0 = mh, top = y0 + 8, bot = y0 + rsiH - 8;
  const ry = val => top + (100 - val) / 100 * (bot - top);
  c.save(); c.beginPath(); c.rect(0, y0 + 1, pw, rsiH - 1); c.clip();
  c.globalAlpha = iA;
  c.setLineDash([3, 4]); c.strokeStyle = C.line2; c.lineWidth = 1; c.beginPath();
  for(const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]){ const y = Math.round(ry(lv)) + .5; c.moveTo(0, y); c.lineTo(pw, y); }
  c.stroke(); c.setLineDash([]);
  c.beginPath(); let on = false;
  for(let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++){ const val = ov(S.cache.rsi, i, 'rsi'); if(val == null){ on = false; continue; } const x = px(ch, i), y = ry(val); on ? c.lineTo(x, y) : c.moveTo(x, y); on = true; }
  c.strokeStyle = S.cfg.rsi.col; c.lineWidth = S.cfg.rsi.w; c.stroke();
  c.restore(); c.globalAlpha = 1;
  c.fillStyle = C.mut; c.textAlign = 'left'; c.textBaseline = 'middle';
  for(const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]) c.fillText(String(lv), pw + 8, ry(lv));
  S.rsiY = ry;
}
