/* DATA: LOOT ITEMS — 75 item, 7 sub-kategori. Harga dalam Koen (estimasi), tanpa bar statistik. */
import { add } from './registry.js';

export function registerLoot() {
  const SN = { COLLECT: 'Collectibles / High-Value', ELEC: 'Electronics', TOOLS: 'Tools & Hardware', MEDL: 'Medical Supplies', HOUSE: 'Household Items', MIL: 'Military Items', PAPER: 'Paper & Intelligence' };
  const FLAVOR = {
    COLLECT: 'barang koleksi bernilai tinggi yang menjadi target utama untuk dijual',
    ELEC: 'komponen atau perangkat elektronik yang laku di pasar',
    TOOLS: 'perkakas atau perangkat keras serbaguna',
    MEDL: 'perlengkapan medis non-konsumsi yang dapat dijual',
    HOUSE: 'barang rumah tangga murah yang mengisi ruang tas',
    MIL: 'perlengkapan militer yang sering ditemukan di area berpenjagaan',
    PAPER: 'dokumen atau bahan cetak yang ringan namun kadang bernilai',
  };
  // [nama, sub, estimasi harga Koen, grid lebar x tinggi]
  [
    // Collectibles / High-Value Red & Gold
    ['Secret Document','COLLECT',7000000,[1,1]],['Golden Lion Statue','COLLECT',450000,[2,2]],['Teapot','COLLECT',420000,[2,2]],['Gem Necklace','COLLECT',400000,[1,1]],
    ['Vase','COLLECT',400000,[2,3]],['Golden Necklace','COLLECT',180000,[1,1]],['Gold Bar','COLLECT',220000,[1,2]],['Silver Coin','COLLECT',12000,[1,1]],
    ['Gold Watch','COLLECT',95000,[1,1]],['Gold Cup','COLLECT',60000,[1,2]],['Target Module','COLLECT',380000,[2,2]],['Thermal Imager Module','COLLECT',520000,[2,2]],
    // Electronics
    ['Graphics Card / GPU','ELEC',350000,[2,1]],['CPU','ELEC',120000,[1,1]],['RAM','ELEC',48000,[1,1]],['Mainboard','ELEC',150000,[2,2]],['SSD','ELEC',60000,[1,1]],
    ['Flash Drive','ELEC',36000,[1,1]],['Radio Transceiver','ELEC',90000,[2,1]],['Walkie-Talkie','ELEC',40000,[1,2]],['Camera','ELEC',85000,[2,1]],['Drone','ELEC',280000,[3,2]],
    ['Power Bank','ELEC',25000,[1,2]],['Game Console','ELEC',110000,[2,2]],['Smartphone','ELEC',45000,[1,2]],['Military Radio','ELEC',180000,[2,2]],
    // Tools & Hardware
    ['Electric Drill','TOOLS',52000,[2,1]],['Wrench','TOOLS',8000,[1,2]],['Screwdriver','TOOLS',4000,[1,2]],['Pliers','TOOLS',6000,[1,2]],['Hammer','TOOLS',7000,[1,3]],
    ['Tape','TOOLS',3500,[1,1]],['Car Battery','TOOLS',46000,[2,2]],['Tank Battery','TOOLS',68000,[2,3]],['Spark Plug','TOOLS',5000,[1,1]],['Wire','TOOLS',2500,[1,1]],
    ['Nails','TOOLS',1800,[1,1]],['Bolts','TOOLS',2000,[1,1]],['Propane Tank','TOOLS',18000,[2,2]],['Fuel Canister','TOOLS',22000,[2,2]],
    // Medical Supplies (Loot)
    ['Microscope','MEDL',140000,[2,2]],['Defibrillator','MEDL',190000,[2,2]],['Blood Bag','MEDL',14000,[1,2]],['Syringe','MEDL',3000,[1,1]],
    ['Medical Scissors','MEDL',5500,[1,2]],['Hydrogen Peroxide','MEDL',6500,[1,1]],['NaCl Saline Solution','MEDL',9000,[1,2]],['Thermometer','MEDL',7000,[1,1]],
    // Household Items
    ['Porcelain Plate','HOUSE',6000,[2,2]],['Soap','HOUSE',1500,[1,1]],['Shampoo','HOUSE',3000,[1,2]],['Toothpaste','HOUSE',2000,[1,1]],['Towel','HOUSE',2500,[2,1]],
    ['Matches','HOUSE',1200,[1,1]],['Lighter','HOUSE',4500,[1,1]],['Cigarette','HOUSE',3200,[1,1]],['Coffee Beans','HOUSE',8500,[1,2]],['Sewing Kit','HOUSE',7500,[1,2]],['Toilet Paper','HOUSE',2800,[1,2]],
    // Military Items
    ['Military Laptop','MIL',240000,[2,2]],['Military Cable','MIL',28000,[1,2]],['Dogtag','MIL',22000,[1,1]],['Gunpowder (Red)','MIL',150000,[1,1]],['Gunpowder (Blue)','MIL',95000,[1,1]],
    ['Gunpowder (Green)','MIL',60000,[1,1]],['Compass','MIL',18000,[1,1]],['Binoculars','MIL',54000,[2,1]],['Gas Mask','MIL',96000,[2,2]],['Radar Module','MIL',330000,[2,2]],
    // Paper & Intelligence
    ['Intelligence Folder','PAPER',130000,[1,2]],['Map','PAPER',9000,[1,2]],['Book','PAPER',6000,[1,2]],['Magazine','PAPER',3500,[1,2]],
    ['Stamp Album','PAPER',42000,[1,2]],['Confidential File','PAPER',110000,[1,2]],
  ].forEach(([name, sub, price, grid]) => add('loot', {
    sub, name, price, grid,
    desc: `${name} adalah ${FLAVOR[sub]} (${SN[sub]}). Ukuran ${grid[0]}x${grid[1]} grid dengan estimasi harga pasar sekitar ${price.toLocaleString('en-US')} Koen.`,
  }));
}
