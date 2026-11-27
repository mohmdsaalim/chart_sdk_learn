// The Chart class: owns state, DOM, render loop and the public API.
// Every global of the source (S, ST, L, R, C, M, ctx, dirty, dpr, SP) lives on the instance,
// so any number of charts can share a page.
import { Emitter } from './emitter.js';
import { Springs } from './springs.js';
import { ST_DEF, IND_DEF, TYPES, createState } from './state.js';
import { layout, resetView, clampView, visRange, timeAt, px, py, priceAt, maxBarW } from './scale.js';
import { clamp, prefersReducedMotion } from './utils.js';
import { injectStyles, readTheme, UI_MODE, PRESETS, KEEP } from '../theme/themes.js';
import { IND_KEYS, computeCache, evalScript } from '../indicators/index.js';
import { attachPointer } from '../interaction/pointer.js';
import { createLegend } from '../ui/legend.js';
import { createHoverCard } from '../ui/hover-card.js';
import { draw } from '../render/renderer.js';
import { TOOLS, DRAW_TYPES } from '../drawings/tools.js';
import { cur, reanchor } from '../drawings/hit-test.js';
import { remember, undo } from '../drawings/history.js';

const styleUsers = new WeakMap();                  // document → number of live charts (removes the <style> with the last one)

const normBar = b => { const o = {t: +b.t, o: +b.o, h: +b.h, l: +b.l, c: +b.c, v: b.v == null ? 0 : +b.v}; if(Array.isArray(b.levels)) o.levels = b.levels; return o; };   // levels: footprint data
const isHex = c => /^#[0-9a-f]{6}$/i.test(c);
const clone = o => JSON.parse(JSON.stringify(o));

