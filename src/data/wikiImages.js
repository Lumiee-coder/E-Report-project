const API_URL = 'https://arena-breakout.fandom.com/api.php';
const COMMONS_API_URL = 'https://commons.wikimedia.org/w/api.php';
const BATCH_SIZE = 50;
const FILE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'webp'];

const titleKey = title => title.replace(/_/g, ' ').trim().replace(/\s+/g, ' ').toLowerCase();
const usableImage = url => url && !/\.svg(?:$|[/?#])/i.test(url);
const itemTitle = it => it.wikiPage || it.wiki || it.name;
const titleCandidates = it => {
  const title = it.wikiFile || itemTitle(it);
  const compactTitle = title.replace(/[^a-z0-9 ]/gi, '');
  return compactTitle === title ? [title] : [title, compactTitle];
};

function chunks(items, size) {
  const result = [];
  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size));
  return result;
}

function fileTitleCandidates(item) {
  const candidates = new Set();
  if (item.wikiFile) candidates.add(item.wikiFile.replace(/^File:/i, 'File:'));

  const names = new Set([itemTitle(item), item.name]);
  for (const name of names) {
    const variants = new Set([name, name.replace(/[^a-z0-9]/gi, '')]);
    for (const variant of variants) {
      for (const extension of FILE_EXTENSIONS) candidates.add(`File:${variant}.${extension}`);
      candidates.add(`File:${variant}-default.jpg`);
    }
  }
  return [...candidates];
}

async function fetchBatch(batch) {
  const titles = batch.map(entry => entry.title);
  const params = new URLSearchParams({
    action: 'query',
    titles: titles.join('|'),
    prop: 'pageimages',
    piprop: 'thumbnail|original',
    pithumbsize: '480',
    redirects: '1',
    format: 'json',
    formatversion: '2',
    origin: '*',
  });
  const response = await fetch(`${API_URL}?${params}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);

  const aliases = new Map();
  for (const alias of [...(data.query.normalized || []), ...(data.query.redirects || [])]) {
    aliases.set(titleKey(alias.from), titleKey(alias.to));
  }
  const resolvedItems = new Map();
  for (const { title, items } of batch) {
    const key = titleKey(title);
    const resolvedKey = aliases.get(key) || key;
    if (!resolvedItems.has(resolvedKey)) resolvedItems.set(resolvedKey, []);
    resolvedItems.get(resolvedKey).push(...items);
  }

  let count = 0;
  for (const page of data.query.pages) {
    const image = page.thumbnail?.source || page.original?.source;
    if (!usableImage(image)) continue;
    const items = resolvedItems.get(titleKey(page.title)) || [];
    for (const item of items) {
      if (item.imgSrc === 'local' || item.imgSrc === 'wiki') continue;
      item.img = image;
      item.imgSrc = 'wiki';
      count++;
    }
  }
  return count;
}

async function fetchFandomFileImages(items) {
  const titleItems = new Map();
  for (const item of items) {
    for (const title of fileTitleCandidates(item)) {
      const key = titleKey(title);
      if (!titleItems.has(key)) titleItems.set(key, { title, items: [] });
      titleItems.get(key).items.push(item);
    }
  }

  const batches = chunks([...titleItems.values()], BATCH_SIZE);
  let count = 0;
  for (let i = 0; i < batches.length; i++) {
    const params = new URLSearchParams({
      action: 'query',
      titles: batches[i].map(entry => entry.title).join('|'),
      prop: 'imageinfo',
      iiprop: 'url|mime',
      iiurlwidth: '480',
      format: 'json',
      formatversion: '2',
      origin: '*',
    });
    const response = await fetch(`${API_URL}?${params}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);

    for (const page of data.query.pages) {
      const imageInfo = page.imageinfo?.[0];
      if (!imageInfo || imageInfo.mime === 'image/svg+xml') continue;
      const image = imageInfo.thumburl || imageInfo.url;
      if (!usableImage(image)) continue;

      const entry = titleItems.get(titleKey(page.title));
      if (!entry) continue;
      for (const item of entry.items) {
        if (item.img) continue;
        item.img = image;
        item.imgSrc = 'wiki';
        item.imgPage = imageInfo.descriptionurl;
        count++;
      }
    }
  }
  return count;
}

