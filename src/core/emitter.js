// Tiny event emitter: chart.on / off / emit.
export class Emitter {
  constructor(){ this._h = new Map(); }
  on(ev, fn){ if(!this._h.has(ev)) this._h.set(ev, new Set()); this._h.get(ev).add(fn); return () => this.off(ev, fn); }
  off(ev, fn){ const s = this._h.get(ev); if(s){ fn ? s.delete(fn) : s.clear(); } }
  emit(ev, arg){ const s = this._h.get(ev); if(s) for(const fn of [...s]){ try{ fn(arg); }catch(e){ console.error(e); } } }
  clearAll(){ this._h.clear(); }
}
