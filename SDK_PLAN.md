# Chart SDK — Migration Plan

Source: `../chart (1).html`. **Read-only.** We never edit it. It is the reference for behaviour and design.
Target: `chart-sdk/`, a small, dependency-free JavaScript SDK that any page can embed with one call:

```js
import { createChart } from 'chart-sdk';
const chart = createChart(document.getElementById('box'), { theme: 'dark', type: 'candles' });
chart.setData(bars);
```

---

## 1. What the source file is today

One 3,648-line HTML file (~260 KB): ~700 lines of CSS, ~240 lines of markup and an SVG icon sprite, then ~2,700 lines of JS in a single `<script>`. Everything is global.

| Area in source (JS section header) | What it does | Goes into the SDK? |
|---|---|---|
| Market data (`SYMS`, `TFS`, `gen`, `rng`, `gauss`) | Seeded random OHLCV generator, symbol list, timeframes | ✅ as the **demo datafeed** |
| Indicators (`sma`, `ema`, `boll`, `rsi`) | Built-in studies | ✅ core |
| State (`S`, `ST`, `ST_DEF`, `L`, `R`, `C`) | Chart state, settings, layout, scale, colours | ✅ becomes **per-instance** state |
| Live smoothing (`sm`, `stepSprings`) | Critically damped springs, so ticks glide | ✅ core |
| Formatting (`fmtP`, `fmtV`, `tp`, `fmtTick`, `fmtFull`, `countdown`) | Prices, volume, time zones, axis ticks | ✅ core |
| Layout / scales (`layout`, `resize`, `px`, `py`, `priceAt`, `calcRange`, `niceTicks`) | Coordinate maths, log scale | ✅ core |
| Main render (`draw`) | Grid, watermark, volume, candles/bars/line/area, overlays, RSI pane, axes, last-price line, crosshair, intro reveal | ✅ core, split into layers |
| Drawing objects (`drawObj`, `hitTest`, `near`, `undo`) | Trend, H/V line, rect, fib, measure, magnet, undo | ✅ (Day 3) |
| Pointer interaction | Pan, wheel/pinch zoom, inertia, axis-drag scaling, drag drawings | ✅ core |
| Legend (HTML overlay) | OHLC row + indicator chips | ✅ minimal version |
| Script panel (`evalScript`, `HLP`) | User JS → `plot()` overlays | ✅ only as `chart.addPlot()` + `chart.runScript()`; no editor UI |
| Live ticks (`liveTick`) | Simulated ticks, new bars per period | ✅ inside the demo datafeed |
| Render loop (`loop`) | rAF, dirty flag, tween/zoom/inertia | ✅ core |
| Top bar, symbol search, menus, right rail, watchlist, overview, bottom bar, settings window, profile | Terminal UI | ❌ v0.1 → Phase 2 "UI kit" |
| Paper trading, positions, alerts + chime | App features | ❌ v0.1 → Phase 2 (the price-line primitive is in v0.1) |
| Halloween / Christmas scenes | Decorations | ❌ (optional plugin later) |

**Main migration problems we must solve:**
1. **Globals → instances.** `S`, `ST`, `L`, `R`, `C`, `ctx`, `dirty`, `M`, `SP` are module-level. In the SDK every one of them lives on a `Chart` instance, so two charts can share a page.
2. **`document` queries → container-scoped.** `$('#cv')`, `$('#l2')` and the rest become elements the SDK creates inside the container you pass in.
3. **`localStorage` → optional.** The source saves settings, drawings, alerts and theme. The SDK does not persist anything by default. The host app gets `chart.getState()` / `chart.setState()` and decides.
4. **Theme from CSS variables.** `readTheme()` reads `:root` variables. The SDK reads the same tokens from the **container** (scoped CSS), or from a JS theme object, so themes can differ per chart.
5. **Hard-coded data.** `gen()` and `liveTick()` are fused into the chart. They move behind a **Datafeed** interface, and the random generator becomes just one feed (`DemoFeed`).

---