const metadataText = value => String(value || '')
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;|&#160;/gi, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/&quot;/gi, '"')
  .replace(/&#39;|&apos;/gi, "'")
  .replace(/&lt;/gi, '<')
  .replace(/&gt;/gi, '>')
  .replace(/\s+/g, ' ')
  .trim();

async function fetchCommonsImages(items) {
  const matchedItems = new Map(items.filter(item => item.commonsFile).map(item => [titleKey(item.commonsFile), item]));
  if (!matchedItems.size) return 0;

  const params = new URLSearchParams({
    action: 'query',
    titles: [...matchedItems.values()].map(item => item.commonsFile).join('|'),
    prop: 'imageinfo',
    iiprop: 'url|mime|extmetadata',
    iiurlwidth: '480',
    format: 'json',
    formatversion: '2',
    origin: '*',
  });
  const response = await fetch(`${COMMONS_API_URL}?${params}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);

  const aliases = new Map((data.query.normalized || []).map(alias => [titleKey(alias.from), titleKey(alias.to)]));
  let count = 0;
  for (const page of data.query.pages) {
    const item = matchedItems.get(aliases.get(titleKey(page.title)) || titleKey(page.title));
    const imageInfo = page.imageinfo?.[0];
    if (!item || !imageInfo || item.img || imageInfo.mime === 'image/svg+xml') continue;
    const image = imageInfo.thumburl || imageInfo.url;
    if (!usableImage(image)) continue;

    item.img = image;
    item.imgSrc = 'commons';
    item.imgPage = imageInfo.descriptionurl;
    item.imgArtist = metadataText(imageInfo.extmetadata?.Artist?.value);
    item.imgLicense = metadataText(imageInfo.extmetadata?.LicenseShortName?.value);
    item.imgLicenseUrl = imageInfo.extmetadata?.LicenseUrl?.value;
    count++;
  }
  return count;
}

function commonsSearchQuery(item) {
  const weaponKinds = {
    AR: 'assault rifle',
    SMG: 'submachine gun',
    SG: 'shotgun',
    LMG: 'light machine gun',
    BOLT: 'bolt-action rifle',
    DMR: 'designated marksman rifle',
    CARBINE: 'carbine firearm',
    PISTOL: 'pistol handgun',
  };
  const suffix = {
    weapons: weaponKinds[item.sub],
    ammo: 'cartridge ammunition',
    equipment: { BODY: 'body armor vest', HELMET: 'military helmet', RIG: 'chest rig', ARIG: 'armored chest rig' }[item.sub],
    medical: { PAIN: 'painkiller medicine', HP: 'first aid medical kit', SURG: 'surgical kit', STIM: 'medical injection' }[item.sub],
    provisions: item.sub === 'FOOD' ? 'food' : 'drink beverage',
    loot: {
      COLLECT: 'collectible object',
      ELEC: 'electronic device',
      TOOLS: 'hand tool',
      MEDL: 'medical equipment',
      HOUSE: 'household item',
      MIL: 'military equipment',
      PAPER: 'document paper',
    }[item.sub],
  }[item.module];
  return [item.name, item.module === 'ammo' ? item.sub : '', suffix].filter(Boolean).join(' ');
}

function commonsRelevance(page, item) {
  const title = compact(page.title || '');
  const description = compact(metadataText(page.imageinfo?.[0]?.extmetadata?.ImageDescription?.value));
  const terms = [item.name, item.module === 'ammo' ? item.sub : '']
    .flatMap(value => String(value).toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter(term => term.length > 2);
  return terms.reduce((score, term) => score + (title.includes(compact(term)) ? 10 : description.includes(compact(term)) ? 3 : 0), 0);
}

async function fetchCommonsSearchImage(item, excludedUrls = new Set()) {
  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: commonsSearchQuery(item),
    gsrnamespace: '6',
    gsrlimit: '5',
    prop: 'imageinfo',
    iiprop: 'url|mime|extmetadata',
    iiurlwidth: '480',
    format: 'json',
    formatversion: '2',
    origin: '*',
  });
  const response = await fetch(`${COMMONS_API_URL}?${params}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  if (data.error) throw new Error(`${data.error.code}: ${data.error.info}`);

  const page = (data.query?.pages || [])
    .filter(candidate => {
      const imageInfo = candidate.imageinfo?.[0];
      const image = imageInfo?.thumburl || imageInfo?.url;
      return imageInfo && imageInfo.mime !== 'image/svg+xml' && usableImage(image)
        && !excludedUrls.has(image) && commonsRelevance(candidate, item) >= 10;
    })
    .sort((a, b) => commonsRelevance(b, item) - commonsRelevance(a, item))[0];
  const imageInfo = page?.imageinfo?.[0];
  if (!page || !imageInfo || item.img) return 0;

  item.img = imageInfo.thumburl || imageInfo.url;
  item.imgSrc = 'commons';
  item.imgPage = imageInfo.descriptionurl;
  item.imgArtist = metadataText(imageInfo.extmetadata?.Artist?.value);
  item.imgLicense = metadataText(imageInfo.extmetadata?.LicenseShortName?.value);
  item.imgLicenseUrl = imageInfo.extmetadata?.LicenseUrl?.value;
  return 1;
}

export async function loadAlternativeImage(item, failedUrl) {
  item.imgFailedUrls ||= new Set();
  item.imgFailedUrls.add(failedUrl);
  return (await fetchCommonsSearchImage(item, item.imgFailedUrls)) === 1;
}

async function fetchCommonsSearchImages(items) {
  const queue = [...items];
  let loaded = 0;
  let failed = 0;
  const workers = Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      try {
        loaded += await fetchCommonsSearchImage(item);
      } catch (error) {
        failed++;
        console.warn(`[Foto Wikimedia Commons] Gagal mencari gambar ${item.name}:`, error);
      }
    }
  });
  await Promise.all(workers);
  return { loaded, failed };
}

