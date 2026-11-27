// Builds the terminal UI kit (src/ui-kit/) from chart (1).html, which stays read-only.
//
// The CSS, markup and UI code are copied verbatim, so the look and every animation (menus, sliding pills,
// tooltips, settings window, seasonal scenes…) are exactly the source's. Only the chart engine is replaced:
// tools/terminal/prelude.js maps the engine names the UI code uses onto an SDK chart, and
// tools/terminal/boot.js is the source's start-up code wired to the SDK.
//
// Every substitution below must match an exact number of times, or the script stops — so a changed source
// can never silently produce a broken kit.
//
//   node tools/extract-terminal.mjs [path/to/chart (1).html]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { body as iconBody } from './icons.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(process.argv[2] || resolve(here, '../../chart (1).html'));
const OUT = resolve(here, '../src/ui-kit');
const html = readFileSync(SRC, 'utf8');
const lines = html.split('\n');

const fail = msg => { console.error('extract-terminal: ' + msg); process.exit(1); };
/** Line index (0-based) of the first line containing `marker`, searching from `from`. */
const find = (marker, from = 0) => { const i = lines.findIndex((l, k) => k >= from && l.includes(marker)); if(i < 0) fail('marker not found: ' + marker); return i; };
const slice = (a, b) => lines.slice(a, b).join('\n');
function sub(text, from, to, n, what){
  const count = text.split(from).length - 1;
  if(count !== n) fail(`${what}: expected ${n} match(es) for ${JSON.stringify(from).slice(0, 80)}, found ${count}`);
  return text.split(from).join(to);
}
function subRe(text, re, to, n, what){
  const count = (text.match(re) || []).length;
  if(count !== n) fail(`${what}: expected ${n} match(es) for ${re}, found ${count}`);
  return text.replace(re, to);
}

/* ── CSS: everything inside <style> ── */
let css = slice(find('<style>') + 1, find('</style>'));
// Right-side panel opens 25% wider than the source (272px → 340px); the grip's double-click resets to the same width
const PANEL_W = 340;
css = sub(css, 'var(--dw,272px)', `var(--dw,${PANEL_W}px)`, 2, 'panel width (css)');

/* ── Markup: <body> content up to the <script> ── */
let markup = slice(find('<body>') + 1, find('<script>'));
// the SDK chart replaces the canvas, legend, jump / Auto buttons and toast; the Buy / Sell box is kept and moved into the SDK legend
const legendStart = markup.indexOf('<div class="legend">'), tradeStart = markup.indexOf('<div class="trade" id="trade">');
const l2w = markup.indexOf('<div class="l2w">');
if(legendStart < 0 || tradeStart < 0 || l2w < 0) fail('legend markup changed');
const trade = markup.slice(tradeStart, l2w).trim();
const legendEnd = markup.indexOf('</div>', markup.indexOf('id="lgTog"')) + '</div>'.length;
markup = markup.slice(0, legendStart) + trade + markup.slice(legendEnd);
markup = sub(markup, '<canvas id="cv"></canvas>', '', 1, 'canvas');
// Icons: every sprite symbol is redrawn from Lucide (tools/icons.mjs); the alerts panel's extra icons join the sprite
let nSym = 0;
markup = markup.replace(/<symbol id="i-([a-z0-9]+)" viewBox="0 0 24 24">[\s\S]*?<\/symbol>/g, (_, n) => { nSym++; return `<symbol id="i-${n}" viewBox="0 0 24 24">${iconBody(n)}</symbol>`; });
if(nSym < 40) fail(`icon sprite changed: only ${nSym} symbols found`);
markup = sub(markup, '</defs>', ['sort', 'more', 'clock'].map(n => `<symbol id="i-${n}" viewBox="0 0 24 24">${iconBody(n)}</symbol>`).join('') + '</defs>', 1, 'sprite end');

markup = subRe(markup, /\s*<button class="jump" id="jump"[^\n]*<\/button>/, '', 1, 'jump');
markup = subRe(markup, /\s*<button class="autob" id="autoB"[^\n]*<\/button>/, '', 1, 'autoB');
markup = subRe(markup, /\s*<div class="toast" id="toast"><\/div>/, '', 1, 'toast');

