// Background (solid / gradient) + watermark. Source: top of draw().
import { clamp } from '../core/utils.js';
import { tfLabel } from '../data/symbols.js';

export function drawBackground(ch, f){
  const { c } = f, { W, H, pw, mh } = ch.L, ST = ch.ST, C = ch.C, S = ch.S;
  const bgc = ST.bg1 || C.panel;
  let bgFill = bgc;
  if(ST.bgType === 'gradient'){ bgFill = c.createLinearGradient(0, 0, 0, H); bgFill.addColorStop(0, bgc); bgFill.addColorStop(1, ST.bg2 || C.panel); }
  c.fillStyle = bgFill; c.fillRect(0, 0, W, H);
  f.bgFill = bgFill;                               // hollow candles punch their body with this
  if(ST.wm){
    const fs = Math.round(clamp(Math.min(pw * .11, mh * .2), 24, 120));
    c.save(); c.globalAlpha = .06; c.fillStyle = C.txt; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `600 ${fs}px Inter, system-ui, sans-serif`; c.fillText(S.sym.s, pw / 2, mh / 2 - fs * .2);
    if(ST.wmDesc){ c.font = `500 ${Math.round(fs * .26)}px Inter, system-ui, sans-serif`; c.fillText((S.sym.d || '') + '  ·  ' + tfLabel(S.tf), pw / 2, mh / 2 + fs * .48); }
    c.restore();
  }
}
