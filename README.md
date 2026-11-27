# Chart SDK

A dependency-free canvas chart you can drop into any page. It is a port of `chart (1).html`: same look, same feel, pixel for pixel. Every chart is its own instance, so you can put several on one page.

- Candles, hollow candles, bars, line, area
- Volume, SMA, EMA, Bollinger Bands, RSI, and your own scripts
- Pan, zoom, momentum, axis scaling, crosshair, legend
- Drawing tools: trend, horizontal, vertical, rectangle, fib, measure (magnet, undo)
- Live data through a datafeed, price lines
- Dark / light, 8 terminal themes, 17 built-in looks
- 77 KB minified (28 KB gzipped) including all themes and CSS, no runtime dependencies

## Quick start

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<div id="box" style="height:500px"></div>

<script src="chart-sdk/dist/chart-sdk.js"></script>
<script>
  const { createChart, DemoFeed, SYMBOLS } = ChartSDK;
  const chart = createChart(document.getElementById('box'), {
    theme: 'dark',
    symbol: SYMBOLS[0],          // BTCUSD
    timeframe: 864e5,            // 1 day, in ms
    datafeed: new DemoFeed(),    // or your own, see "Datafeed"
  });
</script>
```

ES module:

```js
import { createChart } from './chart-sdk/dist/chart-sdk.esm.js';
const chart = createChart(el, { theme: 'light' });
chart.setData(bars);   // [{ t, o, h, l, c, v }], t in ms, oldest first
```

The stylesheet is injected automatically. `dist/chart-sdk.css` is also there if you prefer a `<link>`. The chart fills its container, so give the container a height.

The SDK uses the Inter font, like the source. Load it from Google Fonts as above or host it yourself. Without it, the chart falls back to the system font.

## Examples

Open them straight from the folder (no server needed):

| File | Shows |
|---|---|
| `examples/basic.html` | Static chart: types, symbols, timeframes, themes, looks |
| `examples/indicators.html` | Indicators, scripts, legend, range buttons, log scale, events |
| `examples/live.html` | Live ticks, drawing toolbar, price lines, save/restore state, screenshot |
| `examples/two-charts.html` | Two independent charts on one page, and `destroy()` |
| `examples/terminal.html` | The full trading terminal from `chart (1).html` (see Terminal UI kit) |

## Options

```js
createChart(container, {
  theme: 'dark',              // 'dark' | 'light'
  ui: 'graphite',             // terminal theme (see Themes); also picks dark/light if `theme` is left out
  type: 'candles',            // candles | hollow | bars | line | area | footprint | fpdelta | fpvolume | fpprofile
  symbol: { s: 'BTCUSD', d: 'Bitcoin / US Dollar', dec: 2 },   // dec = price decimals
  timeframe: 864e5,           // bar size in ms
  indicators: { vol: true, sma: { p: 20 }, rsi: true, ema: false },   // default: vol + sma, like the source
  settings: { gridV: false },  // any key from DEFAULT_SETTINGS (same names as the source's settings)
  datafeed: myFeed,           // loads bars + live ticks
  live: true,                 // subscribe to the feed's ticks
  data: bars,                 // or give bars directly
  frame: true,                // panel border + rounded corners, like the source
  legend: true,               // legend overlay
  keyboard: true,             // Ctrl/⌘+Z, Delete, Esc for drawings
  toasts: true,               // small messages like "Undone"
  hoverCard: true,            // trader read-out when hovering a candle or footprint cell (see Hover card)
});
```

## API

All setters return the chart, so calls can be chained.

### Data

| Method | |
|---|---|
| `setData(bars, {animate})` | Replace all bars. Plays the intro animation unless `animate: false`. |
| `update(bar)` | Live update. Same `t` as the last bar updates it (it glides there); a later `t` adds a new bar and the view follows. |
| `getData()` | Copy of the bars. |
| `setSymbol(symbol, timeframe)` | Change symbol / timeframe. With a datafeed, reloads and re-subscribes. |
| `getSymbol()` | `{symbol, timeframe}` |
| `setDatafeed(feed)` | Swap the feed (`null` to detach). |
| `setLive(on)` / `isLive()` | Start / stop the feed's live ticks. |

### Look

| Method | |
|---|---|
| `setType(type)` | `candles` `hollow` `bars` `line` `area`, and the footprint types `footprint` `fpdelta` `fpvolume` `fpprofile` (see Order flow) |
| `setTheme(theme, ui?)` | `'dark'`/`'light'`, plus an optional terminal theme (`''` removes it). |
| `applyPreset(name)` | One of the built-in looks from `PRESETS`, e.g. `'Crimson Noir'`. |
| `applySettings(patch)` / `getSettings()` | Any `DEFAULT_SETTINGS` key: grid, crosshair, candle colours, last-price line, watermark, time zone, animations… |
| `setLogScale(on)` / `getLogScale()` | Log price scale. |
| `setHoverCard(on)` / `getHoverCard()` | Hover card on / off (same as `applySettings({hoverCard})`). |

### Indicators and scripts

| Method | |
|---|---|
| `setIndicator(key, cfg)` | Add or update `vol` `sma` `ema` `bb` `rsi`. cfg: `p` period, `m` BB multiplier, `lo`/`hi` RSI levels, `col` colour, `w` line width, `op` volume opacity. |
| `removeIndicator(key)` | |
| `setIndicatorVisible(key, visible)` | Hide without removing (the legend eye). |
| `getIndicators()` | `{key: {...cfg, visible}}` |
| `runScript(src, {id, name})` | Same sandbox as the source's Script panel; see below. Re-runs when the data changes. Same `id` updates it. Throws on errors. |
| `addPlot({id, name, color, values})` | Draw a ready-made series (one value per bar, `null` for gaps). |
| `removeScript(id)` / `setScriptVisible(id, visible)` / `getScripts()` | |

Scripts get `open`, `high`, `low`, `close`, `volume` arrays and the helpers `sma`, `ema`, `rsi`, `highest`, `lowest`, `stdev`:

```js
chart.runScript(`
  const fast = ema(close, 12), slow = ema(close, 26);
  plot(fast, "EMA 12", "#6ea8ff");
  plot(slow, "EMA 26", "#f08d49");
`, { id: 'cross', name: 'EMA cross' });
```

Scripts run as page JavaScript, like in the source. Only run code you trust.

### Drawings

| Method | |
|---|---|
| `setTool(tool)` / `getTool()` | `cursor` `trend` `hline` `vline` `rect` `fib` `measure`. Returns to `cursor` after one drawing. |
| `setMagnet(on)` | Snap points to the nearest open / high / low / close. |
| `setDrawingsHidden(hidden)` | |
| `addDrawing({type, a, b})` | Points are `{t, p}` (time + price) or `{i, p}` (bar index + price). Returns the id. |
| `getDrawings()` / `setDrawings(list)` | Drawings of the current symbol. |
| `removeDrawing(id)` / `deleteSelected()` / `getSelectedDrawing()` | |
| `clearDrawings()` / `undo()` | 60 undo steps per symbol. |

With the mouse: drag to draw, or click twice. Click a drawing to select it, drag it to move it, and drag its end points to reshape it. Keyboard (on the chart you last clicked): `Delete`, `Ctrl/⌘ + Z`, `Esc`.

Drawings are anchored to time, so they stay on the same moment when the timeframe or data changes.

### Price lines

```js
const line = chart.addPriceLine({ price: 68000, color: '#f0b429', label: 'Target', style: 'dashed' });
line.update({ price: 68500 });
line.remove();
```

`style`: `dashed` | `dotted` | `solid`. `axisLabel: false` hides the price chip. Also `updatePriceLine(id, patch)`, `removePriceLine(id)` and `getPriceLines()`.

### View

| Method | |
|---|---|
| `setVisibleRange(ms)` | Show the last `ms` of time; `0` shows everything (the source's 1D…All buttons). |
| `fitContent()` / `scrollToLatest()` / `resetView()` | |
| `resetPriceScale()` | Back to auto scale after dragging the price axis. |
| `getVisibleRange()` | `{from, to, fromTime, toTime, barWidth}` |
| `setLegendCollapsed(on)` | |

### State, screenshot, cleanup

```js
const state = chart.getState();           // plain JSON: look, indicators, scripts, drawings, price lines, view
localStorage.setItem('my-chart', JSON.stringify(state));   // the host decides where to keep it
chart.setState(JSON.parse(localStorage.getItem('my-chart')));

