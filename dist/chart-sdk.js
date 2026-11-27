var ChartSDK = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.js
  var index_exports = {};
  __export(index_exports, {
    CSS: () => CSS2,
    Chart: () => Chart,
    DEFAULT_SETTINGS: () => ST_DEF,
    DRAW_TYPES: () => DRAW_TYPES,
    DemoFeed: () => DemoFeed,
    ICON_NAMES: () => ICON_NAMES,
    INDICATOR_DEFAULTS: () => IND_DEF,
    IND_KEYS: () => IND_KEYS,
    PRESETS: () => PRESETS,
    SCRIPT_EXAMPLES: () => SCRIPT_EXAMPLES,
    SYMBOLS: () => SYMBOLS,
    TIMEFRAMES: () => TIMEFRAMES,
    TIME_ZONES: () => TZS,
    TOOLS: () => TOOLS,
    TYPES: () => TYPES,
    UI_MODE: () => UI_MODE,
    createChart: () => createChart,
    evalScript: () => evalScript,
    findSymbol: () => findSymbol,
    fmtFull: () => fmtFull,
    fmtP: () => fmtP,
    fmtV: () => fmtV,
    generateBars: () => generateBars,
    icon: () => icon,
    indicators: () => math_exports,
    tfLabel: () => tfLabel,
    version: () => version
  });

  // src/core/emitter.js
  var Emitter = class {
    constructor() {
      this._h = /* @__PURE__ */ new Map();
    }
    on(ev, fn) {
      if (!this._h.has(ev)) this._h.set(ev, /* @__PURE__ */ new Set());
      this._h.get(ev).add(fn);
      return () => this.off(ev, fn);
    }
    off(ev, fn) {
      const s = this._h.get(ev);
      if (s) {
        fn ? s.delete(fn) : s.clear();
      }
    }
    emit(ev, arg) {
      const s = this._h.get(ev);
      if (s) for (const fn of [...s]) {
        try {
          fn(arg);
        } catch (e) {
          console.error(e);
        }
      }
    }
    clearAll() {
      this._h.clear();
    }
  };

  // src/core/springs.js
  var Springs = class {
    constructor(reduce = false) {
      this.map = /* @__PURE__ */ new Map();
      this.fr = 0;
      this.reduce = reduce;
    }
    /** Ease towards `target`; returns the current value. */
    sm(key, target, k = 45) {
      const s = this.map.get(key);
      if (this.reduce || !s || this.fr - s.f > 1 || !isFinite(s.x)) {
        this.map.set(key, { x: target, v: 0, t: target, k, f: this.fr });
        return target;
      }
      s.t = target;
      s.k = k;
      s.f = this.fr;
      return s.x;
    }
    /** Pin a spring at a value (no motion). */
    pin(key, x, k) {
      this.map.set(key, { x, v: 0, t: x, k, f: this.fr });
    }
    delete(key) {
      this.map.delete(key);
    }
    clear() {
      this.map.clear();
    }
    /** Advance all springs by dt seconds. Returns true while any is still moving. */
    step(dt) {
      let busy = false;
      const n = Math.ceil(dt * 240), h = dt / n;
      for (const s of this.map.values()) {
        if (s.x === s.t && s.v === 0) continue;
        const dmp = 2 * Math.sqrt(s.k);
        for (let i = 0; i < n; i++) {
          s.v += (s.k * (s.t - s.x) - dmp * s.v) * h;
          s.x += s.v * h;
        }
        const eps = (Math.abs(s.t) + 1e-6) * 2e-7;
        if (Math.abs(s.t - s.x) < eps && Math.abs(s.v) < eps * 20) {
          s.x = s.t;
          s.v = 0;
        } else busy = true;
      }
      return busy;
    }
  };

  // src/data/symbols.js
  var SYMBOLS = [
    { s: "BTCUSD", d: "Bitcoin / US Dollar", x: "Crypto", t: "crypto", p: 67420, dec: 2, vol: 0.028, v: 900 },
    { s: "ETHUSD", d: "Ethereum / US Dollar", x: "Crypto", t: "crypto", p: 3510.4, dec: 2, vol: 0.032, v: 5200 },
    { s: "SOLUSD", d: "Solana / US Dollar", x: "Crypto", t: "crypto", p: 168.4, dec: 2, vol: 0.04, v: 7e3 },
    { s: "NIFTY", d: "Nifty 50 Index", x: "NSE", t: "index", p: 24350.6, dec: 2, vol: 9e-3, v: 2400 },
    { s: "SPX", d: "S&P 500 Index", x: "SP", t: "index", p: 5885.7, dec: 2, vol: 8e-3, v: 3e3 },
    { s: "RELIANCE", d: "Reliance Industries", x: "NSE", t: "stock", p: 2945.3, dec: 2, vol: 0.016, v: 8e3 },
    { s: "AAPL", d: "Apple Inc.", x: "NASDAQ", t: "stock", p: 228.4, dec: 2, vol: 0.015, v: 6e3 },
    { s: "MSFT", d: "Microsoft Corporation", x: "NASDAQ", t: "stock", p: 421.3, dec: 2, vol: 0.014, v: 5e3 },
    { s: "AMZN", d: "Amazon.com, Inc.", x: "NASDAQ", t: "stock", p: 186.5, dec: 2, vol: 0.018, v: 6500 },
    { s: "TSLA", d: "Tesla, Inc.", x: "NASDAQ", t: "stock", p: 252.1, dec: 2, vol: 0.034, v: 7e3 },
    { s: "NVDA", d: "NVIDIA Corporation", x: "NASDAQ", t: "stock", p: 138.7, dec: 2, vol: 0.03, v: 9e3 },
    { s: "ES1!", d: "E-mini S&P 500 Futures", x: "CME", t: "futures", p: 5890.25, dec: 2, vol: 9e-3, v: 4e3 },
    { s: "NQ1!", d: "E-mini Nasdaq-100 Futures", x: "CME", t: "futures", p: 20450.5, dec: 2, vol: 0.012, v: 3500 },
    { s: "CL1!", d: "Crude Oil Futures", x: "NYMEX", t: "futures", p: 71.85, dec: 2, vol: 0.018, v: 5200 },
    { s: "GC1!", d: "Gold Futures", x: "COMEX", t: "futures", p: 2756.8, dec: 2, vol: 9e-3, v: 2600 },
    { s: "BTC1!", d: "Bitcoin Futures", x: "CME", t: "futures", p: 67890, dec: 2, vol: 0.028, v: 1200 },
    { s: "EURUSD", d: "Euro / US Dollar", x: "Forex", t: "forex", p: 1.0824, dec: 5, vol: 45e-4, v: 3e3 },
    { s: "GBPUSD", d: "British Pound / US Dollar", x: "Forex", t: "forex", p: 1.2951, dec: 5, vol: 5e-3, v: 2800 },
    { s: "XAUUSD", d: "Gold Spot / US Dollar", x: "Metal", t: "metal", p: 2742.5, dec: 2, vol: 9e-3, v: 1800 }
  ];
  var TIMEFRAMES = [["1m", 6e4], ["5m", 3e5], ["15m", 9e5], ["1h", 36e5], ["4h", 144e5], ["1D", 864e5], ["1W", 6048e5]];
  var tfLabel = (ms) => (TIMEFRAMES.find((t) => t[1] === ms) || [])[0] || "";
  var findSymbol = (s) => SYMBOLS.find((x) => x.s === s) || null;

  // src/core/state.js
  var TYPES = ["candles", "hollow", "bars", "line", "area", "footprint", "fpdelta", "fpvolume", "fpprofile"];
  var IND_DEF = {
    vol: { op: 26 },
    sma: { p: 20, col: "#e9b44c", w: 1.2 },
    ema: { p: 50, col: "#6ea8ff", w: 1.2 },
    bb: { p: 20, m: 2, col: "#b393ff", w: 1 },
    rsi: { p: 14, lo: 30, hi: 70, col: "#b393ff", w: 1.2 }
  };
  var ST_DEF = {
    bgType: "solid",
    bg1: "",
    bg2: "",
    gridH: true,
    gridV: true,
    gridCol: "",
    gridOp: 35,
    cross: "dashed",
    crossCol: "",
    wm: false,
    upCol: "#089981",
    dnCol: "#f23645",
    body: 72,
    wick: true,
    lastLine: true,
    lastLabel: true,
    cd: true,
    yLabels: true,
    xLabels: true,
    h12: false,
    padTop: 8,
    padBot: 8,
    axisCol: "",
    axisSize: 11,
    trade: true,
    posLine: true,
    ohlc: true,
    scrDock: "right",
    edWrap: true,
    ui: "",
    tplScope: "terminal",
    look: "",
    spooky: true,
    festive: true,
    bodyOn: true,
    borderOn: false,
    borderUp: "",
    borderDn: "",
    wickUp: "",
    wickDn: "",
    aZoom: true,
    momentum: true,
    aScale: true,
    aPrice: true,
    reveal: true,
    tz: "local",
    wmDesc: true,
    sTitle: true,
    sChg: true,
    iTitle: true,
    iVal: true,
    lBg: false,
    lastStyle: "dotted",
    crossMode: "both",
    crossDash: 2,
    crossGap: 3,
    crossW: 1,
    gridStyle: "solid",
    hoverCard: true,
    fpTick: 0
  };
  var lastDash = (st) => st.lastStyle === "solid" ? [] : st.lastStyle === "dashed" ? [4, 3] : [1.5, 3];
  var gridDash = (st) => st.gridStyle === "dashed" ? [4, 4] : st.gridStyle === "dotted" ? [1, 3] : [];
  var crossDash = (st) => st.cross === "solid" ? [] : st.cross === "dotted" ? [1, st.crossGap] : [st.crossDash, st.crossGap];
  var clone = (o) => JSON.parse(JSON.stringify(o));
  function createState(opts = {}) {
    const ind = { vol: true, sma: true, ema: false, bb: false, rsi: false };
    if (opts.indicators) for (const [k, v] of Object.entries(opts.indicators)) ind[k] = !!v;
    const cfg = clone(IND_DEF);
    if (opts.indicators) {
      for (const [k, v] of Object.entries(opts.indicators)) if (v && typeof v === "object" && cfg[k]) Object.assign(cfg[k], v);
    }
    return {
      sym: Object.assign({ dec: 2 }, opts.symbol || SYMBOLS[0]),
      tf: typeof opts.timeframe === "number" ? opts.timeframe : TIMEFRAMES[5][1],
      type: TYPES.includes(opts.type) ? opts.type : "candles",
      ind,
      cfg,
      hid: {},
      data: [],
      cache: { sma: [], ema: [], bb: { U: [], M: [], L: [] }, rsi: [] },
      log: !!opts.logScale,
      view: { start: 0, barW: 7 },
      init: true,
      t0: 0,
      intro: false,
      tween: null,
      yfix: null,
      liveT: null,
      zt: null,
      inertia: null,
      drag: null,
      rsiY: null,
      scripts: [],
      plots: [],
      tool: "cursor",
      magnet: false,
      hide: false,
      drawings: {},
      undo: {},
      sel: null,
      hov: null,
      creating: null,
      priceLines: []
    };
  }

  // src/core/utils.js
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var pad = (n) => String(n).padStart(2, "0");
  var AXW = 76;
  var AXH = 24;
  var prefersReducedMotion = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
    return h >>> 0;
  }
  function rng(a) {
    return () => {
      a |= 0;
      a = a + 1831565813 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function gauss(r) {
    let u = 0;
    while (!u) u = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283185307 * r());
  }
  var easeBack = (p) => {
    const c1 = 1.05, c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  };
  var easeOut = (p) => 1 - Math.pow(1 - p, 3);
  var dist = (x1, y1, x2, y2) => Math.hypot(x1 - x2, y1 - y2);
  function segDist(x, y, x1, y1, x2, y2) {
    const dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
    let t = l ? ((x - x1) * dx + (y - y1) * dy) / l : 0;
    t = clamp(t, 0, 1);
    return dist(x, y, x1 + t * dx, y1 + t * dy);
  }
  var rgba = (h, a) => {
    const n = parseInt(h.slice(1), 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  };
  var hexCv = null;
  function hex6(col) {
    hexCv || (hexCv = document.createElement("canvas").getContext("2d"));
    hexCv.fillStyle = "#000";
    hexCv.fillStyle = col;
    const v = hexCv.fillStyle;
    if (v[0] === "#") return v;
    return "#" + v.match(/[\d.]+/g).slice(0, 3).map((n) => (+n | 0).toString(16).padStart(2, "0")).join("");
  }
  var inkMemo = /* @__PURE__ */ new Map();
  var inkFor = (col) => {
    let v = inkMemo.get(col);
    if (v) return v;
    const h = hex6(col), r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16);
    v = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? "#16171b" : "#fff";
    inkMemo.set(col, v);
    return v;
  };
  function chip(c, text, x, y, bg, fg, w = AXW - 6, h = 18) {
    c.fillStyle = bg;
    c.beginPath();
    c.roundRect(x, y - h / 2, w, h, 3);
    c.fill();
    c.fillStyle = fg;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x + w / 2, y + 0.5);
  }

  // src/orderflow/footprint.js
  var FP_TYPES = ["footprint", "fpdelta", "fpvolume", "fpprofile"];
  var isFootprint = (t) => FP_TYPES.includes(t);
  var NICE = [1, 2, 2.5, 5];
  function niceStep(x) {
    if (!(x > 0)) return 1;
    const p = Math.pow(10, Math.floor(Math.log10(x)));
    for (const m of NICE) if (m * p >= x * (1 - 1e-9)) return m * p;
    return 10 * p;
  }
  function baseTick(data) {
    const n = data.length;
    if (!n) return 1;
    const rs = [];
    for (let i = Math.max(0, n - 300); i < n; i++) rs.push(data[i].h - data[i].l);
    rs.sort((x, y) => x - y);
    const med = rs[rs.length >> 1] || Math.abs(data[n - 1].c) * 1e-3;
    return niceStep(Math.max(med / 50, Math.abs(data[n - 1].c) * 1e-7, 1e-9));
  }
  function footprintBar(b, tick) {
    const K = (p) => Math.round(p / tick);
    const bar = { t: b.t, o: K(b.o), h: K(b.h), l: K(b.l), c: K(b.c), v: 0, d: 0, rows: /* @__PURE__ */ new Map(), ver: 0, _c: null };
    if (Array.isArray(b.levels) && b.levels.length) {
      for (const lv of b.levels) {
        const k = K(lv.p), r = bar.rows.get(k) || { b: 0, a: 0 };
        r.b += +lv.bid || 0;
        r.a += +lv.ask || 0;
        bar.rows.set(k, r);
        if (k > bar.h) bar.h = k;
        if (k < bar.l) bar.l = k;
      }
    } else synth(b, bar);
    for (const r of bar.rows.values()) {
      bar.v += r.a + r.b;
      bar.d += r.a - r.b;
    }
    return bar;
  }
  function synth(b, bar) {
    const r = rng(hash("fp" + b.t));
    const lo = bar.l, hi = bar.h, n = hi - lo + 1, range = Math.max(1, hi - lo);
    const center = (bar.o + bar.c) / 2 + (r() - 0.5) * range * 0.3;
    const sig = range * (0.26 + r() * 0.2) + 0.6;
    const dir = Math.sign(bar.c - bar.o), strength = Math.min(1, Math.abs(bar.c - bar.o) / range);
    const ws = [];
    let tot = 0;
    for (let k = lo; k <= hi; k++) {
      const z = (k - center) / sig;
      const w = (Math.exp(-z * z / 2) + 0.1) * (0.5 + r()) * (k === bar.c || k === bar.o ? 1.25 : 1);
      ws.push(w);
      tot += w;
    }
    const V = b.v > 0 ? b.v : n * 50;
    for (let j = 0; j < n; j++) {
      const vol = V * ws[j] / tot, pos = n > 1 ? j / (n - 1) : 0.5;
      let s = 0.5 + dir * strength * 0.16 + (pos - 0.5) * dir * 0.14 + (r() - 0.5) * 0.34;
      if (r() < 0.07) s = r() < 0.5 ? 0.1 : 0.9;
      s = Math.min(0.95, Math.max(0.05, s));
      bar.rows.set(lo + j, { a: vol * s, b: vol * (1 - s) });
    }
  }

  // src/core/scale.js
  var maxBarW = (ch) => isFootprint(ch.S.type) ? 260 : 44;
  var isOn = (ch, k) => !!ch.S.ind[k] && !ch.S.hid[k];
  function layout(ch) {
    const L = ch.L, cv = ch.canvas;
    L.W = cv.clientWidth;
    L.H = cv.clientHeight;
    L.pw = L.W - AXW;
    const area = L.H - AXH;
    L.rsiH = isOn(ch, "rsi") ? Math.round(area * 0.2) : 0;
    L.mh = area - L.rsiH;
  }
  var px = (ch, i) => (i + 0.5 - ch.S.view.start) * ch.S.view.barW;
  var py = (ch, p) => {
    const R = ch.R;
    return (R.mx - R.f(p)) / (R.mx - R.mn) * ch.L.mh;
  };
  var priceAt = (ch, y) => {
    const R = ch.R;
    return R.inv(R.mx - y / ch.L.mh * (R.mx - R.mn));
  };
  function timeAt(ch, i) {
    const d = ch.S.data, n = d.length, ms = ch.S.tf;
    return i < 0 ? d[0].t + i * ms : i < n ? d[i].t : d[n - 1].t + (i - (n - 1)) * ms;
  }
  function visRange(ch) {
    const v = ch.S.view, n = ch.S.data.length;
    return [Math.max(0, Math.floor(v.start)), Math.min(n - 1, Math.ceil(v.start + ch.L.pw / v.barW))];
  }
  function calcRange(ch) {
    const S = ch.S, ST = ch.ST, sp = ch.sp;
    const [a, b] = visRange(ch), d = S.data;
    let lo = Infinity, hi = -Infinity;
    for (let i = a; i <= b; i++) {
      if (d[i].l < lo) lo = d[i].l;
      if (d[i].h > hi) hi = d[i].h;
    }
    if (!isFinite(lo)) {
      const c = d[d.length - 1].c;
      lo = c * 0.99;
      hi = c * 1.01;
    }
    const f = S.log ? Math.log : (x) => x, inv = S.log ? Math.exp : (x) => x;
    let mn = f(lo), mx = f(hi);
    const rg = mx - mn || mx * 0.01;
    mx += rg * ST.padTop / 100;
    mn -= rg * (ST.padBot / 100 + (isOn(ch, "vol") ? 0.17 : 0));
    if (S.yfix) {
      mn = S.yfix.mn;
      mx = S.yfix.mx;
      sp.pin("rmn", mn, 120);
      sp.pin("rmx", mx, 120);
    } else if (ST.aScale) {
      mn = sp.sm("rmn", mn, 120);
      mx = sp.sm("rmx", mx, 120);
    }
    ch.R = { mn, mx, f, inv };
  }
  function niceTicks(lo, hi, cnt) {
    const raw = (hi - lo) / cnt, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    const st = (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p, out = [];
    for (let v = Math.ceil(lo / st) * st; v <= hi; v += st) out.push(+v.toFixed(10));
    return out;
  }
  function resetView(ch, bars) {
    const S = ch.S, L = ch.L, n = S.data.length;
    const fp = isFootprint(S.type);
    bars = Math.min(n, bars || (fp ? Math.max(4, Math.round(L.pw / 130)) : L.pw && L.pw < 520 ? 55 : 120));
    const vis = bars + (fp ? 1.5 : 10);
    S.view.barW = clamp(L.pw / vis, 2, fp ? 260 : 40);
    S.view.start = n - bars;
    S.tween = null;
    S.yfix = null;
    ch.dirty = true;
  }
  function clampView(ch) {
    const v = ch.S.view, n = ch.S.data.length, vis = ch.L.pw / v.barW;
    v.start = clamp(v.start, -vis + 8, n - vis + vis * 0.6);
  }

  // src/theme/tokens.css
  var tokens_default = `/* Chart SDK tokens \u2014 copied verbatim from chart (1).html, scoped from :root to .csdk.
   Only the shell changes with the theme. Candle colours are identical in light and dark. */
.csdk{
  --up:#089981; --dn:#f23645;          /* TradingView's default candle green / red */
  --buy:#26a07b; --sell:#d94a61;
  --ease:cubic-bezier(.2,.8,.2,1);
  --ease2:cubic-bezier(.16,1,.3,1);
  --pop:cubic-bezier(.34,1.56,.64,1);   /* tiny overshoot for tooltips */
  --r:5px; --gap:3px; --bw:1px;
  --sellBg:color-mix(in srgb,var(--sell) 15%,transparent); --buyBg:color-mix(in srgb,var(--buy) 15%,transparent);
}
.csdk[data-theme="dark"]{
  --bg:#0f1013; --panel:#050505; --panel2:#0a0a0b;
  --bd:#1c1f26; --bd2:#262a33; --tipbg:rgba(21,23,29,.94); --tipbd:rgba(255,255,255,.11); --tipsh:0 10px 24px -10px rgba(0,0,0,.8); --glass:rgba(10,10,12,.74); --sellT:#f27a8c; --buyT:#4cc9a0;
  --sx-c:#5d636e; --sx-s:#7fd1a8; --sx-n:#f0a35e; --sx-k:#c3a6ff; --sx-l:#f0a35e; --sx-v:#6fcfe0; --sx-f:#8fa8ff; --sx-o:#9aa3b2; --sx-x:#e9c46a; --sx-sel:rgba(143,168,255,.26);
  --line:rgba(255,255,255,.085); --line2:rgba(255,255,255,.16);
  --txt:#e9ebef; --mut:#80868f; --dim:#4b5059;
  --hl:rgba(255,255,255,.065); --pill:rgba(255,255,255,.05); --selb:rgba(255,255,255,.2);
  --grid:rgba(255,255,255,.04); --cross:rgba(255,255,255,.34);
  --lbl:#1b1e24; --lbltx:#f1f3f6; --acc:#8fa8ff; --shadow:0 14px 40px rgba(0,0,0,.7);
}
.csdk[data-theme="light"]{
  --bg:#e3e6eb; --panel:#ffffff; --panel2:#ffffff;
  --bd:#d9dde4; --bd2:#cdd2da; --tipbg:rgba(255,255,255,.96); --tipbd:rgba(20,23,28,.13); --tipsh:0 10px 24px -10px rgba(20,23,28,.28); --glass:rgba(255,255,255,.84); --sellT:#c63c53; --buyT:#1b8763;
  --sx-c:#8a929e; --sx-s:#1f8a5b; --sx-n:#c2570c; --sx-k:#7c3aed; --sx-l:#c2570c; --sx-v:#0e7490; --sx-f:#3b5bdb; --sx-o:#5b6472; --sx-x:#a16207; --sx-sel:rgba(59,91,219,.18);
  --line:#e2e5ea; --line2:#c9cfd8;
  --txt:#07090c; --mut:#363d48; --dim:#6a7280;
  --hl:rgba(20,23,28,.07); --pill:rgba(20,23,28,.05); --selb:rgba(20,23,28,.24);
  --grid:rgba(20,23,28,.055); --cross:rgba(20,23,28,.4);
  --lbl:#1a1d23; --lbltx:#fff; --acc:#3b5bdb; --shadow:0 14px 40px rgba(20,23,28,.14);
}
.csdk[data-theme="dark"][data-ui="graphite"]{--bg:#1a1c21; --panel:#1a1c21; --panel2:#1f2127; --line:#2a2c30; --line2:#3b3d44; --bd:#35373d; --bd2:#3b3d44; --txt:#d8dee9; --mut:#959aa5; --dim:#6e737d; --hl:rgba(255,255,255,.087); --pill:rgba(255,255,255,.052); --grid:rgba(255,255,255,.035); --cross:#868b96; --lbl:#3b3d44; --lbltx:#d8dee9; --acc:#d97757; --glass:rgba(26,28,33,.86); --tipbg:rgba(31,33,39,.97); --tipbd:rgba(255,255,255,.09); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="orchid"]{--bg:#16131b; --panel:#16131b; --panel2:#1c1823; --line:#26212f; --line2:#352e40; --bd:#2d2738; --bd2:#372f43; --txt:#e7e2ee; --mut:#9d94ab; --dim:#6c6479; --hl:rgba(235,225,250,.07); --pill:rgba(235,225,250,.045); --grid:rgba(235,225,250,.03); --cross:#7d7490; --lbl:#2f2839; --lbltx:#e7e2ee; --acc:#b49cf5; --glass:rgba(22,19,27,.86); --tipbg:rgba(29,24,36,.97); --tipbd:rgba(235,225,250,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="obsidian"]{--bg:#111111; --panel:#111111; --panel2:#171717; --line:#222222; --line2:#333333; --bd:#2a2a2a; --bd2:#343434; --txt:#ece8df; --mut:#9c978d; --dim:#6b675f; --hl:rgba(255,250,235,.07); --pill:rgba(255,250,235,.045); --grid:rgba(255,250,235,.03); --cross:#7f7a70; --lbl:#2c2b28; --lbltx:#ece8df; --acc:#e3c07a; --glass:rgba(17,17,17,.86); --tipbg:rgba(23,23,23,.97); --tipbd:rgba(255,250,235,.1); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="light"][data-ui="paper"]{--bg:#f3efe7; --panel:#f3efe7; --panel2:#faf8f3; --line:#e2dccf; --line2:#cfc7b6; --bd:#ddd6c8; --bd2:#d2cab9; --txt:#1f1d1a; --mut:#6f685c; --dim:#9b9384; --hl:rgba(31,29,26,.06); --pill:rgba(31,29,26,.045); --grid:rgba(31,29,26,.05); --cross:#8c8475; --lbl:#1f1d1a; --lbltx:#f3efe7; --acc:#2b59c3; --glass:rgba(250,248,243,.9); --tipbg:rgba(250,248,243,.98); --tipbd:rgba(31,29,26,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
.csdk[data-theme="light"][data-ui="porcelain"]{--bg:#f3f5f8; --panel:#f3f5f8; --panel2:#ffffff; --line:#e3e7ed; --line2:#ccd3dd; --bd:#dde2e9; --bd2:#d0d7e1; --txt:#161b26; --mut:#5f6b7d; --dim:#95a0b0; --hl:rgba(22,27,38,.06); --pill:rgba(22,27,38,.045); --grid:rgba(22,27,38,.05); --cross:#8a95a6; --lbl:#161b26; --lbltx:#f3f5f8; --acc:#4f5bd5; --glass:rgba(255,255,255,.9); --tipbg:rgba(255,255,255,.98); --tipbd:rgba(22,27,38,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(40,45,60,.22); --shadow:0 14px 40px rgba(40,45,60,.14)}
.csdk[data-theme="dark"][data-ui="halloween"]{--bg:#120d16; --panel:#120d16; --panel2:#19121e; --line:#241a2b; --line2:#35273e; --bd:#2c2034; --bd2:#38293f; --txt:#f2e6d8; --mut:#a8939f; --dim:#6f5f6c;
  --hl:rgba(255,200,150,.07); --pill:rgba(255,200,150,.045); --grid:rgba(255,200,150,.03); --cross:#8a6f8f; --lbl:#2e2036; --lbltx:#f2e6d8; --acc:#ff8a1f;
  --glass:rgba(18,13,22,.86); --tipbg:rgba(25,18,30,.97); --tipbd:rgba(255,200,150,.12); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="xmas"]{--bg:#0b1311; --panel:#0b1311; --panel2:#101a17; --line:#18241f; --line2:#24352e; --bd:#1d2b26; --bd2:#263830; --txt:#eef3ee; --mut:#93a69c; --dim:#5f7268;
  --hl:rgba(220,245,230,.07); --pill:rgba(220,245,230,.045); --grid:rgba(220,245,230,.03); --cross:#6f8a7d; --lbl:#1f2f29; --lbltx:#eef3ee; --acc:#ef5350;
  --glass:rgba(11,19,17,.86); --tipbg:rgba(16,26,23,.97); --tipbd:rgba(220,245,230,.11); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.6)}
.csdk[data-theme="dark"][data-ui="crimson"]{--bg:#000; --panel:#030000; --panel2:#070101; --line:#220909; --line2:#341111; --bd:#230a0a; --bd2:#311010; --txt:#f3e6e3; --mut:#b08c88; --dim:#6f4e4b;
  --hl:rgba(255,120,110,.07); --pill:rgba(255,120,110,.045); --grid:rgba(255,120,110,.03); --cross:#8a5a56; --lbl:#2e0f0f; --lbltx:#f3e6e3; --acc:#ff4d4d;
  --glass:rgba(6,1,1,.86); --tipbg:rgba(10,2,2,.97); --tipbd:rgba(255,120,110,.13); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.9); --shadow:0 14px 40px rgba(0,0,0,.8)}
.csdk{--cw:1px}
/* Hairline borders on high-density screens (one device pixel), a touch brighter so they still read */
@media (min-resolution:2dppx){
  .csdk{--bw:.5px}
  .csdk[data-theme="dark"]{--bd:#2a2e37; --bd2:#343944}
  .csdk[data-theme="light"]{--bd:#c9ced7; --bd2:#bfc5cf}
}

/* Readability: in dark mode (every dark terminal theme too) text and icons are pure white.
   Placed last so it wins over the theme blocks above. Opt out per chart with createChart(el, {contrast: 'normal'}). */
/* Matte Black: flat, low-sheen near-black surfaces */
.csdk[data-theme="dark"][data-ui="matte"]{--bg:#000000; --panel:#000000; --panel2:#070707; --line:#101010; --line2:#1c1c1c; --bd:#151515; --bd2:#1f1f1f; --hl:rgba(255,255,255,.06); --pill:rgba(255,255,255,.04); --grid:rgba(255,255,255,.028); --cross:#6e6e73; --lbl:#1c1c1c; --lbltx:#f5f5f7; --acc:#d4d4d8; --glass:rgba(0,0,0,.92); --tipbg:rgba(10,10,10,.97); --tipbd:rgba(255,255,255,.08); --selb:rgba(0,0,0,0); --tipsh:0 10px 24px -10px rgba(0,0,0,.85); --shadow:0 14px 40px rgba(0,0,0,.55); --txt:#ececee; --mut:#a1a1a6; --dim:#6e6e73}
.csdk[data-theme="dark"]:not([data-contrast="normal"]){--txt:#ffffff; --mut:#ffffff; --dim:#ffffff}
`;

  // src/theme/sdk.css
  var sdk_default = `/* Chart SDK base styles \u2014 copied from chart (1).html (.panel, .chart, #cv, legend, jump, Auto, tooltip, icons), scoped to .csdk.  */
/* Descendant rules use :where(.csdk) so they weigh the same as the source's plain rules: host CSS (like the terminal's) can restyle them. */
.csdk{position:relative;width:100%;height:100%;min-width:0;overflow:hidden;box-sizing:border-box;
  color:var(--txt);font:400 12.5px/1.3 "Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
:where(.csdk) *{box-sizing:border-box}
:where(.csdk) button{font:inherit;color:inherit}
:where(.csdk) button:focus:not(:focus-visible){outline:none}
:where(.csdk) svg.i{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.25;shape-rendering:geometricPrecision;stroke-linecap:square;stroke-linejoin:miter;stroke-miterlimit:4;flex:none;display:block}
:where(.csdk) svg.i.s{width:17px;height:17px;stroke-width:1.4}
:where(.csdk) .cb svg.i{width:16px;height:16px}
:where(.csdk[data-theme="light"]) svg.i{stroke-width:1.4}
/* .panel */
.csdk.csdk-frame{background:var(--panel);border:var(--bw) solid var(--bd);border-radius:var(--r);transition:background .3s,border-color .3s}
.csdk:not(.csdk-frame){background:var(--panel)}
/* #cv */
.csdk-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:crosshair}

/* Legend (HTML overlay) */
:where(.csdk) .legend{position:absolute;left:14px;top:12px;pointer-events:none;display:flex;flex-direction:column;gap:5px;max-width:calc(100% - 100px);z-index:2}
:where(.csdk) .l1{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap}
:where(.csdk) .l1 b{font-weight:600;font-size:13.5px}
:where(.csdk) .l1 .tf{color:var(--mut)}
:where(.csdk) .l1 span.v{color:var(--mut)}
:where(.csdk) .l1 span.v em{font-style:normal;margin-left:3px}
:where(.csdk) .up{color:var(--up)}.csdk .dn{color:var(--dn)}
:where(.csdk) .l2{display:flex;flex-direction:column;align-items:flex-start;gap:1px;margin-left:-7px}   /* one indicator per line, scripts stack below */
/* Collapsible indicator list */
:where(.csdk) .l2w{display:grid;grid-template-rows:1fr;opacity:1;transition:grid-template-rows .38s var(--ease2),opacity .22s linear}
:where(.csdk) .l2w>.l2{min-height:0;overflow:hidden;padding-right:2px}
:where(.csdk) .legend.lgc .l2w{grid-template-rows:0fr;opacity:0;pointer-events:none}
:where(.csdk) .lgt{align-self:flex-start;display:inline-flex;align-items:center;gap:5px;height:20px;margin:-2px 0 0 -7px;padding:0 7px 0 4px;border:0;border-radius:4px;background:none;
  color:var(--mut);font:inherit;font-size:11px;cursor:pointer;pointer-events:auto;transition:background .15s,color .15s}
:where(.csdk) .lgt:hover{background:var(--hl);color:var(--txt)}
:where(.csdk) .lgt[hidden]{display:none}
:where(.csdk) .lgt svg{transform:rotate(180deg);transition:transform .32s var(--ease2)}
:where(.csdk) .legend.lgc .lgt{margin-top:0;background:var(--pill);box-shadow:inset 0 0 0 var(--bw) var(--bd)}
:where(.csdk) .legend.lgc .lgt svg{transform:none}
:where(.csdk) .lgt span{display:none}.csdk .legend.lgc .lgt span{display:inline}
:where(.csdk) .chip{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 3px 0 7px;border-radius:4px;color:var(--mut);font-size:11.5px;pointer-events:auto;transition:background .2s,color .2s}
:where(.csdk) .chip:hover,:where(.csdk) .chip.hov,:where(.csdk) .chip.sel{background:var(--hl);color:var(--txt)}
:where(.csdk) .chip .cv em{font-style:normal}.csdk .chip .cv em+em{margin-left:7px}
:where(.csdk) .chip.isc .cn{max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
:where(.csdk) .chip i{width:6px;height:6px;border-radius:50%;flex:none}
:where(.csdk) .chip .cn{cursor:pointer}.csdk .chip .cv{color:var(--txt)}
:where(.csdk) .chip.off i,:where(.csdk) .chip.off .cn,:where(.csdk) .chip.off .cv{opacity:.4}
:where(.csdk) .chip .ca{display:inline-flex;align-items:center;max-width:0;overflow:hidden;opacity:0;transition:max-width .32s var(--ease2),opacity .2s}
:where(.csdk) .chip:hover .ca,:where(.csdk) .chip.hov .ca,:where(.csdk) .chip.sel .ca{max-width:80px;opacity:1}
:where(.csdk) .cb{width:20px;height:20px;padding:0;border:0;border-radius:4px;background:none;color:var(--mut);display:grid;place-items:center;cursor:pointer;flex:none;transition:background .15s,color .15s}
:where(.csdk) .cb:hover{background:var(--hl);color:var(--txt)}.csdk .cb.del:hover{color:var(--dn)}
@media (hover:none){:where(.csdk) .chip .ca{max-width:80px;opacity:1}}
/* Legend options (settings: sTitle, sChg, iTitle, iVal, lBg, ohlc) */
:where(.csdk) .legend.nottl .l1>b,:where(.csdk) .legend.nottl .l1>.tf{display:none}
:where(.csdk) .legend.nochg .l1 .chg{display:none}
:where(.csdk) .legend.noititle .chip .cn{display:none}
:where(.csdk) .legend.noival .chip .cv{display:none}
:where(.csdk) .legend.lbg .l1{align-self:flex-start;margin-left:-8px;padding:3px 8px;border-radius:4px;background:var(--glass);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
:where(.csdk) .legend.lbg .chip:not(:hover):not(.hov):not(.sel){background:var(--glass)}
:where(.csdk) .legend.noohlc .l1 .v:not(.chg){display:none}

/* Jump to latest + Auto price scale */
:where(.csdk) .jump{position:absolute;right:76px;bottom:34px;width:30px;height:30px;border-radius:50%;border:var(--bw) solid var(--bd2);background:var(--panel2);color:var(--mut);
  display:grid;place-items:center;cursor:pointer;opacity:0;transform:translateY(6px) scale(.9);pointer-events:none;transition:opacity .18s,transform .22s var(--ease),color .1s}
:where(.csdk) .jump.show{opacity:1;transform:none;pointer-events:auto}.csdk .jump:hover{color:var(--txt)}
:where(.csdk) .autob{position:absolute;right:8px;bottom:3px;width:60px;height:18px;border:0;border-radius:4px;background:var(--pill);color:var(--mut);font-size:10.5px;cursor:pointer;
  opacity:0;transform:translateY(4px);pointer-events:none;transition:opacity .2s,transform .3s var(--ease2),background .15s,color .15s}
:where(.csdk) .autob.show{opacity:1;transform:none;pointer-events:auto}.csdk .autob:hover{background:var(--hl);color:var(--txt)}

/* Toast */
:where(.csdk) .toast{position:absolute;left:50%;bottom:44px;transform:translate(-50%,8px);background:var(--lbl);color:var(--lbltx);padding:6px 12px;border-radius:5px;font-size:11.5px;opacity:0;pointer-events:none;transition:opacity .16s,transform .22s var(--ease)}
:where(.csdk) .toast.show{opacity:1;transform:translate(-50%,0)}

/* Tooltips for anything with data-tt */
:where(.csdk) .tip{position:fixed;left:0;top:0;z-index:95;display:flex;align-items:center;gap:7px;padding:5px 9px;border-radius:5px;
  background:var(--tipbg);color:var(--txt);border:var(--bw) solid var(--tipbd);box-shadow:var(--tipsh);-webkit-backdrop-filter:blur(10px) saturate(1.3);backdrop-filter:blur(10px) saturate(1.3);
  font-size:11.5px;font-weight:500;letter-spacing:.005em;white-space:nowrap;pointer-events:none;
  opacity:0;transform:translateY(4px) scale(.94);transform-origin:var(--ax,50%) 100%;transition:opacity .1s linear,transform .16s var(--pop)}
:where(.csdk) .tip.dn{transform:translateY(-4px) scale(.94);transform-origin:var(--ax,50%) 0}
:where(.csdk) .tip.show{opacity:1;transform:none}
:where(.csdk) .tip::before{content:"";position:absolute;left:var(--ax,50%);bottom:-4.5px;width:7px;height:7px;margin-left:-3.5px;background:var(--tipbg);
  border:var(--bw) solid var(--tipbd);border-top:0;border-left:0;border-radius:0 0 1.5px 0;transform:rotate(45deg)}
:where(.csdk) .tip.dn::before{bottom:auto;top:-4.5px;transform:rotate(-135deg)}
:where(.csdk) .tip::after{content:"";position:absolute;left:14%;right:14%;top:-1px;height:1px;border-radius:1px;background:linear-gradient(90deg,transparent,var(--acc),transparent);
  opacity:.75;transform:scaleX(.15);transition:transform .16s var(--ease2)}       /* accent glint along the edge */
:where(.csdk) .tip.dn::after{top:auto;bottom:-1px}
:where(.csdk) .tip.show::after{transform:none}

/* Hover card: trader read-out of the candle / footprint cell under the pointer (src/ui/hover-card.js).
   Only theme variables, so it follows every theme and template. */
:where(.csdk) .hc{position:absolute;left:0;top:0;z-index:40;width:244px;box-sizing:border-box;padding:11px 12px 10px;border-radius:10px;
  background:var(--tipbg);border:var(--bw,1px) solid var(--tipbd);box-shadow:var(--tipsh);
  -webkit-backdrop-filter:blur(12px) saturate(1.3);backdrop-filter:blur(12px) saturate(1.3);
  color:var(--txt);font:11.5px/1.45 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums;
  pointer-events:none;opacity:0;transform:translateY(4px) scale(.98);transform-origin:0 50%;
  transition:opacity .12s linear,transform .16s var(--pop,ease)}
:where(.csdk) .hc.show{opacity:1;transform:none}
:where(.csdk) .hc-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
:where(.csdk) .hc-t{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.csdk) .hc-chg{font-weight:600;flex:none}
:where(.csdk) .hc-sub{color:var(--mut);font-size:10.5px;margin-top:1px}
:where(.csdk) .hc-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:7px}
:where(.csdk) .hc-tag{padding:1px 7px;border-radius:999px;font-size:10px;font-weight:600;color:var(--txt);background:var(--pill);border:1px solid var(--line)}
:where(.csdk) .hc-tag.u{color:var(--up);background:color-mix(in srgb,var(--up) 13%,transparent);border-color:color-mix(in srgb,var(--up) 32%,transparent)}
:where(.csdk) .hc-tag.d{color:var(--dn);background:color-mix(in srgb,var(--dn) 13%,transparent);border-color:color-mix(in srgb,var(--dn) 32%,transparent)}
:where(.csdk) .hc-tag.a{color:var(--acc);background:color-mix(in srgb,var(--acc) 13%,transparent);border-color:color-mix(in srgb,var(--acc) 32%,transparent)}
:where(.csdk) .hc-ohlc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 14px;margin-top:8px;padding:6px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
:where(.csdk) .hc-ohlc div{display:flex;justify-content:space-between;align-items:baseline;gap:6px;min-width:0}
:where(.csdk) .hc-ohlc span{font-size:9.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.05em}
:where(.csdk) .hc-ohlc b{font-weight:500;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.csdk) .hc-s{margin:9px 0 3px;font-size:9.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--dim)}
:where(.csdk) .hc-r{display:flex;justify-content:space-between;gap:12px;color:var(--mut)}
:where(.csdk) .hc-r b{color:var(--txt);font-weight:500;text-align:right}
:where(.csdk) .hc-r em{font-style:normal;color:var(--mut);font-weight:400;margin-left:3px}
:where(.csdk) .hc .hc-u{color:var(--up)}:where(.csdk) .hc .hc-d{color:var(--dn)}:where(.csdk) .hc .hc-a{color:var(--acc)}
:where(.csdk) .hc-bar{display:flex;height:5px;border-radius:3px;overflow:hidden;background:var(--pill);margin:5px 0 2px}
:where(.csdk) .hc-bar i{display:block;height:100%}
:where(.csdk) .hc-leg{display:flex;justify-content:space-between;font-size:9.5px;color:var(--dim);margin-bottom:3px}
:where(.csdk) .hc-trk{position:relative;height:4px;border-radius:2px;background:var(--pill);margin:5px 4px 4px}
:where(.csdk) .hc-trk i{position:absolute;top:50%;width:9px;height:9px;margin:-4.5px 0 0 -4.5px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 2px var(--tipbg)}
:where(.csdk) .hc-trk.rsi em{position:absolute;top:0;bottom:0;border-radius:2px;background:color-mix(in srgb,var(--mut) 28%,transparent)}
:where(.csdk) .hc-read{display:grid;gap:3px}
:where(.csdk) .hc-read div{display:flex;gap:7px;align-items:flex-start;color:var(--txt)}
:where(.csdk) .hc-read div::before{content:"";flex:none;width:5px;height:5px;border-radius:50%;margin-top:5px;background:var(--mut)}
:where(.csdk) .hc-read .u::before{background:var(--up)}:where(.csdk) .hc-read .d::before{background:var(--dn)}:where(.csdk) .hc-read .a::before{background:var(--acc)}
`;

  // src/theme/themes.js
  var CSS2 = tokens_default + "\n" + sdk_default;
  function injectStyles(doc = document) {
    if (doc.getElementById("csdk-styles")) return;
    const st = doc.createElement("style");
    st.id = "csdk-styles";
    st.textContent = CSS2;
    (doc.head || doc.documentElement).prepend(st);
  }
  function readTheme(el) {
    const cs = getComputedStyle(el), g = (n) => cs.getPropertyValue(n).trim();
    return {
      panel: g("--panel"),
      txt: g("--txt"),
      mut: g("--mut"),
      dim: g("--dim"),
      grid: g("--grid"),
      line: g("--line"),
      line2: g("--line2"),
      cross: g("--cross"),
      lbl: g("--lbl"),
      lbltx: g("--lbltx"),
      acc: g("--acc"),
      panel2: g("--panel2"),
      bd2: g("--bd2")
    };
  }
  var UI_MODE = { matte: "dark", graphite: "dark", orchid: "dark", obsidian: "dark", paper: "light", porcelain: "light", halloween: "dark", crimson: "dark", xmas: "dark" };
  var PRESETS = [
    ["Default", {}, ["#089981", "#f23645"]],
    ["Midnight", { bgType: "gradient", bg1: "#0e1631", bg2: "#050507", gridCol: "#3b4a7a", gridOp: 25, upCol: "#4cc9a0", dnCol: "#f27a8c", wm: true }, ["#0e1631", "#4cc9a0"]],
    ["Ocean", { upCol: "#26a7ff", dnCol: "#ff8a3d", wickUp: "#26a7ff", wickDn: "#ff8a3d" }, ["#26a7ff", "#ff8a3d"]],
    ["Monochrome", { upCol: "#a7adb8", dnCol: "#5b6170", borderOn: true, borderUp: "#c9ced6", borderDn: "#8a909c" }, ["#a7adb8", "#5b6170"]],
    ["Nebula", {
      bgType: "gradient",
      bg1: "#0c1222",
      bg2: "#150b25",
      upCol: "#5ee0f0",
      dnCol: "#f472b6",
      wickUp: "",
      wickDn: "",
      gridCol: "#6b7bbd",
      gridOp: 12,
      crossCol: "#7c86b8",
      axisCol: "#8f97c2"
    }, ["#5ee0f0", "#f472b6", "#0c1222"], { volOp: 24 }],
    ["Phosphor", {
      bgType: "solid",
      bg1: "#0a0e0b",
      upCol: "#3ddc84",
      dnCol: "#f5a524",
      gridCol: "#3ddc84",
      gridOp: 9,
      gridStyle: "dotted",
      cross: "dotted",
      crossCol: "#3a7a52",
      axisCol: "#5fae7c"
    }, ["#3ddc84", "#f5a524", "#0a0e0b"], { volOp: 22 }],
    ["Minimal", { gridH: false, gridV: false, lastLine: false, cd: false, wick: true, crossMode: "vert" }, ["#9aa3b2", "#4b5059"]],
    ["Matte Black", { bgType: "solid", bg1: "#000000", upCol: "#3f9a84", dnCol: "#cf5a5f", wickUp: "#3f9a84", wickDn: "#cf5a5f", gridH: false, gridV: false, cross: "dashed", crossCol: "#6e6e73", axisCol: "#a1a1a6", ui: "matte" }, ["#3f9a84", "#cf5a5f", "#000000"], { volOp: 20 }],
    ["Graphite Copper", {
      bgType: "solid",
      bg1: "#1a1c21",
      upCol: "#cecece",
      dnCol: "#d97757",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#868b96",
      axisCol: "#959aa5",
      ui: "graphite"
    }, ["#cecece", "#d97757", "#1a1c21"], { volOp: 20 }],
    ["Orchid", {
      bgType: "solid",
      bg1: "#16131b",
      upCol: "#8fd9c0",
      dnCol: "#ef8fa6",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#7d7490",
      axisCol: "#9d94ab",
      ui: "orchid"
    }, ["#8fd9c0", "#ef8fa6", "#16131b"], { volOp: 22 }],
    ["Paper", {
      bgType: "solid",
      bg1: "#f3efe7",
      upCol: "#2a2723",
      dnCol: "#d9502f",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#1f1d1a",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#8c8475",
      axisCol: "#6f685c",
      ui: "paper"
    }, ["#2a2723", "#d9502f", "#f3efe7"], { volOp: 18 }],
    ["Obsidian", {
      bgType: "solid",
      bg1: "#111111",
      upCol: "#e3c07a",
      dnCol: "#7d8ba1",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#7f7a70",
      axisCol: "#9c978d",
      ui: "obsidian"
    }, ["#e3c07a", "#7d8ba1", "#111111"], { volOp: 20 }],
    ["Porcelain", {
      bgType: "solid",
      bg1: "#f3f5f8",
      upCol: "#1f9e89",
      dnCol: "#e5534b",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#161b26",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#8a95a6",
      axisCol: "#5f6b7d",
      ui: "porcelain"
    }, ["#1f9e89", "#e5534b", "#f3f5f8"], { volOp: 18 }],
    ["Crimson Noir", {
      bgType: "gradient",
      bg1: "#180101",
      bg2: "#000000",
      upCol: "#efe3d6",
      dnCol: "#e5383b",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: true,
      gridV: true,
      gridCol: "#ff6b6b",
      gridOp: 6,
      cross: "dashed",
      crossCol: "#8a5a56",
      axisCol: "#b08c88",
      ui: "crimson"
    }, ["#efe3d6", "#e5383b", "#180101"], { volOp: 22 }],
    ["Halloween Hell", {
      bgType: "gradient",
      bg1: "#1c1024",
      bg2: "#0d0910",
      upCol: "#ff8a1f",
      dnCol: "#9d5cff",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#8a6f8f",
      axisCol: "#a8939f",
      ui: "halloween"
    }, ["#ff8a1f", "#9d5cff", "#1c1024"], { volOp: 24 }],
    ["Silent Night", {
      bgType: "gradient",
      bg1: "#10201b",
      bg2: "#070c0b",
      upCol: "#4fbf86",
      dnCol: "#e5484d",
      bodyOn: true,
      wick: true,
      borderOn: false,
      gridH: false,
      gridV: false,
      cross: "dashed",
      crossCol: "#6f8a7d",
      axisCol: "#93a69c",
      ui: "xmas"
    }, ["#4fbf86", "#e5484d", "#10201b"], { volOp: 22 }],
    ["Candy Cane", {
      bgType: "gradient",
      bg1: "#141b26",
      bg2: "#08090d",
      upCol: "#f4efe6",
      dnCol: "#e23d4b",
      wickUp: "#f4efe6",
      wickDn: "#e23d4b",
      gridCol: "#f4efe6",
      gridOp: 5,
      cross: "dashed",
      crossCol: "#7d8597",
      axisCol: "#9aa1b0"
    }, ["#f4efe6", "#e23d4b", "#141b26"], { volOp: 20 }],
    ["Classic", { ui: "" }, ["#089981", "#f23645", "#050505"]]
  ];
  var KEEP = [
    "tz",
    "h12",
    "aZoom",
    "momentum",
    "aScale",
    "aPrice",
    "reveal",
    "trade",
    "posLine",
    "ohlc",
    "sTitle",
    "sChg",
    "iTitle",
    "iVal",
    "lBg",
    "yLabels",
    "xLabels",
    "padTop",
    "padBot",
    "axisSize",
    "body",
    "tplScope",
    "spooky",
    "festive"
  ];

  // src/indicators/math.js
  var math_exports = {};
  __export(math_exports, {
    HLP: () => HLP,
    boll: () => boll,
    ema: () => ema,
    rsi: () => rsi,
    sma: () => sma
  });
  function sma(d, p) {
    const o = new Array(d.length).fill(null);
    let s = 0;
    for (let i = 0; i < d.length; i++) {
      s += d[i].c;
      if (i >= p) s -= d[i - p].c;
      if (i >= p - 1) o[i] = s / p;
    }
    return o;
  }
  function ema(d, p) {
    const o = new Array(d.length).fill(null);
    const k = 2 / (p + 1);
    let e = null;
    for (let i = 0; i < d.length; i++) {
      e = e == null ? d[i].c : d[i].c * k + e * (1 - k);
      if (i >= p - 1) o[i] = e;
    }
    return o;
  }
  function boll(d, p, m) {
    const U = [], M = [], Lw = [];
    for (let i = 0; i < d.length; i++) {
      if (i < p - 1) {
        U.push(null);
        M.push(null);
        Lw.push(null);
        continue;
      }
      let s = 0;
      for (let j = i - p + 1; j <= i; j++) s += d[j].c;
      const mu = s / p;
      let q = 0;
      for (let j = i - p + 1; j <= i; j++) q += (d[j].c - mu) ** 2;
      const sd = Math.sqrt(q / p);
      U.push(mu + m * sd);
      M.push(mu);
      Lw.push(mu - m * sd);
    }
    return { U, M, L: Lw };
  }
  function rsi(d, p) {
    const o = new Array(d.length).fill(null);
    let ag = 0, al = 0;
    for (let i = 1; i < d.length; i++) {
      const ch = d[i].c - d[i - 1].c, g = Math.max(ch, 0), l = Math.max(-ch, 0);
      if (i <= p) {
        ag += g / p;
        al += l / p;
      } else {
        ag = (ag * (p - 1) + g) / p;
        al = (al * (p - 1) + l) / p;
      }
      if (i >= p) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
    }
    return o;
  }
  var HLP = {
    sma(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null);
      let s = 0;
      for (let i = 0; i < a.length; i++) {
        s += a[i];
        if (i >= n) s -= a[i - n];
        if (i >= n - 1) o[i] = s / n;
      }
      return o;
    },
    ema(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null), k = 2 / (n + 1);
      let e = null;
      for (let i = 0; i < a.length; i++) {
        e = e == null ? a[i] : a[i] * k + e * (1 - k);
        if (i >= n - 1) o[i] = e;
      }
      return o;
    },
    rsi(a, n) {
      n = Math.max(1, n | 0);
      const o = Array(a.length).fill(null);
      let ag = 0, al = 0;
      for (let i = 1; i < a.length; i++) {
        const ch = a[i] - a[i - 1], g = Math.max(ch, 0), l = Math.max(-ch, 0);
        if (i <= n) {
          ag += g / n;
          al += l / n;
        } else {
          ag = (ag * (n - 1) + g) / n;
          al = (al * (n - 1) + l) / n;
        }
        if (i >= n) o[i] = al === 0 ? 100 : 100 - 100 / (1 + ag / al);
      }
      return o;
    },
    highest(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let m = -Infinity;
        for (let j = i - n + 1; j <= i; j++) if (a[j] > m) m = a[j];
        return m;
      });
    },
    lowest(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let m = Infinity;
        for (let j = i - n + 1; j <= i; j++) if (a[j] < m) m = a[j];
        return m;
      });
    },
    stdev(a, n) {
      n = Math.max(1, n | 0);
      return a.map((_, i) => {
        if (i < n - 1) return null;
        let s = 0;
        for (let j = i - n + 1; j <= i; j++) s += a[j];
        const mu = s / n;
        let q = 0;
        for (let j = i - n + 1; j <= i; j++) q += (a[j] - mu) ** 2;
        return Math.sqrt(q / n);
      });
    }
  };

  // src/indicators/index.js
  var IND_KEYS = ["vol", "sma", "ema", "bb", "rsi"];
  var SW = ["#e9b44c", "#6ea8ff", "#b393ff", "#2fb58a", "#e2556a", "#f08d49", "#4fc3d9", "#9aa3b2"];
  var SCRIPT_EXAMPLES = {
    "EMA cross": `const fast = ema(close, 12);
const slow = ema(close, 26);
plot(fast, "EMA 12", "#6ea8ff");
plot(slow, "EMA 26", "#f08d49");`,
    "Donchian 20": `const hi = highest(high, 20), lo = lowest(low, 20);
plot(hi, "Upper 20", "#2fb58a");
plot(lo, "Lower 20", "#e2556a");
plot(hi.map((v, i) => v == null ? null : (v + lo[i]) / 2), "Mid", "#9aa3b2");`,
    "Bands \xB12\u03C3": `const mid = sma(close, 30), sd = stdev(close, 30);
plot(mid, "Basis", "#e9b44c");
plot(mid.map((v, i) => v == null ? null : v + 2 * sd[i]), "Upper", "#b393ff");
plot(mid.map((v, i) => v == null ? null : v - 2 * sd[i]), "Lower", "#b393ff");`
  };
  var iname = (k, cfg) => {
    const c = cfg[k];
    return k === "vol" ? "Volume" : k === "sma" ? `SMA ${c.p}` : k === "ema" ? `EMA ${c.p}` : k === "bb" ? `BB ${c.p} \xB7 ${c.m}` : `RSI ${c.p}`;
  };
  var idot = (k, cfg, up, dn) => k === "vol" ? `linear-gradient(135deg,${up} 50%,${dn} 50%)` : cfg[k].col;
  function computeCache(d, g) {
    return { sma: sma(d, g.sma.p), ema: ema(d, g.ema.p), bb: boll(d, g.bb.p, g.bb.m), rsi: rsi(d, g.rsi.p) };
  }
  function evalScript(src, d) {
    const out = [];
    const plot = (vals, name, col) => {
      if (!Array.isArray(vals) || vals.length !== d.length) throw new Error("plot() needs a series with one value per bar");
      out.push({ name: String(name || "Plot " + (out.length + 1)), col: /^#[0-9a-f]{6}$/i.test(col) ? col : SW[out.length % SW.length], vals });
    };
    new Function("open", "high", "low", "close", "volume", "plot", ...Object.keys(HLP), '"use strict";\n' + src)(d.map((b) => b.o), d.map((b) => b.h), d.map((b) => b.l), d.map((b) => b.c), d.map((b) => b.v), plot, ...Object.values(HLP));
    return out;
  }

  // src/drawings/hit-test.js
  var cur = (ch) => {
    var _a, _b;
    return (_a = ch.S.drawings)[_b = ch.S.sym.s] || (_a[_b] = []);
  };
  var anc = (ch, i, p) => ({ i, p, t: ch.S.data[0].t + i * ch.S.tf });
  function near(ch, o, x, y) {
    const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
    switch (o.type) {
      case "trend":
        return segDist(x, y, x1, y1, x2, y2) < 7;
      case "hline":
        return Math.abs(y - y1) < 6;
      case "vline":
        return Math.abs(x - x1) < 6;
      case "rect":
      case "measure":
        return x >= Math.min(x1, x2) - 4 && x <= Math.max(x1, x2) + 4 && y >= Math.min(y1, y2) - 4 && y <= Math.max(y1, y2) + 4;
      case "fib":
        return x >= Math.min(x1, x2) - 6 && x <= Math.max(x1, x2) + 6 && y >= Math.min(y1, y2) - 6 && y <= Math.max(y1, y2) + 6;
    }
    return false;
  }
  function hitTest(ch, x, y) {
    const S = ch.S;
    if (S.hide) return null;
    const s = S.sel;
    if (s && s.b) {
      if (dist(px(ch, s.a.i), py(ch, s.a.p), x, y) < 9) return { d: s, h: "a" };
      if (dist(px(ch, s.b.i), py(ch, s.b.p), x, y) < 9) return { d: s, h: "b" };
    }
    const list = cur(ch);
    for (let k = list.length - 1; k >= 0; k--) if (near(ch, list[k], x, y)) return { d: list[k], h: null };
    return null;
  }
  function dataAt(ch, x, y, snap) {
    const S = ch.S;
    let i = x / S.view.barW + S.view.start - 0.5, p = priceAt(ch, Math.min(y, ch.L.mh));
    if (snap) {
      i = Math.round(i);
      if (S.magnet) {
        const bar = S.data[i];
        if (bar) {
          let best = null, bd = 24;
          for (const k of ["o", "h", "l", "c"]) {
            const dd = Math.abs(py(ch, bar[k]) - y);
            if (dd < bd) {
              bd = dd;
              best = bar[k];
            }
          }
          if (best != null) p = best;
        }
      }
    }
    return anc(ch, i, p);
  }
  function reanchor(ch) {
    const S = ch.S;
    if (!S.data.length) return;
    for (const list of Object.values(S.drawings)) for (const o of list) for (const q of [o.a, o.b]) if (q && q.t != null) q.i = (q.t - S.data[0].t) / S.tf;
  }

  // src/drawings/history.js
  function remember(ch, snap) {
    var _a, _b;
    const S = ch.S, u = (_a = S.undo)[_b = S.sym.s] || (_a[_b] = []);
    u.push(snap ?? JSON.stringify(cur(ch)));
    if (u.length > 60) u.shift();
  }
  function undo(ch) {
    const S = ch.S, u = S.undo[S.sym.s];
    if (!u || !u.length) return false;
    S.drawings[S.sym.s] = JSON.parse(u.pop());
    S.sel = null;
    S.hov = null;
    S.creating = null;
    S.drag = null;
    ch.dirty = true;
    return true;
  }

  // src/interaction/pointer.js
  function attachPointer(ch) {
    const cv = ch.canvas, M = ch.M, S = ch.S, L = ch.L, doc = ch.doc;
    const pos = (e) => {
      const r = cv.getBoundingClientRect();
      M.x = e.clientX - r.left;
      M.y = e.clientY - r.top;
      M.in = true;
    };
    const inPlot = () => M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - AXH;
    const onYAxis = () => M.x > L.pw && M.x <= L.W && M.y >= 0 && M.y <= L.H - AXH;
    const onXAxis = () => M.y > L.H - AXH && M.x >= 0 && M.x <= L.pw;
    const dirty = () => {
      ch.dirty = true;
    };
    const hook = (name, ...args) => {
      for (const h of ch._hooks) if (h[name] && h[name](...args)) return true;
      return false;
    };
    const hookVal = (name, ...args) => {
      for (const h of ch._hooks) if (h[name]) {
        const v = h[name](...args);
        if (v) return v;
      }
      return null;
    };
    const capture = (e) => {
      try {
        cv.setPointerCapture(e.pointerId);
      } catch (_) {
      }
    };
    function yZoom(a) {
      if (!S.yfix) S.yfix = { mn: ch.R.mn, mx: ch.R.mx };
      const f = Math.exp(a), mid = (S.yfix.mn + S.yfix.mx) / 2, half = (S.yfix.mx - S.yfix.mn) / 2 * f;
      S.yfix = { mn: mid - half, mx: mid + half };
      dirty();
    }
    function updCursor() {
      if (!M.in) {
        cv.style.cursor = "crosshair";
        return;
      }
      const dr = S.drag;
      let c = hookVal("cursor", M, dr) || "crosshair";
      if (c !== "crosshair") {
        cv.style.cursor = c;
        return;
      }
      if (dr) {
        c = dr.mode === "pan" ? "grabbing" : dr.mode === "yscale" ? "ns-resize" : dr.mode === "xscale" ? "ew-resize" : "crosshair";
      } else if (onYAxis()) c = "ns-resize";
      else if (onXAxis()) c = "ew-resize";
      else if (!inPlot()) c = "default";
      else if (S.tool === "cursor" && !S.creating && hitTest(ch, M.x, M.y)) c = "pointer";
      cv.style.cursor = c;
    }
    ch._updCursor = updCursor;
    function finish(p) {
      const o = S.creating;
      o.b = p;
      delete o.stage;
      const obj = { id: Date.now() + Math.random(), type: o.type, a: o.a, b: o.b };
      remember(ch);
      cur(ch).push(obj);
      S.sel = obj;
      S.creating = null;
      ch.emit("drawing", { action: "add", drawing: JSON.parse(JSON.stringify(obj)) });
      ch.setTool("cursor");
    }
    function hit() {
      if (!inPlot() || !S.data.length) return null;
      const n = S.data.length, idx = Math.round(M.x / S.view.barW + S.view.start - 0.5);
      const i = clamp(idx, 0, n - 1);
      return { x: M.x, y: M.y, index: idx, time: timeAt(ch, idx), price: M.y <= L.mh ? priceAt(ch, M.y) : null, bar: idx === i ? { ...S.data[i] } : null };
    }
    ch._hit = hit;
    const down = (e) => {
      if (e.button !== 0 || !S.data.length) return;
      pos(e);
      S.zt = null;
      S.inertia = null;
      if (hook("down", M, e)) return;
      if (onYAxis()) {
        capture(e);
        if (!S.yfix) S.yfix = { mn: ch.R.mn, mx: ch.R.mx };
        S.drag = { mode: "yscale", sy: M.y, fix: { ...S.yfix } };
        updCursor();
        dirty();
        return;
      }
      if (onXAxis()) {
        capture(e);
        const v = S.view;
        S.tween = null;
        S.drag = { mode: "xscale", sx: M.x, bw: v.barW, end: v.start + L.pw / v.barW };
        updCursor();
        return;
      }
      if (!inPlot()) return;
      capture(e);
      if (S.creating && S.creating.stage === "await") {
        finish(dataAt(ch, M.x, M.y, true));
        return;
      }
      if (S.tool === "cursor" && hook("plotDown", M, e)) {
        dirty();
        return;
      }
      if (S.tool !== "cursor") {
        const p = dataAt(ch, M.x, M.y, true);
        if (S.tool === "hline" || S.tool === "vline") {
          const obj = { id: Date.now() + Math.random(), type: S.tool, a: p };
          remember(ch);
          cur(ch).push(obj);
          S.sel = obj;
          ch.emit("drawing", { action: "add", drawing: JSON.parse(JSON.stringify(obj)) });
          ch.setTool("cursor");
          return;
        }
        S.creating = { type: S.tool, a: p, b: p, stage: "drag", sx: M.x, sy: M.y };
        dirty();
        return;
      }
      const h = hitTest(ch, M.x, M.y);
      if (h) {
        S.sel = h.d;
        const snap = JSON.stringify(cur(ch));
        S.drag = h.h ? { mode: "handle", d: h.d, h: h.h, snap } : { mode: "move", d: h.d, last: dataAt(ch, M.x, M.y, false), snap };
      } else {
        S.sel = null;
        S.drag = { mode: "pan", sx: M.x, sy: M.y, start: S.view.start, fix: S.yfix ? { ...S.yfix } : null, moved: 0 };
        S.tween = null;
        updCursor();
      }
      dirty();
    };
    const move = (e) => {
      pos(e);
      dirty();
      const dr = S.drag;
      if (dr) {
        if (dr.mode === "pan") {
          dr.moved = Math.max(dr.moved, Math.hypot(M.x - dr.sx, M.y - dr.sy));
          S.view.start = dr.start - (M.x - dr.sx) / S.view.barW;
          clampView(ch);
          (dr.hist || (dr.hist = [])).push([performance.now(), S.view.start]);
          if (dr.hist.length > 8) dr.hist.shift();
          if (dr.fix) {
            const k = (dr.fix.mx - dr.fix.mn) / L.mh * (M.y - dr.sy);
            S.yfix = { mn: dr.fix.mn + k, mx: dr.fix.mx + k };
          }
        } else if (dr.mode === "yscale") {
          const k = Math.exp((M.y - dr.sy) * 6e-3), mid = (dr.fix.mn + dr.fix.mx) / 2, half = (dr.fix.mx - dr.fix.mn) / 2 * k;
          S.yfix = { mn: mid - half, mx: mid + half };
        } else if (dr.mode === "xscale") {
          const v = S.view, nb = clamp(dr.bw * Math.exp((M.x - dr.sx) * 5e-3), 1.5, maxBarW(ch));
          v.barW = nb;
          v.start = dr.end - L.pw / nb;
          clampView(ch);
        } else if (dr.mode === "handle") {
          dr.d[dr.h] = dataAt(ch, M.x, M.y, true);
        } else if (!["pan", "yscale", "xscale", "handle", "move"].includes(dr.mode)) hook("drag", M, dr);
        if (dr.mode === "move") {
          const q = dataAt(ch, M.x, M.y, false), di = q.i - dr.last.i, dp = q.p - dr.last.p;
          dr.d.a = anc(ch, dr.d.a.i + di, dr.d.a.p + dp);
          if (dr.d.b) dr.d.b = anc(ch, dr.d.b.i + di, dr.d.b.p + dp);
          dr.last = q;
        }
      } else if (S.creating) {
        S.creating.b = dataAt(ch, M.x, M.y, true);
      }
      S.hov = !dr && !S.creating && S.tool === "cursor" && inPlot() ? (hitTest(ch, M.x, M.y) || {}).d || null : null;
      hook("move", M, e);
      updCursor();
      ch.emit("crosshair", hit());
    };
    const up = () => {
      const dr = S.drag;
      if (dr) hook("up", dr);
      if (dr) {
        if (dr.snap && JSON.stringify(cur(ch)) !== dr.snap) {
          remember(ch, dr.snap);
          ch.emit("drawing", { action: "change", drawing: JSON.parse(JSON.stringify(dr.d)) });
        }
        const hs = dr.mode === "pan" && ch.ST.momentum && !ch.reduce && dr.hist;
        if (hs) {
          const now = performance.now(), h = hs.filter((x) => now - x[0] < 90);
          if (h.length > 1) {
            const vel = (h[h.length - 1][1] - h[0][1]) / Math.max(8, h[h.length - 1][0] - h[0][0]);
            if (Math.abs(vel * S.view.barW) > 0.25) S.inertia = { v: vel };
          }
        }
        if (dr.mode === "pan" && dr.moved < 4) {
          const h = hit();
          if (h) ch.emit("click", h);
        }
        S.drag = null;
        updCursor();
      }
      const o = S.creating;
      if (o && o.stage === "drag") {
        if (dist(M.x, M.y, o.sx, o.sy) > 6) finish(dataAt(ch, M.x, M.y, true));
        else o.stage = "await";
      }
      dirty();
    };
    const leave = (e) => {
      if (!S.drag) {
        M.in = false;
        S.hov = null;
        dirty();
        ch.emit("crosshair", null);
      }
      hook("leave", e);
    };
    const dbl = (e) => {
      pos(e);
      if (inPlot() && hook("dblclick", M, e)) return;
      if (onYAxis()) {
        S.yfix = null;
        dirty();
      } else if (onXAxis()) {
        resetView(ch);
      }
    };
    const wheel = (e) => {
      e.preventDefault();
      pos(e);
      if (onYAxis()) {
        yZoom(e.deltaY * 16e-4);
        return;
      }
      const v = S.view;
      S.tween = null;
      S.inertia = null;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !e.ctrlKey) {
        S.zt = null;
        v.start += e.deltaX / v.barW;
      } else {
        const f = Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 16e-4)), ax = clamp(M.x, 0, L.pw);
        if (ch.ST.aZoom && !ch.reduce) {
          const z = S.zt && Math.abs(S.zt.ax - ax) < 2 ? S.zt : { w: v.barW, idx: ax / v.barW + v.start, ax };
          z.w = clamp(z.w * f, 1.5, maxBarW(ch));
          S.zt = z;
        } else {
          const idx = ax / v.barW + v.start;
          v.barW = clamp(v.barW * f, 1.5, maxBarW(ch));
          v.start = idx - ax / v.barW;
        }
      }
      clampView(ch);
      dirty();
    };
    let active = false;
    const docDown = (e) => {
      active = ch.root.contains(e.target);
    };
    const key = (e) => {
      if (!active || ch.opts.keyboard === false) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === "z") {
        e.preventDefault();
        ch.undo();
        return;
      }
      if ((e.key === "Delete" || e.key === "Backspace") && S.sel) {
        e.preventDefault();
        ch.deleteSelected();
      } else if (e.key === "Escape") {
        S.creating = null;
        S.sel = null;
        ch.setTool("cursor");
      }
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    cv.addEventListener("pointerleave", leave);
    cv.addEventListener("dblclick", dbl);
    cv.addEventListener("wheel", wheel, { passive: false });
    doc.addEventListener("pointerdown", docDown, true);
    doc.addEventListener("keydown", key);
    return () => {
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      cv.removeEventListener("pointerleave", leave);
      cv.removeEventListener("dblclick", dbl);
      cv.removeEventListener("wheel", wheel);
      doc.removeEventListener("pointerdown", docDown, true);
      doc.removeEventListener("keydown", key);
    };
  }

  // src/core/format.js
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var TZS = [
    ["local", "Local"],
    ["UTC", "UTC"],
    ["America/New_York", "New York"],
    ["America/Chicago", "Chicago"],
    ["Europe/London", "London"],
    ["Europe/Berlin", "Frankfurt"],
    ["Asia/Dubai", "Dubai"],
    ["Asia/Kolkata", "Kolkata"],
    ["Asia/Singapore", "Singapore"],
    ["Asia/Hong_Kong", "Hong Kong"],
    ["Asia/Tokyo", "Tokyo"],
    ["Australia/Sydney", "Sydney"]
  ];
  var fmtP = (v, dec = 2) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  var fmtV = (v) => v >= 1e9 ? (v / 1e9).toFixed(2) + "B" : v >= 1e6 ? (v / 1e6).toFixed(2) + "M" : v >= 1e3 ? (v / 1e3).toFixed(2) + "K" : v.toFixed(0);
  var tzF = {};
  var tpMemo = /* @__PURE__ */ new Map();
  function tp(t, tz = "local") {
    const key = tz + t;
    let r = tpMemo.get(key);
    if (r) return r;
    if (tz === "local") {
      const d = new Date(t);
      r = { Y: d.getFullYear(), M: d.getMonth(), D: d.getDate(), h: d.getHours(), m: d.getMinutes(), s: d.getSeconds(), w: d.getDay() };
    } else {
      try {
        const f = tzF[tz] || (tzF[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", weekday: "short" }));
        const o = {};
        for (const x of f.formatToParts(t)) o[x.type] = x.value;
        r = { Y: +o.year, M: o.month - 1, D: +o.day, h: +o.hour % 24, m: +o.minute, s: +o.second, w: DOW.indexOf(o.weekday) };
      } catch (_) {
        return tp(t, "local");
      }
    }
    if (tpMemo.size > 600) tpMemo.clear();
    tpMemo.set(key, r);
    return r;
  }
  function hm(d, full, h12) {
    if (!h12) return pad(d.h) + ":" + pad(d.m);
    return (d.h % 12 || 12) + ":" + pad(d.m) + (full ? d.h < 12 ? " AM" : " PM" : d.h < 12 ? "a" : "p");
  }
  function fmtTick(t, prev, tfMs, st) {
    const d = tp(t, st.tz), q = prev != null ? tp(prev, st.tz) : null;
    if (tfMs < 864e5) {
      if (q && q.D !== d.D) return d.D + " " + MON[d.M];
      return hm(d, false, st.h12);
    }
    return q && q.Y !== d.Y ? String(d.Y) : d.D + " " + MON[d.M];
  }
  function fmtFull(t, tfMs, st) {
    const d = tp(t, st.tz), base = DOW[d.w] + " " + d.D + " " + MON[d.M] + " '" + String(d.Y).slice(2);
    return tfMs < 864e5 ? base + "  " + hm(d, true, st.h12) : base;
  }
  function countdown(lastT, tfMs, now = Date.now()) {
    const left = Math.max(0, lastT + tfMs - now), s = Math.floor(left / 1e3);
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sc = s % 60;
    return d ? d + "d " + pad(h) + "h" : h ? pad(h) + ":" + pad(m) + ":" + pad(sc) : pad(m) + ":" + pad(sc);
  }

  // src/theme/icons.js
  var P = {
    trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',
    eye2: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>',
    gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    cursor: '<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',
    trend: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="m6.5 17.5 11-11"/>',
    hline: '<circle cx="12" cy="12" r="3"/><line x1="3" x2="9" y1="12" y2="12"/><line x1="15" x2="21" y1="12" y2="12"/>',
    vline: '<path d="M12 3v6"/><circle cx="12" cy="12" r="3"/><path d="M12 15v6"/>',
    rect: '<rect width="20" height="12" x="2" y="6" rx="2"/>',
    fib: '<path d="M3 12h18"/><path d="M3 18h18"/><path d="M3 6h18"/>',
    measure: '<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',
    magnet: '<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/><path class="slash" d="m2 2 20 20"/>',
    live: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>'
  };
  var ICON_NAMES = Object.keys(P);
  var icon = (name, cls2 = "i s") => `<svg class="${cls2}" viewBox="0 0 24 24" aria-hidden="true">${P[name]}</svg>`;

  // src/ui/legend.js
  var esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
  var TKEY = /^(?:Ctrl|⌘|Cmd|Shift|Alt|Esc|Del|Enter|Tab)\b/;
  var tipHTML = (t) => t.split(/\s+·\s+/).map((p, i) => TKEY.test(p) ? `<span class="tk">${p.split(/\s*\+\s*/).map((k) => `<kbd>${esc(k)}</kbd>`).join("")}</span>` : i ? `<span class="tm">${esc(p)}</span>` : `<span>${esc(p)}</span>`).join("");
  function createLegend(ch) {
    const root = ch.root, doc = ch.doc;
    const wrap = doc.createElement("div");
    wrap.innerHTML = `<div class="legend"><div class="l1"></div><div class="l2w"><div class="l2"></div></div><button class="lgt" data-tt="Collapse indicators" aria-expanded="true">${icon("chev")}<span class="lgcnt"></span></button></div><button class="jump" title="Jump to latest">${icon("right")}</button><button class="autob" title="Reset price scale to auto">Auto</button><div class="toast" role="status"></div><div class="tip" role="tooltip"></div>`;
    const els = [...wrap.children];
    for (const el of els) root.appendChild(el);
    const [lg, jump, autoB, toastEl, tip] = els;
    let toastT = 0;
    function toast(msg) {
      if (ch.opts.toasts === false) return;
      toastEl.textContent = msg;
      toastEl.classList.add("show");
      clearTimeout(toastT);
      toastT = setTimeout(() => toastEl.classList.remove("show"), 1400);
    }
    const l1 = lg.querySelector(".l1"), l2 = lg.querySelector(".l2"), lgTog = lg.querySelector(".lgt"), lgCnt = lg.querySelector(".lgcnt");
    if (ch.opts.legend === false) lg.style.display = "none";
    let lastKey = "";
    function items() {
      const S = ch.S, selK = api.selKey ? api.selKey() : null;
      const out = IND_KEYS.filter((x) => S.ind[x]).map((k) => ({ k, name: iname(k, S.cfg), dot: idot(k, S.cfg, ch.ST.upCol, ch.ST.dnCol), off: !!S.hid[k], sel: selK === k }));
      for (const s of S.scripts) out.push({ k: "s:" + s.id, name: s.name, dot: (s.plots[0] || {}).col || ch.C.acc, off: s.hid, sel: false, script: s });
      return out;
    }
    function chipHTML(it) {
      const off = it.off, n = esc(it.name), sc = !!it.script;
      const cv = sc ? it.script.plots.map((p, j) => `<em data-pi="${j}" style="color:${p.col}"></em>`).join("") : "";
      return `<span class="chip${sc ? " isc" : ""}${off ? " off" : ""}${it.sel ? " sel" : ""}" data-k="${esc(it.k)}"><i style="background:${it.dot}"></i><span class="cn" data-act="cfg">${n}</span><span class="cv" data-v="${esc(it.k)}">${cv}</span><span class="ca"><button class="cb" data-act="eye" data-tt="${off ? "Show" : "Hide"}" aria-label="${off ? "Show" : "Hide"} ${n}">${icon(off ? "eyeoff" : "eye2")}</button><button class="cb" data-act="cfg" data-tt="${sc ? "Edit script" : "Settings"}" aria-label="${n} ${sc ? "edit" : "settings"}">${icon(sc ? "code" : "gear")}</button><button class="cb del" data-act="del" data-tt="Remove" aria-label="Remove ${n}">${icon("trash")}</button></span></span>`;
    }
    function syncChips() {
      const its = items(), want = new Set(its.map((x) => x.k));
      for (const el of [...l2.children]) if (!want.has(el.dataset.k)) el.remove();
      its.forEach((it, idx) => {
        const sig = JSON.stringify([it.name, it.dot, it.off, it.sel, it.script ? it.script.plots.map((p) => p.col) : 0]);
        let el = [...l2.children].find((x) => x.dataset.k === it.k);
        const t = doc.createElement("template");
        if (!el) {
          t.innerHTML = chipHTML(it);
          el = t.content.firstChild;
        } else if (el._sig !== sig) {
          t.innerHTML = chipHTML(it);
          const hov = el.classList.contains("hov");
          el.className = t.content.firstChild.className;
          if (hov) el.classList.add("hov");
          el.innerHTML = t.content.firstChild.innerHTML;
        }
        el._sig = sig;
        if (l2.children[idx] !== el) l2.insertBefore(el, l2.children[idx] || null);
      });
    }
    function sync(force) {
      const S = ch.S, M = ch.M, L = ch.L, n = S.data.length;
      if (force) lastKey = "";
      if (!n) {
        l1.innerHTML = "";
        return;
      }
      let i = n - 1;
      if (M.in && M.x >= 0 && M.x <= L.pw && M.y >= 0 && M.y <= L.H - 24) i = clamp(Math.round(M.x / S.view.barW + S.view.start - 0.5), 0, n - 1);
      const key = i + "|" + S.data[i].c + "|" + S.type + S.sym.s + S.tf + JSON.stringify([S.ind, S.cfg, S.hid, S.scripts.map((s) => [s.id, s.name, s.hid, s.plots.length])]) + ch.ST.upCol + ch.ST.dnCol + (api.selKey ? api.selKey() : "");
      if (key === lastKey) return;
      lastKey = key;
      const dec = S.sym.dec, b = S.data[i], pv = S.data[i - 1] || b, chg = b.c - pv.c, pc = chg / pv.c * 100, k = chg >= 0 ? "up" : "dn";
      const v = (lbl, val2) => `<span class="v">${lbl}<em class="${k}">${val2}</em></span>`;
      l1.innerHTML = `<b>${esc(S.sym.s || "")}</b><span class="tf">${tfLabel(S.tf)}</span>` + v("O", fmtP(b.o, dec)) + v("H", fmtP(b.h, dec)) + v("L", fmtP(b.l, dec)) + v("C", fmtP(b.c, dec)) + `<span class="v chg"><em class="${k}">${chg >= 0 ? "+" : ""}${fmtP(chg, dec)} (${pc >= 0 ? "+" : ""}${pc.toFixed(2)}%)</em></span>`;
      syncChips();
      const cnt = l2.children.length;
      lgTog.hidden = !cnt;
      lgCnt.textContent = cnt + (cnt === 1 ? " indicator" : " indicators");
      const val = (a, d = dec) => a[i] == null ? "\u2014" : fmtP(a[i], d);
      const vals = { vol: fmtV(b.v), sma: val(S.cache.sma), ema: val(S.cache.ema), bb: val(S.cache.bb.M), rsi: val(S.cache.rsi, 1) };
      for (const x of IND_KEYS) if (S.ind[x]) {
        const el = l2.querySelector(`[data-v="${x}"]`);
        if (el) el.textContent = vals[x];
      }
      for (const s of S.scripts) {
        const el = l2.querySelector(`[data-v="s:${CSS.escape(String(s.id))}"]`);
        if (!el) continue;
        s.plots.forEach((p, j) => {
          const em = el.children[j];
          if (em) em.textContent = val(p.vals);
        });
      }
    }
    function syncClasses() {
      const ST = ch.ST, c = lg.classList;
      c.toggle("noohlc", !ST.ohlc);
      c.toggle("nottl", !ST.sTitle);
      c.toggle("nochg", !ST.sChg);
      c.toggle("noititle", !ST.iTitle);
      c.toggle("noival", !ST.iVal);
      c.toggle("lbg", ST.lBg);
    }
    function setCollapsed(on) {
      lg.classList.toggle("lgc", on);
      lgTog.dataset.tt = on ? "Show indicators" : "Collapse indicators";
      lgTog.setAttribute("aria-expanded", !on);
    }
    const onTog = () => {
      hideTip();
      setCollapsed(!lg.classList.contains("lgc"));
      ch.emit("legendcollapse", lg.classList.contains("lgc"));
    };
    lgTog.addEventListener("click", onTog);
    l2.addEventListener("pointerover", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      clearTimeout(c._ht);
      c.classList.add("hov");
      for (const o of l2.children) if (o !== c && o.classList.contains("hov")) {
        clearTimeout(o._ht);
        o.classList.remove("hov");
      }
    });
    l2.addEventListener("pointerout", (e) => {
      const c = e.target.closest(".chip");
      if (!c || c.contains(e.relatedTarget)) return;
      clearTimeout(c._ht);
      c._ht = setTimeout(() => c.classList.remove("hov"), 380);
    });
    l2.addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]");
      if (!b) return;
      const chip2 = b.closest(".chip");
      ch._legendAction(chip2.dataset.k, b.dataset.act, chip2);
    });
    jump.addEventListener("click", () => ch.scrollToLatest());
    autoB.addEventListener("click", () => ch.resetPriceScale());
    let tipT = 0, tipEl = null;
    function showTip(el) {
      if (!el || !el.isConnected || !el.dataset.tt) return;
      tip.innerHTML = tipHTML(el.dataset.tt);
      const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, iw = doc.defaultView.innerWidth;
      let y = r.top - h - 9, dn = false;
      if (y < 6) {
        y = r.bottom + 9;
        dn = true;
      }
      const x = clamp(r.left + r.width / 2 - w / 2, 6, iw - w - 6);
      tip.classList.toggle("dn", dn);
      tip.style.setProperty("--ax", clamp(r.left + r.width / 2 - x, 9, w - 9) + "px");
      tip.style.left = x + "px";
      tip.style.top = y + "px";
      tip.classList.add("show");
    }
    function hideTip() {
      clearTimeout(tipT);
      tipEl = null;
      tip.classList.remove("show");
    }
    const onOver = (e) => {
      const el = e.target.closest && e.target.closest("[data-tt]");
      if (el === tipEl) return;
      hideTip();
      if (!el || e.pointerType === "touch") return;
      tipEl = el;
      tipT = setTimeout(() => showTip(el), 420);
    };
    if (ch.opts.tooltips !== false) {
      root.addEventListener("pointerover", onOver);
      root.addEventListener("pointerdown", hideTip, true);
      root.addEventListener("pointerleave", hideTip);
    }
    function frame() {
      const S = ch.S, n = S.data.length;
      jump.classList.toggle("show", !!(n && (n - 1 + 0.5 - S.view.start) * S.view.barW > ch.L.pw));
      autoB.classList.toggle("show", !!S.yfix);
    }
    function destroy() {
      hideTip();
      clearTimeout(toastT);
      for (const el of els) el.remove();
    }
    syncClasses();
    const api = {
      sync,
      syncClasses,
      setCollapsed,
      isCollapsed: () => lg.classList.contains("lgc"),
      frame,
      destroy,
      hideTip,
      toast,
      invalidate: () => {
        lastKey = "";
      },
      selKey: null,
      // host sets a () => key function to mark one chip as selected (e.g. its settings popup is open)
      el: lg
    };
    return api;
  }

  // src/orderflow/compute.js
  var floorDiv = (k, m) => Math.floor(k / m);
  function valueArea(rowsDesc, pocIdx, total, pct2) {
    let lo = pocIdx, hi = pocIdx, acc = rowsDesc[pocIdx].v;
    const goal = total * pct2;
    while (acc < goal && (lo < rowsDesc.length - 1 || hi > 0)) {
      const up = hi > 0 ? rowsDesc[hi - 1].v : -1, dn = lo < rowsDesc.length - 1 ? rowsDesc[lo + 1].v : -1;
      if (up >= dn) {
        hi--;
        acc += up;
      } else {
        lo++;
        acc += dn;
      }
    }
    return { vah: rowsDesc[hi].r, val: rowsDesc[lo].r };
  }
  function barRows(bar, mult, opt) {
    const key = mult + "|" + opt.ratio + "|" + opt.minImb + "|" + opt.minFrac + "|" + opt.va;
    const cc = bar._c;
    if (cc && cc.ver === bar.ver && cc.key === key) return cc;
    const byR = /* @__PURE__ */ new Map();
    for (const [k, x] of bar.rows) {
      const r = floorDiv(k, mult);
      let o = byR.get(r);
      if (!o) {
        o = { r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false };
        byR.set(r, o);
      }
      o.b += x.b;
      o.a += x.a;
    }
    const hR = floorDiv(bar.h, mult), lR = floorDiv(bar.l, mult);
    for (let r = lR; r <= hR; r++) if (!byR.has(r)) byR.set(r, { r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false });
    const rows = [...byR.values()].sort((x, y) => y.r - x.r);
    let max = 0, maxD = 0, pocIdx = 0, total = 0, imbA = 0, imbB = 0;
    rows.forEach((o, i) => {
      o.v = o.a + o.b;
      o.d = o.a - o.b;
      total += o.v;
      if (o.v > max) {
        max = o.v;
        pocIdx = i;
      }
      if (Math.abs(o.d) > maxD) maxD = Math.abs(o.d);
    });
    const minI = Math.max(opt.minImb || 0, (opt.minFrac || 0) * total), floor = Math.max(minI * 0.05, 1e-9);
    for (const o of rows) {
      const below = byR.get(o.r - 1), above = byR.get(o.r + 1);
      if (o.a >= minI && o.a >= opt.ratio * Math.max(below ? below.b : 0, floor)) {
        o.ai = true;
        imbA++;
      }
      if (o.b >= minI && o.b >= opt.ratio * Math.max(above ? above.a : 0, floor)) {
        o.bi = true;
        imbB++;
      }
    }
    const va = rows.length ? valueArea(rows, pocIdx, total, opt.va) : { vah: hR, val: lR };
    const out = {
      ver: bar.ver,
      key,
      rows,
      byR,
      max: max || 1,
      maxD: maxD || 1,
      poc: rows.length ? rows[pocIdx].r : hR,
      vah: va.vah,
      val: va.val,
      o: floorDiv(bar.o, mult),
      h: hR,
      l: lR,
      c: floorDiv(bar.c, mult),
      imbA,
      imbB
    };
    bar._c = out;
    return out;
  }
  function stackedZones(bars, mult, opt, minRun = 3) {
    const zones = [];
    for (let i = 0; i < bars.length; i++) {
      const R = barRows(bars[i], mult, opt), asc = [...R.rows].reverse();
      for (const side of ["ai", "bi"]) {
        let start = null;
        for (let j = 0; j <= asc.length; j++) {
          const on = j < asc.length && asc[j][side];
          if (on && start == null) start = j;
          if (!on && start != null) {
            if (j - start >= minRun) zones.push({ i, end: -1, lo: asc[start].r, hi: asc[j - 1].r, buy: side === "ai" });
            start = null;
          }
        }
      }
    }
    for (const z of zones) {
      for (let j = z.i + 1; j < bars.length; j++) {
        const R = barRows(bars[j], mult, opt);
        if (z.buy ? R.l < z.lo : R.h > z.hi) {
          z.end = j;
          break;
        }
      }
    }
    return zones;
  }

  // src/render/footprint.js
  var FP_MIN_BAR = 22;
  var MULTS = [1, 2, 4, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1e3];
  var OPT = { ratio: 3, minImb: 0, minFrac: 4e-3, va: 0.7 };
  var FONT = "Inter, system-ui, sans-serif";
  var fmtQ = (v) => {
    const a = Math.abs(v);
    return a >= 1e9 ? (v / 1e9).toFixed(1) + "B" : a >= 1e6 ? (v / 1e6).toFixed(1) + "M" : a >= 1e4 ? Math.round(v / 1e3) + "K" : a >= 1e3 ? (v / 1e3).toFixed(1) + "K" : a >= 10 || a === 0 ? String(Math.round(v)) : v.toFixed(1);
  };
  var fmtS = (v) => (v > 0 ? "+" : "") + fmtQ(v);
  function state(ch) {
    const S = ch.S, tickSet = +ch.ST.fpTick || 0;
    let st = ch._fp;
    if (!st || st.data !== S.data || st.sym !== S.sym.s || st.tickSet !== tickSet) {
      st = ch._fp = { data: S.data, sym: S.sym.s, tickSet, tick: tickSet > 0 ? tickSet : baseTick(S.data), bars: /* @__PURE__ */ new Map(), mult: 0 };
    }
    return st;
  }
  function fpBar(st, b) {
    const sig = b.o + "|" + b.h + "|" + b.l + "|" + b.c + "|" + b.v + "|" + (b.levels ? b.levels.length : 0);
    let e = st.bars.get(b.t);
    if (!e || e.sig !== sig) {
      e = { sig, bar: footprintBar(b, st.tick) };
      st.bars.set(b.t, e);
    }
    return e.bar;
  }
  function rowMult(ch, st) {
    const d = ch.S.data, p = d[d.length - 1].c;
    const unit = Math.abs(py(ch, p) - py(ch, p + st.tick)) || 1e-6;
    const ok = (m) => unit * m >= 12 && unit * m <= 40;
    if (!st.mult || !ok(st.mult)) st.mult = MULTS.find((m) => unit * m >= 15) || MULTS[MULTS.length - 1];
    return { mult: st.mult, rowPx: unit * st.mult };
  }
  function footprintAt(ch, i, price) {
    const d = ch.S.data, b = d[i];
    if (!b || ch.S.view.barW < FP_MIN_BAR) return null;
    const st = state(ch);
    if (!st.mult) rowMult(ch, st);
    const step = st.tick * st.mult, fb = fpBar(st, b), R = barRows(fb, st.mult, OPT);
    const row2 = price == null ? null : R.byR.get(Math.floor(price / step)) || null;
    return { R, row: row2, step, bar: fb, tick: st.tick, ratio: OPT.ratio };
  }
  function drawFootprint(ch, f) {
    const bw = ch.S.view.barW;
    if (bw < FP_MIN_BAR) return false;
    const { c, a, b, d, prog, anim, bgFill } = f, { pw, mh } = ch.L, C = ch.C, M = ch.M, type = ch.S.type;
    const st = state(ch), { mult, rowPx } = rowMult(ch, st), step = st.tick * mult;
    const UP = hex6(f.UP), DN = hex6(f.DN), ACC = hex6(C.acc), TXT = hex6(C.txt), MUT = hex6(C.mut || C.txt);
    const Y = (r) => Math.round(py(ch, r * step));
    const gapR = rowPx > 6 ? 1 : 0;
    const fs = clamp(rowPx * 0.64, 8.5, 12);
    const heat = (x) => 0.07 + 0.5 * Math.pow(clamp(x, 0, 1), 0.8);
    const a0 = Math.max(0, a - 80), fps = [];
    for (let i = a0; i <= b; i++) fps.push(fpBar(st, d[i]));
    for (const z of stackedZones(fps, mult, OPT)) {
      const zi = z.i + a0, end = z.end >= 0 ? z.end + a0 : -1;
      if (end >= 0 && end < a) continue;
      const x0 = px(ch, zi) + bw / 2, x1 = end >= 0 ? px(ch, end) : pw;
      if (x1 <= x0 || x0 > pw) continue;
      const yT = Y(z.hi + 1), yB = Y(z.lo), col = z.buy ? UP : DN;
      const gr = c.createLinearGradient(x0, 0, x1, 0);
      gr.addColorStop(0, rgba(col, 0.16));
      gr.addColorStop(1, rgba(col, end >= 0 ? 0.03 : 0.07));
      c.fillStyle = gr;
      c.fillRect(x0, yT, x1 - x0, yB - yT);
      c.fillStyle = rgba(col, 0.5);
      c.fillRect(x0, yT, x1 - x0, 1);
      c.fillRect(x0, yB - 1, x1 - x0, 1);
      c.fillRect(x0, yT, 2, yB - yT);
    }
    for (let i = a; i <= b; i++) {
      const p = prog(i);
      if (p <= 0) continue;
      if (anim) c.globalAlpha = Math.min(1, p * 1.6);
      const bar = d[i], fb = fpBar(st, bar), R = barRows(fb, mult, OPT);
      const up = bar.c >= bar.o, col = up ? UP : DN;
      const gap = clamp(bw * 0.1, 2, 12), sx = px(ch, i) - bw / 2 + gap / 2, cw = bw - gap;
      const stripW = clamp(cw * 0.06, 2, 5), cx = Math.round(sx + stripW + 3), cW = Math.round(sx + cw) - cx, half = cW / 2;
      const text = rowPx >= 10 && (type === "footprint" ? cW >= 58 : cW >= 30);
      const xs = Math.round(sx + stripW / 2);
      c.fillStyle = rgba(col, 0.85);
      c.fillRect(xs, Math.round(py(ch, bar.h)), 1, Math.max(1, Math.round(py(ch, bar.l) - py(ch, bar.h))));
      c.fillStyle = col;
      const bt = Math.round(py(ch, Math.max(bar.o, bar.c))), bb = Math.round(py(ch, Math.min(bar.o, bar.c)));
      c.fillRect(Math.round(sx), bt, Math.max(1, Math.round(stripW)), Math.max(1, bb - bt));
      c.font = "500 " + fs + "px " + FONT;
      c.textBaseline = "middle";
      for (const o of R.rows) {
        const top = Y(o.r + 1), bot = Y(o.r);
        if (bot < 0 || top > mh) continue;
        const hh = Math.max(1, bot - top - gapR), ym = top + (bot - top) / 2 + 0.5;
        const inVA = o.r <= R.vah && o.r >= R.val;
        if (inVA) {
          c.fillStyle = rgba(TXT, 0.035);
          c.fillRect(cx, top, cW, hh);
        }
        if (type === "footprint") {
          c.fillStyle = rgba(DN, heat(o.b / R.max));
          c.fillRect(cx, top, half - 0.5, hh);
          c.fillStyle = rgba(UP, heat(o.a / R.max));
          c.fillRect(cx + half + 0.5, top, half - 0.5, hh);
          if (text) {
            c.font = (o.bi ? "700 " : "500 ") + fs + "px " + FONT;
            c.textAlign = "right";
            c.fillStyle = o.b ? rgba(TXT, o.bi ? 1 : 0.82) : rgba(TXT, 0.3);
            c.fillText(fmtQ(o.b), cx + half - 5, ym);
            c.font = (o.ai ? "700 " : "500 ") + fs + "px " + FONT;
            c.textAlign = "left";
            c.fillStyle = o.a ? rgba(TXT, o.ai ? 1 : 0.82) : rgba(TXT, 0.3);
            c.fillText(fmtQ(o.a), cx + half + 5, ym);
          }
        } else if (type === "fpdelta") {
          c.fillStyle = rgba(o.d >= 0 ? UP : DN, heat(Math.abs(o.d) / R.maxD));
          c.fillRect(cx, top, cW, hh);
          if (text) {
            c.textAlign = "center";
            c.fillStyle = rgba(TXT, o.d ? 0.9 : 0.3);
            c.fillText(fmtS(o.d), cx + half, ym);
          }
        } else if (type === "fpvolume") {
          c.fillStyle = rgba(ACC, heat(o.v / R.max) * 0.85);
          c.fillRect(cx, top, cW, hh);
          if (text) {
            c.textAlign = "center";
            c.fillStyle = rgba(TXT, o.v ? 0.9 : 0.3);
            c.fillText(fmtQ(o.v), cx + half, ym);
          }
        } else {
          const bl = o.b / R.max * cW, al = o.a / R.max * cW;
          c.fillStyle = rgba(DN, inVA ? 0.72 : 0.38);
          c.fillRect(cx, top, bl, hh);
          c.fillStyle = rgba(UP, inVA ? 0.72 : 0.38);
          c.fillRect(cx + bl, top, al, hh);
          if (text && o.v) {
            const t = fmtQ(o.v), end = cx + bl + al;
            c.fillStyle = rgba(TXT, 0.85);
            if (end + c.measureText(t).width + 6 < cx + cW) {
              c.textAlign = "left";
              c.fillText(t, end + 4, ym);
            } else {
              c.textAlign = "right";
              c.fillStyle = bgFill || "#000";
              c.fillText(t, end - 4, ym);
            }
          }
        }
        if (o.ai) {
          c.fillStyle = UP;
          c.fillRect(cx + cW - 2, top, 2, hh);
        }
        if (o.bi) {
          c.fillStyle = DN;
          c.fillRect(cx, top, 2, hh);
        }
      }
      const oT = Y(Math.max(R.o, R.c) + 1), oB = Y(Math.min(R.o, R.c));
      c.strokeStyle = rgba(col, 0.45);
      c.lineWidth = 1;
      c.strokeRect(cx - 0.5, oT - 0.5, cW + 1, oB - oT);
      const pT = Y(R.poc + 1), pB = Y(R.poc);
      c.strokeStyle = ACC;
      c.lineWidth = 1.3;
      c.strokeRect(cx + 0.65, pT + 0.65, cW - 1.3, Math.max(1, pB - pT - gapR - 1.3));
      if (M.in && M.x >= cx && M.x <= cx + cW && M.y < mh) {
        const r = R.byR.get(Math.floor(ch.R.inv(ch.R.mx - M.y / mh * (ch.R.mx - ch.R.mn)) / step));
        if (r) {
          const t = Y(r.r + 1);
          c.strokeStyle = rgba(TXT, 0.75);
          c.lineWidth = 1;
          c.strokeRect(cx + 0.5, t + 0.5, cW - 1, Y(r.r) - t - gapR - 1);
        }
      }
      const yS = Y(R.l) + 6;
      if (bw >= 46 && yS + 22 < mh) {
        c.textAlign = "center";
        c.font = "500 " + Math.min(10.5, fs) + "px " + FONT;
        c.fillStyle = rgba(MUT, 0.9);
        c.fillText(fmtQ(fb.v), cx + half, yS + 3);
        c.fillStyle = fb.d >= 0 ? UP : DN;
        c.fillText(fmtS(fb.d), cx + half, yS + 16);
      }
      if (anim) c.globalAlpha = 1;
    }
    c.textAlign = "left";
    return true;
  }

  // src/ui/hover-card.js
  var pct = (v, d = 2) => (v > 0 ? "+" : "") + v.toFixed(d) + "%";
  var cls = (v) => v > 0 ? "hc-u" : v < 0 ? "hc-d" : "";
  var row = (l, v, c = "") => `<div class="hc-r"><span>${l}</span><b class="${c}">${v}</b></div>`;
  var sec = (t) => `<div class="hc-s">${t}</div>`;
  function studies(ch) {
    const d = ch.S.data, n = d.length, last = d[n - 1];
    const key = n + "|" + last.t + "|" + last.c + "|" + last.h + "|" + last.l + "|" + last.v;
    const c = ch._hcStudies;
    if (c && c.data === d && c.key === key) return c;
    const atr = new Array(n).fill(null), vavg = new Array(n).fill(null);
    let a = 0, vs = 0;
    for (let i = 0; i < n; i++) {
      const b = d[i], p = d[i - 1];
      const tr = p ? Math.max(b.h - b.l, Math.abs(b.h - p.c), Math.abs(b.l - p.c)) : b.h - b.l;
      if (i < 14) {
        a += tr / 14;
        if (i === 13) atr[i] = a;
      } else {
        a = (a * 13 + tr) / 14;
        atr[i] = a;
      }
      vs += b.v;
      if (i >= 20) vs -= d[i - 20].v;
      if (i >= 19) vavg[i] = vs / 20;
    }
    return ch._hcStudies = { data: d, key, atr, vavg, rsi: rsi(d, 14), sma: sma(d, 20) };
  }
  function patterns(d, i) {
    const b = d[i], p = d[i - 1], rg = b.h - b.l || 1e-12, body = Math.abs(b.c - b.o), up = b.c >= b.o;
    const uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l, out = [];
    if (p) {
      const pb = Math.abs(p.c - p.o), pUp = p.c >= p.o;
      if (up && !pUp && b.c >= p.o && b.o <= p.c && body > pb) out.push(["Bullish engulfing", "u"]);
      else if (!up && pUp && b.o >= p.c && b.c <= p.o && body > pb) out.push(["Bearish engulfing", "d"]);
      else if (b.h <= p.h && b.l >= p.l) out.push(["Inside bar", ""]);
      else if (b.h > p.h && b.l < p.l) out.push(["Outside bar", ""]);
    }
    if (body <= rg * 0.1) out.push(["Doji", ""]);
    else if (body >= rg * 0.85) out.push([up ? "Bullish marubozu" : "Bearish marubozu", up ? "u" : "d"]);
    else if (lw >= body * 2 && uw <= rg * 0.25) out.push(["Hammer", "u"]);
    else if (uw >= body * 2 && lw <= rg * 0.25) out.push(["Shooting star", "d"]);
    if (i >= 20) {
      let hh = -Infinity, ll = Infinity;
      for (let j = i - 20; j < i; j++) {
        if (d[j].h > hh) hh = d[j].h;
        if (d[j].l < ll) ll = d[j].l;
      }
      if (b.h > hh) out.push(["20-bar high", "u"]);
      if (b.l < ll) out.push(["20-bar low", "d"]);
    }
    return out.slice(0, 3);
  }
  function streak(d, i) {
    const up = d[i].c >= d[i].o;
    let k = 0;
    while (i - k >= 0 && d[i - k].c >= d[i - k].o === up) k++;
    return { up, k };
  }
  var ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
  function render(ch, i, price) {
    const S = ch.S, d = S.data, b = d[i], p = d[i - 1], dec = S.sym.dec, st = studies(ch);
    const P2 = (v) => fmtP(v, dec);
    const chg = p ? b.c - p.c : b.c - b.o, chgP = chg / (p ? p.c : b.o) * 100;
    const rg = b.h - b.l, body = Math.abs(b.c - b.o), uw = b.h - Math.max(b.o, b.c), lw = Math.min(b.o, b.c) - b.l;
    const share = (x) => rg ? x / rg * 100 : 0;
    const clv = rg ? (b.c - b.l) / rg : 0.5;
    const relV = i > 0 && st.vavg[i - 1] ? b.v / st.vavg[i - 1] : null;
    const atr = st.atr[i], rv = st.rsi[i], sm = st.sma[i], gap = p ? b.o - p.c : 0;
    const up = b.c >= b.o, pats = patterns(d, i), sk = streak(d, i);
    const read = [];
    let h = `<div class="hc-h"><span class="hc-t">${fmtFull(b.t, S.tf, ch.ST)}</span><span class="hc-chg ${cls(chg)}">${pct(chgP)}</span></div>`;
    h += `<div class="hc-sub">${S.sym.s} \xB7 ${chg >= 0 ? "+" : ""}${P2(chg)} vs prev close</div>`;
    if (pats.length) h += `<div class="hc-tags">${pats.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join("")}</div>`;
    h += `<div class="hc-ohlc">${[["Open", b.o], ["High", b.h], ["Low", b.l], ["Close", b.c]].map(([l, v]) => `<div><span>${l}</span><b>${P2(v)}</b></div>`).join("")}</div>`;
    h += sec("Candle");
    h += row("Range", P2(rg) + ` <em>${(rg / b.l * 100).toFixed(2)}%</em>`);
    h += `<div class="hc-bar" title="lower wick \xB7 body \xB7 upper wick"><i style="width:${share(lw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i><i style="width:${share(body)}%;background:var(${up ? "--up" : "--dn"})"></i><i style="width:${share(uw)}%;background:color-mix(in srgb,var(--mut) 45%,transparent)"></i></div>`;
    h += `<div class="hc-leg"><span>Wick ${share(lw).toFixed(0)}%</span><span>Body ${share(body).toFixed(0)}%</span><span>Wick ${share(uw).toFixed(0)}%</span></div>`;
    h += row("Close in range", (clv * 100).toFixed(0) + "%", clv >= 0.7 ? "hc-u" : clv <= 0.3 ? "hc-d" : "");
    h += `<div class="hc-trk"><i style="left:${clv * 100}%"></i></div>`;
    if (p && Math.abs(gap) > rg * 0.02) h += row("Gap", (gap > 0 ? "+" : "") + P2(gap), cls(gap));
    h += sec("Volume & volatility");
    h += row("Volume", fmtV(b.v) + (relV ? ` <em class="${relV >= 1.5 ? "hc-a" : ""}">${relV.toFixed(2)}\xD7 avg</em>` : ""));
    if (atr) h += row("ATR 14", P2(atr) + ` <em class="${rg / atr >= 1.5 ? "hc-a" : ""}">range ${(rg / atr).toFixed(2)}\xD7</em>`);
    h += sec("Context");
    if (rv != null) {
      h += row("RSI 14", rv.toFixed(1), rv >= 70 ? "hc-d" : rv <= 30 ? "hc-u" : "");
      h += `<div class="hc-trk rsi"><em style="left:0;width:30%"></em><em style="left:70%;width:30%"></em><i style="left:${clamp(rv, 0, 100)}%"></i></div>`;
    }
    if (sm != null) {
      const dv = (b.c - sm) / sm * 100;
      h += row("vs SMA 20", pct(dv), cls(dv));
    }
    h += row("Streak", `${ord(sk.k)} ${sk.up ? "green" : "red"} in a row`, sk.k >= 3 ? sk.up ? "hc-u" : "hc-d" : "");
    if (isFootprint(S.type)) {
      const F = footprintAt(ch, i, price);
      if (F) {
        const { R, row: o, step, bar: fb } = F, fdp = fb.v ? fb.d / fb.v * 100 : 0;
        if (o) {
          const tot = o.a + o.b || 1;
          h += sec(`Row ${P2(o.r * step)} \u2013 ${P2((o.r + 1) * step)}`);
          h += row("Ask (buyers)", fmtV(o.a), "hc-u") + row("Bid (sellers)", fmtV(o.b), "hc-d");
          h += `<div class="hc-bar"><i style="width:${o.b / tot * 100}%;background:var(--dn)"></i><i style="width:${o.a / tot * 100}%;background:var(--up)"></i></div>`;
          h += row("Delta", (o.d > 0 ? "+" : "") + fmtV(o.d) + ` <em>${(o.a / tot * 100).toFixed(0)}% buy</em>`, cls(o.d));
          const tags = [];
          if (o.r === R.poc) tags.push(["POC", "a"]);
          else if (o.r <= R.vah && o.r >= R.val) tags.push(["Value area", ""]);
          if (o.ai) tags.push([`Buy imbalance ${F.ratio}:1`, "u"]);
          if (o.bi) tags.push([`Sell imbalance ${F.ratio}:1`, "d"]);
          if (tags.length) h += `<div class="hc-tags">${tags.map(([t, c]) => `<span class="hc-tag ${c}">${t}</span>`).join("")}</div>`;
        }
        h += sec("Bar order flow");
        h += row("Delta", (fb.d > 0 ? "+" : "") + fmtV(fb.d) + ` <em>${pct(fdp, 1)}</em>`, cls(fb.d));
        h += row("POC", P2(R.poc * step + step / 2), "hc-a");
        h += row("Value area", P2(R.val * step) + " \u2013 " + P2((R.vah + 1) * step));
        h += row("Imbalances", `<span class="hc-u">${R.imbA} buy</span> \xB7 <span class="hc-d">${R.imbB} sell</span>`);
        if (up && fb.d < 0) read.push(["d", "Absorption: price rose on net selling"]);
        if (!up && fb.d > 0) read.push(["u", "Absorption: price fell on net buying"]);
        if (R.imbA >= 3 && R.imbA > R.imbB * 2) read.push(["u", "Aggressive buyers dominated the bar"]);
        if (R.imbB >= 3 && R.imbB > R.imbA * 2) read.push(["d", "Aggressive sellers dominated the bar"]);
      }
    }
    if (clv >= 0.8) read.push(["u", "Closed near the high \u2014 buyers in control"]);
    else if (clv <= 0.2) read.push(["d", "Closed near the low \u2014 sellers in control"]);
    if (relV != null && relV >= 1.5) read.push(["a", `High participation: ${relV.toFixed(1)}\xD7 average volume`]);
    else if (relV != null && relV <= 0.6) read.push(["", "Light volume \u2014 weak conviction"]);
    if (atr && rg / atr >= 1.5) read.push(["a", `Wide-range bar (${(rg / atr).toFixed(1)}\xD7 ATR)`]);
    else if (atr && rg / atr <= 0.5) read.push(["", "Narrow range \u2014 volatility compression"]);
    if (rv != null && rv >= 70) read.push(["d", "RSI overbought"]);
    else if (rv != null && rv <= 30) read.push(["u", "RSI oversold"]);
    if (read.length) h += sec("Read") + `<div class="hc-read">${read.slice(0, 4).map(([c, t]) => `<div class="${c}">${t}</div>`).join("")}</div>`;
    return h;
  }
  function createHoverCard(ch) {
    const el = ch.doc.createElement("div");
    el.className = "hc";
    el.setAttribute("role", "tooltip");
    ch.root.appendChild(el);
    let key = "", shown = false;
    const hide = () => {
      if (shown) {
        el.classList.remove("show");
        shown = false;
      }
      key = "";
    };
    function update(hit) {
      const S = ch.S, M = ch.M, L = ch.L;
      if (!hit || !ch.ST.hoverCard || S.drag || S.creating || S.tool !== "cursor" || S.hov || !hit.bar || hit.price == null) return hide();
      const i = hit.index, b = S.data[i];
      if (!b) return hide();
      const fp = isFootprint(S.type), x = px(ch, i), half = Math.max(S.view.barW / 2, 5), tol = fp ? 10 : 6;
      if (Math.abs(M.x - x) > half || M.y < py(ch, b.h) - tol || M.y > py(ch, b.l) + tol) return hide();
      const rowK = fp && ch._fp ? Math.floor(hit.price / (ch._fp.tick * (ch._fp.mult || 1))) : "";
      const k = i + "|" + S.type + "|" + rowK + "|" + b.o + b.h + b.l + b.c + b.v + "|" + ch.root.dataset.theme + (ch.ST.ui || "");
      if (k !== key) {
        key = k;
        el.innerHTML = render(ch, i, hit.price);
      }
      const w = el.offsetWidth, hh = el.offsetHeight, plotR = L.W - AXW;
      let left = x + half + 14;
      if (left + w > plotR - 6) left = x - half - 14 - w;
      if (left < 6) left = clamp(M.x + 16, 6, plotR - w - 6);
      const top = clamp(M.y - hh / 2, 6, Math.max(6, L.H - hh - 30));
      el.style.transform = "";
      el.style.left = Math.round(left) + "px";
      el.style.top = Math.round(top) + "px";
      if (!shown) {
        el.classList.add("show");
        shown = true;
      }
    }
    ch.on("crosshair", update);
    ch.on("rangechange", () => {
      if (shown) update(ch._hit && ch._hit());
    });
    ch.on("tick", () => {
      if (shown) {
        key = "";
        update(ch._hit && ch._hit());
      }
    });
    return { el, hide, update };
  }

  // src/render/background.js
  function drawBackground(ch, f) {
    const { c } = f, { W, H, pw, mh } = ch.L, ST = ch.ST, C = ch.C, S = ch.S;
    const bgc = ST.bg1 || C.panel;
    let bgFill = bgc;
    if (ST.bgType === "gradient") {
      bgFill = c.createLinearGradient(0, 0, 0, H);
      bgFill.addColorStop(0, bgc);
      bgFill.addColorStop(1, ST.bg2 || C.panel);
    }
    c.fillStyle = bgFill;
    c.fillRect(0, 0, W, H);
    f.bgFill = bgFill;
    if (ST.wm) {
      const fs = Math.round(clamp(Math.min(pw * 0.11, mh * 0.2), 24, 120));
      c.save();
      c.globalAlpha = 0.06;
      c.fillStyle = C.txt;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = `600 ${fs}px Inter, system-ui, sans-serif`;
      c.fillText(S.sym.s, pw / 2, mh / 2 - fs * 0.2);
      if (ST.wmDesc) {
        c.font = `500 ${Math.round(fs * 0.26)}px Inter, system-ui, sans-serif`;
        c.fillText((S.sym.d || "") + "  \xB7  " + tfLabel(S.tf), pw / 2, mh / 2 + fs * 0.48);
      }
      c.restore();
    }
  }

  // src/render/grid.js
  function drawGrid(ch, f) {
    const { c, gA } = f, { pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, v = ch.S.view, bw = v.barW;
    const pTicks = niceTicks(priceAt(ch, mh), priceAt(ch, 0), Math.max(2, Math.floor(mh / 58)));
    c.globalAlpha = gA;
    c.lineWidth = 1;
    c.strokeStyle = ST.gridCol || C.grid;
    c.beginPath();
    if (ST.gridCol) c.globalAlpha = gA * ST.gridOp / 100;
    c.setLineDash(gridDash(ST));
    if (ST.gridH) for (const p of pTicks) {
      const y = Math.round(py(ch, p)) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
    }
    const step = Math.max(1, Math.ceil(120 / bw));
    const i0 = Math.floor(v.start / step) * step, iEnd = v.start + pw / bw;
    const tickList = [];
    let prevT = null;
    for (let i = i0; i <= iEnd; i += step) {
      const x = px(ch, i);
      if (x < 10 || x > pw - 18) continue;
      const t = timeAt(ch, i);
      tickList.push([x, fmtTick(t, prevT, ch.S.tf, ST)]);
      prevT = t;
      if (ST.gridV) {
        const xr = Math.round(x) + 0.5;
        c.moveTo(xr, 0);
        c.lineTo(xr, mh + rsiH);
      }
    }
    c.stroke();
    c.setLineDash([]);
    c.globalAlpha = gA;
    f.pTicks = pTicks;
    f.tickList = tickList;
  }

  // src/render/axes.js
  function drawAxes(ch, f) {
    const { c, pTicks, tickList } = f, { W, H, pw, mh, rsiH } = ch.L, ST = ch.ST, C = ch.C, dec = ch.S.sym.dec;
    c.fillStyle = ST.axisCol || C.mut;
    c.textAlign = "left";
    c.textBaseline = "middle";
    if (ST.yLabels) for (const p of pTicks) {
      const y = py(ch, p);
      if (y > 8 && y < mh - 8) c.fillText(fmtP(p, dec), pw + 8, y + 0.5);
    }
    c.textAlign = "center";
    if (ST.xLabels) for (const [x, t] of tickList) c.fillText(t, x, H - AXH / 2 + 1);
    c.strokeStyle = C.line;
    c.beginPath();
    c.moveTo(0, H - AXH + 0.5);
    c.lineTo(W, H - AXH + 0.5);
    c.moveTo(pw + 0.5, 0);
    c.lineTo(pw + 0.5, H - AXH);
    if (rsiH) {
      c.moveTo(0, mh + 0.5);
      c.lineTo(pw, mh + 0.5);
    }
    c.stroke();
    c.globalAlpha = 1;
  }

  // src/render/volume.js
  function drawVolume(ch, f) {
    const { c, a, b, d, prog, barAt, UP, DN } = f, { mh } = ch.L, bw = ch.S.view.barW;
    let vm = 0;
    for (let i = a; i <= b; i++) if (d[i].v > vm) vm = d[i].v;
    const vw = Math.max(1, Math.floor(isFootprint(ch.S.type) ? Math.min(bw * 0.72, 6) : bw * 0.72)), vh = mh * 0.15;
    for (let i = a; i <= b; i++) {
      const p = prog(i), s = easeOut(p);
      if (p <= 0) continue;
      const vb = barAt(i), h = Math.max(1, vb.v / vm * vh * s);
      c.globalAlpha = ch.S.cfg.vol.op / 100 * Math.min(1, p * 1.6);
      c.fillStyle = vb.c >= vb.o ? UP : DN;
      c.fillRect(Math.round(px(ch, i) - vw / 2), mh - h, vw, h);
    }
    c.globalAlpha = 1;
  }

  // src/render/series.js
  function drawSeries(ch, f) {
    const { c, a, b, n, T, anim, prog, barAt, UP, DN, bgFill } = f, { pw, mh } = ch.L, ST = ch.ST, C = ch.C, bw = ch.S.view.barW;
    const type = ch.S.type;
    if (isFootprint(type) && drawFootprint(ch, f)) return;
    if (type === "line" || type === "area") {
      c.save();
      if (anim) {
        c.beginPath();
        c.rect(0, 0, pw * easeOut(clamp(T / 1100, 0, 1)), mh);
        c.clip();
      }
      c.beginPath();
      let first = true;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        const x = px(ch, i), y = py(ch, barAt(i).c);
        first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y);
      }
      if (type === "area") {
        const lx = px(ch, Math.min(n - 1, b + 1)), fx = px(ch, Math.max(0, a - 1));
        c.save();
        c.lineTo(lx, mh);
        c.lineTo(fx, mh);
        c.closePath();
        const gr = c.createLinearGradient(0, 0, 0, mh);
        gr.addColorStop(0, C.acc + "38");
        gr.addColorStop(1, C.acc + "00");
        c.fillStyle = gr;
        c.fill();
        c.restore();
        c.beginPath();
        first = true;
        for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
          const x = px(ch, i), y = py(ch, barAt(i).c);
          first ? (c.moveTo(x, y), first = false) : c.lineTo(x, y);
        }
      }
      c.strokeStyle = C.acc;
      c.lineWidth = 1.5;
      c.lineJoin = "round";
      c.stroke();
      c.restore();
      return;
    }
    const bodyW = Math.max(1, Math.floor(bw * ST.body / 100));
    for (let i = a; i <= b; i++) {
      const p = prog(i);
      if (p <= 0) continue;
      const k = anim ? easeBack(p) : 1;
      const bar = barAt(i), up = bar.c >= bar.o, col = up ? UP : DN;
      let yO = py(ch, bar.o), yC = py(ch, bar.c), yH = py(ch, bar.h), yL = py(ch, bar.l);
      if (anim) {
        const mid = (yO + yC) / 2;
        yO = mid + (yO - mid) * k;
        yC = mid + (yC - mid) * k;
        yH = mid + (yH - mid) * k;
        yL = mid + (yL - mid) * k;
        c.globalAlpha = Math.min(1, p * 1.8);
      }
      const x = px(ch, i), xc = Math.floor(x);
      c.fillStyle = col;
      if (type === "bars") {
        c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
        const tw = Math.max(1, Math.floor(bw * 0.36));
        c.fillRect(xc - tw, Math.round(yO), tw, 1);
        c.fillRect(xc + 1, Math.round(yC), tw, 1);
      } else {
        if (ST.wick) {
          c.fillStyle = (up ? ST.wickUp : ST.wickDn) || col;
          c.fillRect(xc, yH, 1, Math.max(1, yL - yH));
        }
        const top = Math.min(yO, yC), h = Math.max(1, Math.abs(yC - yO)), bx = Math.round(x - bodyW / 2);
        if (ST.bodyOn) {
          c.fillStyle = col;
          c.fillRect(bx, top, bodyW, h);
          if (type === "hollow" && up && bodyW > 3 && h > 2) {
            c.fillStyle = bgFill;
            c.fillRect(bx + 1, top + 1, bodyW - 2, h - 2);
          }
        }
        if (ST.borderOn && bodyW > 2) {
          c.strokeStyle = (up ? ST.borderUp : ST.borderDn) || col;
          c.lineWidth = 1;
          c.strokeRect(bx + 0.5, top + 0.5, bodyW - 1, Math.max(0, h - 1));
        }
      }
      if (anim) c.globalAlpha = 1;
    }
  }

  // src/render/overlays.js
  function drawOverlays(ch, f) {
    const { c, a, b, n, T, anim, ov } = f, S = ch.S;
    const iA = anim ? clamp((T - 400) / 700, 0, 1) : 1;
    f.iA = iA;
    c.globalAlpha = iA;
    c.lineJoin = "round";
    const line = (arr, col, w = 1.2, key) => {
      c.beginPath();
      let on = false;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        const val = ov(arr, i, key);
        if (val == null) {
          on = false;
          continue;
        }
        const x = px(ch, i), y = py(ch, val);
        on ? c.lineTo(x, y) : c.moveTo(x, y);
        on = true;
      }
      c.strokeStyle = col;
      c.lineWidth = w;
      c.stroke();
    };
    if (isOn(ch, "bb")) {
      const bb = S.cache.bb, bc = S.cfg.bb;
      c.beginPath();
      let on = false;
      for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
        if (bb.U[i] == null) continue;
        const x = px(ch, i), y = py(ch, ov(bb.U, i, "bbU"));
        on ? c.lineTo(x, y) : c.moveTo(x, y);
        on = true;
      }
      for (let i = Math.min(n - 1, b + 1); i >= Math.max(0, a - 1); i--) {
        if (bb.L[i] == null) continue;
        c.lineTo(px(ch, i), py(ch, ov(bb.L, i, "bbL")));
      }
      c.closePath();
      c.fillStyle = rgba(bc.col, 0.07);
      c.fill();
      line(bb.U, rgba(bc.col, 0.75), bc.w, "bbU");
      line(bb.L, rgba(bc.col, 0.75), bc.w, "bbL");
      line(bb.M, rgba(bc.col, 0.45), bc.w, "bbM");
    }
    if (isOn(ch, "sma")) line(S.cache.sma, S.cfg.sma.col, S.cfg.sma.w, "sma");
    if (isOn(ch, "ema")) line(S.cache.ema, S.cfg.ema.col, S.cfg.ema.w, "ema");
    for (const p of S.plots) line(p.vals, p.col, 1.4, p.key);
    c.globalAlpha = 1;
  }

  // src/render/rsi-pane.js
  function drawRsiPane(ch, f) {
    const { c, a, b, n, ov, iA } = f, { pw, mh, rsiH } = ch.L, S = ch.S, C = ch.C;
    const y0 = mh, top = y0 + 8, bot = y0 + rsiH - 8;
    const ry = (val) => top + (100 - val) / 100 * (bot - top);
    c.save();
    c.beginPath();
    c.rect(0, y0 + 1, pw, rsiH - 1);
    c.clip();
    c.globalAlpha = iA;
    c.setLineDash([3, 4]);
    c.strokeStyle = C.line2;
    c.lineWidth = 1;
    c.beginPath();
    for (const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]) {
      const y = Math.round(ry(lv)) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
    }
    c.stroke();
    c.setLineDash([]);
    c.beginPath();
    let on = false;
    for (let i = Math.max(0, a - 1); i <= Math.min(n - 1, b + 1); i++) {
      const val = ov(S.cache.rsi, i, "rsi");
      if (val == null) {
        on = false;
        continue;
      }
      const x = px(ch, i), y = ry(val);
      on ? c.lineTo(x, y) : c.moveTo(x, y);
      on = true;
    }
    c.strokeStyle = S.cfg.rsi.col;
    c.lineWidth = S.cfg.rsi.w;
    c.stroke();
    c.restore();
    c.globalAlpha = 1;
    c.fillStyle = C.mut;
    c.textAlign = "left";
    c.textBaseline = "middle";
    for (const lv of [S.cfg.rsi.lo, S.cfg.rsi.hi]) c.fillText(String(lv), pw + 8, ry(lv));
    S.rsiY = ry;
  }

  // src/render/price-lines.js
  var DASH = { dashed: [5, 4], dotted: [1.5, 3], solid: [] };
  function drawPriceLines(ch, f, chips) {
    const { c } = f, { pw, mh } = ch.L, list = ch.S.priceLines;
    if (!list.length) return;
    c.save();
    for (const pl of list) {
      const col = pl.color || ch.C.acc, y = py(ch, pl.price);
      if (pl.axisLabel !== false) chips.push({ p: pl.price, bg: col, fg: inkFor(col) });
      if (y < 0 || y > mh) continue;
      const yy = Math.round(y) + 0.5;
      c.strokeStyle = col;
      c.lineWidth = pl.lineWidth || 1;
      c.setLineDash(DASH[pl.style] || DASH.dashed);
      c.globalAlpha = 0.9;
      c.beginPath();
      c.moveTo(0, yy);
      c.lineTo(pw, yy);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
      if (pl.label) {
        c.font = "500 11px Inter, system-ui, sans-serif";
        const x0 = 14, w = c.measureText(pl.label).width + 16, top = y - 10, ink = inkFor(col);
        c.fillStyle = col;
        c.beginPath();
        c.roundRect(x0, top, w, 20, 3);
        c.fill();
        c.fillStyle = ink;
        c.textAlign = "left";
        c.textBaseline = "middle";
        c.fillText(pl.label, x0 + 8, y + 0.5);
      }
    }
    c.restore();
  }
  function drawAxisChips(ch, f, chips) {
    const { c } = f, { pw, mh } = ch.L, C = ch.C, dec = ch.S.sym.dec;
    c.font = "500 11px Inter, system-ui, sans-serif";
    for (const q of chips) {
      const y = py(ch, q.p);
      if (y > 9 && y < mh - 9) chip(c, fmtP(q.p, dec), pw + 3, y, q.bg || C.acc, q.fg || "#fff");
    }
  }
  function drawLastLine(ch, f) {
    const { c, LB, T, anim, UP, DN } = f, { pw, mh } = ch.L, ST = ch.ST;
    const last = LB, lastUp = last.c >= last.o, lc = lastUp ? UP : DN, ly = py(ch, last.c);
    const lA = anim ? clamp((T - 900) / 400, 0, 1) : 1;
    f.lc = lc;
    f.ly = ly;
    f.lA = lA;
    if (ST.lastLine && ly >= 0 && ly <= mh && lA > 0) {
      c.globalAlpha = lA;
      c.strokeStyle = lc;
      c.lineWidth = 1;
      c.setLineDash(lastDash(ST));
      c.beginPath();
      const yy = Math.round(ly) + 0.5;
      c.moveTo(0, yy);
      c.lineTo(pw, yy);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
    }
  }
  function drawLastLabel(ch, f) {
    const { c, LB, lc, ly, lA } = f, { pw, mh } = ch.L, ST = ch.ST, S = ch.S, dec = S.sym.dec;
    c.font = "500 11px Inter, system-ui, sans-serif";
    if (ST.lastLabel && ly >= 9 && ly <= mh - 9 && lA > 0) {
      c.globalAlpha = lA;
      if (ST.cd) {
        c.fillStyle = lc;
        c.beginPath();
        c.roundRect(pw + 3, ly - 15, AXW - 6, 30, 3);
        c.fill();
        c.fillStyle = inkFor(lc);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(fmtP(LB.c, dec), pw + AXW / 2, ly - 4.5);
        c.globalAlpha = 0.8;
        c.font = "400 10px Inter, system-ui, sans-serif";
        c.fillText(countdown(S.data[S.data.length - 1].t, S.tf), pw + AXW / 2, ly + 8.5);
      } else chip(c, fmtP(LB.c, dec), pw + 3, ly, lc, inkFor(lc));
      c.globalAlpha = 1;
      c.font = "500 11px Inter, system-ui, sans-serif";
    }
  }

  // src/drawings/tools.js
  var TOOLS = ["cursor", "trend", "hline", "vline", "rect", "fib", "measure"];
  var DRAW_TYPES = ["trend", "hline", "vline", "rect", "fib", "measure"];
  function drawObj(ch, c, o, sel, chips, preview) {
    const S = ch.S, C = ch.C, { pw, mh } = ch.L, dec = S.sym.dec, UP = ch.ST.upCol, DN = ch.ST.dnCol;
    const x1 = px(ch, o.a.i), y1 = py(ch, o.a.p), x2 = o.b ? px(ch, o.b.i) : 0, y2 = o.b ? py(ch, o.b.p) : 0;
    const col = C.acc, hot = !sel && !preview && o === S.hov;
    c.lineWidth = sel ? 2.2 : hot ? 2.1 : 1.7;
    c.strokeStyle = col;
    c.fillStyle = col;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.font = "11px Inter, system-ui, sans-serif";
    if (o.type === "trend") {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
    } else if (o.type === "hline") {
      c.beginPath();
      const y = Math.round(y1) + 0.5;
      c.moveTo(0, y);
      c.lineTo(pw, y);
      c.stroke();
      chips.push({ p: o.a.p });
    } else if (o.type === "vline") {
      c.beginPath();
      const x = Math.round(x1) + 0.5;
      c.moveTo(x, 0);
      c.lineTo(x, mh);
      c.stroke();
    } else if (o.type === "rect") {
      c.globalAlpha = 0.09;
      c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.globalAlpha = 1;
      c.strokeRect(Math.min(x1, x2) + 0.5, Math.min(y1, y2) + 0.5, Math.abs(x2 - x1), Math.abs(y2 - y1));
    } else if (o.type === "fib") {
      const lv = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1], xa = Math.min(x1, x2), xb = Math.max(x1, x2);
      const pr = (l) => o.b.p + (o.a.p - o.b.p) * l;
      for (let k = 0; k < lv.length; k++) {
        const y = py(ch, pr(lv[k]));
        if (k < lv.length - 1 && k % 2 === 0) {
          c.globalAlpha = 0.045;
          c.fillRect(xa, Math.min(y, py(ch, pr(lv[k + 1]))), xb - xa, Math.abs(py(ch, pr(lv[k + 1])) - y));
        }
        c.globalAlpha = 0.75;
        c.beginPath();
        c.moveTo(xa, Math.round(y) + 0.5);
        c.lineTo(xb, Math.round(y) + 0.5);
        c.stroke();
        c.globalAlpha = 1;
        c.fillStyle = C.mut;
        c.textAlign = "left";
        c.textBaseline = "bottom";
        c.fillText(lv[k] + "  " + fmtP(pr(lv[k]), dec), xa + 6, y - 3);
        c.fillStyle = col;
      }
      c.globalAlpha = 0.35;
      c.setLineDash([2, 4]);
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      c.setLineDash([]);
      c.globalAlpha = 1;
    } else if (o.type === "measure") {
      const dp = o.b.p - o.a.p, pc = dp / o.a.p * 100, nb = Math.round(o.b.i - o.a.i), mc = dp >= 0 ? UP : DN;
      c.strokeStyle = mc;
      c.fillStyle = mc;
      c.globalAlpha = 0.1;
      c.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
      c.globalAlpha = 1;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();
      const txt = (dp >= 0 ? "+" : "") + fmtP(dp, dec) + "  (" + (pc >= 0 ? "+" : "") + pc.toFixed(2) + "%)  \xB7  " + Math.abs(nb) + " bars";
      c.font = "500 11px Inter, system-ui, sans-serif";
      const tw = c.measureText(txt).width + 16, tx = (x1 + x2) / 2, ty = dp >= 0 ? Math.min(y1, y2) - 16 : Math.max(y1, y2) + 16;
      c.fillStyle = C.lbl;
      c.beginPath();
      c.roundRect(tx - tw / 2, ty - 10, tw, 20, 4);
      c.fill();
      c.fillStyle = C.lbltx;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(txt, tx, ty + 0.5);
    }
    if ((sel || preview || hot) && o.b) {
      if (hot) c.globalAlpha = 0.6;
      for (const [x, y] of [[x1, y1], [x2, y2]]) {
        c.fillStyle = C.panel;
        c.strokeStyle = o.type === "measure" ? o.b.p >= o.a.p ? UP : DN : col;
        c.lineWidth = 1.3;
        c.beginPath();
        c.arc(x, y, 4, 0, 6.2832);
        c.fill();
        c.stroke();
      }
      c.globalAlpha = 1;
    }
    c.textAlign = "left";
  }

  // src/render/crosshair.js
  function drawCrosshair(ch) {
    const c = ch.ctx, M = ch.M, S = ch.S, ST = ch.ST, C = ch.C, { H, pw, mh, rsiH } = ch.L, v = S.view, bw = v.barW;
    if (!(M.in && ST.crossMode !== "off" && !(S.drag && ["pan", "yscale", "xscale"].includes(S.drag.mode)) && M.x >= 0 && M.x <= pw && M.y >= 0 && M.y <= H - AXH)) return;
    const idx = Math.round(M.x / bw + v.start - 0.5), cx = Math.round(px(ch, idx)) + 0.5;
    c.strokeStyle = ST.crossCol || C.cross;
    c.lineWidth = ST.crossW;
    c.setLineDash(crossDash(ST));
    c.beginPath();
    if (ST.crossMode !== "horz") {
      c.moveTo(cx, 0);
      c.lineTo(cx, H - AXH);
    }
    if (ST.crossMode !== "vert") {
      c.moveTo(0, Math.round(M.y) + 0.5);
      c.lineTo(pw, Math.round(M.y) + 0.5);
    }
    c.stroke();
    c.setLineDash([]);
    c.lineWidth = 1;
    let txt = null;
    if (M.y <= mh) txt = fmtP(priceAt(ch, M.y), S.sym.dec);
    else if (rsiH && S.rsiY) {
      txt = String(Math.round(clamp(100 - (M.y - (mh + 8)) / (rsiH - 16) * 100, 0, 100)));
    }
    if (txt && ST.crossMode !== "vert") chip(c, txt, pw + 3, clamp(M.y, 9, H - AXH - 9), C.lbl, C.lbltx);
    const tl = fmtFull(timeAt(ch, idx), S.tf, ST), tw = c.measureText(tl).width + 18;
    if (ST.crossMode !== "horz") chip(c, tl, clamp(cx - tw / 2, 2, pw - tw + AXW - 4), H - AXH / 2 + 1, C.lbl, C.lbltx, tw, 18);
  }

  // src/render/renderer.js
  function draw(ch, now) {
    const L = ch.L, S = ch.S, ST = ch.ST, sp = ch.sp, d = S.data, n = d.length;
    if (!L.W || !n) return;
    const fp = isFootprint(S.type);
    if (ch._wasFp !== fp) {
      const first = ch._wasFp === void 0;
      ch._wasFp = fp;
      if (fp || !first) ch._fitType(fp, first);
    }
    sp.fr++;
    const c = ch.ctx, { pw, mh, rsiH } = L;
    const T = now - S.t0;
    if (S.intro && T > 2400) S.intro = false;
    const anim = S.intro;
    const lb = d[n - 1];
    if (S.liveT !== lb.t) {
      S.liveT = lb.t;
      for (const k of ["c", "h", "l", "v"]) sp.delete(k);
    }
    const lC = ST.aPrice ? sp.sm("c", lb.c) : lb.c;
    const LB = ST.aPrice ? { t: lb.t, o: lb.o, c: lC, h: Math.max(sp.sm("h", lb.h), lC, lb.o), l: Math.min(sp.sm("l", lb.l), lC, lb.o), v: Math.max(0, sp.sm("v", lb.v, 30)) } : lb;
    const barAt = (i) => i === n - 1 ? LB : d[i];
    const ov = (arr, i, key) => {
      const val = arr[i];
      return val != null && key && ST.aPrice && i === n - 1 ? sp.sm(key, val) : val;
    };
    const f = { c, T, anim, d, n, LB, barAt, ov, UP: ST.upCol, DN: ST.dnCol };
    drawBackground(ch, f);
    calcRange(ch);
    const [a, b] = visRange(ch);
    f.a = a;
    f.b = b;
    f.gA = anim ? clamp(T / 380, 0, 1) : 1;
    const vis = Math.max(1, b - a + 1), per = Math.min(16, 560 / vis);
    f.prog = (i) => anim ? clamp((T - 140 - (i - a) * per) / 430, 0, 1) : 1;
    c.font = ST.axisSize + "px Inter, system-ui, sans-serif";
    drawGrid(ch, f);
    drawAxes(ch, f);
    c.save();
    c.beginPath();
    c.rect(0, 0, pw, mh);
    c.clip();
    if (isOn(ch, "vol")) drawVolume(ch, f);
    drawSeries(ch, f);
    drawOverlays(ch, f);
    const axisChips = [];
    if (!S.hide) {
      for (const o of cur(ch)) drawObj(ch, c, o, o === S.sel, axisChips);
      if (S.creating) drawObj(ch, c, S.creating, false, axisChips, true);
    }
    drawPriceLines(ch, f, axisChips);
    for (const fn of ch._layers) {
      c.save();
      try {
        fn(c, { chips: axisChips, now, chart: ch });
      } catch (err) {
        console.error(err);
      }
      c.restore();
    }
    drawLastLine(ch, f);
    c.restore();
    if (rsiH) drawRsiPane(ch, f);
    drawAxisChips(ch, f, axisChips);
    drawLastLabel(ch, f);
    drawCrosshair(ch);
    c.textAlign = "left";
  }

  // src/core/chart.js
  var styleUsers = /* @__PURE__ */ new WeakMap();
  var normBar = (b) => {
    const o = { t: +b.t, o: +b.o, h: +b.h, l: +b.l, c: +b.c, v: b.v == null ? 0 : +b.v };
    if (Array.isArray(b.levels)) o.levels = b.levels;
    return o;
  };
  var isHex = (c) => /^#[0-9a-f]{6}$/i.test(c);
  var clone2 = (o) => JSON.parse(JSON.stringify(o));
  var Chart = class extends Emitter {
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
    constructor(container, opts = {}) {
      super();
      if (!container || !container.appendChild) throw new TypeError("createChart: container must be a DOM element");
      const doc = this.doc = container.ownerDocument;
      injectStyles(doc);
      styleUsers.set(doc, (styleUsers.get(doc) || 0) + 1);
      this.opts = opts;
      this.ST = Object.assign({}, ST_DEF, opts.settings || {});
      if (opts.ui !== void 0) this.ST.ui = opts.ui;
      if (opts.hoverCard !== void 0) this.ST.hoverCard = !!opts.hoverCard;
      if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
      this.S = createState(opts);
      if (opts.indicators?.vol && typeof opts.indicators.vol === "object" && opts.indicators.vol.op != null) this.S.cfg.vol.op = +opts.indicators.vol.op;
      this.L = { W: 0, H: 0, pw: 0, mh: 0, rsiH: 0 };
      this.R = { mn: 0, mx: 1, f: (x) => x, inv: (x) => x };
      this.M = { x: 0, y: 0, in: false };
      this.dirty = true;
      this.dpr = 1;
      this.reduce = prefersReducedMotion();
      this.sp = new Springs(this.reduce);
      this._sid = 0;
      this._pid = 0;
      this._rangeKey = "";
      this._loadTok = 0;
      this._unsub = null;
      this._layers = [];
      this._hooks = [];
      this.feed = opts.datafeed || null;
      this._live = opts.live !== false;
      const root = this.root = doc.createElement("div");
      root.className = "csdk" + (opts.frame === false ? "" : " csdk-frame");
      const theme = opts.theme || this.ST.ui && UI_MODE[this.ST.ui] || "dark";
      root.dataset.theme = theme === "light" ? "light" : "dark";
      if (opts.contrast === "normal") root.dataset.contrast = "normal";
      if (this.ST.ui) root.dataset.ui = this.ST.ui;
      const cv = this.canvas = doc.createElement("canvas");
      cv.className = "csdk-cv";
      root.appendChild(cv);
      container.appendChild(root);
      this.ctx = cv.getContext("2d");
      this.C = readTheme(root);
      this._syncCandleVars();
      this.legend = createLegend(this);
      this.hoverCard = createHoverCard(this);
      this._detachPointer = attachPointer(this);
      this._lastNow = 0;
      this._loop = this._loop.bind(this);
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(root);
      this._cd = setInterval(() => {
        if (this.ST.cd && this.ST.lastLabel) this.dirty = true;
      }, 1e3);
      (doc.fonts?.ready || Promise.resolve()).then(() => {
        this.dirty = true;
      });
      this._raf = requestAnimationFrame(this._loop);
      if (opts.data) this.setData(opts.data);
      else if (this.feed) this._load();
    }
    /* ───────── data ───────── */
    /** Replace all bars. [{t,o,h,l,c,v}] sorted by time. */
    setData(bars, { animate = true } = {}) {
      const S = this.S;
      S.data = (bars || []).map(normBar);
      S.liveT = null;
      this.sp.clear();
      reanchor(this);
      S.sel = null;
      S.hov = null;
      S.creating = null;
      S.drag = null;
      this._recalc();
      if (this.L.pw > 0) {
        S.init = false;
        resetView(this);
      } else S.init = true;
      if (animate) this._playIntro();
      this.dirty = true;
      this.legend.sync(true);
      this.emit("data", S.data);
      return this;
    }
    getData() {
      return this.S.data.map((b) => ({ ...b }));
    }
    /**
     * Live update. A bar with the last bar's time replaces it (the candle glides there via springs when aPrice is on);
     * a later time appends a new bar, and the view follows it if the latest bar was in view. Older bars are ignored.
     */
    update(bar) {
      const S = this.S, d = S.data, b = normBar(bar);
      if (!isFinite(b.t) || !isFinite(b.c)) return this;
      if (!d.length) return this.setData([b], { animate: false });
      const last = d[d.length - 1];
      if (b.t < last.t) return this;
      if (b.t === last.t) d[d.length - 1] = b;
      else {
        const v = S.view, n = d.length, follow = v.start + this.L.pw / v.barW >= n - 1;
        d.push(b);
        if (follow) {
          if (S.tween) S.tween.ts += 1;
          else if (S.drag || this.reduce) v.start += 1;
          else S.tween = { fw: v.barW, fs: v.start, tw: v.barW, ts: v.start + 1, t0: performance.now(), dur: 420 };
        }
      }
      this._recalc();
      this.legend.sync(true);
      this.dirty = true;
      this.emit("tick", { ...b });
      return this;
    }
    /** Change symbol and/or timeframe. With a datafeed the bars are reloaded (and live ticks re-subscribed). */
    setSymbol(sym, timeframe) {
      const S = this.S, prev = S.sym.s + "|" + S.tf;
      if (sym) S.sym = sym.dec != null ? sym : Object.assign({ dec: 2 }, sym);
      if (typeof timeframe === "number") S.tf = timeframe;
      this.dirty = true;
      this.legend.sync(true);
      if (this.feed && prev !== S.sym.s + "|" + S.tf) this._load();
      return this;
    }
    getSymbol() {
      return { symbol: { ...this.S.sym }, timeframe: this.S.tf };
    }
    /** Swap the datafeed (null to detach). Reloads the current symbol. */
    setDatafeed(feed) {
      this._unsubscribe();
      this.feed = feed || null;
      if (this.feed) this._load();
      return this;
    }
    /** Start / stop the datafeed's live ticks. */
    setLive(on) {
      this._live = !!on;
      if (!this._live) this._unsubscribe();
      else this._subscribe();
      return this;
    }
    isLive() {
      return !!this._unsub;
    }
    /* ───────── look ───────── */
    setType(type) {
      if (!TYPES.includes(type)) throw new RangeError('setType: unknown type "' + type + '"');
      this.S.type = type;
      this._playIntro();
      this.legend.sync(true);
      return this;
    }
    /** @param {'dark'|'light'} theme  @param {string} [ui] terminal theme ('' for none) */
    setTheme(theme, ui) {
      this.root.dataset.theme = theme === "light" ? "light" : "dark";
      if (ui !== void 0) this.ST.ui = UI_MODE[ui] ? ui : "";
      this._syncUi();
      return this;
    }
    getTheme() {
      return { theme: this.root.dataset.theme, ui: this.ST.ui };
    }
    /** Merge any ST_DEF keys (same names as the source's settings). */
    applySettings(patch = {}) {
      Object.assign(this.ST, patch);
      if ("ui" in patch) {
        if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
        this._syncUi();
      }
      this._afterSettings();
      return this;
    }
    getSettings() {
      return { ...this.ST };
    }
    /** Apply one of the built-in looks by name (source: Templates menu). */
    applyPreset(name) {
      const pr = PRESETS.find((p) => p[0] === name);
      if (!pr) throw new RangeError('applyPreset: unknown preset "' + name + '"');
      const keep = {}, isTheme = "ui" in pr[1];
      for (const k of KEEP) keep[k] = this.ST[k];
      if (!isTheme) keep.ui = this.ST.ui;
      Object.assign(this.ST, ST_DEF, pr[1], keep);
      this.ST.look = pr[0];
      this.S.cfg.vol.op = pr[3] && pr[3].volOp || IND_DEF.vol.op;
      const mode = isTheme && UI_MODE[this.ST.ui];
      if (mode) this.root.dataset.theme = mode;
      this._syncUi();
      this._afterSettings();
      return this;
    }
    /** Turn the hover card (trader read-out on candle / footprint hover) on or off. Same as applySettings({hoverCard}). */
    setHoverCard(on) {
      return this.applySettings({ hoverCard: !!on });
    }
    getHoverCard() {
      return !!this.ST.hoverCard;
    }
    setLogScale(on) {
      this.S.log = !!on;
      this.S.yfix = null;
      this.sp.delete("rmn");
      this.sp.delete("rmx");
      this.dirty = true;
      return this;
    }
    getLogScale() {
      return this.S.log;
    }
    /* ───────── indicators ───────── */
    /** Add or update a built-in indicator: vol | sma | ema | bb | rsi. cfg: {p, m, lo, hi, col, w, op}. */
    setIndicator(key, cfg = {}) {
      if (!IND_KEYS.includes(key)) throw new RangeError('setIndicator: unknown indicator "' + key + '"');
      const S = this.S, c = S.cfg[key];
      for (const [k, v] of Object.entries(cfg || {})) {
        if (!(k in c)) continue;
        if (k === "col") {
          if (isHex(v)) c.col = v;
        } else if (typeof v === "number" && isFinite(v)) c[k] = k === "p" ? Math.max(1, Math.round(v)) : v;
      }
      S.ind[key] = true;
      S.hid[key] = false;
      this._indChanged();
      return this;
    }
    removeIndicator(key) {
      if (!IND_KEYS.includes(key)) return this;
      this.S.ind[key] = false;
      this.S.hid[key] = false;
      this._indChanged();
      return this;
    }
    /** Hide / show an indicator without removing it (the legend eye). */
    setIndicatorVisible(key, visible) {
      if (!this.S.ind[key]) return this;
      this.S.hid[key] = !visible;
      this._indChanged();
      return this;
    }
    /** Active indicators: {key: {...settings, visible}} */
    getIndicators() {
      const out = {};
      for (const k of IND_KEYS) if (this.S.ind[k]) out[k] = { ...this.S.cfg[k], visible: !this.S.hid[k] };
      return out;
    }
    /* ───────── scripts + custom plots ───────── */
    /**
     * Run user code like the source's Script panel. Arrays: open, high, low, close, volume.
     * Helpers: sma, ema, rsi, highest, lowest, stdev. plot(series, "Name", "#color") draws on the chart.
     * Re-runs automatically when the data changes. Pass the same id to update a script. Throws on errors.
     * @returns {{id, name, plots: {name, color}[]}}
     */
    runScript(src, { id, name } = {}) {
      const plots = evalScript(String(src), this.S.data);
      let s = id != null && this.S.scripts.find((x) => x.id === id);
      if (!s) {
        s = { id: id != null ? id : "script" + ++this._sid, hid: false };
        this.S.scripts.push(s);
      }
      s.src = String(src);
      s.name = name || s.name || "Script " + this.S.scripts.length;
      s.plots = plots;
      s.static = false;
      this._keyPlots(s);
      this._rebuildPlots();
      return this._scriptInfo(s);
    }
    /** Draw a ready-made series: {id?, name, color, values} (one value per bar, null for gaps). */
    addPlot({ id, name, color, values } = {}) {
      if (!Array.isArray(values)) throw new TypeError("addPlot: values must be an array");
      let s = id != null && this.S.scripts.find((x) => x.id === id);
      if (!s) {
        s = { id: id != null ? id : "plot" + ++this._sid, hid: false };
        this.S.scripts.push(s);
      }
      s.static = true;
      s.src = null;
      s.name = name || s.name || "Plot";
      s.plots = [{ name: s.name, col: isHex(color) ? color : "#6ea8ff", vals: values.map((v) => v == null || !isFinite(v) ? null : +v) }];
      this._keyPlots(s);
      this._rebuildPlots();
      return this._scriptInfo(s);
    }
    removeScript(id) {
      const i = this.S.scripts.findIndex((x) => x.id === id);
      if (i > -1) {
        this.S.scripts.splice(i, 1);
        this._rebuildPlots();
      }
      return this;
    }
    removePlot(id) {
      return this.removeScript(id);
    }
    setScriptVisible(id, visible) {
      const s = this.S.scripts.find((x) => x.id === id);
      if (s) {
        s.hid = !visible;
        this._rebuildPlots();
      }
      return this;
    }
    getScripts() {
      return this.S.scripts.map((s) => this._scriptInfo(s));
    }
    /* ───────── drawings ───────── */
    /** cursor | trend | hline | vline | rect | fib | measure. After one drawing the tool returns to cursor. */
    setTool(tool) {
      if (!TOOLS.includes(tool)) throw new RangeError('setTool: unknown tool "' + tool + '"');
      const S = this.S;
      S.tool = tool;
      S.creating = null;
      if (tool !== "cursor" && S.hide) S.hide = false;
      this._updCursor?.();
      this.dirty = true;
      this.emit("toolchange", tool);
      return this;
    }
    getTool() {
      return this.S.tool;
    }
    /** Snap drawing points to the nearest open / high / low / close. */
    setMagnet(on) {
      this.S.magnet = !!on;
      return this;
    }
    getMagnet() {
      return this.S.magnet;
    }
    setDrawingsHidden(hidden) {
      this.S.hide = !!hidden;
      if (hidden) {
        this.S.sel = null;
        this.S.hov = null;
      }
      this.dirty = true;
      return this;
    }
    areDrawingsHidden() {
      return this.S.hide;
    }
    /** Drawings of the current symbol: [{id, type, a: {i, p, t}, b?}] */
    getDrawings() {
      return clone2(cur(this));
    }
    /** Replace the current symbol's drawings. Points may give a time `t` or a bar index `i`, plus a price `p`. */
    setDrawings(list = []) {
      this.S.drawings[this.S.sym.s] = (list || []).filter((o) => o && DRAW_TYPES.includes(o.type) && o.a).map((o) => this._normDrawing(o));
      this.S.sel = null;
      this.S.hov = null;
      this.dirty = true;
      return this;
    }
    /** Add one drawing, e.g. {type: 'trend', a: {t, p}, b: {t, p}}. Returns its id. Undoable. */
    addDrawing(o) {
      if (!o || !DRAW_TYPES.includes(o.type) || !o.a) throw new TypeError("addDrawing: needs {type, a, b?}");
      if (!this.S.data.length) throw new Error("addDrawing: set data first");
      const d = this._normDrawing(o);
      if (!["hline", "vline"].includes(d.type) && !d.b) throw new TypeError('addDrawing: "' + d.type + '" needs a second point b');
      remember(this);
      cur(this).push(d);
      this.dirty = true;
      this.emit("drawing", { action: "add", drawing: clone2(d) });
      return d.id;
    }
    removeDrawing(id) {
      const l = cur(this), k = l.findIndex((o) => o.id === id);
      if (k > -1) {
        remember(this);
        const [o] = l.splice(k, 1);
        if (this.S.sel === o) this.S.sel = null;
        this.S.hov = null;
        this.dirty = true;
        this.emit("drawing", { action: "remove", drawing: clone2(o) });
      }
      return this;
    }
    /** Remove the selected drawing (the Delete key). */
    deleteSelected() {
      if (this.S.sel) this.removeDrawing(this.S.sel.id);
      return this;
    }
    getSelectedDrawing() {
      return this.S.sel ? clone2(this.S.sel) : null;
    }
    clearDrawings() {
      if (!cur(this).length) return this;
      remember(this);
      this.S.drawings[this.S.sym.s] = [];
      this.S.sel = null;
      this.S.hov = null;
      this.legend.toast("Drawings removed  \xB7  Ctrl + Z to undo");
      this.dirty = true;
      this.emit("drawing", { action: "clear" });
      return this;
    }
    /** Undo the last drawing change (60 steps per symbol). Returns false when there is nothing to undo. */
    undo() {
      const ok = undo(this);
      this.legend.toast(ok ? "Undone" : "Nothing to undo");
      if (ok) {
        this._updCursor?.();
        this.emit("drawing", { action: "undo" });
      }
      return ok;
    }
    /* ───────── price lines ───────── */
    /**
     * A horizontal line at a price, with an axis chip and an optional label (the base for alerts / positions).
     * @param {{price:number, color?:string, label?:string, style?:'dashed'|'dotted'|'solid', lineWidth?:number, axisLabel?:boolean, id?:any}} o
     * @returns {{id, update(patch): void, remove(): void}}
     */
    addPriceLine(o = {}) {
      if (typeof o.price !== "number" || !isFinite(o.price)) throw new TypeError("addPriceLine: price must be a number");
      const pl = {
        id: o.id != null ? o.id : "pl" + ++this._pid,
        price: o.price,
        color: o.color || "",
        label: o.label || "",
        style: o.style || "dashed",
        lineWidth: o.lineWidth || 1,
        axisLabel: o.axisLabel !== false
      };
      this.S.priceLines = this.S.priceLines.filter((x) => x.id !== pl.id).concat(pl);
      this.dirty = true;
      return { id: pl.id, update: (patch) => this.updatePriceLine(pl.id, patch), remove: () => this.removePriceLine(pl.id) };
    }
    updatePriceLine(id, patch = {}) {
      const pl = this.S.priceLines.find((x) => x.id === id);
      if (pl) {
        for (const k of ["price", "color", "label", "style", "lineWidth", "axisLabel"]) if (k in patch) pl[k] = patch[k];
        this.dirty = true;
      }
      return this;
    }
    removePriceLine(id) {
      this.S.priceLines = this.S.priceLines.filter((x) => x.id !== id);
      this.dirty = true;
      return this;
    }
    getPriceLines() {
      return clone2(this.S.priceLines);
    }
    /* ───────── extensions ───────── */
    /**
     * Draw extra things on the main pane, after drawings and price lines, before the last-price line.
     * fn(ctx, {chips, now, chart}) — push {p, bg, fg} to chips for a price-axis label. Set chart.dirty = true to animate.
     * @returns {() => void} remove
     */
    addRenderLayer(fn) {
      this._layers.push(fn);
      this.dirty = true;
      return () => {
        this._layers = this._layers.filter((f) => f !== fn);
        this.dirty = true;
      };
    }
    /**
     * Extra pointer behaviour (alerts, positions…). Every method is optional; M is {x, y, in} in chart pixels.
     *   down(M, e) → true if handled (runs first)      plotDown(M, e) → true if handled (cursor tool, inside the plot)
     *   drag(M, drag) for a S.drag.mode you set         move(M, e) after every move
     *   up(drag)    leave(e)    dblclick(M, e) → true if handled    cursor(M, drag) → a CSS cursor or nothing
     * @returns {() => void} remove
     */
    addPointerHook(h) {
      this._hooks.push(h);
      return () => {
        this._hooks = this._hooks.filter((x) => x !== h);
      };
    }
    /** Pixel ↔ data helpers for layers and hooks. */
    get coords() {
      const ch = this;
      return { px: (i) => px(ch, i), py: (p) => py(ch, p), priceAt: (y) => priceAt(ch, y), indexAt: (x) => x / ch.S.view.barW + ch.S.view.start - 0.5, layout: ch.L };
    }
    /* ───────── view ───────── */
    /** Glide to the latest bar, keeping the zoom (source: jump button). */
    scrollToLatest() {
      const v = this.S.view, n = this.S.data.length;
      if (!n) return this;
      this.S.tween = { fw: v.barW, fs: v.start, tw: v.barW, ts: n - this.L.pw / v.barW + 10, t0: performance.now(), dur: 320 };
      return this;
    }
    /** Show the last `ms` of data (0 / omitted = everything). Source: bottom-bar range buttons. */
    setVisibleRange(ms) {
      const n = this.S.data.length;
      if (!n) return this;
      this._tweenTo(ms ? clamp(Math.round(ms / this.S.tf), 24, n) : n);
      return this;
    }
    fitContent() {
      return this.setVisibleRange(0);
    }
    /** Back to the default view (latest ~120 bars). */
    resetView() {
      resetView(this);
      this.legend.sync();
      return this;
    }
    /** Auto price scale again after a manual axis drag (source: Auto button). */
    resetPriceScale() {
      this.S.yfix = null;
      this.dirty = true;
      return this;
    }
    getVisibleRange() {
      if (!this.S.data.length || !this.L.pw) return null;
      const [a, b] = visRange(this);
      return { from: a, to: b, fromTime: timeAt(this, a), toTime: timeAt(this, b), barWidth: this.S.view.barW };
    }
    setLegendCollapsed(on) {
      this.legend.setCollapsed(!!on);
      return this;
    }
    /* ───────── state ───────── */
    /** Everything needed to rebuild this chart's look and annotations (not the bars). Plain JSON — the host decides where to keep it. */
    getState() {
      const S = this.S, n = S.data.length;
      return {
        v: 1,
        symbol: { ...S.sym },
        timeframe: S.tf,
        type: S.type,
        theme: this.root.dataset.theme,
        settings: { ...this.ST },
        logScale: S.log,
        indicators: { on: { ...S.ind }, cfg: clone2(S.cfg), hidden: { ...S.hid } },
        scripts: S.scripts.map((s) => s.static ? { id: s.id, name: s.name, hidden: s.hid, plot: { color: s.plots[0].col, values: s.plots[0].vals } } : { id: s.id, name: s.name, hidden: s.hid, src: s.src }),
        drawings: clone2(S.drawings),
        priceLines: clone2(S.priceLines),
        magnet: S.magnet,
        drawingsHidden: S.hide,
        legendCollapsed: this.legend.isCollapsed(),
        view: n ? { barsFromEnd: n - S.view.start, barWidth: S.view.barW } : null,
        priceScale: S.yfix ? { ...S.yfix } : null
      };
    }
    /** Restore from getState(). Bars are not part of the state: they come from setData() or the datafeed. */
    setState(st) {
      if (!st || typeof st !== "object") return this;
      const S = this.S;
      if (st.settings) {
        Object.assign(this.ST, ST_DEF, st.settings);
        if (this.ST.ui && !UI_MODE[this.ST.ui]) this.ST.ui = "";
      }
      if (st.theme) this.root.dataset.theme = st.theme === "light" ? "light" : "dark";
      this._syncUi();
      this._syncCandleVars();
      this.legend.syncClasses();
      if (TYPES.includes(st.type)) S.type = st.type;
      if ("logScale" in st) {
        S.log = !!st.logScale;
        this.sp.delete("rmn");
        this.sp.delete("rmx");
      }
      if (st.indicators) {
        for (const k of IND_KEYS) {
          S.ind[k] = !!(st.indicators.on || {})[k];
          S.hid[k] = !!(st.indicators.hidden || {})[k];
          if (st.indicators.cfg && st.indicators.cfg[k]) Object.assign(S.cfg[k], st.indicators.cfg[k]);
        }
      }
      if (st.drawings) {
        S.drawings = clone2(st.drawings);
        S.undo = {};
        S.sel = null;
        S.hov = null;
        S.creating = null;
        reanchor(this);
      }
      if (st.priceLines) S.priceLines = clone2(st.priceLines);
      if ("magnet" in st) S.magnet = !!st.magnet;
      if ("drawingsHidden" in st) S.hide = !!st.drawingsHidden;
      if ("legendCollapsed" in st) this.legend.setCollapsed(!!st.legendCollapsed);
      const view = () => {
        const n = S.data.length;
        if (st.view && n) {
          S.view.barW = clamp(st.view.barWidth, 1.5, maxBarW(this));
          S.view.start = n - st.view.barsFromEnd;
          S.tween = null;
          S.zt = null;
          S.inertia = null;
          clampView(this);
        }
        S.yfix = st.priceScale ? { ...st.priceScale } : null;
      };
      const symChanged = st.symbol && (st.symbol.s !== S.sym.s || st.timeframe && st.timeframe !== S.tf);
      if (symChanged && this.feed) {
        this._pendingView = view;
        this.setSymbol(st.symbol, st.timeframe);
      } else if (st.symbol) {
        S.sym = Object.assign({ dec: 2 }, st.symbol);
        if (typeof st.timeframe === "number") S.tf = st.timeframe;
      }
      if (st.scripts) {
        S.scripts = [];
        for (const s of st.scripts) {
          try {
            if (s.plot) this.addPlot({ id: s.id, name: s.name, color: s.plot.color, values: s.plot.values });
            else this.runScript(s.src, { id: s.id, name: s.name });
            if (s.hidden) this.setScriptVisible(s.id, false);
          } catch (err) {
            this.emit("scripterror", { id: s.id, error: err });
          }
        }
      }
      S.cache = computeCache(S.data, S.cfg);
      this._rebuildPlots(true);
      layout(this);
      if (!(symChanged && this.feed)) view();
      this.legend.sync(true);
      this.dirty = true;
      this.emit("state");
      return this;
    }
    /** PNG data URL of the chart canvas (source: camera button). */
    screenshot(type = "image/png") {
      this._draw(performance.now());
      return this.canvas.toDataURL(type);
    }
    /* ───────── lifecycle ───────── */
    resize() {
      if (this._dead) return;
      const L = this.L, v = this.S.view, cv = this.canvas, oldPw = L.pw;
      const end = oldPw ? v.start + oldPw / v.barW : null;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cv.clientWidth, H = cv.clientHeight;
      cv.width = Math.round(W * this.dpr);
      cv.height = Math.round(H * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      layout(this);
      if (this.S.init && L.pw > 0 && this.S.data.length) {
        this.S.init = false;
        resetView(this);
      } else if (end != null && this.S.data.length) {
        v.start = end - L.pw / v.barW;
        clampView(this);
      }
      this._draw(performance.now());
    }
    /** Stop everything and remove every node, listener, timer and frame this chart made. */
    destroy() {
      if (this._dead) return;
      this._dead = true;
      this._loadTok++;
      this._unsubscribe();
      cancelAnimationFrame(this._raf);
      clearInterval(this._cd);
      this._ro.disconnect();
      this._detachPointer();
      this.legend.destroy();
      this.root.remove();
      const n = (styleUsers.get(this.doc) || 1) - 1;
      styleUsers.set(this.doc, n);
      if (n <= 0) this.doc.getElementById("csdk-styles")?.remove();
      this.emit("destroy");
      this.clearAll();
    }
    isDestroyed() {
      return !!this._dead;
    }
    /* ───────── internals ───────── */
    _load() {
      const tok = ++this._loadTok, S = this.S;
      this._unsubscribe();
      this.emit("loading", { symbol: { ...S.sym }, timeframe: S.tf });
      Promise.resolve().then(() => this.feed.getBars(S.sym, S.tf)).then((bars) => {
        if (tok !== this._loadTok || this._dead) return;
        this.setData(bars || []);
        if (this._pendingView) {
          this._pendingView();
          this._pendingView = null;
        }
        this._subscribe();
      }).catch((err) => {
        if (tok === this._loadTok) this.emit("error", err);
      });
    }
    _subscribe() {
      if (this._unsub || !this._live || !this.feed || typeof this.feed.subscribe !== "function" || !this.S.data.length || this._dead) return;
      const tok = this._loadTok;
      const un = this.feed.subscribe(this.S.sym, this.S.tf, (bar) => {
        if (tok === this._loadTok && !this._dead) this.update(bar);
      });
      this._unsub = typeof un === "function" ? un : () => {
      };
    }
    _unsubscribe() {
      if (this._unsub) {
        try {
          this._unsub();
        } catch (_) {
        }
        this._unsub = null;
      }
    }
    _anchor(q) {
      const S = this.S, t0 = S.data.length ? S.data[0].t : 0;
      const p = +(q.p ?? q.price);
      if (q.t != null) return { i: (q.t - t0) / S.tf, p, t: +q.t };
      if (q.time != null) return { i: (q.time - t0) / S.tf, p, t: +q.time };
      return { i: +q.i, p, t: t0 + q.i * S.tf };
    }
    _normDrawing(o) {
      return { id: o.id != null ? o.id : Date.now() + Math.random(), type: o.type, a: this._anchor(o.a), ...o.b ? { b: this._anchor(o.b) } : {} };
    }
    _syncUi() {
      if (this.ST.ui) this.root.dataset.ui = this.ST.ui;
      else delete this.root.dataset.ui;
      Object.assign(this.C, readTheme(this.root));
      this.dirty = true;
      this.legend?.sync(true);
    }
    _syncCandleVars() {
      const s = this.root.style;
      s.setProperty("--up", this.ST.upCol);
      s.setProperty("--dn", this.ST.dnCol);
    }
    _afterSettings() {
      this._syncCandleVars();
      this.legend.syncClasses();
      this.legend.sync(true);
      if (!this.ST.hoverCard) this.hoverCard?.hide();
      this.dirty = true;
      this.emit("settings", { ...this.ST });
    }
    _playIntro() {
      this.S.t0 = performance.now();
      this.S.intro = !this.reduce && this.ST.reveal;
      this.dirty = true;
    }
    _recalc() {
      const S = this.S;
      S.cache = computeCache(S.data, S.cfg);
      for (const s of S.scripts) {
        if (s.static) continue;
        try {
          s.plots = evalScript(s.src, S.data);
          this._keyPlots(s);
        } catch (err) {
          this.emit("scripterror", { id: s.id, error: err });
        }
      }
      this._rebuildPlots(true);
    }
    _keyPlots(s) {
      s.plots.forEach((p, j) => p.key = "s" + s.id + ":" + j);
    }
    _rebuildPlots(quiet) {
      this.S.plots = this.S.scripts.filter((s) => !s.hid).flatMap((s) => s.plots);
      this.dirty = true;
      if (!quiet) this.legend.sync(true);
    }
    _scriptInfo(s) {
      return { id: s.id, name: s.name, visible: !s.hid, plots: s.plots.map((p) => ({ name: p.name, color: p.col })) };
    }
    _indChanged() {
      this.S.cache = computeCache(this.S.data, this.S.cfg);
      layout(this);
      this.legend.sync(true);
      this.dirty = true;
      this.emit("indicators", this.getIndicators());
    }
    _legendAction(k, a, el) {
      const s = k.startsWith("s:") ? this.S.scripts.find((x) => String(x.id) === k.slice(2)) : null;
      if (k.startsWith("s:") && !s) return;
      const ev = {
        kind: s ? "script" : "indicator",
        id: s ? s.id : k,
        action: a === "del" ? "remove" : a === "eye" ? "toggle" : s ? "edit" : "settings",
        el,
        defaultPrevented: false,
        preventDefault() {
          this.defaultPrevented = true;
        }
      };
      this.emit("legendaction", ev);
      if (ev.defaultPrevented) return;
      if (s) {
        if (a === "del") this.removeScript(s.id);
        else if (a === "eye") this.setScriptVisible(s.id, s.hid);
        return;
      }
      if (a === "del") this.removeIndicator(k);
      else if (a === "eye") this.setIndicatorVisible(k, !!this.S.hid[k]);
    }
    _tweenTo(bars) {
      this.S.yfix = null;
      const n = this.S.data.length, v = this.S.view, vis = bars + 10;
      const toW = clamp(this.L.pw / vis, 1.5, maxBarW(this)), toStart = n - bars;
      this.S.tween = { fw: v.barW, fs: v.start, tw: toW, ts: toStart, t0: performance.now(), dur: 380 };
    }
    /** Footprint types need wide columns: zoom in when one is picked, and back to the old zoom when leaving it. */
    _fitType(fp, instant) {
      const S = this.S, v = S.view, pw = this.L.pw, n = S.data.length;
      if (!n || !pw) return;
      let tw;
      if (fp) {
        if (v.barW < 60) this._preFpW = v.barW;
        tw = clamp(Math.max(v.barW, 124), 2, 260);
      } else {
        tw = clamp(this._preFpW || pw / 130, 1.5, 44);
        if (v.barW <= 44) return;
      }
      const end = Math.min(v.start + pw / v.barW, n + 1.5);
      const ts = end - pw / tw;
      S.yfix = null;
      S.zt = null;
      S.inertia = null;
      if (instant || this.reduce) {
        v.barW = tw;
        v.start = ts;
        S.tween = null;
        clampView(this);
      } else S.tween = { fw: v.barW, fs: v.start, tw, ts, t0: performance.now(), dur: 460 };
      this.dirty = true;
    }
    _draw(now) {
      if (!this.S.data.length) {
        const { W, H } = this.L;
        if (!W) return;
        this.ctx.fillStyle = this.ST.bg1 || this.C.panel;
        this.ctx.fillRect(0, 0, W, H);
        return;
      }
      draw(this, now);
      this.legend.sync();
    }
    _loop(now) {
      if (this._dead) return;
      const S = this.S;
      const dt = this._lastNow ? Math.min(0.05, Math.max(1e-3, (now - this._lastNow) / 1e3)) : 0.016;
      this._lastNow = now;
      if (this.sp.step(dt)) this.dirty = true;
      if (S.tween || S.drag) {
        S.zt = null;
        if (S.tween) S.inertia = null;
      }
      const z = S.zt, ine = S.inertia;
      if (z) {
        const v = S.view;
        v.barW += (z.w - v.barW) * (1 - Math.exp(-dt / 0.075));
        if (Math.abs(z.w - v.barW) < 3e-3) {
          v.barW = z.w;
          S.zt = null;
        }
        v.start = z.idx - z.ax / v.barW;
        clampView(this);
        this.dirty = true;
      }
      if (ine) {
        const v = S.view, s0 = v.start;
        v.start += ine.v * dt * 1e3;
        clampView(this);
        ine.v *= Math.exp(-dt / 0.32);
        if (v.start === s0 || Math.abs(ine.v * v.barW) < 0.02) S.inertia = null;
        this.dirty = true;
      }
      const tw = S.tween;
      if (tw) {
        const p = clamp((now - tw.t0) / tw.dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
        S.view.barW = tw.fw + (tw.tw - tw.fw) * e;
        S.view.start = tw.fs + (tw.ts - tw.fs) * e;
        if (p >= 1) S.tween = null;
        clampView(this);
        this.dirty = true;
      }
      this.legend.frame();
      if (this.dirty || S.intro) {
        this.dirty = false;
        this._draw(now);
      }
      const rk = S.data.length && this.L.pw ? S.view.start.toFixed(3) + "|" + S.view.barW.toFixed(4) + "|" + S.data.length : "";
      if (rk && rk !== this._rangeKey) {
        this._rangeKey = rk;
        this.emit("rangechange", this.getVisibleRange());
      }
      this._raf = requestAnimationFrame(this._loop);
    }
  };
  var createChart = (container, opts) => new Chart(container, opts);

  // src/data/demo-feed.js
  function generateBars(sym, ms) {
    const n = ms >= 6048e5 ? 320 : 900;
    const r = rng(hash(sym.s + ms));
    const sig = sym.vol * Math.sqrt(ms / 864e5);
    const end = Math.floor(Date.now() / ms) * ms;
    const out = [];
    let price = 100, g = 1, tr = 0;
    for (let i = 0; i < n; i++) {
      g = 0.93 * g + 0.07 * (0.4 + r() * 1.6);
      tr = 0.97 * tr + 0.03 * gauss(r) * sig * 0.9;
      const ret = tr + sig * g * gauss(r);
      const o = price, c = o * Math.exp(ret), w = sig * g;
      const h = Math.max(o, c) * (1 + Math.abs(gauss(r)) * w * 0.4);
      const l = Math.min(o, c) * (1 - Math.abs(gauss(r)) * w * 0.4);
      const v = sym.v * (0.5 + r()) * (1 + Math.abs(ret) / sig * 0.7);
      out.push({ t: end - (n - 1 - i) * ms, o, h, l, c, v });
      price = c;
    }
    const k = sym.p / out[n - 1].c;
    for (const b of out) {
      b.o *= k;
      b.h *= k;
      b.l *= k;
      b.c *= k;
    }
    return out;
  }
  var fill = (sym) => Object.assign({ vol: 0.02, v: 1e3, p: 100 }, sym);
  var DemoFeed = class {
    constructor({ interval = 700 } = {}) {
      this.interval = interval;
      this._last = /* @__PURE__ */ new Map();
    }
    getBars(sym, ms) {
      const bars = generateBars(fill(sym), ms);
      this._last.set(sym.s + "|" + ms, { ...bars[bars.length - 1] });
      return Promise.resolve(bars);
    }
    subscribe(sym, ms, onTick) {
      const s = fill(sym), key = s.s + "|" + ms;
      let b = this._last.get(key);
      if (!b) {
        const g = generateBars(s, ms);
        b = { ...g[g.length - 1] };
      }
      let tv = 1;
      const tick = () => {
        const now = Date.now(), r = Math.random;
        while (now >= b.t + ms) {
          b = { t: b.t + ms, o: b.c, h: b.c, l: b.c, c: b.c, v: 0 };
          onTick({ ...b });
        }
        const g = Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r());
        tv = tv * 0.92 + 0.08 * (0.4 + r() * 1.6);
        let mv = g * s.vol * 55e-4 * tv;
        if (r() < 0.06) mv *= 3.5;
        b.c = Math.max(b.c * Math.exp(mv), 1e-6);
        b.h = Math.max(b.h, b.c);
        b.l = Math.min(b.l, b.c);
        b.v += s.v * r() * 0.01;
        this._last.set(key, { ...b });
        onTick({ ...b });
      };
      const id = setInterval(tick, this.interval);
      return () => clearInterval(id);
    }
  };

  // src/index.js
  var version = "0.1.0";
  return __toCommonJS(index_exports);
})();
//# sourceMappingURL=chart-sdk.js.map
