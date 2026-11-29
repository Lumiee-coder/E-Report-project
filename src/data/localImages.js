/* Foto item lokal.
   Taruh foto di:  src/assets/items/<modul>/<nama-file>.<png|jpg|jpeg|webp|avif|gif|svg>
   <modul> = weapons | ammo | equipment | medical | provisions | loot
   Nama file dicocokkan tanpa memedulikan huruf besar/kecil, spasi, tanda hubung, atau garis bawah:
   "AK-74N.png", "ak74n.jpg", "ak_74n.webp" → semuanya cocok dengan item AK-74N.
   Khusus ammo, nama file memakai kaliber + nama: "5-56x45mm-m855.png".
   Daftar lengkap nama file ada di src/assets/items/IMAGE_LIST.md (npm run images:list). */

export const slugify = s => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const compact = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/* Nama dasar file untuk sebuah item (ammo digabung dengan kaliber karena nama seperti "HP" atau "AP" berulang). */
export const imageName = it => it.module === 'ammo' ? `${it.sub} ${it.name}` : it.name;
export const imageKey = it => `${it.module}/${compact(imageName(it))}`;
export const imageSlug = it => slugify(imageName(it));
export const imagePath = it => `src/assets/items/${it.module}/${imageSlug(it)}.png`;

/* globMap: hasil import.meta.glob → { path: url }. Mengembalikan indeks { 'modul/kuncicompact': url }. */
export function buildImageIndex(globMap) {
  const index = {}, dupes = [];
  for (const [path, url] of Object.entries(globMap)) {
    const m = path.replace(/\\/g, '/').match(/\/items\/([^/]+)\/(?:.*\/)?([^/]+)\.[a-z0-9]+$/i);
    if (!m) continue;
    const key = m[1].toLowerCase() + '/' + compact(m[2]);
    if (index[key]) dupes.push(path);
    index[key] = url;
  }
  return { index, dupes };
}

/* Pasang foto lokal. Item tanpa foto menunggu hasil dari API. */
export function applyLocalImages(items, index) {
  let n = 0;
  items.forEach(it => {
    const url = index[imageKey(it)];
    if (url) { it.img = url; it.imgSrc = 'local'; n++; }
    else it.imgState = 'loading';
  });
  return n;
}