const png = chart.screenshot();           // data URL
chart.destroy();                          // removes every node, listener, timer, frame and feed subscription
```

The SDK never writes to `localStorage` itself.

### Events

```js
const off = chart.on('crosshair', hit => { /* hit = {index, time, price, bar} or null */ });
off();   // or chart.off('crosshair', fn)
```

| Event | Payload |
|---|---|
| `crosshair` | `{x, y, index, time, price, bar}` or `null` when the pointer leaves |
| `click` | Same as `crosshair`; a click without dragging |
| `rangechange` | Same as `getVisibleRange()` |
| `tick` | The bar passed to `update()` |
| `data` | The new bars after `setData()` |
| `loading` / `error` | Datafeed request started / failed |
| `drawing` | `{action: 'add' \| 'change' \| 'remove' \| 'clear' \| 'undo', drawing?}` |
| `toolchange` | Tool name |
| `indicators` | Same as `getIndicators()` |
| `settings` | All settings after a change |
| `legendaction` | The legend's gear button: `{kind: 'indicator' \| 'script', id, action}` (build your own settings popup on it) |
| `scripterror` | `{id, error}` when a script fails on new data |
| `state` / `destroy` | |

## Datafeed

Any object with these methods:

```js
const feed = {
  async getBars(symbol, timeframeMs){
    const res = await fetch(`/api/bars?s=${symbol.s}&tf=${timeframeMs}`);
    return res.json();                    // [{t, o, h, l, c, v}], oldest first
  },
  subscribe(symbol, timeframeMs, onTick){ // optional
    const ws = new WebSocket(`wss://example.com/${symbol.s}`);
    ws.onmessage = e => onTick(JSON.parse(e.data));   // same t → update, later t → new bar
    return () => ws.close();              // unsubscribe
  }
};
createChart(el, { datafeed: feed, symbol: { s: 'AAPL', dec: 2 }, timeframe: 36e5 });
```

`DemoFeed` is the source's random generator and simulated live prints (`new DemoFeed({interval: 700})`).

## Themes

`ui` themes: `matte` (Matte Black, added: pure-black surfaces, muted matte green/red candles, stronger grain) plus the source's `graphite`, `orchid`, `obsidian`, `crimson`, `halloween`, `xmas` (dark) and `paper`, `porcelain` (light). Each one only shows in its own mode, as in the source. In the terminal, Matte Black also adds a fine film-grain finish over the page (see `tools/terminal/overrides.css`); other themes have no grain.

All colours are CSS variables on the chart's root element `.csdk`, so you can also restyle a single chart from CSS:

```css
#box .csdk[data-theme="dark"] { --panel: #0b0d12; --acc: #ff9f43; }
```

Candle colours are settings: `applySettings({ upCol: '#26a07b', dnCol: '#d94a61' })`.

## Hover card

Hover a candle (between its high and low) and a card next to it reads the bar out for research:

- **Price:** date, change vs the previous close, open / high / low / close, any gap
- **Candle:** range (and % of price), wick / body / wick split, where the close sits in the range
- **Volume & volatility:** volume against its 20-bar average, ATR 14 and the range in ATRs
- **Context:** RSI 14 with its 30 / 70 zones, distance from the SMA 20, the green / red streak
- **Patterns:** engulfing, inside / outside bar, doji, marubozu, hammer, shooting star, 20-bar high / low
- **Read:** a few plain-language takeaways, e.g. "Closed near the high — buyers in control", "High participation: 1.8× average volume"

On the footprint types it adds the hovered row (ask, bid, delta, buy %, POC / value area / imbalance tags) and the bar's order flow (delta, POC, value area, imbalance counts), plus absorption warnings such as "price rose on net selling".

The card is drawn only with the theme's colour variables (`--tipbg`, `--tipbd`, `--txt`, `--mut`, `--acc`, `--up`, `--dn`…), so it follows the dark / light mode, every terminal theme and the candle colours of the active template. Turn it off with `hoverCard: false`, `setHoverCard(false)` or `applySettings({hoverCard: false})`; in the terminal it is **Settings → Symbol → Hover insights → Hover card**, saved with the other settings.

## Order flow (footprint chart types)

Four more chart types split every candle into price rows with the volume traded at the bid and at the ask. They are ordinary chart types: `setType('footprint')`, the terminal's chart-type menu, and pan, zoom, drawings, alerts, indicators and themes all work as usual.

| Type | Shows |
|---|---|
| `footprint` | Bid × ask: volume at the bid (sellers) left, at the ask (buyers) right, shaded by size |
| `fpdelta` | Delta (ask − bid) per price |
| `fpvolume` | Total volume per price |
| `fpprofile` | A small bid / ask volume profile inside each candle |

Every footprint type also draws:

- the point of control (busiest price) of each candle, outlined in the theme's accent colour, and its value area (70 % of the volume), lightly shaded
- diagonal imbalances (ask against the bid one row below, or the reverse, at 3 : 1 or more) as bold numbers with a coloured edge
- stacked imbalances (3 or more in a row) as a zone that runs right until a later candle trades through it
- a thin candle on the left of each column, an open → close outline, and the candle's volume and delta under it

Colours follow the chart: candle colours from the settings, accent and text from the active theme, so each terminal theme has its own footprint look.

Picking a footprint type zooms in to wide columns; picking another type goes back to the old zoom. When you zoom far out, columns turn back into plain candles. Rows resize automatically so the numbers stay readable.

**Data.** Bars may carry real order-flow data in `levels`:

```js
chart.setData([{ t, o, h, l, c, v, levels: [{ p: 68420, bid: 12, ask: 30 }, …] }, …]);
chart.applySettings({ fpTick: 5 });   // tick size of the levels (0 = automatic)
```

Bars without `levels` get a footprint made up from their OHLC and volume (the same bar always gives the same footprint), so the demo data and any OHLCV feed can show one.

## Exports

`createChart`, `Chart`, `DemoFeed`, `generateBars`, `SYMBOLS`, `TIMEFRAMES`, `findSymbol`, `tfLabel`, `DEFAULT_SETTINGS`, `INDICATOR_DEFAULTS`, `TYPES`, `TOOLS`, `DRAW_TYPES`, `PRESETS`, `UI_MODE`, `IND_KEYS`, `SCRIPT_EXAMPLES`, `evalScript`, `indicators` (`sma`, `ema`, `boll`, `rsi`, `HLP`), `fmtP`, `fmtV`, `fmtFull`, `TIME_ZONES`, `icon`, `ICON_NAMES`, `CSS`, `version`.

## Build

```bash
npm install
npm run build     # dist/: chart-sdk.esm.js, chart-sdk.js (global ChartSDK), chart-terminal.js (global ChartTerminal), .min versions, chart-sdk.css
npm run watch     # rebuild on save
```

Source is in `src/`; see `SDK_PLAN.md` for how it maps to `chart (1).html`.

## Terminal UI kit

`examples/terminal.html` is the whole terminal from `chart (1).html` running on the SDK:

- **Top bar:** symbol search with tabs and live prices, timeframe, chart type and indicator menus, settings, screenshot, live, fullscreen, profile
- **Left toolbar:** drawing tools, magnet, hide, clear
- **Right rail:** watchlist, alerts & notifications, script editor (side panel or bottom dock), positions. Panels open 340px wide, 25% wider than the source; drag the edge to resize, double-click it to reset.
- **Alerts & notifications panel** (replaces the source's Overview; code in `tools/terminal/alerts-panel.js`):
  - **Alerts tab:** every alert on any symbol, with on/off, edit and delete. Click a row to jump to that symbol and flash its line.
  - **Log tab:** every time an alert fired, grouped by day. The unread count shows on the tab and on the rail bell. Clicking a notification card opens the Log.
  - **Toolbar:** `+` new alert, search, sort (current symbol first / price / newest / last triggered) and a `…` menu (turn all on, pause all, delete paused, clear log).
  - Sort choice and log are kept in `localStorage`.
- **Bottom bar:** range buttons, alerts, bar countdown, clock, log scale
- **Legend:** Buy / Sell box and indicator settings popover
- **Price alerts:** lines you can drag, an editor, a chime
- **Settings window:** with live preview and templates
- **Seasonal themes:** Halloween and Christmas

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap">
<script src="chart-sdk/dist/chart-terminal.js"></script>
<script>
  const terminal = ChartTerminal.createTerminal();   // → {chart, setLive, setTheme, applySettings, pickSym, openPanel, openSet, closeSet}
  terminal.chart.setIndicator('rsi');                // the full SDK API is on terminal.chart
</script>
```

