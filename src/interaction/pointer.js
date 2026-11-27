// Pointer + keyboard interaction, copied from chart (1).html: drag-pan with momentum, wheel / trackpad zoom around the
// cursor (smooth when aZoom is on), price-axis drag + wheel scaling, time-axis drag, double-click resets, and the
// drawing tools (create by drag or click-click, select, move, drag handles, hover highlight, Delete, Ctrl/⌘+Z, Esc).
import { clamp, dist, AXH } from '../core/utils.js';
import { clampView, resetView, priceAt, timeAt, maxBarW } from '../core/scale.js';
import { cur, anc, hitTest, dataAt } from '../drawings/hit-test.js';
import { remember } from '../drawings/history.js';

export function attachPointer(ch){
  const cv = ch.canvas, M = ch.M, S = ch.S, L = ch.L, doc = ch.doc;
  const pos = e => { const r = cv.getBoundingClientRect(); M.x = e.clientX - r.left; M.y = e.clientY - r.top; M.in = true; };
  const inPlot = () => M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - AXH;
  const onYAxis = () => M.x > L.pw && M.x <= L.W && M.y >= 0 && M.y <= L.H - AXH;
  const onXAxis = () => M.y > L.H - AXH && M.x >= 0 && M.x <= L.pw;
  const dirty = () => { ch.dirty = true; };
  const hook = (name, ...args) => { for(const h of ch._hooks) if(h[name] && h[name](...args)) return true; return false; };
  const hookVal = (name, ...args) => { for(const h of ch._hooks) if(h[name]){ const v = h[name](...args); if(v) return v; } return null; };
  const capture = e => { try{ cv.setPointerCapture(e.pointerId); }catch(_){} };   // synthetic events have no live pointer

  function yZoom(a){
    if(!S.yfix) S.yfix = {mn: ch.R.mn, mx: ch.R.mx};
    const f = Math.exp(a), mid = (S.yfix.mn + S.yfix.mx) / 2, half = (S.yfix.mx - S.yfix.mn) / 2 * f;
    S.yfix = {mn: mid - half, mx: mid + half}; dirty();
  }
  function updCursor(){
    if(!M.in){ cv.style.cursor = 'crosshair'; return; }
    const dr = S.drag;
    let c = hookVal('cursor', M, dr) || 'crosshair';
    if(c !== 'crosshair'){ cv.style.cursor = c; return; }
    if(dr){ c = dr.mode === 'pan' ? 'grabbing' : dr.mode === 'yscale' ? 'ns-resize' : dr.mode === 'xscale' ? 'ew-resize' : 'crosshair'; }
    else if(onYAxis()) c = 'ns-resize';
    else if(onXAxis()) c = 'ew-resize';
    else if(!inPlot()) c = 'default';
    else if(S.tool === 'cursor' && !S.creating && hitTest(ch, M.x, M.y)) c = 'pointer';
    cv.style.cursor = c;
  }
  ch._updCursor = updCursor;
  function finish(p){
    const o = S.creating; o.b = p; delete o.stage;
    const obj = {id: Date.now() + Math.random(), type: o.type, a: o.a, b: o.b};
    remember(ch); cur(ch).push(obj); S.sel = obj; S.creating = null;
    ch.emit('drawing', {action: 'add', drawing: JSON.parse(JSON.stringify(obj))});
    ch.setTool('cursor');
  }
  /** What is under the pointer: bar index, time, price and bar (or null outside the plot). */
  function hit(){
    if(!inPlot() || !S.data.length) return null;
    const n = S.data.length, idx = Math.round(M.x / S.view.barW + S.view.start - .5);
    const i = clamp(idx, 0, n - 1);
    return {x: M.x, y: M.y, index: idx, time: timeAt(ch, idx), price: M.y <= L.mh ? priceAt(ch, M.y) : null, bar: idx === i ? {...S.data[i]} : null};
  }
  ch._hit = hit;

  const down = e => {
    if(e.button !== 0 || !S.data.length) return;
    pos(e); S.zt = null; S.inertia = null;
    if(hook('down', M, e)) return;
    if(onYAxis()){                                   // drag the price scale
      capture(e);
      if(!S.yfix) S.yfix = {mn: ch.R.mn, mx: ch.R.mx};
      S.drag = {mode: 'yscale', sy: M.y, fix: {...S.yfix}}; updCursor(); dirty(); return;
    }
    if(onXAxis()){                                   // drag the time scale
      capture(e);
      const v = S.view; S.tween = null;
      S.drag = {mode: 'xscale', sx: M.x, bw: v.barW, end: v.start + L.pw / v.barW}; updCursor(); return;
    }
    if(!inPlot()) return;
    capture(e);
    if(S.creating && S.creating.stage === 'await'){ finish(dataAt(ch, M.x, M.y, true)); return; }
    if(S.tool === 'cursor' && hook('plotDown', M, e)){ dirty(); return; }
    if(S.tool !== 'cursor'){
      const p = dataAt(ch, M.x, M.y, true);
      if(S.tool === 'hline' || S.tool === 'vline'){
        const obj = {id: Date.now() + Math.random(), type: S.tool, a: p}; remember(ch); cur(ch).push(obj); S.sel = obj;
        ch.emit('drawing', {action: 'add', drawing: JSON.parse(JSON.stringify(obj))});
        ch.setTool('cursor'); return;
      }
      S.creating = {type: S.tool, a: p, b: p, stage: 'drag', sx: M.x, sy: M.y}; dirty(); return;
    }
    const h = hitTest(ch, M.x, M.y);
    if(h){
      S.sel = h.d;
      const snap = JSON.stringify(cur(ch));
      S.drag = h.h ? {mode: 'handle', d: h.d, h: h.h, snap} : {mode: 'move', d: h.d, last: dataAt(ch, M.x, M.y, false), snap};
    } else {
      S.sel = null; S.drag = {mode: 'pan', sx: M.x, sy: M.y, start: S.view.start, fix: S.yfix ? {...S.yfix} : null, moved: 0}; S.tween = null; updCursor();
    }
    dirty();
  };
  const move = e => {
    pos(e); dirty();
    const dr = S.drag;
    if(dr){
      if(dr.mode === 'pan'){
        dr.moved = Math.max(dr.moved, Math.hypot(M.x - dr.sx, M.y - dr.sy));
        S.view.start = dr.start - (M.x - dr.sx) / S.view.barW; clampView(ch);
        (dr.hist ||= []).push([performance.now(), S.view.start]); if(dr.hist.length > 8) dr.hist.shift();
        if(dr.fix){ const k = (dr.fix.mx - dr.fix.mn) / L.mh * (M.y - dr.sy); S.yfix = {mn: dr.fix.mn + k, mx: dr.fix.mx + k}; }
      }
      else if(dr.mode === 'yscale'){
        const k = Math.exp((M.y - dr.sy) * .006), mid = (dr.fix.mn + dr.fix.mx) / 2, half = (dr.fix.mx - dr.fix.mn) / 2 * k;
        S.yfix = {mn: mid - half, mx: mid + half};
      }
      else if(dr.mode === 'xscale'){
        const v = S.view, nb = clamp(dr.bw * Math.exp((M.x - dr.sx) * .005), 1.5, maxBarW(ch));
        v.barW = nb; v.start = dr.end - L.pw / nb; clampView(ch);
      }
      else if(dr.mode === 'handle'){ dr.d[dr.h] = dataAt(ch, M.x, M.y, true); }
      else if(!['pan', 'yscale', 'xscale', 'handle', 'move'].includes(dr.mode)) hook('drag', M, dr);
      if(dr.mode === 'move'){
        const q = dataAt(ch, M.x, M.y, false), di = q.i - dr.last.i, dp = q.p - dr.last.p;
        dr.d.a = anc(ch, dr.d.a.i + di, dr.d.a.p + dp); if(dr.d.b) dr.d.b = anc(ch, dr.d.b.i + di, dr.d.b.p + dp);
        dr.last = q;
      }
    } else if(S.creating){
      S.creating.b = dataAt(ch, M.x, M.y, true);
    }
    // hover highlight for drawings under the cursor tool
    S.hov = !dr && !S.creating && S.tool === 'cursor' && inPlot() ? (hitTest(ch, M.x, M.y) || {}).d || null : null;
    hook('move', M, e);
    updCursor();
    ch.emit('crosshair', hit());
  };
  const up = () => {
    const dr = S.drag;
    if(dr) hook('up', dr);
    if(dr){
      if(dr.snap && JSON.stringify(cur(ch)) !== dr.snap){          // only real moves are undoable
        remember(ch, dr.snap);
        ch.emit('drawing', {action: 'change', drawing: JSON.parse(JSON.stringify(dr.d))});
      }
      const hs = dr.mode === 'pan' && ch.ST.momentum && !ch.reduce && dr.hist;
      if(hs){                                          // flick → keep gliding
        const now = performance.now(), h = hs.filter(x => now - x[0] < 90);
        if(h.length > 1){ const vel = (h[h.length - 1][1] - h[0][1]) / Math.max(8, h[h.length - 1][0] - h[0][0]); if(Math.abs(vel * S.view.barW) > .25) S.inertia = {v: vel}; }
      }
      if(dr.mode === 'pan' && dr.moved < 4){ const h = hit(); if(h) ch.emit('click', h); }
      S.drag = null; updCursor();
    }
    const o = S.creating;
    if(o && o.stage === 'drag'){
      if(dist(M.x, M.y, o.sx, o.sy) > 6) finish(dataAt(ch, M.x, M.y, true)); else o.stage = 'await';
    }
    dirty();
  };
  const leave = e => { if(!S.drag){ M.in = false; S.hov = null; dirty(); ch.emit('crosshair', null); } hook('leave', e); };
  const dbl = e => { pos(e); if(inPlot() && hook('dblclick', M, e)) return; if(onYAxis()){ S.yfix = null; dirty(); } else if(onXAxis()){ resetView(ch); } };
  const wheel = e => {
    e.preventDefault(); pos(e);
    if(onYAxis()){ yZoom(e.deltaY * .0016); return; }
    const v = S.view; S.tween = null; S.inertia = null;
    if(Math.abs(e.deltaX) > Math.abs(e.deltaY) && !e.ctrlKey){ S.zt = null; v.start += e.deltaX / v.barW; }
    else {
      const f = Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016)), ax = clamp(M.x, 0, L.pw);
      if(ch.ST.aZoom && !ch.reduce){                   // glide toward the new zoom (anchored under the cursor)
        const z = S.zt && Math.abs(S.zt.ax - ax) < 2 ? S.zt : {w: v.barW, idx: ax / v.barW + v.start, ax};
        z.w = clamp(z.w * f, 1.5, maxBarW(ch)); S.zt = z;
      } else {
        const idx = ax / v.barW + v.start;
        v.barW = clamp(v.barW * f, 1.5, maxBarW(ch));
        v.start = idx - ax / v.barW;
      }
    }
    clampView(ch); dirty();
  };

  // Keyboard goes to the chart the user last pressed on, so two charts on a page never both react.
  let active = false;
  const docDown = e => { active = ch.root.contains(e.target); };
  const key = e => {
    if(!active || ch.opts.keyboard === false) return;
    if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z'){ e.preventDefault(); ch.undo(); return; }
    if((e.key === 'Delete' || e.key === 'Backspace') && S.sel){ e.preventDefault(); ch.deleteSelected(); }
    else if(e.key === 'Escape'){ S.creating = null; S.sel = null; ch.setTool('cursor'); }
  };

  cv.addEventListener('pointerdown', down);
  cv.addEventListener('pointermove', move);
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  cv.addEventListener('pointerleave', leave);
  cv.addEventListener('dblclick', dbl);
  cv.addEventListener('wheel', wheel, {passive: false});
  doc.addEventListener('pointerdown', docDown, true);
  doc.addEventListener('keydown', key);
  return () => {
    cv.removeEventListener('pointerdown', down);
    cv.removeEventListener('pointermove', move);
    cv.removeEventListener('pointerup', up);
    cv.removeEventListener('pointercancel', up);
    cv.removeEventListener('pointerleave', leave);
    cv.removeEventListener('dblclick', dbl);
    cv.removeEventListener('wheel', wheel);
    doc.removeEventListener('pointerdown', docDown, true);
    doc.removeEventListener('keydown', key);
  };
}
