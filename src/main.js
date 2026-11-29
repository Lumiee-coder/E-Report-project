/* Entry point: daftarkan dataset, pasang foto lokal & Fandom, background, event, dan render awal. */
import './style.css';

import { ITEMS, normalizeItems } from './data/registry.js';
import { registerWeapons } from './data/weapons.js';
import { registerAmmo } from './data/ammo.js';
import { registerEquipment } from './data/equipment.js';
import { registerMedical } from './data/medical.js';
import { registerProvisions } from './data/provisions.js';
import { registerLoot } from './data/loot.js';
import { buildImageIndex, applyLocalImages } from './data/localImages.js';
import { loadWikiImages } from './data/wikiImages.js';

import { state } from './ui/state.js';
import { $, renderTabs, renderSort, renderSide, renderGrid, refresh, setBadge, imgFail, paint } from './ui/render.js';
import { openModal, closeModal } from './ui/modal.js';

/* ---- file lokal milik Anda (dipindai Vite saat dev/build) ---- */
const itemImages = import.meta.glob('./assets/items/**/*.{png,jpg,jpeg,webp,avif,gif,svg}', { eager: true, query: '?url', import: 'default' });
const bgImages = import.meta.glob('./assets/ArenaBreakoutBg.png', { eager: true, query: '?url', import: 'default' });
const navbarLogoImages = import.meta.glob('./assets/navbar-logo.{png,jpg,jpeg,webp,svg}', { eager: true, query: '?url', import: 'default' });

const navbarLogoUrl = Object.values(navbarLogoImages)[0];
if (navbarLogoUrl) {
  const logo = $('#navbarLogo');
  const fallback = $('#navbarLogoFallback');
  logo.addEventListener('error', () => {
    logo.hidden = true;
    fallback.hidden = false;
  }, { once: true });
  logo.src = navbarLogoUrl;
  logo.hidden = false;
  fallback.hidden = true;
}

/* ---- data ---- */
if (ITEMS.length === 0) {
  [registerWeapons, registerAmmo, registerEquipment, registerMedical, registerProvisions, registerLoot].forEach(register => register());
  normalizeItems();
  const { index, dupes } = buildImageIndex(itemImages);
  const n = applyLocalImages(ITEMS, index);
  console.info(`[Foto lokal] ${n}/${ITEMS.length} item punya foto`);
  if (dupes.length) console.warn('[Foto lokal] ada file ganda untuk item yang sama (yang terakhir dipakai):', dupes);
}

/* ---- background kustom (src/assets/ArenaBreakoutBg.png). Navbar tidak berubah. ---- */
const bgUrl = Object.values(bgImages)[0];
if (bgUrl) {
  document.body.style.setProperty('--bg-img', `url("${bgUrl}")`);
  document.body.classList.add('has-custom-bg');
}

/* ---- jembatan untuk atribut onerror pada <img> ---- */
window.imgFail = imgFail;

/* ---- events ---- */
function switchModule(key) {
  state.module = key; state.sub = 'ALL'; refresh(true); setBadge();
}
document.addEventListener('click', e => {
  const tab = e.target.closest('[data-tab]'); if (tab) return switchModule(tab.dataset.tab);
  const sub = e.target.closest('[data-sub]'); if (sub) { state.sub = sub.dataset.sub; return refresh(); }
  const card = e.target.closest('[data-id]'); if (card && card.tagName === 'ARTICLE') openModal(card.dataset.id);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && e.target.matches && e.target.matches('article[data-id]')) openModal(e.target.dataset.id);
});
$('#search').addEventListener('input', e => { state.q = e.target.value; refresh(); });
$('#sort').addEventListener('change', e => { state.sort = e.target.value; refresh(); });
$('#modalBackdrop').addEventListener('click', closeModal);

/* ---- init ---- */
renderTabs(); renderSort(); renderSide(); renderGrid(); setBadge();

loadWikiImages(ITEMS).then(result => {
  ITEMS.filter(it => it.imgSrc === 'wiki' || it.imgSrc === 'commons' || !it.img).forEach(it => paint(it));
  setBadge();
  console.info(`[Foto API] ${result.loaded}/${result.requested} item punya foto; ${result.fileImagesLoaded} gambar item ditemukan lewat file Fandom; ${result.commonsLoaded + result.commonsSearchLoaded} gambar referensi Wikimedia Commons${result.failed ? `; ${result.failed} batch gagal` : ''}`);
});
