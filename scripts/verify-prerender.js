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
