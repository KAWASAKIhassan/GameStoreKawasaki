import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const base = 'https://kawasakihassan.github.io/GameStoreKawasaki';
const pages = [
  { file: 'dist/index.html', canonical: base + '/', title: 'شحن شدات ببجي وجواهر فري فاير في اليمن | GameStoreKawasaki', heading: 'شحن شدات ببجي', products: 0, schema: 'store' },
  { file: 'dist/games/index.html', canonical: base + '/games/', title: 'ألعاب الشحن المتاحة | PUBG Mobile وFree Fire | GameStoreKawasaki', heading: 'ألعاب الشحن المتاحة', products: 0, schema: 'breadcrumb' },
  { file: 'dist/bundles/index.html', canonical: base + '/bundles/', title: 'باقات شحن PUBG وFree Fire والأسعار | GameStoreKawasaki', heading: 'باقات PUBG وFree Fire', products: 24, schema: 'breadcrumb' },
  { file: 'dist/games/pubg-mobile/index.html', canonical: base + '/games/pubg-mobile/', title: 'شحن شدات ببجي موبايل UC في اليمن | GameStoreKawasaki', heading: 'شحن شدات ببجي موبايل UC', products: 14, schema: 'breadcrumb' },
  { file: 'dist/games/free-fire/index.html', canonical: base + '/games/free-fire/', title: 'شحن جواهر فري فاير Free Fire في اليمن | GameStoreKawasaki', heading: 'شحن جواهر فري فاير', products: 10, schema: 'breadcrumb' },
];

for (const page of pages) {
  const html = await readFile(page.file, 'utf8');
  assert.ok(html.includes('<div id="root">'), page.file + ': missing React root');
  assert.ok(!html.includes('app-html-placeholder'), page.file + ': prerender placeholder was not replaced');
  assert.ok(html.includes(page.heading), page.file + ': expected page content is missing');
  if (page.file === 'dist/games/index.html') {
    assert.ok(html.includes('games-seo-title'), 'Games route SEO content is missing');
    assert.ok(html.includes('شحن شدات ببجي موبايل'), 'Games route PUBG internal link is missing');
    assert.ok(html.includes('شحن جواهر فري فاير'), 'Games route Free Fire internal link is missing');
  }
  if (page.file === 'dist/index.html') {
    assert.ok(html.includes('GameStoreKawasaki — متجر شحن شدات ببجي وجواهر فري فاير في اليمن'), 'Homepage descriptive SEO heading is missing');
  }

  assert.ok(html.includes('<title>' + page.title + '</title>'), page.file + ': title mismatch');
  const canonicalTag = html.match(/<link\b[^>]*rel="canonical"[^>]*>/s);
  assert.ok(canonicalTag && canonicalTag[0].includes(page.canonical), page.file + ': canonical mismatch');
  assert.ok(/<meta\s+name="description"[^>]*content="[^"]+"/s.test(html), page.file + ': missing meta description');

  const productCount = (html.match(/data-product-id=/g) || []).length;
  assert.equal(productCount, page.products, page.file + ': product count mismatch');

  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(jsonLdBlocks.length, 1, page.file + ': expected exactly one JSON-LD block');
  const structuredData = JSON.parse(jsonLdBlocks[0][1]);

  if (page.schema === 'store') {
    const graph = structuredData['@graph'] || [];
    const types = graph.map((entry) => entry['@type']);
    assert.ok(types.includes('OnlineStore'), page.file + ': missing OnlineStore schema');
    assert.ok(types.includes('WebSite'), page.file + ': missing WebSite schema');
  } else {
    assert.equal(structuredData['@type'], 'BreadcrumbList', page.file + ': missing BreadcrumbList schema');
    assert.ok(structuredData.itemListElement.length >= 2, page.file + ': breadcrumb trail is too short');
  }

  if (page.file.includes('pubg-mobile') || page.file.includes('free-fire')) {
    assert.ok(html.includes('أسئلة شائعة'), page.file + ': game FAQ content missing');
    assert.ok(html.includes('رمز التحقق') && /لا (تدخل|تشارك)/.test(html), page.file + ': account safety guidance missing');
  }
  if (page.file.includes('pubg-mobile')) {
    assert.ok(html.includes('Info') && html.includes('Basic Info') && html.includes('Character ID'), 'PUBG Player ID instructions missing');
    assert.ok(html.includes('pubgmobile.helpshift.com'), 'Official PUBG ID reference missing');
  }
  if (page.file.includes('free-fire')) {
    assert.ok(html.includes('UID') && html.includes('أسفل الاسم'), 'Free Fire UID instructions missing');
    assert.ok(html.includes('ffsuporte.garena.com'), 'Official Garena ID reference missing');
  }

  const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map((match) => match[0]);
  for (const imageTag of imageTags) {
    assert.ok(/\bwidth="\d+"/.test(imageTag), page.file + ': image width is missing');
    assert.ok(/\bheight="\d+"/.test(imageTag), page.file + ': image height is missing');
  }

  const imageSources = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
  for (const source of imageSources) {
    if (!source.startsWith('/GameStoreKawasaki/')) continue;
    const relativePath = source.slice('/GameStoreKawasaki/'.length);
    await access('dist/' + relativePath);
  }

  console.log('Verified ' + page.file + ' (' + productCount + ' products, ' + page.schema + ' schema, ' + imageTags.length + ' sized images)');
}

