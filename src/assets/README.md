# Aset kustom

## Foto item

Foto item diambil dari API Fandom Arena Breakout saat aplikasi dibuka. Jika halaman item tidak memiliki thumbnail, aplikasi juga mencari file gambar Fandom berdasarkan nama item. Untuk item Ammunition, Equipment, Medical, Provisions, dan Loot yang masih belum memiliki gambar, aplikasi mencari gambar rujukan terkait di Wikimedia Commons. Senjata yang belum memiliki gambar Fandom juga dapat memakai gambar referensi Commons. Sumber dan lisensi Commons ditampilkan di detail item. Jika tidak ada hasil gambar yang sesuai, kartu menampilkan pesan bahwa gambar belum tersedia. Foto lokal di folder berikut tetap diprioritaskan:
Taruh foto Anda di folder sesuai modul:

```
src/assets/items/weapons/      ← 70 senjata
src/assets/items/ammo/         ← 74 amunisi   (nama file: <kaliber>-<nama>, mis. 5-56x45mm-m855.png)
src/assets/items/equipment/    ← 72 equipment
src/assets/items/medical/      ← 26 medical
src/assets/items/provisions/   ← 26 makanan & minuman
src/assets/items/loot/         ← 75 loot
```

- Format: png, jpg, jpeg, webp, avif, gif, svg.
- Huruf besar/kecil, spasi, `-` dan `_` pada nama file diabaikan: `AK-74N.png`, `ak74n.jpg`, `ak_74n.webp` sama-sama cocok.
- Item tanpa foto otomatis menampilkan ikon taktis.
- Item tanpa gambar dari API maupun file lokal akan memakai ikon taktis.
- Nama file yang diharapkan untuk setiap item: `src/assets/items/IMAGE_LIST.md`.
- Pemeriksaan: `npm run images:check` (tambahkan `-- --missing` untuk daftar yang belum ada).
- Tips: foto berukuran sekitar 400–600 px dan rasio kira-kira landscape sudah cukup; ukuran besar memperlambat halaman.

## Background
Simpan gambar bernama `ArenaBreakoutBg.png` langsung di folder ini (`src/assets/ArenaBreakoutBg.png`). Gambar akan otomatis dipakai sebagai background web.
Kegelapan lapisan di atas foto diatur lewat `--bg-overlay` di `src/style.css` (0 = foto apa adanya, 1 = gelap penuh; bawaan 0.78 agar teks tetap terbaca).
Tanpa file ini, background gelap bawaan dipakai. Navbar tidak terpengaruh.

## Logo navbar
Simpan gambar logo dengan nama `navbar-logo.png` (atau `.jpg`, `.jpeg`, `.webp`, `.svg`) langsung di folder ini (`src/assets/navbar-logo.png`). Logo akan otomatis tampil menggantikan ikon navbar. Jika belum ada, ikon bawaan tetap digunakan.
