import { ITEMS } from '../data/registry.js';

/* State aplikasi (dimutasi langsung oleh main.js) */
export const state = { module: 'weapons', sub: 'ALL', q: '', sort: 'name' };

// ---- filter / sort ----
export const matchQ = it => { const q = state.q.trim().toLowerCase(); return !q || it.hay.includes(q); };

export function visible() {
  const list = ITEMS.filter(it => it.module === state.module && (state.sub === 'ALL' || it.sub === state.sub) && matchQ(it));
  const s = state.sort;
  if (s === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  else list.sort((a, b) => (b.m[s] || 0) - (a.m[s] || 0) || a.name.localeCompare(b.name));
  return list;
}
