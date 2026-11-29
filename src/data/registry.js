import { modOf } from '../config/modules.js';

/* Registry seluruh item. Dataset di src/data/*.js mengisi array ini lewat add().
   item: {sub, name, tier?, badges[], facts[[label,text]], stats[[label,score0-100,text]], desc, m:{numeric sort keys}, wiki?, price?, grid?} */
export const ITEMS = [];
let _uid = 0;

export function add(module, it) {
  it.module = module; it.id = module + '-' + (++_uid);
  it.badges = it.badges || []; it.facts = it.facts || []; it.stats = it.stats || []; it.m = it.m || {};
  ITEMS.push(it);
}

export const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, Math.round(v)));
export const fmtNum = n => n.toLocaleString('en-US');

export function rarityOf(p) {
  return p >= 1000000 ? 'red' : p >= 350000 ? 'gold' : p >= 100000 ? 'purple' : p >= 25000 ? 'blue' : p >= 8000 ? 'green' : 'white';
}

/* Normalisasi item (jalankan SEKALI setelah semua dataset didaftarkan):
   label sub-kategori, ikon, rarity/harga, luas grid, dan teks pencarian (hay). */
export function normalizeItems() {
  ITEMS.forEach(it => {
    const sub = modOf(it.module).subs.find(s => s[0] === it.sub);
    it.subLabel = sub ? sub[1] : it.sub;
    it.icon = it.icon || (sub ? sub[2] : '📦');
    if (it.price != null) { it.rarity = rarityOf(it.price); it.m.price = it.price; }
    if (it.grid) it.m.area = it.grid[0] * it.grid[1];
    it.hay = [it.name, it.subLabel, it.badges.join(' '), it.facts.map(f => f[1]).join(' '), it.tier != null ? 'tier t' + it.tier : '', it.rarity || ''].join(' ').toLowerCase();
  });
}
