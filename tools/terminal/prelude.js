// Hand-written adapter: gives the terminal UI code copied from chart (1).html the names it expects
// (S, ST, L, C, M, load, recalc, px, py, …), all backed by one SDK chart instead of the source's built-in engine.
import { createChart } from '../core/chart.js';
import { generateBars } from '../data/demo-feed.js';
import { SYMBOLS, TIMEFRAMES } from '../data/symbols.js';
import { ST_DEF as _ST_DEF, IND_DEF, lastDash as _lastDash, gridDash as _gridDash, crossDash as _crossDash } from '../core/state.js';
import { clamp, pad, hash, rng, gauss, easeBack, easeOut, dist, segDist, rgba, inkFor, chip, AXW, AXH, prefersReducedMotion } from '../core/utils.js';
import { fmtP as _fmtP, fmtV, tp as _tp, hm as _hm, fmtTick as _fmtTick, fmtFull as _fmtFull, countdown as _countdown, MON, DOW, TZS } from '../core/format.js';
import { layout as _layout, resetView as _resetView, clampView as _clampView, px as _px, py as _py, priceAt as _priceAt, timeAt as _timeAt, visRange as _visRange, niceTicks, isOn as _isOn } from '../core/scale.js';
import { IND_KEYS, iname as _iname, idot as _idot, sma, ema, boll, rsi } from '../indicators/index.js';
import { cur as _cur } from '../drawings/hit-test.js';
import { remember as _remember } from '../drawings/history.js';
import { UI_MODE } from '../theme/themes.js';
//#imports-end

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = prefersReducedMotion();
const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

/* ───────── Market data + constants (same objects as the source) ───────── */
const SYMS = SYMBOLS, TFS = TIMEFRAMES, DEF = IND_DEF, ST_DEF = _ST_DEF;
const TYPES = [['candles','Candles','i-candles'],['hollow','Hollow candles','i-hollow'],['bars','Bars','i-bars'],['line','Line','i-line'],['area','Area','i-area'],
  // order flow (footprint) types, drawn by the SDK — src/render/footprint.js
  ['footprint','Footprint','i-footprint'],['fpdelta','Delta footprint','i-fpdelta'],['fpvolume','Volume footprint','i-fpvolume'],['fpprofile','Footprint profile','i-fpprofile']];
// Icons for the footprint types, added to the source's icon sprite (same 24px stroke style)
$('symbol#i-candles')?.parentNode.insertAdjacentHTML('beforeend',
  '<symbol id="i-footprint" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M12 3.5v17M4.5 7.75h15M4.5 12h15M4.5 16.25h15"/></symbol>' +
  '<symbol id="i-fpdelta" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M4.5 12h15M10 7.75h4M12 5.75v4M10 16.25h4"/></symbol>' +
  '<symbol id="i-fpvolume" viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="17" rx="1.5"/><path d="M4.5 7.75h15M4.5 16.25h15"/><rect x="7" y="10.25" width="10" height="3.5" rx=".6" fill="currentColor" fill-opacity=".45"/></symbol>' +
  '<symbol id="i-fpprofile" viewBox="0 0 24 24"><path d="M5 3.5v17M5 6h6M5 9.5h10M5 13h14M5 16.5h8M5 20h4"/></symbol>');
const gen = generateBars;

/* ───────── The chart ───────── */
// Settings + theme come from this browser, like the source (the terminal is the app, so it may persist).
const savedST = (() => { try{ return JSON.parse(localStorage.getItem('chart-settings')) || {}; }catch(_){ return {}; } })();
if(savedST.upCol === '#2fb58a' && savedST.dnCol === '#e2556a'){ delete savedST.upCol; delete savedST.dnCol; }   // old defaults → new defaults
let savedTheme = null; try{ savedTheme = localStorage.getItem('chart-theme'); }catch(_){}
document.documentElement.dataset.theme = savedTheme || 'dark';

const chartBox = $('#chartBox');
const chart = createChart(chartBox, {
  theme: savedTheme || 'dark', frame: false, tooltips: false, keyboard: false,
  symbol: SYMS[0], timeframe: TFS[5][1], settings: savedST,
  indicators: {vol: true, sma: true, ema: false, bb: false, rsi: false},
  ...(opts.chart || {})
});
chartBox.prepend(chart.root);                      // under the alert button, notes and seasonal layers
chart.legend.el.querySelector('.l1').after($('#trade'));   // the source's Buy / Sell box sits under the OHLC row

// S: the chart's own state. Only `tf` differs: the source keeps [label, ms], the SDK keeps ms.
const S = new Proxy(chart.S, {
  get(t, k){ if(k === 'tf') return TFS.find(x => x[1] === t.tf) || ['', t.tf]; return t[k]; },
  set(t, k, v){ if(k === 'tf') t.tf = Array.isArray(v) ? v[1] : v; else t[k] = v; return true; }
});
Object.assign(chart.S, {pos: {}, posHit: null, ahov: null});
chart.setData(gen(chart.S.sym, chart.S.tf), {animate: false});   // the intro plays at boot, as in the source
const ST = chart.ST, L = chart.L, M = chart.M, C = chart.C, SP = chart.sp, cv = chart.canvas;
let UP = ST.upCol, DN = ST.dnCol;
let liveT = 0;                                     // live tick timer — off until the Live button is pressed

/* ───────── Engine calls → SDK ───────── */
const crossDash = () => _crossDash(ST), lastDash = () => _lastDash(ST), gridDash = () => _gridDash(ST);
const tp = t => _tp(t, ST.tz), hm = (d, full) => _hm(d, full, ST.h12);
const fmtP = (v, d = S.sym.dec) => _fmtP(v, d);
const fmtTick = (t, prev) => _fmtTick(t, prev, chart.S.tf, ST), fmtFull = t => _fmtFull(t, chart.S.tf, ST);
const countdown = () => _countdown(S.data[S.data.length - 1].t, chart.S.tf);
const timeAt = i => _timeAt(chart, i), visRange = () => _visRange(chart);
const px = i => _px(chart, i), py = p => _py(chart, p), priceAt = y => _priceAt(chart, y);
const isOn = k => _isOn(chart, k);
const iname = k => _iname(k, S.cfg), idot = k => _idot(k, S.cfg, UP, DN);
const cur = () => _cur(chart), remember = snap => _remember(chart, snap);
const layout = () => _layout(chart), resize = () => chart.resize(), draw = now => chart._draw(now);
const resetView = bars => _resetView(chart, bars), clampView = () => _clampView(chart);
const playIntro = () => chart._playIntro();
const syncLegend = () => chart.legend.sync(), invalidateLegend = () => chart.legend.invalidate();
const undo = () => chart.undo(), updCursor = () => chart._updCursor && chart._updCursor();
function setTool(t){ chart.setTool(t); }
function recalc(){ chart._recalc(); syncScrList(); }
function readTheme(){ chart.setTheme(document.documentElement.dataset.theme, ST.ui); }
function load(replay = true){
  chart.setSymbol(chart.S.sym, chart.S.tf);
  chart.setData(gen(chart.S.sym, chart.S.tf), {animate: replay});
  syncLegend(); syncInfo(); syncWatch(); syncTrade(); syncScrList();
}
function setLegendCollapsed(on){
  chart.setLegendCollapsed(on);
  if(on && popK) closePop();
  try{ localStorage.setItem('chart-legend-min', on ? '1' : ''); }catch(_){}
}
