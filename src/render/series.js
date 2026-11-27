// Price series: candles, hollow, bars, line, area — with the intro reveal. Source: draw() "series".
import { px, py } from '../core/scale.js';
import { clamp, easeOut, easeBack } from '../core/utils.js';
import { isFootprint } from '../orderflow/footprint.js';
import { drawFootprint } from './footprint.js';

export function drawSeries(ch, f){
  const { c, a, b, n, T, anim, prog, barAt, UP, DN, bgFill } = f, { pw, mh } = ch.L, ST = ch.ST, C = ch.C, bw = ch.S.view.barW;
  const type = ch.S.type;
  if(isFootprint(type) && drawFootprint(ch, f)) return;          // too narrow → falls through to candles
  if(type === 'line' || type === 'area'){
    c.save();
    if(anim){ c.beginPath(); c.rect(0, 0, pw * easeOut(clamp(T / 1100, 0, 1)), mh); c.clip(); }
    c.beginPath();
    let first = true;
    for(let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++){
      const x = px(ch, i), y = py(ch, barAt(i).c);
      first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y);
    }
    if(type === 'area'){
      const lx = px(ch, Math.min(n - 1, b + 1)), fx = px(ch, Math.max(0, a - 1));
      c.save();
      c.lineTo(lx, mh); c.lineTo(fx, mh); c.closePath();
      const gr = c.createLinearGradient(0, 0, 0, mh);
      gr.addColorStop(0, C.acc + '38'); gr.addColorStop(1, C.acc + '00');
      c.fillStyle = gr; c.fill(); c.restore();
      c.beginPath(); first = true;
      for(let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++){ const x = px(ch, i), y = py(ch, barAt(i).c); first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y); }
    }
    c.strokeStyle = C.acc; c.lineWidth = 1.5; c.lineJoin = 'round'; c.stroke();
    c.restore();
    return;
  }
  const bodyW = Math.max(1, Math.floor(bw * ST.body / 100));
  for(let i = a; i <= b; i++){
    const p = prog(i); if(p <= 0) continue;
    const k = anim ? easeBack(p) : 1;
    const bar = barAt(i), up = bar.c >= bar.o, col = up ? UP : DN;
    let yO = py(ch, bar.o), yC = py(ch, bar.c), yH = py(ch, bar.h), yL = py(ch, bar.l);
    if(anim){
      const mid = (yO + yC) / 2;
      yO = mid + (yO - mid) * k; yC = mid + (yC - mid) * k; yH = mid + (yH - mid) * k; yL = mid + (yL - mid) * k;
      c.globalAlpha = Math.min(1, p * 1.8);
    }
    const x = px(ch, i), xc = Math.floor(x);
    c.fillStyle = col;
    if(type === 'bars'){
      c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
      const tw = Math.max(1, Math.floor(bw * .36));
      c.fillRect(xc - tw, Math.round(yO), tw, 1);
      c.fillRect(xc + 1, Math.round(yC), tw, 1);
    } else {
      if(ST.wick){ c.fillStyle = (up ? ST.wickUp : ST.wickDn) || col; c.fillRect(xc, yH, 1, Math.max(1, yL - yH)); }
      const top = Math.min(yO, yC), h = Math.max(1, Math.abs(yC - yO)), bx = Math.round(x - bodyW / 2);
      if(ST.bodyOn){
        c.fillStyle = col; c.fillRect(bx, top, bodyW, h);
        if(type === 'hollow' && up && bodyW > 3 && h > 2){ c.fillStyle = bgFill; c.fillRect(bx + 1, top + 1, bodyW - 2, h - 2); }
      }
      if(ST.borderOn && bodyW > 2){ c.strokeStyle = (up ? ST.borderUp : ST.borderDn) || col; c.lineWidth = 1; c.strokeRect(bx + .5, top + .5, bodyW - 1, Math.max(0, h - 1)); }
    }
    if(anim) c.globalAlpha = 1;
  }
}