**Loading screen.** On start the terminal shows a black page with a small candlestick animation for 2 seconds: black candles with white outlines rise in one by one, then a glowing trend line draws through their closes, then fades out as the chart's intro plays. Pass `createTerminal({loader: 3000})` to change the time, or `{loader: false}` to turn it off. The code is in `src/ui-kit/loader.js`.

`dist/chart-terminal.js` also exports everything from `ChartSDK`. Only one terminal fits on a page. Like the source, it is an app: it uses global ids and window shortcuts, and keeps settings, scripts and alerts in `localStorage`.

**How it is built.** The terminal's CSS, markup and UI code are not rewritten. `tools/extract-terminal.mjs` copies them from `chart (1).html` into `src/ui-kit/`, so the dropdowns, sliding hover pills, tooltips and every other animation are the source's own code. Only the chart engine underneath is swapped for the SDK:

- `tools/terminal/prelude.js` maps the names the UI code uses (`S`, `ST`, `load`, `px`, …) onto an SDK chart.
- `tools/terminal/boot.js` connects alerts, positions and the legend through `chart.addRenderLayer()`, `chart.addPointerHook()` and the `legendaction` event.

The script checks every substitution it makes and stops if one doesn't match. `npm run build` re-runs it when `../chart (1).html` is present. Edit the prelude or boot, never the generated files.

The kit differs from the source in one place. The source's legend keeps showing the old timeframe after you switch, until the mouse moves, because its legend cache key leaves out the timeframe. The SDK legend updates right away.

### Extension points used by the kit

| Method | |
|---|---|
| `addRenderLayer(fn)` | `fn(ctx, {chips, now, chart})` draws on the main pane after drawings and price lines. Push `{p, bg, fg}` to `chips` for a price-axis label. |
| `addPointerHook(h)` | Optional `down`, `plotDown`, `drag`, `move`, `up`, `leave`, `dblclick`, `cursor` handlers. A handler returns `true` to take over the event. |
| `coords` | `{px, py, priceAt, indexAt, layout}` for layers and hooks. |
| `legendaction` event | Call `ev.preventDefault()` to replace the legend chip's built-in eye / settings / remove behaviour. `ev.el` is the chip. |
| `legendcollapse` event | The legend list was collapsed or expanded. |
| Options `tooltips: false`, `keyboard: false` | For hosts that bring their own tooltips and shortcuts. |