## 2. Design — copied exactly from the source

The SDK keeps the source's look pixel-for-pixel. No new design is made up.

**Fonts / base:** `Inter` 400/500/600, 12.5px/1.3, `tabular-nums`, antialiased. Axis font size 11 (`ST.axisSize`). `AXW = 76` (price-axis width), `AXH = 24` (time-axis height).

**Core tokens** (in `theme/tokens.css` + `theme/themes.js`):

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#0f1013` | `#e3e6eb` |
| `--panel` | `#050505` | `#ffffff` |
| `--bd` / `--bd2` | `#1c1f26` / `#262a33` | `#d9dde4` / `#cdd2da` |
| `--txt` / `--mut` / `--dim` | `#e9ebef` / `#80868f` / `#4b5059` | `#07090c` / `#363d48` / `#6a7280` |
| `--grid` | `rgba(255,255,255,.04)` | `rgba(20,23,28,.055)` |
| `--cross` | `rgba(255,255,255,.34)` | `rgba(20,23,28,.4)` |
| `--lbl` / `--lbltx` | `#1b1e24` / `#f1f3f6` | `#1a1d23` / `#fff` |
| `--acc` | `#8fa8ff` | `#3b5bdb` |
| `--tipbg` / `--glass` | as in source | as in source |

Candles are the same in both modes: `--up:#089981`, `--dn:#f23645`. Buy/sell: `#26a07b` / `#d94a61`.
Shape: `--r:5px`, `--gap:3px`, `--bw:1px` (0.5px on 2dppx screens). Easings: `--ease`, `--ease2`, `--pop`.

**UI themes (`ui` option):** all copied as-is from the `[data-ui=…]` blocks: `graphite`, `orchid`, `obsidian`, `crimson` (dark), `paper`, `porcelain` (light), plus `halloween` / `xmas` colours (without the animated creatures in v0.1).

**Indicator defaults** (`DEF`): SMA 20 `#e9b44c`, EMA 50 `#6ea8ff`, BB 20/2 `#b393ff`, RSI 14 (30/70) `#b393ff`, volume opacity 26.

**Chart settings** (`ST_DEF`): the whole object becomes the SDK's `options` defaults, with the same names, so a source settings object can be passed straight in. That covers grid H/V + style, crosshair mode/dash/colour, candle body/border/wick colours, body width %, last-price line style/label, countdown, watermark, padding, axis colour/size, 12h clock, time zone, and the animation switches (`aZoom`, `momentum`, `aScale`, `aPrice`, `reveal`).

**Icons:** the SVG sprite (`#i-cursor`, `#i-trend`, …) is copied into `theme/icons.js` for the parts of the UI the SDK draws (jump-to-latest, Auto scale button, legend chevron).

---

## 3. Folder structure

