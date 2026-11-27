/* ───────── Alerts & notifications panel (right rail) ─────────
   Replaces Overview. Two tabs: "Alerts" (every alert, any symbol: on/off, edit, delete, jump to it) and
   "Log" (every time an alert fired — the notification history). Built on the source's alert data, editor and chime. */
{
  // Overview leaves the rail; the bell takes its place
  $('#rail [data-panel="info"]').remove();
  $('.dp[data-p="info"]').remove();
  syncInfo = () => {};
  const _closeMenus = closeMenus;                  // toolbar icons also lose their "menu open" state
  closeMenus = () => { _closeMenus(); $$('.an-ic.act').forEach(b => b.classList.remove('act')); };
  $('#rail [data-panel="watch"]').insertAdjacentHTML('afterend',
    `<button class="tb" data-panel="alerts" data-tip="Alerts"><svg class="i"><use href="#i-bell"/></svg><span class="anbadge"></span></button>`);

  const ic = (k, cls = 'i') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${k}"/></svg>`;   // Lucide, from the sprite

  $('.dwin').insertAdjacentHTML('beforeend', `
  <section class="dp an" data-p="alerts">
    <div class="an-seg" role="tablist"><i class="an-pill"></i>
      <button role="tab" data-an="alerts" class="on" aria-selected="true">Alerts</button>
      <button role="tab" data-an="log" aria-selected="false">Log<span class="an-cnt"></span></button>
    </div>
    <div class="an-bar">
      <button class="an-ic" data-ana="new" data-tt="New alert · Alt + A" aria-label="New alert">${ic('plus')}</button>
      <span class="sp"></span>
      <button class="an-ic" data-ana="search" data-tt="Search" aria-label="Search">${ic('search')}</button>
      <button class="an-ic" data-ana="sort" data-tt="Sort" aria-label="Sort">${ic('sort')}</button>
      <button class="an-ic" data-ana="more" data-tt="More" aria-label="More">${ic('more')}</button>
    </div>
    <div class="an-find"><svg class="i s"><use href="#i-search"/></svg><input id="anIn" placeholder="Search symbol or message" autocomplete="off" spellcheck="false"></div>
    <div class="an-body" id="anBody"></div>
  </section>`);
  $('body').insertAdjacentHTML('beforeend', `
  <div class="menu an-menu" id="anSort"><div class="items" id="anSortItems"></div></div>
  <div class="menu an-menu" id="anMore"><div class="items" id="anMoreItems"></div></div>`);
  menus.push($('#anSort'), $('#anMore'));

  const sec = $('.dp[data-p="alerts"]'), body = $('#anBody'), badge = $('#rail [data-panel="alerts"] .anbadge');
  let tab = 'alerts', q = '', sortBy = 'symbol', unread = 0;
  try{ sortBy = localStorage.getItem('chart-alert-sort') || 'symbol'; }catch(_){}
  let LOG = []; try{ LOG = JSON.parse(localStorage.getItem('chart-alert-log')) || []; }catch(_){}
  const saveLog = () => { try{ localStorage.setItem('chart-alert-log', JSON.stringify(LOG.slice(0, 200))); }catch(_){} };
  const SORTS = [['symbol', 'Current symbol first'], ['price', 'Price'], ['newest', 'Newest first'], ['fired', 'Last triggered']];
  const hhmmss = t => { const d = new Date(t); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); };
  const dayLbl = t => { const d = new Date(t), n = new Date(); return d.toDateString() === n.toDateString() ? 'Today' : d.getDate() + ' ' + MON[d.getMonth()]; };
  const decOf = sym => (SYMS.find(x => x.s === sym) || S.sym).dec;
  const panelOpen = () => sec.classList.contains('show');

  function allAlerts(){
    const out = []; for(const [sym, l] of Object.entries(S.alerts)) for(const a of l) out.push([sym, a]);
    const qq = q.trim().toLowerCase();
    const f = qq ? out.filter(([sym, a]) => sym.toLowerCase().includes(qq) || (a.msg || '').toLowerCase().includes(qq)) : out;
    const by = {
      symbol: (x, y) => (y[0] === S.sym.s) - (x[0] === S.sym.s) || y[1].active - x[1].active || x[1].price - y[1].price,
      price: (x, y) => x[1].price - y[1].price,
      newest: (x, y) => y[1].id - x[1].id,
      fired: (x, y) => (y[1].last || 0) - (x[1].last || 0)
    }[sortBy];
    return {total: out.length, list: f.sort(by)};
  }
  function empty(kind){
    if(kind === 'alerts') return `<div class="an-empty">${ic('clock', 'an-art')}<p>Alerts notify you instantly when your conditions are met. Create one to get started.</p><button class="an-cta" data-ana="new">Create alert</button></div>`;
    if(kind === 'log') return `<div class="an-empty">${ic('bell', 'an-art')}<p>No notifications yet. Every time an alert triggers, it is logged here.</p></div>`;
    return `<div class="an-empty an-none"><p>Nothing matches “${esc(q)}”.</p></div>`;
  }
  function render(){
    // tabs + pill
    $$('.an-seg [data-an]', sec).forEach(b => { const on = b.dataset.an === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    sec.classList.toggle('logtab', tab === 'log');
    const lc = $('.an-cnt', sec); lc.textContent = unread ? unread : ''; lc.classList.toggle('show', unread > 0);
    badge.textContent = unread > 9 ? '9+' : unread || ''; badge.classList.toggle('show', unread > 0);
    $('[data-ana="new"]', sec).style.visibility = tab === 'alerts' ? '' : 'hidden';
    $('[data-ana="sort"]', sec).style.visibility = tab === 'alerts' ? '' : 'hidden';
    if(tab === 'alerts'){
      const {total, list} = allAlerts();
      if(!total){ body.innerHTML = empty('alerts'); return; }
      if(!list.length){ body.innerHTML = empty('none'); return; }
      body.innerHTML = '<div class="an-list">' + list.map(([sym, a]) => {
        const dec = decOf(sym);
        return `<div class="an-row${a.active ? '' : ' off'}${sym === S.sym.s ? ' cur' : ''}" data-sym="${esc(sym)}" data-aid="${a.id}" style="--c:${a.col}"><i class="adot"></i>` +
          `<div class="atx"><b>${esc(sym)} · ${CONDN[a.cond]} ${fmtP(a.price, dec)}</b>` +
          `<small>${a.msg ? esc(a.msg) : '<i>No message</i>'} · <i>${a.once ? 'Once' : 'Every time'}</i>${a.hits ? ` · <i>fired ${a.hits}×</i>` : ''}</small></div>` +
          `<span class="an-acts"><button class="cb" data-aa="edit" data-tt="Edit" aria-label="Edit alert"><svg class="i s"><use href="#i-pen"/></svg></button>` +
          `<button class="cb del" data-aa="del" data-tt="Delete" aria-label="Delete alert"><svg class="i s"><use href="#i-trash"/></svg></button></span>` +
          `<button class="tgl${a.active ? ' on' : ''}" data-aa="tog" role="switch" aria-checked="${a.active}" aria-label="Alert on/off"></button></div>`;
      }).join('') + '</div>';
    } else {
      const qq = q.trim().toLowerCase();
      const list = qq ? LOG.filter(e => e.sym.toLowerCase().includes(qq) || (e.msg || '').toLowerCase().includes(qq)) : LOG;
      if(!LOG.length){ body.innerHTML = empty('log'); return; }
      if(!list.length){ body.innerHTML = empty('none'); return; }
      let day = '', html = '<div class="an-list">';
      list.forEach((e, i) => {
        const d = dayLbl(e.t); if(d !== day){ day = d; html += `<div class="an-day">${d}</div>`; }
        html += `<div class="an-row an-log${i < unreadShown ? ' new' : ''}" data-sym="${esc(e.sym)}" style="--c:${e.col}"><i class="adot"></i>` +
          `<div class="atx"><b>${esc(e.sym)} · ${e.up ? 'Crossed up' : 'Crossed down'} ${fmtP(e.price, decOf(e.sym))}</b>` +
          `<small>${e.msg ? esc(e.msg) : '<i>No message</i>'}${e.off ? ' · <i>alert off</i>' : ''}</small></div><time>${hhmmss(e.t)}</time></div>`;
      });
      body.innerHTML = html + '</div>';
    }
  }
  let unreadShown = 0;
  function setTab(t){
    tab = t;
    if(t === 'log'){ unreadShown = unread; unread = 0; } else unreadShown = 0;
    render();
  }

  // keep the panel in step with every alert change in the terminal
  const _renderAlerts = renderAlerts;
  renderAlerts = () => { _renderAlerts(); if(panelOpen()) render(); };
  const _fireAlert = fireAlert;
  fireAlert = (sym, a, up) => {
    _fireAlert(sym, a, up);
    LOG.unshift({sym: sym.s, price: a.price, up, msg: a.msg || '', col: a.col, t: a.last, off: !!a.once}); saveLog();
    if(panelOpen() && tab === 'log') unreadShown++; else unread++;
    render();
  };
  // the panel refreshes when it opens (rail click)
  $('#rail').addEventListener('click', e => { if(e.target.closest('[data-panel="alerts"]')) requestAnimationFrame(() => { if(panelOpen() && tab === 'log'){ unreadShown = unread; unread = 0; } render(); }); });

  /* tabs */
  $('.an-seg', sec).addEventListener('click', e => { const b = e.target.closest('[data-an]'); if(b && b.dataset.an !== tab) setTab(b.dataset.an); });

  /* toolbar */
  const findIn = $('#anIn');
  sec.addEventListener('click', e => {
    const b = e.target.closest('[data-ana]'); if(!b) return;
    const a = b.dataset.ana;
    if(a === 'new'){ hideTip(); openAlertEditor(null, S.sym.s, b.getBoundingClientRect(), roundP(lastPx())); }
    else if(a === 'search'){
      const on = !sec.classList.contains('finding'); sec.classList.toggle('finding', on); b.classList.toggle('on', on);
      if(on) setTimeout(() => findIn.focus(), 60); else { findIn.value = ''; q = ''; smSync(findIn); render(); }
    }
    else if(a === 'sort'){ renderSortMenu(); toggleMenu($('#anSort'), b); placeRight($('#anSort'), b); }
    else if(a === 'more'){ renderMoreMenu(); toggleMenu($('#anMore'), b); placeRight($('#anMore'), b); }
  });
  // a trigger click must not first close its own menu (the document listener closes on pointerdown)
  $$('[data-ana="sort"],[data-ana="more"]', sec).forEach(b => b.addEventListener('pointerdown', e => e.stopPropagation()));
  const placeRight = (m, b) => { if(!m.classList.contains('open')) return; const r = b.getBoundingClientRect(); m.style.left = clamp(r.right - m.offsetWidth, 8, innerWidth - m.offsetWidth - 8) + 'px'; m.style.transformOrigin = 'top right'; };
  findIn.addEventListener('input', () => { q = findIn.value; render(); });
  findIn.addEventListener('keydown', e => { if(e.key === 'Escape'){ e.stopPropagation(); $('[data-ana="search"]', sec).click(); } });
  smoothInput(findIn);

  /* sort + more menus (the source's dropdown look and animation) */
  function renderSortMenu(){
    $('#anSortItems').innerHTML = `<div class="mh">Sort alerts by</div>` +
      SORTS.map(([k, l]) => `<div class="mi${k === sortBy ? ' on' : ''}" data-sort="${k}">${l}<svg class="i s chk"><use href="#i-check"/></svg></div>`).join('');
  }
  function renderMoreMenu(){
    const all = allAlerts().list, act = all.filter(x => x[1].active).length;
    $('#anMoreItems').innerHTML =
      `<div class="mi" data-more="on"><svg class="i s"><use href="#i-refresh"/></svg>Turn all alerts on</div>` +
      `<div class="mi" data-more="off"><svg class="i s"><use href="#i-eyeoff"/></svg>Pause all alerts</div>` +
      `<div class="mi" data-more="clean"><svg class="i s"><use href="#i-trash"/></svg>Delete paused alerts</div>` +
      `<div class="msep"></div>` +
      `<div class="mi" data-more="log"><svg class="i s"><use href="#i-x"/></svg>Clear log</div>` +
      `<div class="msep"></div><div class="mi an-note">${all.length} alert${all.length === 1 ? '' : 's'} · ${act} on · ${LOG.length} in log</div>`;
  }
  slider($('#anSortItems'), '.mi[data-sort]'); slider($('#anMoreItems'), '.mi[data-more]');
  $('#anSortItems').addEventListener('click', e => {
    const it = e.target.closest('[data-sort]'); if(!it) return;
    sortBy = it.dataset.sort; try{ localStorage.setItem('chart-alert-sort', sortBy); }catch(_){}
    closeMenus(); render();
  });
  $('#anMoreItems').addEventListener('click', e => {
    const it = e.target.closest('[data-more]'); if(!it) return;
    const k = it.dataset.more; closeMenus();
    if(k === 'on' || k === 'off'){ for(const l of Object.values(S.alerts)) for(const a of l) a.active = k === 'on'; saveAlerts(); renderAlerts(); chart.dirty = true; toast(k === 'on' ? 'All alerts on' : 'All alerts paused'); }
    else if(k === 'clean'){
      let n = 0; for(const [sym, l] of Object.entries(S.alerts)){ const keep = l.filter(a => a.active); n += l.length - keep.length; if(keep.length) S.alerts[sym] = keep; else delete S.alerts[sym]; }
      saveAlerts(); renderAlerts(); chart.dirty = true; toast(n ? `Deleted ${n} paused alert${n === 1 ? '' : 's'}` : 'No paused alerts');
    }
    else if(k === 'log'){ LOG = []; unread = 0; unreadShown = 0; saveLog(); render(); toast('Log cleared'); }
  });

  /* rows: same actions as the source's alerts list */
  body.addEventListener('click', e => {
    const row = e.target.closest('.an-row'); if(!row) return;
    const sym = row.dataset.sym;
    if(row.classList.contains('an-log')){ if(sym !== S.sym.s) pickSym(sym); return; }
    const a = (S.alerts[sym] || []).find(x => String(x.id) === row.dataset.aid); if(!a) return;
    const act = e.target.closest('[data-aa]');
    if(act && act.dataset.aa === 'tog'){ a.active = !a.active; saveAlerts(); renderAlerts(); chart.dirty = true; return; }
    if(act && act.dataset.aa === 'del'){ hideTip(); deleteAlert(sym, a); return; }
    if(act && act.dataset.aa === 'edit'){ hideTip(); openAlertEditor(a, sym, row.getBoundingClientRect()); return; }
    if(sym !== S.sym.s) pickSym(sym);                // jump to that symbol and flash the line
    a.flash = performance.now(); alertAnimUntil = a.flash + 1400; chart.dirty = true;
  });
  // the editor must stay open when it was opened from this panel
  document.addEventListener('pointerdown', e => { if(e.target.closest('.dp[data-p="alerts"] [data-ana="new"],.dp[data-p="alerts"] [data-aa="edit"]')) e.stopPropagation(); }, true);
  // re-render on symbol change (current-symbol marker + sort order)
  chart.on('data', () => { if(panelOpen()) render(); });

  // a fired alert's notification card opens the Log
  $('#anotes').addEventListener('click', () => { if(!panelOpen()) openPanel('alerts'); setTab('log'); }, true);
  render();
}
