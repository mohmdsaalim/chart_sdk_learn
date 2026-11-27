// Legend overlay (symbol, OHLC + change, one chip per indicator / script) plus the jump-to-latest button,
// the Auto price-scale button and the data-tt tooltip. Copied from chart (1).html, scoped to one chart.
import { clamp } from '../core/utils.js';
import { fmtP, fmtV } from '../core/format.js';
import { tfLabel } from '../data/symbols.js';
import { IND_KEYS, iname, idot } from '../indicators/index.js';
import { icon } from '../theme/icons.js';

const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));
const TKEY = /^(?:Ctrl|⌘|Cmd|Shift|Alt|Esc|Del|Enter|Tab)\b/;
// "Label · Ctrl + Enter" → label + key caps; other " · " parts read as a muted note
const tipHTML = t => t.split(/\s+·\s+/).map((p, i) => TKEY.test(p)
  ? `<span class="tk">${p.split(/\s*\+\s*/).map(k => `<kbd>${esc(k)}</kbd>`).join('')}</span>`
  : i ? `<span class="tm">${esc(p)}</span>` : `<span>${esc(p)}</span>`).join('');

export function createLegend(ch){
  const root = ch.root, doc = ch.doc;
  const wrap = doc.createElement('div');
  wrap.innerHTML =
    `<div class="legend"><div class="l1"></div><div class="l2w"><div class="l2"></div></div>` +
    `<button class="lgt" data-tt="Collapse indicators" aria-expanded="true">${icon('chev')}<span class="lgcnt"></span></button></div>` +
    `<button class="jump" title="Jump to latest">${icon('right')}</button>` +
    `<button class="autob" title="Reset price scale to auto">Auto</button>` +
    `<div class="toast" role="status"></div>` +
    `<div class="tip" role="tooltip"></div>`;
  const els = [...wrap.children];
  for(const el of els) root.appendChild(el);
  const [lg, jump, autoB, toastEl, tip] = els;
  let toastT = 0;
  function toast(msg){
    if(ch.opts.toasts === false) return;
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 1400);
  }
  const l1 = lg.querySelector('.l1'), l2 = lg.querySelector('.l2'), lgTog = lg.querySelector('.lgt'), lgCnt = lg.querySelector('.lgcnt');
  if(ch.opts.legend === false) lg.style.display = 'none';
  let lastKey = '';

  /* ── chips ── */
  function items(){
    const S = ch.S, selK = api.selKey ? api.selKey() : null;
    const out = IND_KEYS.filter(x => S.ind[x]).map(k => ({k, name: iname(k, S.cfg), dot: idot(k, S.cfg, ch.ST.upCol, ch.ST.dnCol), off: !!S.hid[k], sel: selK === k}));
    for(const s of S.scripts) out.push({k: 's:' + s.id, name: s.name, dot: (s.plots[0] || {}).col || ch.C.acc, off: s.hid, sel: false, script: s});
    return out;
  }
  function chipHTML(it){
    const off = it.off, n = esc(it.name), sc = !!it.script;
    const cv = sc ? it.script.plots.map((p, j) => `<em data-pi="${j}" style="color:${p.col}"></em>`).join('') : '';
    return `<span class="chip${sc ? ' isc' : ''}${off ? ' off' : ''}${it.sel ? ' sel' : ''}" data-k="${esc(it.k)}"><i style="background:${it.dot}"></i>` +
      `<span class="cn" data-act="cfg">${n}</span><span class="cv" data-v="${esc(it.k)}">${cv}</span><span class="ca">` +
      `<button class="cb" data-act="eye" data-tt="${off ? 'Show' : 'Hide'}" aria-label="${off ? 'Show' : 'Hide'} ${n}">${icon(off ? 'eyeoff' : 'eye2')}</button>` +
      `<button class="cb" data-act="cfg" data-tt="${sc ? 'Edit script' : 'Settings'}" aria-label="${n} ${sc ? 'edit' : 'settings'}">${icon(sc ? 'code' : 'gear')}</button>` +
      `<button class="cb del" data-act="del" data-tt="Remove" aria-label="Remove ${n}">${icon('trash')}</button></span></span>`;
  }
  // Update chips in place (never wipe the whole legend) so a hovered chip keeps its icons
  function syncChips(){
    const its = items(), want = new Set(its.map(x => x.k));
    for(const el of [...l2.children]) if(!want.has(el.dataset.k)) el.remove();
    its.forEach((it, idx) => {
      const sig = JSON.stringify([it.name, it.dot, it.off, it.sel, it.script ? it.script.plots.map(p => p.col) : 0]);
      let el = [...l2.children].find(x => x.dataset.k === it.k);
      const t = doc.createElement('template');
      if(!el){ t.innerHTML = chipHTML(it); el = t.content.firstChild; }
      else if(el._sig !== sig){
        t.innerHTML = chipHTML(it);
        const hov = el.classList.contains('hov'); el.className = t.content.firstChild.className; if(hov) el.classList.add('hov');
        el.innerHTML = t.content.firstChild.innerHTML;
      }
      el._sig = sig;
      if(l2.children[idx] !== el) l2.insertBefore(el, l2.children[idx] || null);
    });
  }

  /** Refresh the legend for the hovered bar (or the last one). Cheap when nothing changed. */
  function sync(force){
    const S = ch.S, M = ch.M, L = ch.L, n = S.data.length;
    if(force) lastKey = '';
    if(!n){ l1.innerHTML = ''; return; }
    let i = n - 1;
    if(M.in && M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - 24) i = clamp(Math.round(M.x / S.view.barW + S.view.start - .5), 0, n - 1);
    const key = i + '|' + S.data[i].c + '|' + S.type + S.sym.s + S.tf + JSON.stringify([S.ind, S.cfg, S.hid, S.scripts.map(s => [s.id, s.name, s.hid, s.plots.length])]) + ch.ST.upCol + ch.ST.dnCol + (api.selKey ? api.selKey() : '');
    if(key === lastKey) return; lastKey = key;
    const dec = S.sym.dec, b = S.data[i], pv = S.data[i - 1] || b, chg = b.c - pv.c, pc = chg / pv.c * 100, k = chg >= 0 ? 'up' : 'dn';
    const v = (lbl, val) => `<span class="v">${lbl}<em class="${k}">${val}</em></span>`;
    l1.innerHTML = `<b>${esc(S.sym.s || '')}</b><span class="tf">${tfLabel(S.tf)}</span>` +
      v('O', fmtP(b.o, dec)) + v('H', fmtP(b.h, dec)) + v('L', fmtP(b.l, dec)) + v('C', fmtP(b.c, dec)) +
      `<span class="v chg"><em class="${k}">${chg >= 0 ? '+' : ''}${fmtP(chg, dec)} (${pc >= 0 ? '+' : ''}${pc.toFixed(2)}%)</em></span>`;
    syncChips();                                    // diffed per chip → hover stays smooth
    const cnt = l2.children.length;
    lgTog.hidden = !cnt;
    lgCnt.textContent = cnt + (cnt === 1 ? ' indicator' : ' indicators');
    const val = (a, d = dec) => a[i] == null ? '—' : fmtP(a[i], d);
    const vals = {vol: fmtV(b.v), sma: val(S.cache.sma), ema: val(S.cache.ema), bb: val(S.cache.bb.M), rsi: val(S.cache.rsi, 1)};
    for(const x of IND_KEYS) if(S.ind[x]){ const el = l2.querySelector(`[data-v="${x}"]`); if(el) el.textContent = vals[x]; }
    for(const s of S.scripts){
      const el = l2.querySelector(`[data-v="s:${CSS.escape(String(s.id))}"]`); if(!el) continue;
      s.plots.forEach((p, j) => { const em = el.children[j]; if(em) em.textContent = val(p.vals); });
    }
  }

  /** Legend display options from settings (source: applySettings). */
  function syncClasses(){
    const ST = ch.ST, c = lg.classList;
    c.toggle('noohlc', !ST.ohlc); c.toggle('nottl', !ST.sTitle); c.toggle('nochg', !ST.sChg);
    c.toggle('noititle', !ST.iTitle); c.toggle('noival', !ST.iVal); c.toggle('lbg', ST.lBg);
  }

  function setCollapsed(on){
    lg.classList.toggle('lgc', on);
    lgTog.dataset.tt = on ? 'Show indicators' : 'Collapse indicators'; lgTog.setAttribute('aria-expanded', !on);
  }

  /* ── events ── */
  const onTog = () => { hideTip(); setCollapsed(!lg.classList.contains('lgc')); ch.emit('legendcollapse', lg.classList.contains('lgc')); };
  lgTog.addEventListener('click', onTog);
  // Keep a chip's icons open for a moment after the pointer leaves, so reaching for them never loses them
  l2.addEventListener('pointerover', e => {
    const c = e.target.closest('.chip'); if(!c) return;
    clearTimeout(c._ht); c.classList.add('hov');
    for(const o of l2.children) if(o !== c && o.classList.contains('hov')){ clearTimeout(o._ht); o.classList.remove('hov'); }
  });
  l2.addEventListener('pointerout', e => {
    const c = e.target.closest('.chip'); if(!c || c.contains(e.relatedTarget)) return;
    clearTimeout(c._ht); c._ht = setTimeout(() => c.classList.remove('hov'), 380);
  });
  l2.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if(!b) return;
    const chip = b.closest('.chip');
    ch._legendAction(chip.dataset.k, b.dataset.act, chip);
  });
  jump.addEventListener('click', () => ch.scrollToLatest());
  autoB.addEventListener('click', () => ch.resetPriceScale());

  /* ── tooltip ── */
  let tipT = 0, tipEl = null;
  function showTip(el){
    if(!el || !el.isConnected || !el.dataset.tt) return;
    tip.innerHTML = tipHTML(el.dataset.tt);
    const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, iw = doc.defaultView.innerWidth;
    let y = r.top - h - 9, dn = false; if(y < 6){ y = r.bottom + 9; dn = true; }
    const x = clamp(r.left + r.width / 2 - w / 2, 6, iw - w - 6);
    tip.classList.toggle('dn', dn);                // arrow + pop origin point at the control
    tip.style.setProperty('--ax', clamp(r.left + r.width / 2 - x, 9, w - 9) + 'px');
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
    tip.classList.add('show');
  }
  function hideTip(){ clearTimeout(tipT); tipEl = null; tip.classList.remove('show'); }
  const onOver = e => {
    const el = e.target.closest && e.target.closest('[data-tt]');
    if(el === tipEl) return;
    hideTip(); if(!el || e.pointerType === 'touch') return;
    tipEl = el; tipT = setTimeout(() => showTip(el), 420);
  };
  if(ch.opts.tooltips !== false){                  // a host with its own data-tt tooltips turns this off
    root.addEventListener('pointerover', onOver);
    root.addEventListener('pointerdown', hideTip, true);
    root.addEventListener('pointerleave', hideTip);
  }

  /** Per-frame: show/hide the jump and Auto buttons (source: loop()). */
  function frame(){
    const S = ch.S, n = S.data.length;
    jump.classList.toggle('show', !!(n && (n - 1 + .5 - S.view.start) * S.view.barW > ch.L.pw));
    autoB.classList.toggle('show', !!S.yfix);
  }

  function destroy(){ hideTip(); clearTimeout(toastT); for(const el of els) el.remove(); }
  syncClasses();
  const api = {sync, syncClasses, setCollapsed, isCollapsed: () => lg.classList.contains('lgc'), frame, destroy, hideTip, toast,
    invalidate: () => { lastKey = ''; },
    selKey: null,                                  // host sets a () => key function to mark one chip as selected (e.g. its settings popup is open)
    el: lg};
  return api;
}