```
chart-sdk/
├── SDK_PLAN.md              ← this file
├── README.md                ← public API docs (Day 3)
├── package.json             ← "type":"module", esbuild as the only devDependency
├── build.mjs                ← builds dist/ (ESM + IIFE global `ChartSDK`)
├── src/
│   ├── index.js             ← exports createChart, DemoFeed, themes, indicators
│   ├── core/
│   │   ├── chart.js         ← Chart class: owns state, DOM, render loop, public API
│   │   ├── state.js         ← defaults (from S + ST_DEF), get/setState
│   │   ├── emitter.js       ← on/off/emit
│   │   ├── scale.js         ← layout, px/py/priceAt, calcRange, niceTicks, log scale
│   │   ├── springs.js       ← sm / stepSprings (per instance)
│   │   ├── format.js        ← fmtP, fmtV, tz parts (tp), fmtTick, fmtFull, countdown
│   │   └── utils.js         ← clamp, pad, hash, rng, gauss, rgba, inkFor, segDist
│   ├── render/
│   │   ├── renderer.js      ← draw(): calls layers in the source's order
│   │   ├── background.js    ← bg solid/gradient + watermark
│   │   ├── grid.js
│   │   ├── series.js        ← candles, hollow, bars, line, area (+ intro reveal)
│   │   ├── volume.js
│   │   ├── overlays.js      ← SMA/EMA/BB lines + custom plots
│   │   ├── rsi-pane.js
│   │   ├── axes.js          ← price + time axes, chips
│   │   ├── price-lines.js   ← last price line + countdown, generic price lines
│   │   └── crosshair.js
│   ├── indicators/
│   │   ├── index.js         ← registry: vol, sma, ema, bb, rsi
│   │   └── math.js          ← sma, ema, boll, rsi, highest, lowest, stdev (HLP)
│   ├── interaction/
│   │   └── pointer.js       ← pan, wheel/pinch zoom, smooth zoom, inertia, axis drag, dblclick reset
│   ├── drawings/
│   │   ├── tools.js         ← trend, hline, vline, rect, fib, measure
│   │   ├── hit-test.js      ← near / hitTest / magnet snap
│   │   └── history.js       ← undo stack
│   ├── data/
│   │   ├── datafeed.js      ← Datafeed interface (JSDoc)
│   │   ├── demo-feed.js     ← gen() + liveTick() from source
│   │   └── symbols.js       ← SYMS + TFS
│   ├── ui/
│   │   └── legend.js        ← OHLC row + indicator chips (HTML overlay)
│   └── theme/
│       ├── tokens.css       ← :root tokens + all data-ui themes, scoped to .csdk
│       ├── sdk.css          ← legend, jump, Auto button, toast (copied styles)
│       ├── themes.js        ← readTheme(container) → colour object
│       └── icons.js
├── examples/
│   ├── basic.html           ← static candles (Day 1)
│   ├── indicators.html      ← indicators + interaction (Day 2)
│   ├── live.html            ← DemoFeed live ticks + drawings (Day 3)
│   └── two-charts.html      ← proves there are no globals left
└── dist/                    ← build output (not edited by hand)
```

---

## 4. Public API (v0.1)

```js
const chart = createChart(container, {
  theme: 'dark',            // 'dark' | 'light'
  ui: 'graphite',           // optional terminal theme
  type: 'candles',          // candles | hollow | bars | line | area
  symbol: { s: 'BTCUSD', d: 'Bitcoin / US Dollar', dec: 2 },
  timeframe: 864e5,         // bar size in ms
  indicators: { vol: true, sma: { p: 20 } },
  settings: { /* any ST_DEF key */ },
  datafeed: new DemoFeed(), // optional
});

// data
chart.setData(bars);                   // [{t,o,h,l,c,v}]
chart.update(bar);                     // live tick: updates or appends the last bar (spring-smoothed)
chart.setSymbol(sym, timeframe);       // reloads through the datafeed

// look
chart.setType('line');
chart.setTheme('light', 'porcelain');
chart.applySettings({ gridV: false, upCol: '#26a07b' });
chart.setLogScale(true);

// indicators + custom plots
chart.setIndicator('ema', { p: 50, col: '#6ea8ff' });   // add or update
chart.removeIndicator('ema');
chart.addPlot({ id, name, color, values });            // what the Script panel produced
chart.runScript(src);                                  // same sandbox as source evalScript()

// view
chart.scrollToLatest(); chart.fitContent(); chart.setVisibleRange(ms); chart.resetPriceScale();

// drawings
chart.setTool('trend'); chart.setMagnet(true); chart.clearDrawings(); chart.undo();
chart.getDrawings(); chart.setDrawings(list);
chart.addPriceLine({ price, color, label });   // base for alerts/positions later

// misc
chart.on('crosshair' | 'click' | 'drawing' | 'rangechange' | 'tick', fn);
chart.getState(); chart.setState(state);       // host decides how to persist
chart.screenshot();                            // → PNG data URL
chart.destroy();
```

**Datafeed interface:**

```js
{
  getBars(symbol, timeframeMs) => Promise<Bar[]>,
  subscribe(symbol, timeframeMs, onTick) => unsubscribe   // optional, for live data
}
```

