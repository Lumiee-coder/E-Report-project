/* DATA: EQUIPMENT — 72 item (Body Armor, Helmet, Unarmored & Armored Chest Rig). */
import { add, clamp } from './registry.js';

export function registerEquipment() {
  // Durability, speed/ergo penalty diturunkan dari Tier & berat (estimasi).
  const DUR = { body: { 1: 30, 2: 45, 3: 60, 4: 75, 5: 90, 6: 105 }, helmet: { 1: 15, 2: 25, 3: 35, 4: 45, 5: 55, 6: 65 } };
  const r1 = v => Math.round(v * 10) / 10;
  const SUBS = { BODY: 'Body Armor', HELMET: 'Helmet', RIG: 'Unarmored Chest Rig', ARIG: 'Armored Chest Rig' };

  function build(sub, name, tier, material, w, areas, storage) {
    const isHelmet = sub === 'HELMET', armored = tier != null;
    const dur = armored ? Math.round((isHelmet ? DUR.helmet : DUR.body)[tier] + w * (isHelmet ? 4 : 2)) : 0;
    const sp = r1(w * ({ BODY: 1.2, HELMET: 0.3, ARIG: 1.0, RIG: 0.3 })[sub]);
    const er = r1(w * ({ BODY: 1.0, HELMET: 2.5, ARIG: 0.8, RIG: 0.2 })[sub]);
    const stats = [];
    if (armored) stats.push(['Armor Class', clamp(tier / 6 * 100), 'Tier ' + tier], ['Max Durability', clamp(dur / 1.3), dur]);
    stats.push(['Movement Speed Penalty', clamp(sp * 7), '-' + sp + '%'], ['Weight', clamp(w * 9), w + ' kg'], ['Ergonomics Penalty', clamp(er * 6), '-' + er]);
    const facts = [['Material', material || '—'], ['Protected Areas', areas.length ? areas.join(', ') : '—']];
    if (storage) facts.push(['Storage / Grid', storage]);
    add('equipment', {
      sub, name, tier: armored ? tier : null, facts, stats,
      desc: armored
        ? `${name} adalah ${SUBS[sub]} Armor Class ${tier} berbahan ${material}, melindungi ${areas.join(', ')}. Bobot ${w} kg, durability sekitar ${dur}${storage ? '; kapasitas ' + storage : ''}.`
        : `${name} adalah ${SUBS[sub]} tanpa proteksi armor dengan bobot ringan ${w} kg; fokus pada kapasitas penyimpanan: ${storage}.`,
      m: { tier: tier || 0, dur, weight: w },
    });
  }

  // ---- Body Armor [nama, tier, material, berat kg] ----
  [
    ['Security Body Armor',2,'Aramid',3.2],['Retro Security Armor',2,'Hardened Steel',5.0],['220 Body Armor',2,'Polyethylene',3.0],
    ['KN Assault Body Armor',3,'Aramid',4.2],['H-Tac Body Armor',3,'Aramid',4.0],['SWAT Body Armor',3,'Composite',4.6],['Standard SWAT Armor',3,'Composite',4.4],
    ['6B23 Body Armor',4,'Ceramic',6.0],['IND401 Body Armor',4,'Ceramic',6.5],['SEK Fortress Body Armor',4,'Ceramic',7.0],['Spartan B Body Armor',4,'Composite',6.0],['6B13 Body Armor',4,'Aramid',5.5],['KN Field Body Armor',4,'Ceramic',6.2],
    ['H-LC Tactical Body Armor',5,'Polyethylene',7.0],['IMTV Samurai Body Armor',5,'Ceramic',8.0],['926 Composite Body Armor',5,'Composite',7.5],['BT6 Heavy Body Armor',5,'Titanium',9.0],['Defender M4 Heavy Armor',5,'Ceramic',9.5],['BN30 Full Body Armor',5,'Titanium',10.0],
    ['BT101 Tactical Body Armor',6,'Titanium',9.5],['6B45 Heavy Body Armor',6,'Ceramic',11.0],['KN Composite Body Armor',6,'Composite',10.0],['AL Regulation Body Armor',6,'Polyethylene',8.5],
  ].forEach(([n, t, m, w]) => {
    const areas = ['Chest', 'Upper Chest']; if (t >= 3) areas.push('Abdomen'); if (/Full|Heavy/.test(n)) areas.push('Nape');
    build('BODY', n, t, m, w, areas);
  });

  // ---- Helmet [nama, tier, material, berat kg] ----
  [
    ['Retro Steel Helmet',1,'Hardened Steel',1.4],['Security Riot Helmet',1,'Polyethylene',1.0],['Firefighter Helmet',2,'Aluminum',1.3],['Motorcycle Helmet',1,'Composite',1.2],
    ['PAS2 Helmet',3,'Aramid',1.2],['F70 Tactical Helmet',3,'Aramid',1.3],['6B4 Helmet',3,'Aramid',1.4],['SH12 Helmet (with Built-in Headset)',3,'Aramid',1.5],
    ['IND200 Helmet',4,'Polyethylene',1.5],['KSS Tactical Helmet',4,'Polyethylene',1.6],['KSS2 Tactical Helmet',4,'Polyethylene',1.7],['6B47 Helmet',4,'Aramid',1.5],['F80 Tactical Helmet',4,'Polyethylene',1.6],['SH18 Helmet',4,'Polyethylene',1.7],
    ['O3 Heavy Tactical Helmet',5,'Ceramic',2.0],['FA Assault Helmet',5,'Composite',1.9],['RSP Heavy Helmet',5,'Ceramic',2.2],['AN95 Heavy Blast Helmet',5,'Titanium',2.6],['SH40 Military Helmet',5,'Composite',1.9],['Matzka 2 Helmet',5,'Ceramic',2.1],
    ['IND50 Heavy Tactical Helmet',6,'Ceramic',2.6],['IND70 Tactical Helmet',6,'Titanium',2.4],['6B5-15 Helmet',6,'Ceramic',2.5],['DOD9 Blast Helmet',6,'Titanium',3.0],['RST Special Forces Helmet',6,'Composite',2.3],['SH65 Military Helmet',6,'Titanium',2.4],
  ].forEach(([n, t, m, w]) => build('HELMET', n, t, m, w, t <= 3 ? ['Head'] : t === 4 ? ['Head', 'Ears'] : ['Head', 'Ears', 'Nape']));

  // ---- Unarmored Chest Rig [nama, berat kg, storage] ----
  [
    ['BH Infantry Chest Rig',0.5,'6 slot (4×1x1, 2×1x2)'],['Rapid Recon Chest Rig',0.4,'4 slot (4×1x1)'],['H-Tac Chest Rig',0.6,'8 slot (4×1x1, 4×1x2)'],
    ['926 Light Chest Rig',0.5,'6 slot (6×1x1)'],['B3 Universal Chest Rig',0.7,'8 slot (2×1x1, 4×1x2, 2×2x1)'],['B4 Tactical Chest Rig',0.8,'10 slot (4×1x1, 4×1x2, 2×2x2)'],
    ['FA Portable Chest Rig',0.5,'5 slot (5×1x1)'],['FA Multi-Purpose Chest Rig',0.9,'10 slot (6×1x1, 4×1x2)'],['Commander Tactical Rig',1.0,'12 slot (4×1x1, 6×1x2, 2×2x2)'],['RAP Simple Chest Rig',0.4,'4 slot (2×1x1, 2×1x2)'],
  ].forEach(([n, w, g]) => build('RIG', n, null, null, w, [], g));

  // ---- Armored Chest Rig [nama, tier, material, berat kg, storage] ----
  [
    ['926 Security Rig',3,'Aramid',3.0,'6 slot (4×1x1, 2×1x2)'],['PCA350 Armored Rig',3,'Aramid',3.4,'8 slot (4×1x1, 4×1x2)'],
    ['TM1 Armored Rig',4,'Ceramic',4.5,'8 slot (4×1x1, 4×1x2)'],['TM2 Armored Rig',4,'Ceramic',4.8,'10 slot (4×1x1, 4×1x2, 2×2x1)'],['6B5 Armored Rig',4,'Aramid',4.2,'8 slot (6×1x1, 2×1x2)'],
    ['Spartan C Armored Rig',4,'Composite',5.0,'10 slot (4×1x1, 6×1x2)'],['RAP Assault Armored Rig',4,'Composite',5.2,'12 slot (6×1x1, 6×1x2)'],
    ['FA Commander Armored Rig',5,'Composite',6.0,'12 slot (4×1x1, 6×1x2, 2×2x2)'],['H-LC Light Armored Rig',5,'Polyethylene',5.0,'8 slot (4×1x1, 4×1x2)'],
    ['Defender M4 Armored Rig',5,'Ceramic',6.8,'10 slot (4×1x1, 6×1x2)'],['AL Tactical Armored Rig',5,'Polyethylene',5.6,'10 slot (6×1x1, 4×1x2)'],
    ['AL Commander Armored Rig',6,'Polyethylene',6.4,'12 slot (4×1x1, 6×1x2, 2×2x2)'],['BT201 Full Armored Rig',6,'Titanium',7.5,'12 slot (6×1x1, 6×1x2)'],
  ].forEach(([n, t, m, w, g]) => build('ARIG', n, t, m, w, t >= 5 ? ['Chest', 'Upper Chest', 'Abdomen'] : ['Chest', 'Upper Chest'], g));
}
