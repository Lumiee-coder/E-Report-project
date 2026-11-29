/* Template string builder (murni, tanpa akses DOM) */
import { RARITY, TIER_STYLE, modOf } from '../config/modules.js';
import { fmtNum } from '../data/registry.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export const barColor = v => v >= 75 ? 'bg-emerald-400' : v >= 50 ? 'bg-tac-accent' : v >= 30 ? 'bg-orange-500' : 'bg-rose-500';

export const bar = (label, score, text) => `
  <div>
    <div class="flex justify-between text-[11px] mb-1"><span class="text-slate-400">${esc(label)}</span><span class="font-mono text-slate-200">${esc(text)}</span></div>
    <div class="h-1.5 rounded-full bg-slate-900 overflow-hidden"><div class="bar-fill h-full rounded-full ${barColor(score)}" data-w="${score}"></div></div>
  </div>`;

/* Status gambar: belum 'done' → skeleton shimmer; ada it.img → thumbnail; selesai tanpa foto → pesan fallback.
   onerror memanggil window.imgFail (didaftarkan di main.js). referrerpolicy wajib agar static.wikia.nocookie.net tidak memblokir. */
export const thumbHTML = it => {
  if (it.img) return `<img src="${esc(it.img)}" alt="${esc(it.name)}" loading="lazy" referrerpolicy="no-referrer" class="w-full h-full object-contain p-2" onerror="imgFail('${it.id}')" />`;
  if (it.imgState !== 'done') return '<div class="shimmer absolute inset-0"></div>';
  return '<div class="flex items-center justify-center w-full h-full text-xs text-slate-500">Gambar rujukan tidak tersedia</div>';
};

export const descOf = it => it.wikiDesc || it.desc || '';

export const gridViz = (w, h) => `<span class="inline-grid gap-0.5 align-middle" style="grid-template-columns:repeat(${w},10px)">${'<i class="block w-2.5 h-2.5 rounded-sm bg-tac-accent/70"></i>'.repeat(w * h)}</span>`;

export function cardHTML(it, i) {
  const mod = modOf(it.module);
  const tier = it.tier != null ? `<span class="text-[11px] px-2 py-0.5 rounded-full border ${TIER_STYLE[it.tier] || TIER_STYLE[1]}">T${it.tier}</span>` : '';
  const chips = it.badges.map(b => `<span class="text-[11px] px-2 py-0.5 rounded-full border border-tac-line text-slate-300">${esc(b)}</span>`).join('');
  const facts = it.facts.filter(f => f[1] && f[1] !== '—').map(f => `<div class="flex justify-between gap-3 text-[11px]"><span class="text-slate-500">${esc(f[0])}</span><span class="text-slate-300 text-right">${esc(f[1])}</span></div>`).join('');
  let body;
  if (mod.loot) {
    const r = RARITY[it.rarity];
    body = `<div class="flex items-center justify-between rounded-lg bg-slate-900/60 border border-tac-line px-3 py-2 mt-2">
        <span class="text-[11px] uppercase tracking-widest text-slate-500">Est. Harga</span>
        <span class="font-mono font-bold ${r.text}">~${fmtNum(it.price)} Koen</span></div>
      <div class="flex items-center justify-between text-[11px] mt-2 text-slate-400"><span>Grid Size</span><span class="font-mono text-slate-200">${gridViz(it.grid[0], it.grid[1])} ${it.grid[0]}x${it.grid[1]}</span></div>`;
  } else {
    const idx = mod.card || it.stats.map((_, k) => k);
    body = `<div class="space-y-2 mt-3">${idx.map(k => it.stats[k]).filter(Boolean).map(s => bar(s[0], s[1], s[2])).join('')}</div>
      <div class="mt-3 space-y-1">${facts}</div>`;
  }
  const rarityBox = mod.loot ? RARITY[it.rarity].box : 'border-tac-line hover:border-tac-accent';
  return `<article data-id="${it.id}" tabindex="0" style="animation-delay:${Math.min(i, 12) * 35}ms"
    class="card-in group cursor-pointer bg-tac-card border ${rarityBox} rounded-xl p-4 hover:-translate-y-0.5 hover:shadow-lg transition duration-200 focus:outline-none focus:border-tac-accent">
    <div data-thumb="${it.id}" class="relative h-28 rounded-lg bg-slate-900/70 border border-tac-line flex items-center justify-center overflow-hidden">${thumbHTML(it)}</div>
    <div class="flex items-start justify-between gap-2 mt-3">
      <h3 class="font-extrabold leading-tight group-hover:text-tac-accent transition">${esc(it.name)}</h3>
      ${mod.loot ? `<span class="text-[11px] px-2 py-0.5 rounded-full border ${RARITY[it.rarity].chip} shrink-0">${RARITY[it.rarity].label}</span>` : tier}
    </div>
    <div class="flex flex-wrap gap-1.5 mt-2"><span class="text-[11px] px-2 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300">${esc(it.subLabel)}</span>${chips}</div>
    <p data-desc="${it.id}" class="clamp2 text-xs text-slate-400 mt-2 leading-relaxed">${esc(descOf(it))}</p>
    ${body}
  </article>`;
}
