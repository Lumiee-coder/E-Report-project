/* DATA: PROVISIONS — 26 item (15 Food, 11 Drinks). */
import { add, clamp } from './registry.js';

export function registerProvisions() {
  const PN = { FOOD: 'Food', DRINK: 'Drinks' };
  const sgn = v => (v > 0 ? '+' : '') + v;
  // [nama, sub, energy, hydration, consume time s, buff, berat kg]
  [
    ['Biscuits','FOOD',25,-4,4,'',0.2],['Canned Meat','FOOD',45,-6,6,'',0.4],['Canned Tuna','FOOD',40,-5,6,'',0.3],['Canned Beef','FOOD',50,-7,7,'',0.4],
    ['Canned Beans','FOOD',35,-5,6,'',0.4],['Chocolate','FOOD',28,-3,3,'Energy boost singkat',0.1],['Energy Bar','FOOD',32,-3,3,'',0.1],['Corn Flakes','FOOD',30,-6,5,'',0.3],
    ['Condensed Milk','FOOD',30,4,4,'',0.3],['Honey','FOOD',26,-2,4,'',0.3],['MRE (Military Ration)','FOOD',60,-8,9,'',0.6],['Potato Chips','FOOD',20,-8,3,'',0.1],
    ['Instant Noodles','FOOD',42,-10,8,'',0.3],['Fried Peanuts','FOOD',22,-6,4,'',0.2],['Oatmeal','FOOD',36,-6,6,'',0.3],
    ['Mineral Water','DRINK',0,35,4,'',0.5],['Purified Water','DRINK',0,45,4,'',0.5],['Orange Juice','DRINK',6,40,4,'',0.4],['Cola','DRINK',8,34,3,'',0.4],
    ['Energy Drink','DRINK',12,30,3,'Stamina regen meningkat singkat',0.3],['Sports Drink','DRINK',8,42,4,'',0.5],['Hot Tea','DRINK',3,38,5,'',0.3],['Milk','DRINK',10,34,4,'',0.4],
    ['Pineapple Juice','DRINK',6,38,4,'',0.4],['Apple Juice','DRINK',6,38,4,'',0.4],['Nomad Energy Drink','DRINK',15,30,3,'Stamina boost',0.3],
  ].forEach(([name, sub, en, hy, t, buff, w]) => add('provisions', {
    sub, name,
    facts: [['Buff Tambahan', buff || 'Tidak ada'], ['Weight', w + ' kg']],
    stats: [['Energy Restore', clamp(Math.abs(en) * 1.6), sgn(en)], ['Hydration Restore', clamp(Math.abs(hy) * 1.6), sgn(hy)], ['Consume Time', clamp(100 - t * 8), t + ' s']],
    desc: `${name} (${PN[sub]}): energy ${sgn(en)}, hydration ${sgn(hy)}, waktu konsumsi ${t} detik${buff ? '; ' + buff.toLowerCase() : ''}.`,
    m: { energy: en, hydration: hy },
  }));
}
