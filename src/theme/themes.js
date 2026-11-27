// Theme reading and built-in looks, copied from chart (1).html (readTheme, UI_MODE, PRESETS, KEEP).
import tokensCss from './tokens.css';
import sdkCss from './sdk.css';

export const CSS = tokensCss + '\n' + sdkCss;

/** Inject the SDK stylesheet once per document. */
export function injectStyles(doc = document){
  if(doc.getElementById('csdk-styles')) return;
  const st = doc.createElement('style'); st.id = 'csdk-styles'; st.textContent = CSS;
  (doc.head || doc.documentElement).prepend(st);    // first, so host CSS can override
}

/** Read the colour tokens from the chart's own root element (source read them from :root). */
export function readTheme(el){
  const cs = getComputedStyle(el), g = n => cs.getPropertyValue(n).trim();
  return {panel: g('--panel'), txt: g('--txt'), mut: g('--mut'), dim: g('--dim'), grid: g('--grid'), line: g('--line'), line2: g('--line2'),
          cross: g('--cross'), lbl: g('--lbl'), lbltx: g('--lbltx'), acc: g('--acc'), panel2: g('--panel2'), bd2: g('--bd2')};
}

/** The mode each terminal theme is drawn for. */
export const UI_MODE = {matte: 'dark', graphite: 'dark', orchid: 'dark', obsidian: 'dark', paper: 'light', porcelain: 'light', halloween: 'dark', crimson: 'dark', xmas: 'dark'};