/* ── UI code ── */
const posA = find('function drawPos(c, chips){'), posB = find('function near(o, x, y){');
const uiA = find('/* ───────── Buy / Sell (paper trading)'), uiB = find('/* ───────── Render loop');
let code = slice(posA, posB) + '\n\n' + slice(uiA, uiB);
code = subRe(code, /(?<![\w.])dirty = true/g, 'chart.dirty = true', 23, 'dirty flag');
code = sub(code, "lastLegendKey = ''", 'invalidateLegend()', 14, 'legend key');
code = subRe(code, /^\$\('#autoB'\)\.onclick = .*\n/m, '', 1, 'autoB handler (SDK owns the button)');
code = subRe(code, /^\$\('#jump'\)\.onclick = .*\n/m, '', 1, 'jump handler (SDK owns the button)');
code = sub(code, 'hair = 1 / dpr', 'hair = 1 / chart.dpr', 1, 'dpr');
code = sub(code, "e.target.closest('#l2')", "e.target.closest('.legend .l2')", 1, 'legend list');
code = subRe(code, /^function toast\(msg\)\{.*\}$/m, 'function toast(msg){ chart.legend.toast(msg); }', 1, 'toast');
code = sub(code, 'UP = ST.upCol; DN = ST.dnCol;', 'UP = ST.upCol; DN = ST.dnCol; chart._syncCandleVars();', 1, 'candle colours');
code = sub(code, 'let dw = 272, dwNext = 272', `let dw = ${PANEL_W}, dwNext = ${PANEL_W}`, 1, 'panel width (start)');
code = sub(code, 'setDw(272)', `setDw(${PANEL_W})`, 1, 'panel width (double-click reset)');
// Matte Black: an extra whole-terminal theme, listed first (its palette is in tools/terminal/overrides.css)
code = sub(code, "  ['Graphite Copper', {", "  ['Matte Black', {bgType: 'solid', bg1: '#000000', upCol: '#3f9a84', dnCol: '#cf5a5f', wickUp: '#3f9a84', wickDn: '#cf5a5f', gridH: false, gridV: false, cross: 'dashed', crossCol: '#6e6e73', axisCol: '#a1a1a6', ui: 'matte'}, ['#3f9a84', '#cf5a5f', '#000000'], {volOp: 20}],\n  ['Graphite Copper', {", 1, 'matte preset');
code = sub(code, "const UI_MODE = {graphite: 'dark',", "const UI_MODE = {matte: 'dark', graphite: 'dark',", 1, 'matte ui mode');
// Settings → Symbol: switch for the SDK's hover card (ST.hoverCard; saved with the other settings)
code = sub(code, "    ['Watermark', [", "    ['Hover insights', [\n      {k: 'hoverCard', t: 'sw', l: 'Hover card', tip: 'Trader read-out when you hover a candle or footprint cell'}]],\n    ['Watermark', [", 1, 'hover card setting');

/* ── Assemble ── */
const prelude = readFileSync(resolve(here, 'terminal/prelude.js'), 'utf8');
const [imports, preBody] = prelude.split('//#imports-end');
if(preBody == null) fail('prelude needs an //#imports-end marker');
const boot = readFileSync(resolve(here, 'terminal/boot.js'), 'utf8');
const panels = readFileSync(resolve(here, 'terminal/alerts-panel.js'), 'utf8');
// No re-indenting: the copied code has multi-line template strings (e.g. the example scripts) whose text must stay exact.
const head = `// GENERATED by tools/extract-terminal.mjs from chart (1).html — do not edit by hand.
// Edit tools/terminal/prelude.js or tools/terminal/boot.js, then run: npm run build`;
const js = `${head}
${imports.trim()}

/** Mounts the terminal UI. Expects the markup from terminal.html to be in the document already. */
export function mountTerminal(opts = {}){
${preBody.trim()}

/* ════════════ Copied from chart (1).html (lines ${posA + 1}–${posB} and ${uiA + 1}–${uiB}) ════════════ */
${code}

/* ════════════ Added panels (tools/terminal/alerts-panel.js) ════════════ */
${panels.trim()}

/* ════════════ Boot ════════════ */
${boot.trim()}
}
`;

mkdirSync(OUT, { recursive: true });
const overrides = readFileSync(resolve(here, 'terminal/overrides.css'), 'utf8');
writeFileSync(resolve(OUT, 'terminal.css'), `/* GENERATED from chart (1).html — the terminal's stylesheet, verbatim, then tools/terminal/overrides.css. */\n${css}\n\n${overrides}`);
writeFileSync(resolve(OUT, 'terminal.html'), `<!-- GENERATED from chart (1).html — the terminal's markup (chart canvas + legend come from the SDK). -->\n${markup}\n`);
writeFileSync(resolve(OUT, 'terminal.js'), js);
console.log(`extract-terminal: css ${css.length} B, markup ${markup.length} B, ui code ${code.split('\n').length} lines → src/ui-kit/`);
