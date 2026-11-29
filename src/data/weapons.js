/* DATA: WEAPONS — 70 senjata, 8 sub-kategori. Skor 0–100 adalah estimasi relatif (bukan angka resmi in-game). */
import { add, clamp } from './registry.js';

export function registerWeapons() {
  const CAT = { AR: 'Assault Rifle', SMG: 'Submachine Gun', SG: 'Shotgun', LMG: 'Light Machine Gun', BOLT: 'Bolt-Action Rifle', DMR: 'Marksman Rifle', CARBINE: 'Carbine', PISTOL: 'Pistol' };
  const WIKI_TITLE = { 'ACE 31': 'ACE31', 'Mosin-Nagant': 'Mosin', Mini14: 'MINI14', 'Golden Deagle': 'Gold Deagle' };
  const WIKI_FILE = { 'DP-12': 'File:DP12.png' };
  const COMMONS_FILE = {
    'SCAR-L': 'File:FN SCAR-L noBG.png',
    T951: 'File:QBZ-95-1 automatic rifle 20220203.jpg',
    T03: 'File:QBZ03 automatic rifle 20170902.jpg',
    SG550: 'File:SIG 550 IMG 3272-diag.jpg',
    Suomi: 'File:Suomi submachine gun M31 1 (1).jpg',
    Bizon: 'File:PP-19 Bizon right view.jpg',
    M249: 'File:PEO M249 Para ACOG.jpg',
    RPD: 'File:LMG-RPD-44 noBG.png',
  };
  const rpmScore = r => clamp(Math.max(3, r / 12));
  const velScore = v => clamp(Math.max(3, v / 10));
  // [nama, kategori, kaliber, mode, RPM, vRecoilCtl, hRecoilCtl, ergo, accuracy, hipFire, effRange, velocity m/s, firingPower]
  const RAW = [
    ['AK-74N','AR','5.45x39mm','Full-Auto',650,62,58,60,68,52,68,900,58],
    ['AKS-74U','AR','5.45x39mm','Full-Auto',650,56,52,72,58,66,48,735,52],
    ['AKM','AR','7.62x39mm','Full-Auto',600,50,46,56,62,48,66,715,66],
    ['AK-102','AR','5.56x45mm','Full-Auto',600,64,60,62,66,56,68,845,57],
    ['M4A1','AR','5.56x45mm','Full-Auto',800,78,74,72,76,64,72,880,56],
    ['H416','AR','5.56x45mm','Full-Auto',800,80,76,70,80,62,74,890,57],
    ['FAL','AR','7.62x51mm','Semi / Full-Auto',650,44,42,50,64,42,78,840,76],
    ['MDR','AR','5.56x45mm','Semi / Full-Auto',750,76,72,68,78,66,70,850,56],
    ['AUG','AR','5.56x45mm','Full-Auto',700,74,72,64,76,60,72,940,57],
    ['F2000','AR','5.56x45mm','Full-Auto',850,72,70,62,74,58,70,900,56],
    ['AEK','AR','5.45x39mm','Full-Auto',900,68,64,66,70,58,68,900,58],
    ['AN-94','AR','5.45x39mm','Burst / Full-Auto',600,70,68,58,74,50,70,900,59],
    ['AR-57','AR','5.7x28mm','Full-Auto',750,82,80,74,72,76,56,715,46],
    ['ACE 31','AR','5.56x45mm','Full-Auto',800,76,72,70,74,64,70,890,56],
    ['SCAR-L','AR','5.56x45mm','Full-Auto',650,72,70,68,76,60,72,850,56],
    ['T951','AR','5.8x42mm','Full-Auto',650,70,68,62,72,58,68,930,60],
    ['T03','AR','5.8x42mm','Full-Auto',650,72,68,64,72,58,70,930,60],
    ['SG550','AR','5.56x45mm','Full-Auto',700,70,68,58,78,54,72,980,57],

    ['MP5','SMG','9x19mm','Full-Auto',800,82,80,76,72,82,40,400,36],
    ['MPX','SMG','9x19mm','Full-Auto',850,80,78,74,72,80,40,380,36],
    ['Vector 9','SMG','9x19mm','Full-Auto',1200,76,74,70,64,86,36,380,35],
    ['Vector 45','SMG','.45 ACP','Full-Auto',1100,70,68,70,62,84,34,300,44],
    ['P90','SMG','5.7x28mm','Full-Auto',900,78,76,72,70,80,42,715,40],
    ['UMP45','SMG','.45 ACP','Full-Auto',600,74,72,68,68,76,36,300,45],
    ['MAC-10','SMG','.45 ACP','Full-Auto',1100,56,54,76,48,84,28,280,43],
    ['MP40','SMG','9x19mm','Full-Auto',500,66,64,60,60,68,34,365,35],
    ['M3A1','SMG','.45 ACP','Full-Auto',450,62,60,58,56,62,30,280,43],
    ['UZI','SMG','9x19mm','Full-Auto',600,68,66,68,60,76,32,400,36],
    ['T79','SMG','7.62x25mm','Full-Auto',700,58,56,62,54,68,34,520,40],
    ['T85','SMG','7.62x25mm','Full-Auto',700,60,58,62,56,70,34,520,40],
    ['QC61','SMG','5.8x21mm','Full-Auto',850,78,76,74,70,80,38,500,38],
    ['Suomi','SMG','9x19mm','Full-Auto',900,56,54,52,58,60,36,400,36],
    ['Bizon','SMG','9x18mm','Full-Auto',650,70,68,64,64,72,32,320,34],
    ['MPF45','SMG','.45 ACP','Full-Auto',800,68,66,70,62,76,34,290,44],

    ['S12K','SG','12 Gauge','Semi-Auto',300,58,56,66,34,78,20,400,92],
    ['M870','SG','12 Gauge','Pump',60,50,50,60,36,70,22,400,95],
    ['MP133','SG','12 Gauge','Pump',60,48,48,58,34,68,22,400,94],
    ['SPR310','SG','12 Gauge','Pump',70,52,50,56,36,66,22,400,93],
    ['USAS-12','SG','12 Gauge','Full-Auto',240,46,44,48,32,60,18,400,94],
    ['DP-12','SG','12 Gauge','Pump',90,52,50,52,36,64,22,400,96],

    ['RPK-16','LMG','5.45x39mm','Full-Auto',700,70,66,46,72,40,76,900,59],
    ['M249','LMG','5.56x45mm','Full-Auto',850,66,62,34,70,34,78,915,57],
    ['RPD','LMG','7.62x39mm','Full-Auto',700,54,50,32,66,30,74,735,66],

    ['Mosin-Nagant','BOLT','7.62x54mmR','Bolt',30,40,40,36,90,10,90,865,92],
    ['AX50','BOLT','.50 BMG','Bolt',20,28,28,22,95,6,100,900,100],
    ['SJ16','BOLT','7.62x51mm','Bolt',36,46,46,44,92,12,92,840,90],
    ['M24','BOLT','7.62x51mm','Bolt',36,44,44,46,94,12,94,850,90],

    ['SVDS','DMR','7.62x54mmR','Semi-Auto',180,58,56,48,86,24,88,830,84],
    ['M110','DMR','7.62x51mm','Semi-Auto',240,68,66,54,90,28,86,790,78],
    ['MK14','DMR','7.62x51mm','Semi / Full-Auto',300,56,54,52,88,26,84,850,78],
    ['VSS','DMR','9x39mm','Semi / Full-Auto',800,70,68,62,82,36,66,290,60],
    ['Mini14','DMR','5.56x45mm','Semi-Auto',240,72,70,62,80,40,72,990,58],
    ['SKS','DMR','7.62x39mm','Semi-Auto',180,60,58,52,72,34,66,735,66],
    ['BM59','DMR','7.62x51mm','Semi / Full-Auto',450,52,50,50,76,30,80,820,76],
    ['SVTU','DMR','7.62x54mmR','Semi-Auto',150,54,52,50,80,24,84,830,84],

    ['M16','CARBINE','5.56x45mm','Semi / Burst',800,74,72,64,80,58,76,950,57],
    ['M96','CARBINE','5.56x45mm','Semi-Auto',400,70,68,66,76,56,70,880,56],
    ['SA85M','CARBINE','7.62x39mm','Semi-Auto',450,62,60,64,66,54,64,715,66],

    ['G17','PISTOL','9x19mm','Semi-Auto',450,76,74,82,62,78,24,375,34],
    ['G18C','PISTOL','9x19mm','Full-Auto',1100,58,56,80,52,82,20,375,34],
    ['Deagle','PISTOL','.50 AE','Semi-Auto',150,38,38,52,66,56,36,470,72],
    ['Golden Deagle','PISTOL','.50 AE','Semi-Auto',150,40,40,54,68,58,36,470,74],
    ['M1911','PISTOL','.45 ACP','Semi-Auto',300,64,62,72,60,72,24,255,44],
    ['M45A1','PISTOL','.45 ACP','Semi-Auto',300,68,66,74,64,74,26,255,45],
    ['T54','PISTOL','7.62x25mm','Semi-Auto',350,62,60,70,58,68,26,420,40],
    ['CZ52','PISTOL','7.62x25mm','Semi-Auto',300,60,58,66,58,64,26,500,40],
    ['M9A3','PISTOL','9x19mm','Semi-Auto',450,74,72,78,60,76,24,380,34],
    ['F57','PISTOL','5.7x28mm','Semi-Auto',450,80,78,80,64,80,28,650,38],
    ['MP9','PISTOL','9x19mm','Full-Auto',1000,62,60,72,52,80,22,375,34],
    ['T05','PISTOL','5.8x21mm','Semi-Auto',450,76,74,78,62,78,26,480,36],
  ];
  RAW.forEach(([name, cat, cal, mode, rpm, vr, hr, erg, acc, hip, rng, vel, fp]) => {
    const parts = [['Firing Power', fp], ['Vertical Recoil Control', vr], ['Horizontal Recoil Control', hr], ['Ergonomics', erg], ['Accuracy', acc], ['Hip-Fire Stability', hip], ['Effective Range', rng]];
    const sorted = [...parts].sort((a, b) => b[1] - a[1]);
    const stats = [
      ['Firing Power', fp, fp], ['Vertical Recoil Control', vr, vr], ['Horizontal Recoil Control', hr, hr], ['Ergonomics', erg, erg],
      ['Accuracy', acc, acc], ['Hip-Fire Stability', hip, hip], ['Effective Range', rng, rng],
      ['RPM', rpmScore(rpm), rpm + ' RPM'], ['Muzzle Velocity', velScore(vel), vel + ' m/s'],
    ];
    add('weapons', {
      sub: cat, name, wiki: WIKI_TITLE[name] || name, wikiFile: WIKI_FILE[name], commonsFile: COMMONS_FILE[name], badges: [mode], facts: [['Caliber', cal]], stats,
      desc: `${name} adalah ${CAT[cat]} berkaliber ${cal} dengan mode tembak ${mode.toLowerCase()} (${rpm} RPM). Paling menonjol di ${sorted[0][0]}, paling lemah di ${sorted[sorted.length - 1][0]}.`,
      m: { rpm, range: rng, recoil: Math.round((vr + hr) / 2) },
    });
  });
}
