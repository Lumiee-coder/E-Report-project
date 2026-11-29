import { modOf, RARITY, TIER_STYLE } from '../config/modules.js';
import { ITEMS, fmtNum } from '../data/registry.js';
import { esc, bar, thumbHTML, descOf, gridViz } from './components.js';
import { $, animateBars } from './render.js';
import { imagePath } from '../data/localImages.js';

export function openModal(id) {
  const it = ITEMS.find(x => x.id === id); if (!it) return;
  const mod = modOf(it.module), r = it.rarity && RARITY[it.rarity];
  const wikiUrl = 'https://arena-breakout.fandom.com/wiki/' + encodeURIComponent((it.wikiPage || it.wiki || it.name).replace(/ /g, '_'));
  const imageSource = it.imgSrc === 'commons'
    ? `Foto referensi dari <a href="${esc(it.imgPage)}" target="_blank" rel="noopener" class="text-tac-accent hover:underline">Wikimedia Commons</a> · ${esc(it.imgArtist || 'Artis tidak tercantum')}${it.imgLicense ? ` · <a href="${esc(it.imgLicenseUrl || it.imgPage)}" target="_blank" rel="noopener" class="text-tac-accent hover:underline">${esc(it.imgLicense)}</a>` : ''}`
    : it.imgSrc === 'wiki' ? 'Foto dari Fandom Wiki' : it.imgSrc === 'local' ? 'Foto lokal' : 'Foto tidak tersedia · taruh di ' + esc(imagePath(it));
  const stats = it.stats.map(s => bar(s[0], s[1], s[2])).join('');
  const facts = it.facts.filter(f => f[1]).map(f => `<div class="px-3 py-2 rounded-lg bg-slate-900/60 border border-tac-line"><div class="text-[10px] uppercase tracking-widest text-slate-500">${esc(f[0])}</div><div class="text-sm font-mono text-tac-accent">${esc(f[1])}</div></div>`).join('');
  const lootBlock = mod.loot ? `
    <div class="grid grid-cols-2 gap-3">
      <div class="px-3 py-2 rounded-lg bg-slate-900/60 border border-tac-line"><div class="text-[10px] uppercase tracking-widest text-slate-500">Estimated Market Price</div><div class="font-mono font-bold ${r.text}">~${fmtNum(it.price)} Koen</div></div>
      <div class="px-3 py-2 rounded-lg bg-slate-900/60 border border-tac-line"><div class="text-[10px] uppercase tracking-widest text-slate-500">Grid Size</div><div class="font-mono text-slate-200">${gridViz(it.grid[0], it.grid[1])} ${it.grid[0]}x${it.grid[1]}</div></div>
    </div>` : '';
  $('#modalBody').innerHTML = `
    <div class="p-5 border-b border-tac-line flex items-start justify-between gap-4 bg-gradient-to-r from-amber-500/10 to-transparent">
      <div>
        <div class="flex flex-wrap gap-2">
          <span class="text-[11px] px-2 py-0.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-300">${esc(it.subLabel)}</span>
          ${it.tier != null ? `<span class="text-[11px] px-2 py-0.5 rounded-full border ${TIER_STYLE[it.tier] || TIER_STYLE[1]}">Tier ${it.tier}</span>` : ''}
          ${r ? `<span class="text-[11px] px-2 py-0.5 rounded-full border ${r.chip}">${r.label}</span>` : ''}
          ${it.badges.map(b => `<span class="text-[11px] px-2 py-0.5 rounded-full border border-tac-line text-slate-300">${esc(b)}</span>`).join('')}
        </div>
        <h2 class="text-2xl font-black mt-2">${esc(it.name)}</h2>
      </div>
      <button id="modalClose" class="text-slate-400 hover:text-white text-3xl leading-none" aria-label="Tutup">&times;</button>
    </div>
    <div data-thumb="${it.id}" class="relative h-44 bg-slate-900/60 flex items-center justify-center overflow-hidden">${thumbHTML(it)}</div>
    <div class="p-5 space-y-5">
      <p class="text-sm text-slate-300 leading-relaxed">${esc(descOf(it))}</p>
      ${lootBlock}
      ${facts ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">${facts}</div>` : ''}
      ${stats ? `<div class="grid sm:grid-cols-2 gap-x-6 gap-y-3.5">${stats}</div>` : ''}
      <div class="flex items-center justify-between text-xs text-slate-500 font-mono pt-2 border-t border-tac-line">
        <span class="break-all pr-3">${imageSource}</span>
        <a href="${wikiUrl}" target="_blank" rel="noopener" class="text-tac-accent hover:underline">Buka di Wiki ↗</a>
      </div>
    </div>`;
  const m = $('#modal'); m.classList.remove('hidden'); m.classList.add('flex');
  document.body.style.overflow = 'hidden';
  animateBars($('#modalBody'));
  $('#modalClose').onclick = closeModal;
}

export function closeModal() { const m = $('#modal'); m.classList.add('hidden'); m.classList.remove('flex'); document.body.style.overflow = ''; }
