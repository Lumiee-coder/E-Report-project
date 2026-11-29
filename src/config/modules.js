/* Konfigurasi 6 modul utama.
   Setiap sub: [key, label, icon]. Item ditambahkan lewat add(moduleKey, item) pada src/data/*.js */
export const MODULES = [
  { key: 'weapons', n: 1, label: 'Weapons', icon: '🔫', card: [0, 4, 6, 7, 1],
    sorts: [['name','Nama (A–Z)'], ['rpm','RPM Tertinggi'], ['range','Effective Range'], ['recoil','Recoil Control']],
    subs: [['AR','Assault Rifle','🔫'], ['SMG','Submachine Gun (SMG)','🔫'], ['SG','Shotgun','💥'], ['LMG','Light Machine Gun (LMG)','🧨'],
           ['BOLT','Bolt-Action Rifle','🎯'], ['DMR','Marksman Rifle (DMR)','🔭'], ['CARBINE','Carbine','🔫'], ['PISTOL','Pistol','🔫']] },
  { key: 'ammo', n: 2, label: 'Ammunition', icon: '🟡',
    sorts: [['name','Nama (A–Z)'], ['tier','Tier Tertinggi'], ['damage','Base Damage'], ['pen','Penetration']],
    subs: ['5.56x45mm','5.45x39mm','7.62x39mm','7.62x51mm','7.62x54mmR','9x19mm','.45 ACP','5.7x28mm','9x39mm','12x70mm (12 Gauge)','.44 Magnum','7.62x25mm','5.8x42mm','.338 Lapua Magnum','12.7x99mm (.50 BMG)'].map(c => [c, c, '🟡']) },
  { key: 'equipment', n: 3, label: 'Equipment', icon: '🛡️', card: [0, 1, 2, 3],
    sorts: [['name','Nama (A–Z)'], ['tier','Armor Class'], ['dur','Durability'], ['weight','Berat']],
    subs: [['BODY','Body Armor','🦺'], ['HELMET','Helmet','⛑️'], ['RIG','Unarmored Chest Rig','🎒'], ['ARIG','Armored Chest Rig','🛡️']] },
  { key: 'medical', n: 4, label: 'Medical', icon: '💊',
    sorts: [['name','Nama (A–Z)'], ['hp','HP Restore'], ['uses','Jumlah Pakai'], ['dur','Durasi Efek']],
    subs: [['PAIN','Painkiller','💊'], ['HP','HP & Wound Care','🩹'], ['SURG','Surgical Kit','🧰'], ['STIM','Stimulant','💉']] },
  { key: 'provisions', n: 5, label: 'Provisions', icon: '🥫',
    sorts: [['name','Nama (A–Z)'], ['energy','Energy Restore'], ['hydration','Hydration Restore']],
    subs: [['FOOD','Food','🥫'], ['DRINK','Drinks','🥤']] },
  { key: 'loot', n: 6, label: 'Loot Items', icon: '💎', loot: true,
    sorts: [['name','Nama (A–Z)'], ['price','Harga Tertinggi'], ['area','Ukuran Grid']],
    subs: [['COLLECT','Collectibles / Red & Gold','🏺'], ['ELEC','Electronics','💻'], ['TOOLS','Tools & Hardware','🔧'], ['MEDL','Medical Supplies','🩺'],
           ['HOUSE','Household Items','🧼'], ['MIL','Military Items','🎖️'], ['PAPER','Paper & Intelligence','📄']] },
];

export const modOf = k => MODULES.find(m => m.key === k);

/* Warna rarity untuk modul Loot */
export const RARITY = {
  red:    { label: 'Red',    box: 'border-red-500/70 shadow-red-500/20',      text: 'text-red-400',     chip: 'bg-red-500/15 text-red-300 border-red-500/50' },
  gold:   { label: 'Gold',   box: 'border-amber-400/70 shadow-amber-400/20',  text: 'text-amber-300',   chip: 'bg-amber-400/15 text-amber-300 border-amber-400/50' },
  purple: { label: 'Purple', box: 'border-violet-500/60 shadow-violet-500/20',text: 'text-violet-300',  chip: 'bg-violet-500/15 text-violet-300 border-violet-500/50' },
  blue:   { label: 'Blue',   box: 'border-sky-500/50 shadow-sky-500/10',      text: 'text-sky-300',     chip: 'bg-sky-500/15 text-sky-300 border-sky-500/40' },
  green:  { label: 'Green',  box: 'border-emerald-500/40 shadow-emerald-500/10', text: 'text-emerald-300', chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40' },
  white:  { label: 'Common', box: 'border-tac-line shadow-transparent',       text: 'text-slate-300',   chip: 'bg-slate-500/15 text-slate-300 border-slate-500/40' },
};

/* Badge Tier T0–T7 (index = tier) */
export const TIER_STYLE = ['', 'bg-slate-500/20 text-slate-300 border-slate-500/40', 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40', 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  'bg-violet-500/15 text-violet-300 border-violet-500/40', 'bg-amber-500/15 text-amber-300 border-amber-500/40', 'bg-orange-500/20 text-orange-300 border-orange-500/50', 'bg-red-500/20 text-red-300 border-red-500/50'];

