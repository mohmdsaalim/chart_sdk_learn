// Symbol list and timeframes, copied from chart (1).html (SYMS, TFS).
export const SYMBOLS = [
  {s:'BTCUSD',  d:'Bitcoin / US Dollar',        x:'Crypto', t:'crypto',  p:67420,  dec:2, vol:.028,  v:900},
  {s:'ETHUSD',  d:'Ethereum / US Dollar',       x:'Crypto', t:'crypto',  p:3510.4, dec:2, vol:.032,  v:5200},
  {s:'SOLUSD',  d:'Solana / US Dollar',         x:'Crypto', t:'crypto',  p:168.4,  dec:2, vol:.04,   v:7000},
  {s:'NIFTY',   d:'Nifty 50 Index',             x:'NSE',    t:'index',   p:24350.6,dec:2, vol:.009,  v:2400},
  {s:'SPX',     d:'S&P 500 Index',              x:'SP',     t:'index',   p:5885.7, dec:2, vol:.008,  v:3000},
  {s:'RELIANCE',d:'Reliance Industries',        x:'NSE',    t:'stock',   p:2945.3, dec:2, vol:.016,  v:8000},
  {s:'AAPL',    d:'Apple Inc.',                 x:'NASDAQ', t:'stock',   p:228.4,  dec:2, vol:.015,  v:6000},
  {s:'MSFT',    d:'Microsoft Corporation',      x:'NASDAQ', t:'stock',   p:421.3,  dec:2, vol:.014,  v:5000},
  {s:'AMZN',    d:'Amazon.com, Inc.',           x:'NASDAQ', t:'stock',   p:186.5,  dec:2, vol:.018,  v:6500},
  {s:'TSLA',    d:'Tesla, Inc.',                x:'NASDAQ', t:'stock',   p:252.1,  dec:2, vol:.034,  v:7000},
  {s:'NVDA',    d:'NVIDIA Corporation',         x:'NASDAQ', t:'stock',   p:138.7,  dec:2, vol:.03,   v:9000},
  {s:'ES1!',    d:'E-mini S&P 500 Futures',     x:'CME',    t:'futures', p:5890.25,dec:2, vol:.009,  v:4000},
  {s:'NQ1!',    d:'E-mini Nasdaq-100 Futures',  x:'CME',    t:'futures', p:20450.5,dec:2, vol:.012,  v:3500},
  {s:'CL1!',    d:'Crude Oil Futures',          x:'NYMEX',  t:'futures', p:71.85,  dec:2, vol:.018,  v:5200},
  {s:'GC1!',    d:'Gold Futures',               x:'COMEX',  t:'futures', p:2756.8, dec:2, vol:.009,  v:2600},
  {s:'BTC1!',   d:'Bitcoin Futures',            x:'CME',    t:'futures', p:67890,  dec:2, vol:.028,  v:1200},
  {s:'EURUSD',  d:'Euro / US Dollar',           x:'Forex',  t:'forex',   p:1.0824, dec:5, vol:.0045, v:3000},
  {s:'GBPUSD',  d:'British Pound / US Dollar',  x:'Forex',  t:'forex',   p:1.2951, dec:5, vol:.005,  v:2800},
  {s:'XAUUSD',  d:'Gold Spot / US Dollar',      x:'Metal',  t:'metal',   p:2742.5, dec:2, vol:.009,  v:1800},
];

/** [label, milliseconds] */
export const TIMEFRAMES = [['1m',60e3],['5m',3e5],['15m',9e5],['1h',36e5],['4h',144e5],['1D',864e5],['1W',6048e5]];

export const tfLabel = ms => (TIMEFRAMES.find(t => t[1] === ms) || [])[0] || '';
export const findSymbol = s => SYMBOLS.find(x => x.s === s) || null;
