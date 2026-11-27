/* ───────── Chart hooks: alerts, positions and the legend, wired into the SDK ───────── */
// Canvas: alert lines + labels, then the position line (source draw(): drawAlerts, drawPos)
chart.addRenderLayer((c, {chips, now}) => {
  drawAlerts(c, chips, now);
  drawPos(c, chips);
  if(now < alertAnimUntil) chart.dirty = true;     // alert flash ring
});
const inPlot = () => M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - AXH;
const posHitAt = (x, y) => { const h = S.posHit; return !!h && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h; };
// Pointer: same order as the source's handlers
chart.addPointerHook({
  down(){ if(posHitAt(M.x, M.y)){ closePos(); return true; } },
  plotDown(){
    const ah = alertHit(M.x, M.y); if(!ah) return;
    if(ah.x){ deleteAlert(S.sym.s, ah.a); return true; }      // the × on the label
    S.drag = {mode: 'alert', a: ah.a, p0: ah.a.price}; updCursor(); return true;
  },
  drag(m, dr){ if(dr.mode === 'alert') dr.a.price = roundP(priceAt(clamp(M.y, 0, L.mh))); },
  move(){
    const dr = S.drag;
    S.ahov = !dr && !S.creating && S.tool === 'cursor' && inPlot() ? alertHit(M.x, M.y) : null;
    placeAlertAdd();
  },
  up(dr){
    if(dr.mode === 'alert'){ const a = dr.a; if(a.price !== dr.p0){ saveAlerts(); renderAlerts(); toast('Alert moved to ' + fmtP(a.price)); } }
  },
  leave(e){
    if(!S.drag) S.ahov = null;
    if(!(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('#alertAdd'))) $('#alertAdd').classList.remove('show');
  },
  dblclick(m, e){ const ah = alertHit(M.x, M.y); if(ah && !ah.x){ openAlertEditor(ah.a, S.sym.s, {x: e.clientX, y: e.clientY}); return true; } },
  cursor(m, dr){
    if(dr) return dr.mode === 'alert' ? 'ns-resize' : null;
    if(posHitAt(M.x, M.y)) return 'pointer';
    if(inPlot() && S.tool === 'cursor' && !S.creating){ const ah = alertHit(M.x, M.y); if(ah) return ah.x ? 'pointer' : 'ns-resize'; }
  }
});
// Legend chips: the source's actions (settings popover, script editor, saved scripts)
chart.legend.selKey = () => popK;
chart.on('legendaction', ev => {
  ev.preventDefault();
  const a = {remove: 'del', toggle: 'eye', settings: 'cfg', edit: 'cfg'}[ev.action];
  if(ev.kind === 'script'){ scriptAct(ev.id, a); return; }
  const k = ev.id;
  if(a === 'del') removeInd(k);
  else if(a === 'eye'){ S.hid[k] = !S.hid[k]; layout(); invalidateLegend(); syncLegend(); chart.dirty = true; }
  else if(a === 'cfg') openPop(k, ev.el);
});
chart.on('legendcollapse', on => { if(on && popK) closePop(); try{ localStorage.setItem('chart-legend-min', on ? '1' : ''); }catch(_){} });
try{ if(localStorage.getItem('chart-legend-min')) chart.setLegendCollapsed(true); }catch(_){}
// Drawing tools: the SDK owns the tool, the left panel follows it
chart.on('toolchange', t => {
  $$('#tools [data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
  toolSlide.active($(`#tools [data-tool="${t}"]`));
  $('#eyeBtn').classList.toggle('off', S.hide);
});

/* ───────── Keyboard (source: keydown) ───────── */
addEventListener('keydown', e => {
  if(e.key === 'Escape'){ if(e.target.tagName === 'INPUT') e.target.blur(); }
  else if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  if((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'z'){ e.preventDefault(); undo(); return; }
  if(e.altKey && e.code === 'KeyA'){ e.preventDefault(); quickAlert(); return; }
  if((e.key === 'Delete' || e.key === 'Backspace') && S.sel){ chart.deleteSelected(); S.hov = null; e.preventDefault(); }
  else if(e.key === 'Escape'){ closeAlertEditor(); closeMenus(); closeSet(); S.creating = null; S.sel = null; setTool('cursor'); }
});

/* ───────── Boot ───────── */
$('#themeUse').setAttribute('href', (savedTheme || 'dark') === 'dark' ? '#i-sun' : '#i-moon');
readTheme();
if(ST.scrDock === 'bottom') setDock('bottom', false);
recalc();
markTf(); setTool('cursor'); tick1s(); setInterval(tick1s, 1000);
syncWatch(); syncInfo(); syncLegend(); syncTrade();
addEventListener('resize', () => { closeMenus(); setDw(dw); tfSlide.refresh(); toolSlide.refresh(); railSlide.refresh(); });
(document.fonts?.ready || Promise.resolve()).then(() => { chart.dirty = true; tfSlide.refresh(); toolSlide.refresh(); });
playIntro();
syncSymLogo(); renderAlerts();
smoothInput($('#symIn')); smoothInput($('#sfIn'));
function setLive(on){
  clearInterval(liveT); liveT = on ? setInterval(liveTick, 700) : 0;
  const b = $('#liveBtn'); b.classList.toggle('on', on); b.title = on ? 'Stop live' : 'Start live'; b.setAttribute('aria-pressed', on);
  $('#barT').classList.toggle('show', on);
  if(on){ liveTick(); tick1s(); }
  toast(on ? 'Live ticks on' : 'Live ticks paused');
}
$('#liveBtn').onclick = () => setLive(!liveT);

return {chart, setLive, setTheme, applySettings, pickSym, openPanel, openSet, closeSet};
