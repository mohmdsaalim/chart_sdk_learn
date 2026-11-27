// Defaults, copied from chart (1).html (DEF, ST_DEF, the chart part of S).
import { SYMBOLS, TIMEFRAMES } from '../data/symbols.js';

export const TYPES = ['candles', 'hollow', 'bars', 'line', 'area', 'footprint', 'fpdelta', 'fpvolume', 'fpprofile'];

/** Indicator defaults (source: DEF). */
export const IND_DEF = {
  vol: {op: 26},
  sma: {p: 20, col: '#e9b44c', w: 1.2},
  ema: {p: 50, col: '#6ea8ff', w: 1.2},
  bb:  {p: 20, m: 2, col: '#b393ff', w: 1},
  rsi: {p: 14, lo: 30, hi: 70, col: '#b393ff', w: 1.2}
};

/** Chart settings (source: ST_DEF). '' colours mean "follow the theme".
 *  Same names as the source, so a saved source settings object can be passed straight in. */
export const ST_DEF = {bgType:'solid', bg1:'', bg2:'', gridH:true, gridV:true, gridCol:'', gridOp:35, cross:'dashed', crossCol:'', wm:false,
  upCol:'#089981', dnCol:'#f23645', body:72, wick:true, lastLine:true, lastLabel:true, cd:true,
  yLabels:true, xLabels:true, h12:false, padTop:8, padBot:8, axisCol:'', axisSize:11,
  trade:true, posLine:true, ohlc:true, scrDock:'right', edWrap:true, ui:'', tplScope:'terminal', look:'', spooky:true, festive:true,
  bodyOn:true, borderOn:false, borderUp:'', borderDn:'', wickUp:'', wickDn:'',
  aZoom:true, momentum:true, aScale:true, aPrice:true, reveal:true, tz:'local', wmDesc:true,
  sTitle:true, sChg:true, iTitle:true, iVal:true, lBg:false, lastStyle:'dotted',
  crossMode:'both', crossDash:2, crossGap:3, crossW:1, gridStyle:'solid',
  hoverCard:true, fpTick:0};   // hoverCard: trader read-out on candle hover; fpTick: footprint tick size (0 = auto)

export const lastDash = st => st.lastStyle === 'solid' ? [] : st.lastStyle === 'dashed' ? [4, 3] : [1.5, 3];
export const gridDash = st => st.gridStyle === 'dashed' ? [4, 4] : st.gridStyle === 'dotted' ? [1, 3] : [];
export const crossDash = st => st.cross === 'solid' ? [] : st.cross === 'dotted' ? [1, st.crossGap] : [st.crossDash, st.crossGap];

const clone = o => JSON.parse(JSON.stringify(o));

/** Fresh per-instance chart state (the chart part of the source's S). */
export function createState(opts = {}){
  const ind = {vol: true, sma: true, ema: false, bb: false, rsi: false};   // same start-up set as the source
  if(opts.indicators) for(const [k, v] of Object.entries(opts.indicators)) ind[k] = !!v;
  const cfg = clone(IND_DEF);
  if(opts.indicators) for(const [k, v] of Object.entries(opts.indicators)) if(v && typeof v === 'object' && cfg[k]) Object.assign(cfg[k], v);
  return {
    sym: Object.assign({dec: 2}, opts.symbol || SYMBOLS[0]),
    tf: typeof opts.timeframe === 'number' ? opts.timeframe : TIMEFRAMES[5][1],
    type: TYPES.includes(opts.type) ? opts.type : 'candles',
    ind, cfg, hid: {},
    data: [], cache: {sma: [], ema: [], bb: {U: [], M: [], L: []}, rsi: []}, log: !!opts.logScale,
    view: {start: 0, barW: 7}, init: true,
    t0: 0, intro: false, tween: null, yfix: null, liveT: null,
    zt: null, inertia: null, drag: null, rsiY: null,
    scripts: [], plots: [],
    tool: 'cursor', magnet: false, hide: false,
    drawings: {}, undo: {}, sel: null, hov: null, creating: null,
    priceLines: []
  };
}