**Rules:** zero runtime dependencies; no globals; no `localStorage`; every DOM node lives inside the container; CSS is scoped under `.csdk`; Canvas 2D only, HiDPI-aware (`dpr`), as in the source.

---

## 5. 3-day plan

### Day 1: Scaffold + static chart engine
- Create the folders, `package.json` and `build.mjs` (esbuild → `dist/chart-sdk.esm.js` + `dist/chart-sdk.js` IIFE).
- Copy the tokens + `data-ui` themes into `theme/tokens.css`, scoped to `.csdk`. Port `readTheme()` to read from the container.
- Port `utils`, `format`, `scale`, `springs` and `state` as pure modules. Move all globals onto the `Chart` instance.
- Port `draw()` into layers: background/watermark, grid, series (all 5 types), volume, axes, last-price line + countdown.
- `createChart`, `setData`, `setType`, `setTheme`, `applySettings`, `destroy`; ResizeObserver + HiDPI; render loop with the dirty flag.
- `symbols.js` + `gen()` so `examples/basic.html` shows the same BTCUSD 1D chart.

**Done when:** `basic.html` next to `chart (1).html` looks the same (same candles, grid, axes, colours) in dark and light.

### Day 2: Interaction + indicators + legend
- `pointer.js`: drag-pan, wheel zoom around the cursor, smooth zoom (`aZoom`), pan momentum, price-axis drag scaling + Auto reset, time-axis drag, log scale, jump-to-latest button.
- Crosshair (modes, dash, colour) with price/time chips.
- Intro reveal animation (`reveal`) and the animated price scale (`aScale`).
- Indicators: vol, SMA, EMA, Bollinger, RSI sub-pane; `setIndicator` / `removeIndicator`.
- `addPlot` + `runScript` (port of `evalScript` + `HLP`).
- Legend overlay: symbol title, OHLC + change, indicator chips with live values, hide/remove.
- Events: `crosshair`, `click`, `rangechange`. Range presets (`setVisibleRange`).
- `examples/indicators.html`.

**Done when:** pan/zoom/inertia feel the same as the source, and indicator values match the source's legend at the same bar.

### Day 3: Live data + drawings + packaging
- `Datafeed` interface + `DemoFeed` (port of `gen` + `liveTick`: new bar per period, follow-latest glide).
- `chart.update()` with spring-smoothed live candle (`aPrice`), plus the `tick` event.
- Drawings: trend, hline, vline, rect, fib, measure; select / move / delete; magnet; hide; undo; `get/setDrawings`.
- `addPriceLine` (the primitive that alerts and positions will use in Phase 2).
- `getState` / `setState`, `screenshot`, a clean `destroy` (no leaked listeners, timers or rAF).
- `examples/live.html` and `examples/two-charts.html` (two independent charts on one page).
- `README.md` with the API reference; build `dist/`.

**Done when:** live demo runs, drawings work and survive `getState` → `setState`, two charts don't affect each other, `destroy()` leaves nothing behind.

---

## 6. After v0.1 (Phase 2, not in the 3 days)
- **UI kit** built on the SDK: top bar (symbol search, timeframe, type, indicators menus), drawing toolbar, right rail + watchlist/overview, bottom bar, settings window, all using the source CSS.
- Alerts, paper trading/positions (on `addPriceLine`), script editor panel.
- Seasonal scenes as optional plugins.
- Rebuild the full terminal as `examples/terminal.html` using only the SDK + UI kit.
- TypeScript `.d.ts` typings.

---

## 7. Questions to settle in review
1. **Plain JS (ES modules + JSDoc) or TypeScript?** The plan uses plain JS to match the source and stay small. TS can come in Phase 2 as `.d.ts` files.
2. **Drawings in v0.1 (Day 3)?** If Day 3 gets tight, drawings are the first thing to move to Phase 2.
3. **Package/global name:** `chart-sdk` / `ChartSDK` OK?
4. You wrote `chart.html`. The file in the folder is `chart (1).html`, and this plan uses that one.
