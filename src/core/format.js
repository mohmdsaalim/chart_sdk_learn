// Prices, volume, time-zone parts and axis labels, copied from chart (1).html.
// The source read globals (S.sym.dec, S.tf, ST.tz, ST.h12); here they are arguments.
import { pad } from './utils.js';

export const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

export const TZS = [['local','Local'],['UTC','UTC'],['America/New_York','New York'],['America/Chicago','Chicago'],['Europe/London','London'],['Europe/Berlin','Frankfurt'],
  ['Asia/Dubai','Dubai'],['Asia/Kolkata','Kolkata'],['Asia/Singapore','Singapore'],['Asia/Hong_Kong','Hong Kong'],['Asia/Tokyo','Tokyo'],['Australia/Sydney','Sydney']];

export const fmtP = (v, dec = 2) => v.toLocaleString('en-US', {minimumFractionDigits: dec, maximumFractionDigits: dec});
export const fmtV = v => v >= 1e9 ? (v / 1e9).toFixed(2) + 'B' : v >= 1e6 ? (v / 1e6).toFixed(2) + 'M' : v >= 1e3 ? (v / 1e3).toFixed(2) + 'K' : v.toFixed(0);

// Pure caches (no chart state): safe to share between instances.
const tzF = {}, tpMemo = new Map();

/** Date parts for a timestamp in a time zone ('local' or an IANA name). */
export function tp(t, tz = 'local'){
  const key = tz + t; let r = tpMemo.get(key); if(r) return r;
  if(tz === 'local'){ const d = new Date(t); r = {Y: d.getFullYear(), M: d.getMonth(), D: d.getDate(), h: d.getHours(), m: d.getMinutes(), s: d.getSeconds(), w: d.getDay()}; }
  else {
    try{
      const f = tzF[tz] ||= new Intl.DateTimeFormat('en-US', {timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'short'});
      const o = {}; for(const x of f.formatToParts(t)) o[x.type] = x.value;
      r = {Y: +o.year, M: o.month - 1, D: +o.day, h: +o.hour % 24, m: +o.minute, s: +o.second, w: DOW.indexOf(o.weekday)};
    }catch(_){ return tp(t, 'local'); }
  }
  if(tpMemo.size > 600) tpMemo.clear();
  tpMemo.set(key, r); return r;
}

export function hm(d, full, h12){                       // d: parts from tp()
  if(!h12) return pad(d.h) + ':' + pad(d.m);
  return ((d.h % 12) || 12) + ':' + pad(d.m) + (full ? (d.h < 12 ? ' AM' : ' PM') : (d.h < 12 ? 'a' : 'p'));
}

/** Time-axis tick label. `st` is the settings object (tz, h12). */
export function fmtTick(t, prev, tfMs, st){
  const d = tp(t, st.tz), q = prev != null ? tp(prev, st.tz) : null;
  if(tfMs < 864e5){
    if(q && q.D !== d.D) return d.D + ' ' + MON[d.M];
    return hm(d, false, st.h12);
  }
  return q && q.Y !== d.Y ? String(d.Y) : d.D + ' ' + MON[d.M];
}

export function fmtFull(t, tfMs, st){
  const d = tp(t, st.tz), base = DOW[d.w] + ' ' + d.D + ' ' + MON[d.M] + " '" + String(d.Y).slice(2);
  return tfMs < 864e5 ? base + '  ' + hm(d, true, st.h12) : base;
}

/** Time left in the last bar: "1d 04h", "03:12:09" or "12:09". */
export function countdown(lastT, tfMs, now = Date.now()){
  const left = Math.max(0, lastT + tfMs - now), s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sc = s % 60;
  return d ? d + 'd ' + pad(h) + 'h' : h ? pad(h) + ':' + pad(m) + ':' + pad(sc) : pad(m) + ':' + pad(sc);
}
