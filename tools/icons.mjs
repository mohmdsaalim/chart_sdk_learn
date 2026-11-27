// One icon set for the SDK and the terminal: Lucide (https://lucide.dev, ISC licence), read from the
// lucide-static dev dependency at build time. Each entry maps our icon name to a Lucide icon name,
// or to { lucide, wrap } / { raw } for the few chart-specific glyphs Lucide has no exact match for.
// Used by tools/extract-terminal.mjs (terminal sprite) and tools/gen-icons.mjs (src/theme/icons.js).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const DIR = resolve(dirname(require.resolve('lucide-static/package.json')), 'icons');

export const MAP = {
  // drawing tools
  cursor: 'mouse-pointer-2',
  trend: { raw: '<circle cx="5" cy="19" r="2"/><circle cx="19" cy="5" r="2"/><path d="m6.5 17.5 11-11"/>' },  // Lucide-style trend line
  hline: 'git-commit-horizontal',
  vline: 'git-commit-vertical',
  rect: 'rectangle-horizontal',
  fib: 'align-justify',
  measure: 'ruler',
  magnet: 'magnet',
  eye: { lucide: 'eye', wrap: g => `${g}<path class="slash" d="m2 2 20 20"/>` },   // #eyeBtn toggles .slash
  // chart types
  candles: 'chart-candlestick',
  hollow: { lucide: 'chart-candlestick', wrap: g => g.replace(/(<rect[^>]*x="15"[^>]*?)\s*\/>/, '$1 fill="currentColor"/>') },
  bars: { raw: '<path d="M8 4v16M5 8h3M16 4v16M16 15h3"/>' },                       // OHLC bars: no Lucide glyph
  line: 'chart-line',
  area: 'chart-area',
  ind: 'square-function',
  scales: 'axis-3d',
  // general UI
  trash: 'trash-2', search: 'search', chev: 'chevron-down', check: 'check', x: 'x',
  cam: 'camera', full: 'maximize', moon: 'moon', sun: 'sun', list: 'list', info: 'info',
  right: 'chevrons-right', eye2: 'eye', eyeoff: 'eye-off', gear: 'settings', code: 'code',
  pos: 'trending-up', ai: 'sparkles', live: 'radio', user: 'user', key: 'keyboard', help: 'circle-help',
  grip: 'grip-vertical', reset: 'rotate-ccw', status: 'align-left', grid: 'grid-2x2',
  dockb: 'panel-bottom', dockr: 'panel-right', bell: 'bell', bellplus: 'bell-plus', plus: 'plus',
  pen: 'pencil', file: 'file-text', refresh: 'rotate-cw',
  // alerts panel
  sort: 'arrow-down-wide-narrow', more: 'ellipsis', clock: 'alarm-clock-plus',
};

/** Inner SVG markup (no <svg> wrapper) of a Lucide icon, whitespace collapsed. */
export function lucide(name){
  const svg = readFileSync(resolve(DIR, name + '.svg'), 'utf8');
  const inner = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  return inner.replace(/\s*\n\s*/g, '').replace(/\s+\/>/g, '/>').trim();
}

/** Inner markup for one of our icon names. */
export function body(name){
  const m = MAP[name];
  if(!m) throw new Error('icons: no mapping for ' + name);
  if(typeof m === 'string') return lucide(m);
  if(m.raw) return m.raw;
  const g = lucide(m.lucide);
  return m.wrap ? m.wrap(g) : g;
}
