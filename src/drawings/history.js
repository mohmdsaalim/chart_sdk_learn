// Undo stack per symbol, 60 steps. Source: remember(), undo().
import { cur } from './hit-test.js';

export function remember(ch, snap){
  const S = ch.S, u = (S.undo[S.sym.s] ||= []);
  u.push(snap ?? JSON.stringify(cur(ch))); if(u.length > 60) u.shift();
}

/** Returns false when there is nothing to undo. */
export function undo(ch){
  const S = ch.S, u = S.undo[S.sym.s];
  if(!u || !u.length) return false;
  S.drawings[S.sym.s] = JSON.parse(u.pop()); S.sel = null; S.hov = null; S.creating = null; S.drag = null;
  ch.dirty = true;
  return true;
}