/** Built-in looks: [name, settings, swatch colours, extra]. A look with `ui` recolours the whole chart theme. */
export const PRESETS = [
  ['Default', {}, ['#089981', '#f23645']],
  ['Midnight', {bgType: 'gradient', bg1: '#0e1631', bg2: '#050507', gridCol: '#3b4a7a', gridOp: 25, upCol: '#4cc9a0', dnCol: '#f27a8c', wm: true}, ['#0e1631', '#4cc9a0']],
  ['Ocean', {upCol: '#26a7ff', dnCol: '#ff8a3d', wickUp: '#26a7ff', wickDn: '#ff8a3d'}, ['#26a7ff', '#ff8a3d']],
  ['Monochrome', {upCol: '#a7adb8', dnCol: '#5b6170', borderOn: true, borderUp: '#c9ced6', borderDn: '#8a909c'}, ['#a7adb8', '#5b6170']],
  ['Nebula', {bgType: 'gradient', bg1: '#0c1222', bg2: '#150b25', upCol: '#5ee0f0', dnCol: '#f472b6', wickUp: '', wickDn: '',
    gridCol: '#6b7bbd', gridOp: 12, crossCol: '#7c86b8', axisCol: '#8f97c2'}, ['#5ee0f0', '#f472b6', '#0c1222'], {volOp: 24}],
  ['Phosphor', {bgType: 'solid', bg1: '#0a0e0b', upCol: '#3ddc84', dnCol: '#f5a524', gridCol: '#3ddc84', gridOp: 9, gridStyle: 'dotted',
    cross: 'dotted', crossCol: '#3a7a52', axisCol: '#5fae7c'}, ['#3ddc84', '#f5a524', '#0a0e0b'], {volOp: 22}],
  ['Minimal', {gridH: false, gridV: false, lastLine: false, cd: false, wick: true, crossMode: 'vert'}, ['#9aa3b2', '#4b5059']],
  ['Matte Black', {bgType: 'solid', bg1: '#000000', upCol: '#3f9a84', dnCol: '#cf5a5f', wickUp: '#3f9a84', wickDn: '#cf5a5f', gridH: false, gridV: false, cross: 'dashed', crossCol: '#6e6e73', axisCol: '#a1a1a6', ui: 'matte'}, ['#3f9a84', '#cf5a5f', '#000000'], {volOp: 20}],
  ['Graphite Copper', {bgType: 'solid', bg1: '#1a1c21', upCol: '#cecece', dnCol: '#d97757', bodyOn: true, wick: true, borderOn: false,
    gridH: false, gridV: false, cross: 'dashed', crossCol: '#868b96', axisCol: '#959aa5', ui: 'graphite'}, ['#cecece', '#d97757', '#1a1c21'], {volOp: 20}],
  ['Orchid', {bgType: 'solid', bg1: '#16131b', upCol: '#8fd9c0', dnCol: '#ef8fa6', bodyOn: true, wick: true, borderOn: false,
    gridH: false, gridV: false, cross: 'dashed', crossCol: '#7d7490', axisCol: '#9d94ab', ui: 'orchid'}, ['#8fd9c0', '#ef8fa6', '#16131b'], {volOp: 22}],
  ['Paper', {bgType: 'solid', bg1: '#f3efe7', upCol: '#2a2723', dnCol: '#d9502f', bodyOn: true, wick: true, borderOn: false,
    gridH: true, gridV: true, gridCol: '#1f1d1a', gridOp: 5, cross: 'dashed', crossCol: '#8c8475', axisCol: '#6f685c', ui: 'paper'}, ['#2a2723', '#d9502f', '#f3efe7'], {volOp: 18}],
  ['Obsidian', {bgType: 'solid', bg1: '#111111', upCol: '#e3c07a', dnCol: '#7d8ba1', bodyOn: true, wick: true, borderOn: false,
    gridH: false, gridV: false, cross: 'dashed', crossCol: '#7f7a70', axisCol: '#9c978d', ui: 'obsidian'}, ['#e3c07a', '#7d8ba1', '#111111'], {volOp: 20}],
  ['Porcelain', {bgType: 'solid', bg1: '#f3f5f8', upCol: '#1f9e89', dnCol: '#e5534b', bodyOn: true, wick: true, borderOn: false,
    gridH: true, gridV: true, gridCol: '#161b26', gridOp: 5, cross: 'dashed', crossCol: '#8a95a6', axisCol: '#5f6b7d', ui: 'porcelain'}, ['#1f9e89', '#e5534b', '#f3f5f8'], {volOp: 18}],
  ['Crimson Noir', {bgType: 'gradient', bg1: '#180101', bg2: '#000000', upCol: '#efe3d6', dnCol: '#e5383b', bodyOn: true, wick: true, borderOn: false,
    gridH: true, gridV: true, gridCol: '#ff6b6b', gridOp: 6, cross: 'dashed', crossCol: '#8a5a56', axisCol: '#b08c88', ui: 'crimson'}, ['#efe3d6', '#e5383b', '#180101'], {volOp: 22}],
  ['Halloween Hell', {bgType: 'gradient', bg1: '#1c1024', bg2: '#0d0910', upCol: '#ff8a1f', dnCol: '#9d5cff', bodyOn: true, wick: true, borderOn: false,
    gridH: false, gridV: false, cross: 'dashed', crossCol: '#8a6f8f', axisCol: '#a8939f', ui: 'halloween'}, ['#ff8a1f', '#9d5cff', '#1c1024'], {volOp: 24}],
  ['Silent Night', {bgType: 'gradient', bg1: '#10201b', bg2: '#070c0b', upCol: '#4fbf86', dnCol: '#e5484d', bodyOn: true, wick: true, borderOn: false,
    gridH: false, gridV: false, cross: 'dashed', crossCol: '#6f8a7d', axisCol: '#93a69c', ui: 'xmas'}, ['#4fbf86', '#e5484d', '#10201b'], {volOp: 22}],
  ['Candy Cane', {bgType: 'gradient', bg1: '#141b26', bg2: '#08090d', upCol: '#f4efe6', dnCol: '#e23d4b', wickUp: '#f4efe6', wickDn: '#e23d4b',
    gridCol: '#f4efe6', gridOp: 5, cross: 'dashed', crossCol: '#7d8597', axisCol: '#9aa1b0'}, ['#f4efe6', '#e23d4b', '#141b26'], {volOp: 20}],
  ['Classic', {ui: ''}, ['#089981', '#f23645', '#050505']]
];

/** Preferences a look never changes (source: KEEP). */
export const KEEP = ['tz', 'h12', 'aZoom', 'momentum', 'aScale', 'aPrice', 'reveal', 'trade', 'posLine', 'ohlc', 'sTitle', 'sChg', 'iTitle', 'iVal', 'lBg',
  'yLabels', 'xLabels', 'padTop', 'padBot', 'axisSize', 'body', 'tplScope', 'spooky', 'festive'];
