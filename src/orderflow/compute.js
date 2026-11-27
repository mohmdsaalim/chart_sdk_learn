// Order-flow maths for the footprint chart types: row aggregation, POC, value area, diagonal imbalances,
// stacked-imbalance zones, session volume profile. Pure functions over footprint bars (see footprint.js).

const floorDiv = (k, m) => Math.floor(k / m);

/** Value area: grow out from the POC, adding the larger neighbour each step, until `pct` of volume is covered. */
function valueArea(rowsDesc, pocIdx, total, pct){
  let lo = pocIdx, hi = pocIdx, acc = rowsDesc[pocIdx].v;
  const goal = total * pct;
  while(acc < goal && (lo < rowsDesc.length - 1 || hi > 0)){
    const up = hi > 0 ? rowsDesc[hi - 1].v : -1, dn = lo < rowsDesc.length - 1 ? rowsDesc[lo + 1].v : -1;
    if(up >= dn){ hi--; acc += up; } else { lo++; acc += dn; }
  }
  return {vah: rowsDesc[hi].r, val: rowsDesc[lo].r};
}

/**
 * Footprint rows for one bar at a row size of `mult` ticks. Cached on the bar until it changes.
 * @returns {{rows: {r,b,a,v,d,ai,bi}[], byR: Map, max, maxD, poc, vah, val, o, h, l, c, imbA, imbB}}
 *   rows are sorted high → low price. ai / bi: ask / bid imbalance flags.
 */
export function barRows(bar, mult, opt){
  const key = mult + '|' + opt.ratio + '|' + opt.minImb + '|' + opt.minFrac + '|' + opt.va;
  const cc = bar._c;
  if(cc && cc.ver === bar.ver && cc.key === key) return cc;

  const byR = new Map();
  for(const [k, x] of bar.rows){
    const r = floorDiv(k, mult);
    let o = byR.get(r);
    if(!o){ o = {r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false}; byR.set(r, o); }
    o.b += x.b; o.a += x.a;
  }
  // fill gaps so every row inside the range exists (empty rows still draw as cells)
  const hR = floorDiv(bar.h, mult), lR = floorDiv(bar.l, mult);
  for(let r = lR; r <= hR; r++) if(!byR.has(r)) byR.set(r, {r, b: 0, a: 0, v: 0, d: 0, ai: false, bi: false});

  const rows = [...byR.values()].sort((x, y) => y.r - x.r);
  let max = 0, maxD = 0, pocIdx = 0, total = 0, imbA = 0, imbB = 0;
  rows.forEach((o, i) => {
    o.v = o.a + o.b; o.d = o.a - o.b; total += o.v;
    if(o.v > max){ max = o.v; pocIdx = i; }
    if(Math.abs(o.d) > maxD) maxD = Math.abs(o.d);
  });
  // diagonal imbalances: ask at row r vs bid one row below; bid at row r vs ask one row above.
  // minImb is an absolute floor; minFrac a floor relative to the bar's volume (volumes differ a lot between symbols).
  const minI = Math.max(opt.minImb || 0, (opt.minFrac || 0) * total), floor = Math.max(minI * .05, 1e-9);
  for(const o of rows){
    const below = byR.get(o.r - 1), above = byR.get(o.r + 1);
    if(o.a >= minI && o.a >= opt.ratio * Math.max(below ? below.b : 0, floor)){ o.ai = true; imbA++; }
    if(o.b >= minI && o.b >= opt.ratio * Math.max(above ? above.a : 0, floor)){ o.bi = true; imbB++; }
  }
  const va = rows.length ? valueArea(rows, pocIdx, total, opt.va) : {vah: hR, val: lR};

  const out = {
    ver: bar.ver, key, rows, byR, max: max || 1, maxD: maxD || 1,
    poc: rows.length ? rows[pocIdx].r : hR, vah: va.vah, val: va.val,
    o: floorDiv(bar.o, mult), h: hR, l: lR, c: floorDiv(bar.c, mult), imbA, imbB,
  };
  bar._c = out;
  return out;
}

/**
 * Stacked imbalances: `minRun`+ consecutive imbalanced rows on the same side in one bar.
 * Each zone extends to the right until a later bar trades through it (mitigated).
 * @returns {{i, end, lo, hi, buy}[]}  end = index of the mitigating bar, or -1 while still open
 */
export function stackedZones(bars, mult, opt, minRun = 3){
  const zones = [];
  for(let i = 0; i < bars.length; i++){
    const R = barRows(bars[i], mult, opt), asc = [...R.rows].reverse();
    for(const side of ['ai', 'bi']){
      let start = null;
      for(let j = 0; j <= asc.length; j++){
        const on = j < asc.length && asc[j][side];
        if(on && start == null) start = j;
        if(!on && start != null){
          if(j - start >= minRun) zones.push({i, end: -1, lo: asc[start].r, hi: asc[j - 1].r, buy: side === 'ai'});
          start = null;
        }
      }
    }
  }
  for(const z of zones){
    for(let j = z.i + 1; j < bars.length; j++){
      const R = barRows(bars[j], mult, opt);
      if(z.buy ? R.l < z.lo : R.h > z.hi){ z.end = j; break; }
    }
  }
  return zones;
}

/** Volume profile over bars a..b: rows high → low with POC / value area. */
export function sessionProfile(bars, a, b, mult, opt){
  const map = new Map();
  for(let i = Math.max(0, a); i <= b && i < bars.length; i++){
    for(const o of barRows(bars[i], mult, opt).rows){
      let x = map.get(o.r);
      if(!x){ x = {r: o.r, b: 0, a: 0, v: 0}; map.set(o.r, x); }
      x.b += o.b; x.a += o.a; x.v += o.v;
    }
  }
  const rows = [...map.values()].sort((x, y) => y.r - x.r);
  if(!rows.length) return null;
  let max = 0, pocIdx = 0, total = 0;
  rows.forEach((o, i) => { total += o.v; if(o.v > max){ max = o.v; pocIdx = i; } });
  const va = valueArea(rows, pocIdx, total, opt.va);
  return {rows, byR: map, max: max || 1, poc: rows[pocIdx].r, vah: va.vah, val: va.val, total};
}

/** Cumulative volume delta: sets bar.cvd (close) and bar.cvo (open) from `from` onwards. */
export function cvd(bars, from = 0){
  let run = from > 0 ? bars[from - 1].cvd : 0;
  for(let i = Math.max(0, from); i < bars.length; i++){
    bars[i].cvo = run; run += bars[i].d; bars[i].cvd = run;
  }
}
