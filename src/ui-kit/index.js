// Terminal UI kit: the full trading terminal from chart (1).html (top bar + menus, drawing tools, right rail,
// watchlist, overview, script editor, positions, alerts, settings window, profile, seasonal themes),
// running on the Chart SDK. Markup, CSS and UI code are generated from the source — see tools/extract-terminal.mjs.
import css from './terminal.css';
import markup from './terminal.html';
import { mountTerminal } from './terminal.js';
import { showLoader } from './loader.js';

let mounted = null;

/**
 * Build the terminal into the page. One terminal per page (it is an app: global ids, window shortcuts, localStorage).
 * @param {object} [opts]
 * @param {HTMLElement} [opts.host]  where to put it (default: document.body)
 * @param {object} [opts.chart]      extra createChart() options
 * @param {false|number} [opts.loader] start-up loading screen time in ms (default 2000); false turns it off
 * @returns {{chart, setLive, setTheme, applySettings, pickSym, openPanel, openSet, closeSet}}
 */
export function createTerminal(opts = {}){
  if(mounted) return mounted;
  const doc = document, host = opts.host || doc.body;
  // the loader covers the page first; the terminal is built underneath and the chart's intro plays as it fades
  const loader = opts.loader === false ? null
    : showLoader({ duration: typeof opts.loader === 'number' ? opts.loader : 2000, onHide: () => mounted && mounted.chart._playIntro() });
  if(!doc.getElementById('csdk-terminal')){
    const st = doc.createElement('style'); st.id = 'csdk-terminal'; st.textContent = css;
    doc.head.appendChild(st);
  }
  host.insertAdjacentHTML('beforeend', markup);
  try{ mounted = mountTerminal(opts); }
  finally{ loader && loader.done(); }
  return mounted;
}

export * from '../index.js';
