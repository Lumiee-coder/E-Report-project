/* DATA: MEDICAL — 26 item (Painkiller, HP & Wound Care, Surgical Kit, Stimulant). */
import { add, clamp } from './registry.js';

export function registerMedical() {
  const SUBN = { PAIN: 'Painkiller', HP: 'HP & Wound Care', SURG: 'Surgical Kit', STIM: 'Stimulant' };
  const useBar = (ut) => ['Use Time', clamp(100 - ut * 6), ut + ' s'];
  const wBar = w => ['Weight', clamp(w * 40), w + ' kg'];
  function med(sub, name, o) {
    const stats = [];
    if (o.uses) stats.push(['Durability / Uses', clamp(o.uses * 8), o.uses + '/' + o.uses]);
    if (o.hp) stats.push(['HP Restore', clamp(o.hp / 8), o.hp + ' HP']);
    if (o.dur) stats.push(['Effect Duration', clamp(o.dur / 3), o.dur + ' s']);
    if (o.maxPen) stats.push(['Max HP Penalty', clamp(o.maxPen * 2), '-' + o.maxPen + '%']);
    stats.push(useBar(o.ut), wBar(o.w));
    const facts = [['Efek', o.eff]]; if (o.pen) facts.push(['Hydration/Energy Penalty', o.pen]);
    add('medical', { sub, name, facts, stats, desc: `${name} (${SUBN[sub]}): ${o.eff}. Waktu pakai ${o.ut} detik, berat ${o.w} kg.`, m: { hp: o.hp || 0, uses: o.uses || 0, dur: o.dur || 0 } });
  }
  // Painkiller
  [['Liquid Painkiller',1,3.5,150,'Hydration −5',0.2],['Standard Painkillers',3,3.0,180,'Energy −3',0.15],['Bottled Painkillers',6,3.0,210,'Energy −5',0.3],
   ['AP Painkillers',8,2.5,240,'Energy −6',0.35],['Concentrated Painkiller',2,2.0,300,'Hydration −8',0.2],['Ibuprofen',4,3.0,120,'Energy −2',0.1]]
    .forEach(([n, u, t, d, p, w]) => med('PAIN', n, { uses: u, ut: t, dur: d, pen: p, w, eff: 'menghilangkan rasa sakit dan menekan efek debuff cedera sementara' }));
  // Medkits
  [['Simple Medkit',100,5,0.4],['Military Medkit',200,6,0.6],['Standard Military Medkit',300,7,0.8],['100D Battlefield Medkit',400,8,1.0],['E3 Military Medkit',500,9,1.2],['TMK Tactical Medkit',800,12,1.8],['First Aid Rapid Kit',350,4,0.9]]
    .forEach(([n, hp, t, w]) => med('HP', n, { hp, ut: t, w, eff: `memulihkan HP hingga ${hp} poin total` }));
  // Bandages
  [['Simple Bandage',1,3,0.05],['Field Bandage',2,3.5,0.1],['Elastic Bandage',4,4,0.15]]
    .forEach(([n, u, t, w]) => med('HP', n, { uses: u, ut: t, w, eff: 'menghentikan pendarahan dan merawat luka' }));
  // Surgical
  [['Simple Surgical Kit',1,14,35,0.3,'memperbaiki bagian tubuh hancur, menguras Max HP bagian tubuh'],['Standard Surgical Kit',4,16,25,0.6,'memperbaiki bagian tubuh hancur dengan penalti Max HP sedang'],
   ['TMK Military Surgical Kit',8,18,20,1.0,'memperbaiki bagian tubuh hancur dengan penalti Max HP kecil'],['STO Battlefield Surgical Set',12,20,10,1.4,'pemulihan Max HP terbaik setelah operasi bagian tubuh hancur']]
    .forEach(([n, u, t, mp, w, e]) => med('SURG', n, { uses: u, ut: t, maxPen: mp, w, eff: e }));
  // Stimulant
  [['Endurance Stimulant',2.5,120,'Stamina Boost','Hydration −10',0.1],['Muscle Booster Stimulant',2.5,180,'menaikkan batas berat sebelum Overweight','Energy −8',0.1],
   ['Regeneration Stimulant',2.5,150,'HP regen per detik','Hydration −8',0.1],['Respire Stimulant',2.5,120,'meningkatkan kapasitas paru-paru dan stamina','Energy −6',0.1],
   ['Perception Stimulant',2.5,180,'meningkatkan pendengaran','Hydration −6',0.1],['Adrenaline Injector',2.0,60,'lonjakan stamina dan kecepatan singkat','Energy −12',0.1]]
    .forEach(([n, t, d, e, p, w]) => med('STIM', n, { ut: t, dur: d, eff: e, pen: p, w }));

}