const expectedUrls = [
  base + '/',
  base + '/games/',
  base + '/bundles/',
  base + '/games/pubg-mobile/',
  base + '/games/free-fire/',
];
const sitemap = await readFile('public/sitemap-updated.xml', 'utf8');
assert.ok(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), 'Sitemap XML declaration must be first');
assert.ok(sitemap.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), 'Sitemap namespace is missing');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.deepEqual(sitemapUrls, expectedUrls, 'Sitemap URLs must match the five canonical routes in order');
assert.equal(new Set(sitemapUrls).size, sitemapUrls.length, 'Sitemap contains duplicate URLs');
assert.equal(await readFile('dist/sitemap-updated.xml', 'utf8'), sitemap, 'Published sitemap differs from source sitemap');

const robots = await readFile('public/robots.txt', 'utf8');
assert.ok(robots.includes('User-agent: *'), 'robots.txt must include the wildcard user agent');
assert.ok(robots.includes('Allow: /'), 'robots.txt must allow crawling');
assert.ok(robots.includes('Sitemap: ' + base + '/sitemap-updated.xml'), 'robots.txt sitemap URL mismatch');
assert.equal(await readFile('dist/robots.txt', 'utf8'), robots, 'Published robots.txt differs from source');

const { products } = await import('../src/data/products.js');
assert.equal(products.length, 24, 'Catalog must contain 24 products');
assert.equal(products.filter((product) => product.gameId === 'pubg-mobile').length, 14, 'PUBG catalog count mismatch');
assert.equal(products.filter((product) => product.gameId === 'free-fire').length, 10, 'Free Fire catalog count mismatch');
assert.equal(new Set(products.map((product) => product.id)).size, products.length, 'Product IDs must be unique');
for (const product of products) {
  assert.ok(Number.isFinite(product.prices.YER) && product.prices.YER > 0, product.id + ': invalid YER price');
  assert.ok(Number.isFinite(product.prices.USD) && product.prices.USD > 0, product.id + ': invalid USD price');
}

const imageChecks = [
  { path: 'public/images/games/pubg-mobile.png', format: 'png' },
  { path: 'public/images/games/free-fire.jpg', format: 'jpg' },
  { path: 'public/images/games/icons/pubg-icon.png', format: 'png' },
  { path: 'public/images/games/icons/free-fire-icon.png', format: 'png' },
  { path: 'public/images/currencies/pubg-uc.png', format: 'png' },
  { path: 'public/images/currencies/free-fire-diamond.webp', format: 'webp' },
];
for (const image of imageChecks) {
  const bytes = await readFile(image.path);
  if (image.format === 'png') {
    assert.ok(bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), image.path + ': PNG signature mismatch');
  } else if (image.format === 'jpg') {
    assert.ok(bytes[0] === 255 && bytes[1] === 216, image.path + ': JPEG signature mismatch');
  } else {
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', image.path + ': WebP RIFF header missing');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', image.path + ': WebP signature missing');
  }
  await access('dist/' + image.path.replace('public/', ''));
}
await assert.rejects(access('dist/images/games/free-fire.png'), 'Old incorrect Free Fire PNG filename should not be published');
await assert.rejects(access('dist/images/currencies/free-fire-diamond.png'), 'Old incorrect currency PNG filename should not be published');

console.log('Verified sitemap, robots.txt, 24 catalog records, and all image file signatures.');

const orderFormSource = await readFile('src/components/OrderForm.jsx', 'utf8');
assert.ok(orderFormSource.includes('order-form__security-note'), 'Order form account safety note is missing');
assert.ok(orderFormSource.includes('pattern="[0-9]+"'), 'Player ID must be validated as numeric');
assert.ok(orderFormSource.includes('aria-describedby="player-id-security-note"'), 'Player ID safety hint is not associated with its input');
const clientEntry = await readFile('src/main.jsx', 'utf8');
assert.ok(clientEntry.includes('hydrateRoot'), 'Client must hydrate the prerendered HTML');
console.log('Verified Player ID form safety and React hydration.');
