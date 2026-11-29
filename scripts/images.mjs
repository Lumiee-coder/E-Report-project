/* Bantuan foto lokal.
   npm run images:list   → menulis src/assets/items/IMAGE_LIST.md (nama file yang diharapkan untuk setiap item)
   npm run images:check  → memeriksa foto yang sudah ada: berapa yang cocok, mana yang belum, file yang salah nama, file ganda
   npm run images:check -- --missing   → sekaligus menampilkan daftar item yang belum punya foto */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = f => import(pathToFileURL(path.join(root, 'src', f)).href);

const registry = await src('data/registry.js');
for (const [f, fn] of [['weapons', 'registerWeapons'], ['ammo', 'registerAmmo'], ['equipment', 'registerEquipment'],
  ['medical', 'registerMedical'], ['provisions', 'registerProvisions'], ['loot', 'registerLoot']]) (await src(`data/${f}.js`))[fn]();
registry.normalizeItems();
const { MODULES } = await src('config/modules.js');
const { imageKey, imageSlug, buildImageIndex } = await src('data/localImages.js');
const { ITEMS } = registry;

const itemsDir = path.join(root, 'src', 'assets', 'items');
const EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;
const walk = d => fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : [];

const cmd = process.argv[2] || 'check';

if (cmd === 'list') {
  let md = '# Daftar nama file foto item\n\n'
    + 'Taruh foto di `src/assets/items/<modul>/<nama-file>.<ekstensi>` (png, jpg, jpeg, webp, avif, gif, svg).\n'
    + 'Pencocokan tidak membedakan huruf besar/kecil, spasi, tanda hubung, atau garis bawah (`AK-74N.png` = `ak74n.jpg`).\n'
    + 'Untuk ammo, nama file = kaliber + nama peluru.\n\n'
    + `Total: ${ITEMS.length} item. File ini dibuat otomatis oleh \`npm run images:list\`.\n`;
  for (const mod of MODULES) {
    const items = ITEMS.filter(i => i.module === mod.key);
    md += `\n## ${mod.n}. ${mod.label} — folder \`${mod.key}/\` (${items.length} item)\n`;
    for (const [subKey, subLabel] of mod.subs) {
      const rows = items.filter(i => i.sub === subKey);
      if (!rows.length) continue;
      md += `\n### ${subLabel} (${rows.length})\n\n| Item | Nama file (tanpa ekstensi) |\n|---|---|\n`;
      rows.forEach(i => { md += `| ${i.name} | \`${imageSlug(i)}\` |\n`; });
    }
  }
  fs.mkdirSync(itemsDir, { recursive: true });
  fs.writeFileSync(path.join(itemsDir, 'IMAGE_LIST.md'), md);
  console.log(`Ditulis: src/assets/items/IMAGE_LIST.md (${ITEMS.length} item)`);
} else if (cmd === 'check') {
  const files = walk(itemsDir).filter(f => EXT.test(f));
  const map = Object.fromEntries(files.map(f => [f.split(path.sep).join('/'), f]));
  const { index, dupes } = buildImageIndex(map);
  const valid = new Set(ITEMS.map(imageKey));
  const keyCount = {}; ITEMS.forEach(i => keyCount[imageKey(i)] = (keyCount[imageKey(i)] || 0) + 1);
  const clash = Object.entries(keyCount).filter(([, n]) => n > 1);
  const have = ITEMS.filter(i => index[imageKey(i)]);
  console.log(`Foto terpasang: ${have.length}/${ITEMS.length} item`);
  for (const mod of MODULES) {
    const items = ITEMS.filter(i => i.module === mod.key), got = items.filter(i => index[imageKey(i)]).length;
    console.log(`  ${mod.label.padEnd(11)} ${String(got).padStart(3)}/${items.length}`);
  }
  const unmatched = Object.keys(index).filter(k => !valid.has(k));
  if (unmatched.length) {
    console.log(`\nFile yang TIDAK cocok dengan item mana pun (${unmatched.length}) — cek nama atau foldernya:`);
    unmatched.forEach(k => console.log('  - ' + k + '  ←  ' + Object.entries(map).find(([p]) => buildImageIndex({ [p]: 1 }).index[k] !== undefined)?.[0].replace(root + path.sep, '')));
  }
  if (dupes.length) { console.log(`\nFile ganda untuk item yang sama (${dupes.length}); yang terakhir dipakai:`); dupes.forEach(d => console.log('  - ' + d.replace(root + path.sep, ''))); }
  if (clash.length) console.log('\nPERINGATAN: ada item dengan kunci nama file sama:', clash.map(c => c[0]).join(', '));
  if (process.argv.includes('--missing')) {
    console.log('\nItem yang belum punya foto:');
    ITEMS.filter(i => !index[imageKey(i)]).forEach(i => console.log(`  ${i.module}/${imageSlug(i)}`));
  }
} else {
  console.log('Perintah: list | check [--missing]'); process.exit(1);
}