export class Chart extends Emitter {
  /**
   * @param {HTMLElement} container
   * @param {object} [opts]
   * @param {'dark'|'light'} [opts.theme]
   * @param {string} [opts.ui]        terminal theme: matte | graphite | orchid | obsidian | crimson | halloween | xmas | paper | porcelain
   * @param {string} [opts.type]      candles | hollow | bars | line | area
   * @param {object} [opts.symbol]    {s, d, dec}
   * @param {number} [opts.timeframe] bar size in ms
   * @param {object} [opts.indicators] e.g. {vol: true, sma: {p: 20}, rsi: true, ema: false}
   * @param {object} [opts.settings]  any ST_DEF key
   * @param {object} [opts.datafeed]  {getBars, subscribe?} — see data/datafeed.js
   * @param {boolean} [opts.live]     subscribe to the datafeed's live ticks (default true)
   * @param {'high'|'normal'} [opts.contrast] dark mode text + icons: pure white (default) or the source's greys
   * @param {boolean} [opts.frame]    draw the source's panel border + radius (default true)
   * @param {boolean} [opts.legend]   show the legend overlay (default true)
   * @param {boolean} [opts.keyboard] Ctrl/⌘+Z, Delete, Esc for drawings (default true)
   * @param {boolean} [opts.toasts]   small status messages like "Undone" (default true)
   * @param {Array}  [opts.data]      initial bars [{t,o,h,l,c,v}]
   */
  constructor(container, opts = {}){
    super();
    if(!container || !container.appendChild) throw new TypeError('createChart: container must be a DOM element');
    const doc = this.doc = container.ownerDocument;
    injectStyles(doc); styleUsers.set(doc, (styleUsers.get(doc) || 0) + 1);

    this.opts = opts;
    this.ST = Object.assign({}, ST_DEF, opts.settings || {});
    if(opts.ui !== undefined) this.ST.ui = opts.ui;
    if(opts.hoverCard !== undefined) this.ST.hoverCard = !!opts.hoverCard;
    if(this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = '';
    this.S = createState(opts);
    if(opts.indicators?.vol && typeof opts.indicators.vol === 'object' && opts.indicators.vol.op != null) this.S.cfg.vol.op = +opts.indicators.vol.op;
    this.L = {W: 0, H: 0, pw: 0, mh: 0, rsiH: 0};
    this.R = {mn: 0, mx: 1, f: x => x, inv: x => x};
    this.M = {x: 0, y: 0, in: false};
    this.dirty = true; this.dpr = 1;
    this.reduce = prefersReducedMotion();
    this.sp = new Springs(this.reduce);
    this._sid = 0; this._pid = 0; this._rangeKey = ''; this._loadTok = 0; this._unsub = null;
    this._layers = []; this._hooks = [];
    this.feed = opts.datafeed || null;
    this._live = opts.live !== false;

    const root = this.root = doc.createElement('div');
    root.className = 'csdk' + (opts.frame === false ? '' : ' csdk-frame');
    const theme = opts.theme || (this.ST.ui && UI_MODE[this.ST.ui]) || 'dark';
    root.dataset.theme = theme === 'light' ? 'light' : 'dark';
    if(opts.contrast === 'normal') root.dataset.contrast = 'normal';   // default: pure white text + icons in dark mode
    if(this.ST.ui) root.dataset.ui = this.ST.ui;
    const cv = this.canvas = doc.createElement('canvas');
    cv.className = 'csdk-cv';
    root.appendChild(cv);
    container.appendChild(root);
    this.ctx = cv.getContext('2d');
    this.C = readTheme(root);
    this._syncCandleVars();

    this.legend = createLegend(this);
    this.hoverCard = createHoverCard(this);
    this._detachPointer = attachPointer(this);

    this._lastNow = 0;
    this._loop = this._loop.bind(this);
    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(root);
    this._cd = setInterval(() => { if(this.ST.cd && this.ST.lastLabel) this.dirty = true; }, 1000);   // bar countdown ticks
    (doc.fonts?.ready || Promise.resolve()).then(() => { this.dirty = true; });
    this._raf = requestAnimationFrame(this._loop);

    if(opts.data) this.setData(opts.data);
    else if(this.feed) this._load();
  }

  /* ───────── data ───────── */

  /** Replace all bars. [{t,o,h,l,c,v}] sorted by time. */
  setData(bars, {animate = true} = {}){
    const S = this.S;
    S.data = (bars || []).map(normBar);
    S.liveT = null;
    this.sp.clear();
    reanchor(this);                                 // drawings land on the same moment in the new data
    S.sel = null; S.hov = null; S.creating = null; S.drag = null;
    this._recalc();
    if(this.L.pw > 0){ S.init = false; resetView(this); } else S.init = true;
    if(animate) this._playIntro();
    this.dirty = true;
    this.legend.sync(true);
    this.emit('data', S.data);
    return this;
  }
  getData(){ return this.S.data.map(b => ({...b})); }

  /**
   * Live update. A bar with the last bar's time replaces it (the candle glides there via springs when aPrice is on);
   * a later time appends a new bar, and the view follows it if the latest bar was in view. Older bars are ignored.
   */
  update(bar){
    const S = this.S, d = S.data, b = normBar(bar);
    if(!isFinite(b.t) || !isFinite(b.c)) return this;
    if(!d.length) return this.setData([b], {animate: false});
    const last = d[d.length - 1];
    if(b.t < last.t) return this;
    if(b.t === last.t) d[d.length - 1] = b;
    else {
      const v = S.view, n = d.length, follow = v.start + this.L.pw / v.barW >= n - 1;
      d.push(b);
      if(follow){                                   // follow the new bar with a glide, not a hop
        if(S.tween) S.tween.ts += 1;
        else if(S.drag || this.reduce) v.start += 1;
        else S.tween = {fw: v.barW, fs: v.start, tw: v.barW, ts: v.start + 1, t0: performance.now(), dur: 420};
      }
    }
    this._recalc();
    this.legend.sync(true); this.dirty = true;
    this.emit('tick', {...b});
    return this;
  }

  /** Change symbol and/or timeframe. With a datafeed the bars are reloaded (and live ticks re-subscribed). */
  setSymbol(sym, timeframe){
    const S = this.S, prev = S.sym.s + '|' + S.tf;
    if(sym) S.sym = sym.dec != null ? sym : Object.assign({dec: 2}, sym);   // keep the caller's object when it is complete
    if(typeof timeframe === 'number') S.tf = timeframe;
    this.dirty = true; this.legend.sync(true);
    if(this.feed && prev !== S.sym.s + '|' + S.tf) this._load();
    return this;
  }
  getSymbol(){ return {symbol: {...this.S.sym}, timeframe: this.S.tf}; }

  /** Swap the datafeed (null to detach). Reloads the current symbol. */
  setDatafeed(feed){
    this._unsubscribe(); this.feed = feed || null;
    if(this.feed) this._load();
    return this;
  }
  /** Start / stop the datafeed's live ticks. */
  setLive(on){
    this._live = !!on;
    if(!this._live) this._unsubscribe(); else this._subscribe();
    return this;
  }
  isLive(){ return !!this._unsub; }

  /* ───────── look ───────── */

  setType(type){
    if(!TYPES.includes(type)) throw new RangeError('setType: unknown type "' + type + '"');
    this.S.type = type; this._playIntro(); this.legend.sync(true);
    return this;
  }

  /** @param {'dark'|'light'} theme  @param {string} [ui] terminal theme ('' for none) */
  setTheme(theme, ui){
    this.root.dataset.theme = theme === 'light' ? 'light' : 'dark';
    if(ui !== undefined) this.ST.ui = UI_MODE[ui] ? ui : '';
    this._syncUi();
    return this;
  }
  getTheme(){ return {theme: this.root.dataset.theme, ui: this.ST.ui}; }

  /** Merge any ST_DEF keys (same names as the source's settings). */
  applySettings(patch = {}){
    Object.assign(this.ST, patch);
    if('ui' in patch){ if(this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = ''; this._syncUi(); }
    this._afterSettings();
    return this;
  }
  getSettings(){ return {...this.ST}; }

  /** Apply one of the built-in looks by name (source: Templates menu). */
  applyPreset(name){
    const pr = PRESETS.find(p => p[0] === name);
    if(!pr) throw new RangeError('applyPreset: unknown preset "' + name + '"');
    const keep = {}, isTheme = 'ui' in pr[1];
    for(const k of KEEP) keep[k] = this.ST[k];
    if(!isTheme) keep.ui = this.ST.ui;              // chart looks never touch the interface theme
    Object.assign(this.ST, ST_DEF, pr[1], keep); this.ST.look = pr[0];
    this.S.cfg.vol.op = (pr[3] && pr[3].volOp) || IND_DEF.vol.op;
    const mode = isTheme && UI_MODE[this.ST.ui];
    if(mode) this.root.dataset.theme = mode;
    this._syncUi();
    this._afterSettings();
    return this;
  }

  /** Turn the hover card (trader read-out on candle / footprint hover) on or off. Same as applySettings({hoverCard}). */
  setHoverCard(on){ return this.applySettings({hoverCard: !!on}); }
  getHoverCard(){ return !!this.ST.hoverCard; }

  setLogScale(on){
    this.S.log = !!on; this.S.yfix = null; this.sp.delete('rmn'); this.sp.delete('rmx'); this.dirty = true;
    return this;
  }
  getLogScale(){ return this.S.log; }

  /* ───────── indicators ───────── */

  /** Add or update a built-in indicator: vol | sma | ema | bb | rsi. cfg: {p, m, lo, hi, col, w, op}. */
  setIndicator(key, cfg = {}){
    if(!IND_KEYS.includes(key)) throw new RangeError('setIndicator: unknown indicator "' + key + '"');
    const S = this.S, c = S.cfg[key];
    for(const [k, v] of Object.entries(cfg || {})){
      if(!(k in c)) continue;
      if(k === 'col'){ if(isHex(v)) c.col = v; }
      else if(typeof v === 'number' && isFinite(v)) c[k] = k === 'p' ? Math.max(1, Math.round(v)) : v;
    }
    S.ind[key] = true; S.hid[key] = false;
    this._indChanged();
    return this;
  }
  removeIndicator(key){
    if(!IND_KEYS.includes(key)) return this;
    this.S.ind[key] = false; this.S.hid[key] = false;
    this._indChanged();
    return this;
  }
  /** Hide / show an indicator without removing it (the legend eye). */
  setIndicatorVisible(key, visible){
    if(!this.S.ind[key]) return this;
    this.S.hid[key] = !visible;
    this._indChanged();
    return this;
  }
  /** Active indicators: {key: {...settings, visible}} */
  getIndicators(){
    const out = {};
    for(const k of IND_KEYS) if(this.S.ind[k]) out[k] = {...this.S.cfg[k], visible: !this.S.hid[k]};
    return out;
  }

  /* ───────── scripts + custom plots ───────── */

  /**
   * Run user code like the source's Script panel. Arrays: open, high, low, close, volume.
   * Helpers: sma, ema, rsi, highest, lowest, stdev. plot(series, "Name", "#color") draws on the chart.
   * Re-runs automatically when the data changes. Pass the same id to update a script. Throws on errors.
   * @returns {{id, name, plots: {name, color}[]}}
   */
  runScript(src, {id, name} = {}){
    const plots = evalScript(String(src), this.S.data);   // throws → nothing changes
    let s = id != null && this.S.scripts.find(x => x.id === id);
    if(!s){ s = {id: id != null ? id : 'script' + (++this._sid), hid: false}; this.S.scripts.push(s); }
    s.src = String(src); s.name = name || s.name || 'Script ' + this.S.scripts.length; s.plots = plots; s.static = false;
    this._keyPlots(s); this._rebuildPlots();
    return this._scriptInfo(s);
  }
  /** Draw a ready-made series: {id?, name, color, values} (one value per bar, null for gaps). */
  addPlot({id, name, color, values} = {}){
    if(!Array.isArray(values)) throw new TypeError('addPlot: values must be an array');
    let s = id != null && this.S.scripts.find(x => x.id === id);
    if(!s){ s = {id: id != null ? id : 'plot' + (++this._sid), hid: false}; this.S.scripts.push(s); }
    s.static = true; s.src = null; s.name = name || s.name || 'Plot';
    s.plots = [{name: s.name, col: isHex(color) ? color : '#6ea8ff', vals: values.map(v => v == null || !isFinite(v) ? null : +v)}];
    this._keyPlots(s); this._rebuildPlots();
    return this._scriptInfo(s);
  }
  removeScript(id){
    const i = this.S.scripts.findIndex(x => x.id === id);
    if(i > -1){ this.S.scripts.splice(i, 1); this._rebuildPlots(); }
    return this;
  }
  removePlot(id){ return this.removeScript(id); }
  setScriptVisible(id, visible){
    const s = this.S.scripts.find(x => x.id === id);
    if(s){ s.hid = !visible; this._rebuildPlots(); }
    return this;
  }
  getScripts(){ return this.S.scripts.map(s => this._scriptInfo(s)); }

  /* ───────── drawings ───────── */

  /** cursor | trend | hline | vline | rect | fib | measure. After one drawing the tool returns to cursor. */
  setTool(tool){
    if(!TOOLS.includes(tool)) throw new RangeError('setTool: unknown tool "' + tool + '"');
    const S = this.S;
    S.tool = tool; S.creating = null;
    if(tool !== 'cursor' && S.hide) S.hide = false;  // never draw blind
    this._updCursor?.(); this.dirty = true;
    this.emit('toolchange', tool);
    return this;
  }
  getTool(){ return this.S.tool; }
  /** Snap drawing points to the nearest open / high / low / close. */
  setMagnet(on){ this.S.magnet = !!on; return this; }
  getMagnet(){ return this.S.magnet; }
  setDrawingsHidden(hidden){ this.S.hide = !!hidden; if(hidden){ this.S.sel = null; this.S.hov = null; } this.dirty = true; return this; }
  areDrawingsHidden(){ return this.S.hide; }

  /** Drawings of the current symbol: [{id, type, a: {i, p, t}, b?}] */
  getDrawings(){ return clone(cur(this)); }
  /** Replace the current symbol's drawings. Points may give a time `t` or a bar index `i`, plus a price `p`. */
  setDrawings(list = []){
    this.S.drawings[this.S.sym.s] = (list || []).filter(o => o && DRAW_TYPES.includes(o.type) && o.a).map(o => this._normDrawing(o));
    this.S.sel = null; this.S.hov = null; this.dirty = true;
    return this;
  }
  /** Add one drawing, e.g. {type: 'trend', a: {t, p}, b: {t, p}}. Returns its id. Undoable. */
  addDrawing(o){
    if(!o || !DRAW_TYPES.includes(o.type) || !o.a) throw new TypeError('addDrawing: needs {type, a, b?}');
    if(!this.S.data.length) throw new Error('addDrawing: set data first');
    const d = this._normDrawing(o);
    if(!['hline', 'vline'].includes(d.type) && !d.b) throw new TypeError('addDrawing: "' + d.type + '" needs a second point b');
    remember(this); cur(this).push(d); this.dirty = true;
    this.emit('drawing', {action: 'add', drawing: clone(d)});
    return d.id;
  }
  removeDrawing(id){
    const l = cur(this), k = l.findIndex(o => o.id === id);
    if(k > -1){ remember(this); const [o] = l.splice(k, 1); if(this.S.sel === o) this.S.sel = null; this.S.hov = null; this.dirty = true; this.emit('drawing', {action: 'remove', drawing: clone(o)}); }
    return this;
  }
  /** Remove the selected drawing (the Delete key). */
  deleteSelected(){ if(this.S.sel) this.removeDrawing(this.S.sel.id); return this; }
  getSelectedDrawing(){ return this.S.sel ? clone(this.S.sel) : null; }
  clearDrawings(){
    if(!cur(this).length) return this;
    remember(this); this.S.drawings[this.S.sym.s] = []; this.S.sel = null; this.S.hov = null;
    this.legend.toast('Drawings removed  ·  Ctrl + Z to undo'); this.dirty = true;
    this.emit('drawing', {action: 'clear'});
    return this;
  }
  /** Undo the last drawing change (60 steps per symbol). Returns false when there is nothing to undo. */
  undo(){
    const ok = undo(this);
    this.legend.toast(ok ? 'Undone' : 'Nothing to undo');
    if(ok){ this._updCursor?.(); this.emit('drawing', {action: 'undo'}); }
    return ok;
  }

  /* ───────── price lines ───────── */

  /**
   * A horizontal line at a price, with an axis chip and an optional label (the base for alerts / positions).
   * @param {{price:number, color?:string, label?:string, style?:'dashed'|'dotted'|'solid', lineWidth?:number, axisLabel?:boolean, id?:any}} o
   * @returns {{id, update(patch): void, remove(): void}}
   */
  addPriceLine(o = {}){
    if(typeof o.price !== 'number' || !isFinite(o.price)) throw new TypeError('addPriceLine: price must be a number');
    const pl = {id: o.id != null ? o.id : 'pl' + (++this._pid), price: o.price, color: o.color || '', label: o.label || '',
      style: o.style || 'dashed', lineWidth: o.lineWidth || 1, axisLabel: o.axisLabel !== false};
    this.S.priceLines = this.S.priceLines.filter(x => x.id !== pl.id).concat(pl);
    this.dirty = true;
    return {id: pl.id, update: patch => this.updatePriceLine(pl.id, patch), remove: () => this.removePriceLine(pl.id)};
  }
  updatePriceLine(id, patch = {}){
    const pl = this.S.priceLines.find(x => x.id === id);
    if(pl){ for(const k of ['price', 'color', 'label', 'style', 'lineWidth', 'axisLabel']) if(k in patch) pl[k] = patch[k]; this.dirty = true; }
    return this;
  }
  removePriceLine(id){ this.S.priceLines = this.S.priceLines.filter(x => x.id !== id); this.dirty = true; return this; }
  getPriceLines(){ return clone(this.S.priceLines); }

  /* ───────── extensions ───────── */

  /**
   * Draw extra things on the main pane, after drawings and price lines, before the last-price line.
   * fn(ctx, {chips, now, chart}) — push {p, bg, fg} to chips for a price-axis label. Set chart.dirty = true to animate.
   * @returns {() => void} remove
   */
  addRenderLayer(fn){ this._layers.push(fn); this.dirty = true; return () => { this._layers = this._layers.filter(f => f !== fn); this.dirty = true; }; }
  /**
   * Extra pointer behaviour (alerts, positions…). Every method is optional; M is {x, y, in} in chart pixels.
   *   down(M, e) → true if handled (runs first)      plotDown(M, e) → true if handled (cursor tool, inside the plot)
   *   drag(M, drag) for a S.drag.mode you set         move(M, e) after every move
   *   up(drag)    leave(e)    dblclick(M, e) → true if handled    cursor(M, drag) → a CSS cursor or nothing
   * @returns {() => void} remove
   */
  addPointerHook(h){ this._hooks.push(h); return () => { this._hooks = this._hooks.filter(x => x !== h); }; }
  /** Pixel ↔ data helpers for layers and hooks. */
  get coords(){
    const ch = this;
    return {px: i => px(ch, i), py: p => py(ch, p), priceAt: y => priceAt(ch, y), indexAt: x => x / ch.S.view.barW + ch.S.view.start - .5, layout: ch.L};
  }

  /* ───────── view ───────── */

  /** Glide to the latest bar, keeping the zoom (source: jump button). */
  scrollToLatest(){
    const v = this.S.view, n = this.S.data.length; if(!n) return this;
    this.S.tween = {fw: v.barW, fs: v.start, tw: v.barW, ts: n - this.L.pw / v.barW + 10, t0: performance.now(), dur: 320};
    return this;
  }
  /** Show the last `ms` of data (0 / omitted = everything). Source: bottom-bar range buttons. */
  setVisibleRange(ms){
    const n = this.S.data.length; if(!n) return this;
    this._tweenTo(ms ? clamp(Math.round(ms / this.S.tf), 24, n) : n);
    return this;
  }
  fitContent(){ return this.setVisibleRange(0); }
  /** Back to the default view (latest ~120 bars). */
  resetView(){ resetView(this); this.legend.sync(); return this; }
  /** Auto price scale again after a manual axis drag (source: Auto button). */
  resetPriceScale(){ this.S.yfix = null; this.dirty = true; return this; }
  getVisibleRange(){
    if(!this.S.data.length || !this.L.pw) return null;
    const [a, b] = visRange(this);
    return {from: a, to: b, fromTime: timeAt(this, a), toTime: timeAt(this, b), barWidth: this.S.view.barW};
  }

  setLegendCollapsed(on){ this.legend.setCollapsed(!!on); return this; }

  /* ───────── state ───────── */

  /** Everything needed to rebuild this chart's look and annotations (not the bars). Plain JSON — the host decides where to keep it. */
  getState(){
    const S = this.S, n = S.data.length;
    return {
      v: 1,
      symbol: {...S.sym}, timeframe: S.tf, type: S.type,
      theme: this.root.dataset.theme, settings: {...this.ST}, logScale: S.log,
      indicators: {on: {...S.ind}, cfg: clone(S.cfg), hidden: {...S.hid}},
      scripts: S.scripts.map(s => s.static
        ? {id: s.id, name: s.name, hidden: s.hid, plot: {color: s.plots[0].col, values: s.plots[0].vals}}
        : {id: s.id, name: s.name, hidden: s.hid, src: s.src}),
      drawings: clone(S.drawings), priceLines: clone(S.priceLines),
      magnet: S.magnet, drawingsHidden: S.hide, legendCollapsed: this.legend.isCollapsed(),
      view: n ? {barsFromEnd: n - S.view.start, barWidth: S.view.barW} : null,
      priceScale: S.yfix ? {...S.yfix} : null
    };
  }
  /** Restore from getState(). Bars are not part of the state: they come from setData() or the datafeed. */
  setState(st){
    if(!st || typeof st !== 'object') return this;
    const S = this.S;
    if(st.settings){ Object.assign(this.ST, ST_DEF, st.settings); if(this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = ''; }
    if(st.theme) this.root.dataset.theme = st.theme === 'light' ? 'light' : 'dark';
    this._syncUi(); this._syncCandleVars(); this.legend.syncClasses();
    if(TYPES.includes(st.type)) S.type = st.type;
    if('logScale' in st){ S.log = !!st.logScale; this.sp.delete('rmn'); this.sp.delete('rmx'); }
    if(st.indicators){
      for(const k of IND_KEYS){
        S.ind[k] = !!(st.indicators.on || {})[k];
        S.hid[k] = !!(st.indicators.hidden || {})[k];
        if(st.indicators.cfg && st.indicators.cfg[k]) Object.assign(S.cfg[k], st.indicators.cfg[k]);
      }
    }
    if(st.drawings){ S.drawings = clone(st.drawings); S.undo = {}; S.sel = null; S.hov = null; S.creating = null; reanchor(this); }
    if(st.priceLines) S.priceLines = clone(st.priceLines);
    if('magnet' in st) S.magnet = !!st.magnet;
    if('drawingsHidden' in st) S.hide = !!st.drawingsHidden;
    if('legendCollapsed' in st) this.legend.setCollapsed(!!st.legendCollapsed);
    const view = () => {
      const n = S.data.length;
      if(st.view && n){ S.view.barW = clamp(st.view.barWidth, 1.5, maxBarW(this)); S.view.start = n - st.view.barsFromEnd; S.tween = null; S.zt = null; S.inertia = null; clampView(this); }
      S.yfix = st.priceScale ? {...st.priceScale} : null;
    };
    const symChanged = st.symbol && (st.symbol.s !== S.sym.s || (st.timeframe && st.timeframe !== S.tf));
    if(symChanged && this.feed){ this._pendingView = view; this.setSymbol(st.symbol, st.timeframe); }
    else if(st.symbol){ S.sym = Object.assign({dec: 2}, st.symbol); if(typeof st.timeframe === 'number') S.tf = st.timeframe; }
    if(st.scripts){
      S.scripts = [];
      for(const s of st.scripts){
        try{
          if(s.plot) this.addPlot({id: s.id, name: s.name, color: s.plot.color, values: s.plot.values});
          else this.runScript(s.src, {id: s.id, name: s.name});
          if(s.hidden) this.setScriptVisible(s.id, false);
        }catch(err){ this.emit('scripterror', {id: s.id, error: err}); }
      }
    }
    S.cache = computeCache(S.data, S.cfg); this._rebuildPlots(true);
    layout(this);
    if(!(symChanged && this.feed)) view();
    this.legend.sync(true); this.dirty = true;
    this.emit('state');
    return this;
  }

  /** PNG data URL of the chart canvas (source: camera button). */
  screenshot(type = 'image/png'){
    this._draw(performance.now());
    return this.canvas.toDataURL(type);
  }

  /* ───────── lifecycle ───────── */

  resize(){
    if(this._dead) return;
    const L = this.L, v = this.S.view, cv = this.canvas, oldPw = L.pw;
    const end = oldPw ? v.start + oldPw / v.barW : null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.clientWidth, H = cv.clientHeight;
    cv.width = Math.round(W * this.dpr); cv.height = Math.round(H * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    layout(this);
    if(this.S.init && L.pw > 0 && this.S.data.length){ this.S.init = false; resetView(this); }
    else if(end != null && this.S.data.length){ v.start = end - L.pw / v.barW; clampView(this); }
    this._draw(performance.now());
  }

  /** Stop everything and remove every node, listener, timer and frame this chart made. */
  destroy(){
    if(this._dead) return;
    this._dead = true; this._loadTok++;
    this._unsubscribe();
    cancelAnimationFrame(this._raf); clearInterval(this._cd); this._ro.disconnect();
    this._detachPointer(); this.legend.destroy();
    this.root.remove();
    const n = (styleUsers.get(this.doc) || 1) - 1; styleUsers.set(this.doc, n);
    if(n <= 0) this.doc.getElementById('csdk-styles')?.remove();
    this.emit('destroy'); this.clearAll();
  }
  isDestroyed(){ return !!this._dead; }

  /* ───────── internals ───────── */

  _load(){
    const tok = ++this._loadTok, S = this.S;
    this._unsubscribe();
    this.emit('loading', {symbol: {...S.sym}, timeframe: S.tf});
    Promise.resolve().then(() => this.feed.getBars(S.sym, S.tf)).then(bars => {
      if(tok !== this._loadTok || this._dead) return;
      this.setData(bars || []);
      if(this._pendingView){ this._pendingView(); this._pendingView = null; }
      this._subscribe();
    }).catch(err => { if(tok === this._loadTok) this.emit('error', err); });
  }
  _subscribe(){
    if(this._unsub || !this._live || !this.feed || typeof this.feed.subscribe !== 'function' || !this.S.data.length || this._dead) return;
    const tok = this._loadTok;
    const un = this.feed.subscribe(this.S.sym, this.S.tf, bar => { if(tok === this._loadTok && !this._dead) this.update(bar); });
    this._unsub = typeof un === 'function' ? un : () => {};
  }
  _unsubscribe(){ if(this._unsub){ try{ this._unsub(); }catch(_){} this._unsub = null; } }
  _anchor(q){
    const S = this.S, t0 = S.data.length ? S.data[0].t : 0;
    const p = +(q.p ?? q.price);
    if(q.t != null) return {i: (q.t - t0) / S.tf, p, t: +q.t};
    if(q.time != null) return {i: (q.time - t0) / S.tf, p, t: +q.time};
    return {i: +q.i, p, t: t0 + q.i * S.tf};
  }
  _normDrawing(o){ return {id: o.id != null ? o.id : Date.now() + Math.random(), type: o.type, a: this._anchor(o.a), ...(o.b ? {b: this._anchor(o.b)} : {})}; }
  _syncUi(){
    if(this.ST.ui) this.root.dataset.ui = this.ST.ui; else delete this.root.dataset.ui;
    Object.assign(this.C, readTheme(this.root));   // in place: hosts may hold on to chart.C
    this.dirty = true; this.legend?.sync(true);
  }
  _syncCandleVars(){ const s = this.root.style; s.setProperty('--up', this.ST.upCol); s.setProperty('--dn', this.ST.dnCol); }
  _afterSettings(){
    this._syncCandleVars(); this.legend.syncClasses(); this.legend.sync(true);
    if(!this.ST.hoverCard) this.hoverCard?.hide();
    this.dirty = true;
    this.emit('settings', {...this.ST});
  }
  _playIntro(){ this.S.t0 = performance.now(); this.S.intro = !this.reduce && this.ST.reveal; this.dirty = true; }
  _recalc(){
    const S = this.S;
    S.cache = computeCache(S.data, S.cfg);
    for(const s of S.scripts){                      // every script on the chart, against the current bars
      if(s.static) continue;
      try{ s.plots = evalScript(s.src, S.data); this._keyPlots(s); }catch(err){ this.emit('scripterror', {id: s.id, error: err}); }
    }
    this._rebuildPlots(true);
  }
  _keyPlots(s){ s.plots.forEach((p, j) => p.key = 's' + s.id + ':' + j); }
  _rebuildPlots(quiet){
    this.S.plots = this.S.scripts.filter(s => !s.hid).flatMap(s => s.plots);
    this.dirty = true;
    if(!quiet) this.legend.sync(true);
  }
  _scriptInfo(s){ return {id: s.id, name: s.name, visible: !s.hid, plots: s.plots.map(p => ({name: p.name, color: p.col}))}; }
  _indChanged(){
    this.S.cache = computeCache(this.S.data, this.S.cfg);
    layout(this); this.legend.sync(true); this.dirty = true;
    this.emit('indicators', this.getIndicators());
  }
  _legendAction(k, a, el){
    const s = k.startsWith('s:') ? this.S.scripts.find(x => String(x.id) === k.slice(2)) : null;
    if(k.startsWith('s:') && !s) return;
    // listeners may call ev.preventDefault() to replace the built-in behaviour (the terminal UI does)
    const ev = {kind: s ? 'script' : 'indicator', id: s ? s.id : k, action: a === 'del' ? 'remove' : a === 'eye' ? 'toggle' : s ? 'edit' : 'settings',
      el, defaultPrevented: false, preventDefault(){ this.defaultPrevented = true; }};
    this.emit('legendaction', ev);
    if(ev.defaultPrevented) return;
    if(s){
      if(a === 'del') this.removeScript(s.id);
      else if(a === 'eye') this.setScriptVisible(s.id, s.hid);
      return;
    }
    if(a === 'del') this.removeIndicator(k);
    else if(a === 'eye') this.setIndicatorVisible(k, !!this.S.hid[k]);
  }
  _tweenTo(bars){
    this.S.yfix = null;
    const n = this.S.data.length, v = this.S.view, vis = bars + 10;
    const toW = clamp(this.L.pw / vis, 1.5, maxBarW(this)), toStart = n - bars;
    this.S.tween = {fw: v.barW, fs: v.start, tw: toW, ts: toStart, t0: performance.now(), dur: 380};
  }
  /** Footprint types need wide columns: zoom in when one is picked, and back to the old zoom when leaving it. */
  _fitType(fp, instant){
    const S = this.S, v = S.view, pw = this.L.pw, n = S.data.length;
    if(!n || !pw) return;
    let tw;
    if(fp){ if(v.barW < 60) this._preFpW = v.barW; tw = clamp(Math.max(v.barW, 124), 2, 260); }
    else { tw = clamp(this._preFpW || pw / 130, 1.5, 44); if(v.barW <= 44) return; }
    const end = Math.min(v.start + pw / v.barW, n + 1.5);          // keep the right edge (the latest bar) in place
    const ts = end - pw / tw;
    S.yfix = null; S.zt = null; S.inertia = null;
    if(instant || this.reduce){ v.barW = tw; v.start = ts; S.tween = null; clampView(this); }
    else S.tween = {fw: v.barW, fs: v.start, tw, ts, t0: performance.now(), dur: 460};
    this.dirty = true;
  }
  _draw(now){
    if(!this.S.data.length){                       // nothing yet: just the panel colour
      const { W, H } = this.L; if(!W) return;
      this.ctx.fillStyle = this.ST.bg1 || this.C.panel; this.ctx.fillRect(0, 0, W, H); return;
    }
    draw(this, now);
    this.legend.sync();
  }
  _loop(now){
    if(this._dead) return;
    const S = this.S;
    const dt = this._lastNow ? Math.min(.05, Math.max(.001, (now - this._lastNow) / 1000)) : .016; this._lastNow = now;
    if(this.sp.step(dt)) this.dirty = true;
    if(S.tween || S.drag){ S.zt = null; if(S.tween) S.inertia = null; }
    const z = S.zt, ine = S.inertia;
    if(z){                                          // smooth zoom toward the target bar width
      const v = S.view; v.barW += (z.w - v.barW) * (1 - Math.exp(-dt / .075));
      if(Math.abs(z.w - v.barW) < .003){ v.barW = z.w; S.zt = null; }
      v.start = z.idx - z.ax / v.barW; clampView(this); this.dirty = true;
    }
    if(ine){                                        // pan momentum
      const v = S.view, s0 = v.start; v.start += ine.v * dt * 1000; clampView(this); ine.v *= Math.exp(-dt / .32);
      if(v.start === s0 || Math.abs(ine.v * v.barW) < .02) S.inertia = null;
      this.dirty = true;
    }
    const tw = S.tween;
    if(tw){
      const p = clamp((now - tw.t0) / tw.dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      S.view.barW = tw.fw + (tw.tw - tw.fw) * e; S.view.start = tw.fs + (tw.ts - tw.fs) * e;
      if(p >= 1) S.tween = null; clampView(this); this.dirty = true;
    }
    this.legend.frame();
    if(this.dirty || S.intro){ this.dirty = false; this._draw(now); }
    const rk = S.data.length && this.L.pw ? S.view.start.toFixed(3) + '|' + S.view.barW.toFixed(4) + '|' + S.data.length : '';
    if(rk && rk !== this._rangeKey){ this._rangeKey = rk; this.emit('rangechange', this.getVisibleRange()); }
    this._raf = requestAnimationFrame(this._loop);
  }
}

/** Create a chart inside `container`. */
export const createChart = (container, opts) => new Chart(container, opts);
