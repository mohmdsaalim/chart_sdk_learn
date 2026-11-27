// The Datafeed interface. Any object with these methods can feed a chart:
//
//   const chart = createChart(el, { datafeed: myFeed, symbol, timeframe });
//
// The chart calls getBars() on start and on every setSymbol(), then subscribe() for live updates.

/**
 * @typedef {{t:number, o:number, h:number, l:number, c:number, v?:number}} Bar
 *   t = bar open time in ms. Bars are sorted by t, oldest first.
 */

/**
 * @typedef {object} Datafeed
 * @property {(symbol: object, timeframeMs: number) => Promise<Bar[]> | Bar[]} getBars
 *   Full history for the symbol + timeframe.
 * @property {(symbol: object, timeframeMs: number, onTick: (bar: Bar) => void) => (() => void)} [subscribe]
 *   Optional. Call onTick with the latest bar every time it changes. A bar with the same `t` as the
 *   chart's last bar updates it; a later `t` starts a new bar. Must return an unsubscribe function.
 */

export {};
