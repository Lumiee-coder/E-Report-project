/* Manipulasi DOM */
import { MODULES, modOf } from '../config/modules.js';
import { ITEMS } from '../data/registry.js';
import { state, matchQ, visible } from './state.js';
import { esc, cardHTML, thumbHTML, descOf } from './components.js';
import { loadAlternativeImage } from '../data/wikiImages.js';

export const $ = s => document.querySelector(s);

export const animateBars = root => requestAnimationFrame(() => requestAnimationFrame(() => root.querySelectorAll('.bar-fill').forEach(b => b.style.width = b.dataset.w + '%')));

/* Gambar ulang thumbnail & deskripsi sebuah item di semua tempat (kartu + modal) tanpa render ulang grid. */
export function paint(it) {
  document.querySelectorAll(`[data-thumb="${it.id}"]`).forEach(el => el.innerHTML = thumbHTML(it));
  document.querySelectorAll(`[data-desc="${it.id}"]`).forEach(el => el.textContent = descOf(it));
}

/* Dipanggil dari atribut onerror pada <img>; cari alternatif raster yang cocok di Commons. */
export async function imgFail(id) {
  const it = ITEMS.find(x => x.id === id);
  if (!it || it.imgFallbackLoading || !it.img) return;

  const failedUrl = it.img;
  it.img = null;
  it.imgSrc = null;
  it.imgState = 'loading';
  it.imgFallbackLoading = true;
  paint(it);
  try {
    await loadAlternativeImage(it, failedUrl);
  } catch (error) {
    console.warn(`[Foto Wikimedia Commons] Gagal mencari alternatif untuk ${it.name}:`, error);
  } finally {
    it.imgState = 'done';
    it.imgFallbackLoading = false;
    paint(it);
    setBadge();
  }
}

export function renderGrid() {
  const list = visible(), mod = modOf(state.module), grid = $('#grid');
  grid.innerHTML = list.map(cardHTML).join('');
  animateBars(grid);
  $('#empty').classList.toggle('hidden', list.length > 0);
  if (!list.length) {
    const others = MODULES.filter(m => m.key !== state.module).map(m => [m, ITEMS.filter(i => i.module === m.key && matchQ(i)).length]).filter(x => x[1] > 0);
    $('#otherHits').innerHTML = state.q && others.length
      ? others.map(([m, c]) => `<button data-tab="${m.key}" class="px-3 py-1.5 rounded-lg border border-tac-accent text-tac-accent text-sm hover:bg-tac-accent hover:text-slate-900 transition">${m.icon} ${m.label} (${c})</button>`).join('')
      : '<span class="text-sm">Coba kata kunci atau sub-kategori lain.</span>';
  }
  const sub = state.sub === 'ALL' ? 'Semua Sub-Kategori' : (mod.subs.find(s => s[0] === state.sub) || [])[1];
  $('#listTitle').textContent = `${mod.icon} ${mod.label} — ${sub}`;
  $('#listMeta').textContent = `${list.length} item${state.q ? ` · pencarian “${state.q}”` : ''}`;
  $('#statShown').textContent = list.length;
  $('#statTotal').textContent = ITEMS.filter(i => i.module === state.module).length;
  $('#statAll').textContent = ITEMS.length;
}

export function renderTabs() {
  $('#tabs').innerHTML = MODULES.map(m => {
    const c = ITEMS.filter(i => i.module === m.key && matchQ(i)).length, on = state.module === m.key;
    return `<button data-tab="${m.key}" class="whitespace-nowrap flex items-center gap-2 px-4 py-2.5 text-sm rounded-t-lg border-b-2 transition ${on ? 'border-tac-accent text-tac-accent bg-tac-card font-bold' : 'border-transparent text-slate-400 hover:text-white hover:bg-tac-card/60'}">
      <span>${m.icon}</span><span>${m.n}. ${m.label}</span>
      <span class="font-mono text-[11px] px-1.5 rounded ${on ? 'bg-tac-accent/20' : 'bg-slate-800'} ${state.q && !c ? 'opacity-40' : ''}">${c}</span></button>`;
  }).join('');
}

export function renderSide() {
  const mod = modOf(state.module);
  const base = ITEMS.filter(i => i.module === mod.key && matchQ(i));
  const rows = [['ALL', 'Semua ' + mod.label, base.length], ...mod.subs.map(s => [s[0], s[1], base.filter(i => i.sub === s[0]).length])];
  $('#sideTitle').textContent = `Sub-Kategori · ${mod.label}`;
  $('#cats').innerHTML = rows.map(([k, label, c]) => {
    const on = state.sub === k;
    return `<button data-sub="${k}" class="whitespace-nowrap flex items-center justify-between gap-3 px-3 py-2 rounded-lg border text-sm transition lg:w-full text-left ${on ? 'bg-tac-accent text-slate-900 border-tac-accent font-bold' : 'bg-tac-bg/60 border-tac-line text-slate-300 hover:border-tac-accent hover:text-white'} ${c ? '' : 'opacity-40'}">
      <span>${esc(label)}</span><span class="font-mono text-xs px-1.5 py-0.5 rounded ${on ? 'bg-slate-900/20' : 'bg-slate-800 text-slate-400'}">${c}</span></button>`;
  }).join('');
}

export function renderSort() {
  const mod = modOf(state.module);
  if (!mod.sorts.some(s => s[0] === state.sort)) state.sort = 'name';
  $('#sort').innerHTML = mod.sorts.map(s => `<option value="${s[0]}" ${state.sort === s[0] ? 'selected' : ''}>${s[1]}</option>`).join('');
}

/* Badge status di navbar: jumlah foto lokal dan Fandom yang terpasang untuk modul aktif */
export function setBadge() {
  const key = state.module, mod = modOf(key), items = ITEMS.filter(i => i.module === key);
  const got = items.filter(i => i.img).length;
  const dot = got === items.length ? 'bg-emerald-400' : got > 0 ? 'bg-tac-accent' : 'bg-slate-500';
  $('#sourceBadge').innerHTML = `<span class="w-2 h-2 rounded-full ${dot}"></span> Foto · ${got}/${items.length} ${mod.label}`;
}

/* Render ulang dengan transisi halus (fade-out 170 ms → render → fade-in) */
let swapTimer;
export function refresh(full = false) {
  if (full) { renderTabs(); renderSort(); }
  renderSide(); renderTabs();
  const grid = $('#grid'); grid.classList.add('grid-out');
  clearTimeout(swapTimer);
  swapTimer = setTimeout(() => { renderGrid(); grid.classList.remove('grid-out'); }, 170);
}
