// Crosshair lines + price / time chips. Source: draw() "crosshair".
import { px, priceAt, timeAt } from '../core/scale.js';
import { fmtP, fmtFull } from '../core/format.js';
import { clamp, chip, AXW, AXH } from '../core/utils.js';
import { crossDash } from '../core/state.js';

export function drawCrosshair(ch){
  const c = ch.ctx, M = ch.M, S = ch.S, ST = ch.ST, C = ch.C, { H, pw, mh, rsiH } = ch.L, v = S.view, bw = v.barW;
  if(!(M.in && ST.crossMode !== 'off' && !(S.drag && ['pan', 'yscale', 'xscale'].includes(S.drag.mode)) && M.x >= 0 && M.x <= pw && M.y >= 0 && M.y <= H - AXH)) return;
  const idx = Math.round(M.x / bw + v.start - .5), cx = Math.round(px(ch, idx)) + .5;
  c.strokeStyle = ST.crossCol || C.cross; c.lineWidth = ST.crossW; c.setLineDash(crossDash(ST));
  c.beginPath();
  if(ST.crossMode !== 'horz'){ c.moveTo(cx, 0); c.lineTo(cx, H - AXH); }
  if(ST.crossMode !== 'vert'){ c.moveTo(0, Math.round(M.y) + .5); c.lineTo(pw, Math.round(M.y) + .5); }
  c.stroke(); c.setLineDash([]); c.lineWidth = 1;
  let txt = null;
  if(M.y <= mh) txt = fmtP(priceAt(ch, M.y), S.sym.dec);
  else if(rsiH && S.rsiY){ txt = String(Math.round(clamp(100 - (M.y - (mh + 8)) / (rsiH - 16) * 100, 0, 100))); }
  if(txt && ST.crossMode !== 'vert') chip(c, txt, pw + 3, clamp(M.y, 9, H - AXH - 9), C.lbl, C.lbltx);
  const tl = fmtFull(timeAt(ch, idx), S.tf, ST), tw = c.measureText(tl).width + 18;
  if(ST.crossMode !== 'horz') chip(c, tl, clamp(cx - tw / 2, 2, pw - tw + AXW - 4), H - AXH / 2 + 1, C.lbl, C.lbltx, tw, 18);
}