export async function loadWikiImages(items) {
  const missing = items.filter(item => item.imgSrc !== 'local');
  const titleItems = new Map();
  for (const item of missing) {
    for (const title of titleCandidates(item)) {
      const key = titleKey(title);
      if (!titleItems.has(key)) titleItems.set(key, { title, items: [] });
      titleItems.get(key).items.push(item);
    }
  }
  const batches = chunks([...titleItems.values()], BATCH_SIZE);
  let loaded = 0;
  let fileImagesLoaded = 0;
  let commonsLoaded = 0;
  let failed = 0;

  for (let i = 0; i < batches.length; i++) {
    try {
      loaded += await fetchBatch(batches[i]);
    } catch (error) {
      failed++;
      console.warn(`[Foto Fandom] Gagal memuat batch ${i + 1}/${batches.length}:`, error);
    }
  }

  try {
    fileImagesLoaded = await fetchFandomFileImages(missing.filter(item => !item.img));
    loaded += fileImagesLoaded;
  } catch (error) {
    failed++;
    console.warn('[Foto Fandom] Gagal mencari file gambar item:', error);
  }

  try {
    commonsLoaded = await fetchCommonsImages(missing.filter(item => !item.img && item.commonsFile));
    loaded += commonsLoaded;
  } catch (error) {
    failed++;
    console.warn('[Foto Wikimedia Commons] Gagal memuat gambar referensi:', error);
  }

  let commonsSearchLoaded = 0;
  const searchable = missing.filter(item => !item.img);
  try {
    const result = await fetchCommonsSearchImages(searchable);
    commonsSearchLoaded = result.loaded;
    loaded += result.loaded;
    failed += result.failed;
  } catch (error) {
    failed++;
    console.warn('[Foto Wikimedia Commons] Gagal mencari gambar item:', error);
  }

  missing.forEach(item => { item.imgState = 'done'; });
  return { loaded, fileImagesLoaded, commonsLoaded, commonsSearchLoaded, failed, requested: missing.length };
}
