import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const base = 'https://kawasakihassan.github.io/GameStoreKawasaki';
const pages = [
  { file: 'dist/index.html', canonical: base + '/', title: 'شحن شدات ببجي وجواهر فري فاير في اليمن | GameStoreKawasaki', heading: 'العبها على', products: 0 },
  { file: 'dist/games/index.html', canonical: base + '/games/', title: 'الألعاب المتاحة | GameStoreKawasaki', heading: 'الألعاب المتاحة', products: 0 },
  { file: 'dist/bundles/index.html', canonical: base + '/bundles/', title: 'باقات شحن PUBG وFree Fire والأسعار | GameStoreKawasaki', heading: 'اختيارات اللاعبين', products: 24 },
  { file: 'dist/games/pubg-mobile/index.html', canonical: base + '/games/pubg-mobile/', title: 'شحن شدات ببجي موبايل UC في اليمن | GameStoreKawasaki', heading: 'شحن شدات ببجي موبايل UC', products: 14 },
  { file: 'dist/games/free-fire/index.html', canonical: base + '/games/free-fire/', title: 'شحن جواهر فري فاير Free Fire في اليمن | GameStoreKawasaki', heading: 'شحن جواهر فري فاير', products: 10 },
];

for (const page of pages) {
  const html = await readFile(page.file, 'utf8');
  assert.ok(html.includes('<div id="root">'), page.file + ': missing React root');
  assert.ok(!html.includes('app-html-placeholder'), page.file + ': prerender placeholder was not replaced');
  assert.ok(html.includes(page.heading), page.file + ': expected page content is missing');
  assert.ok(html.includes('<title>' + page.title + '</title>'), page.file + ': title mismatch');
  const canonicalTag = html.match(/<link\b[^>]*rel="canonical"[^>]*>/s);
  assert.ok(canonicalTag && canonicalTag[0].includes(page.canonical), page.file + ': canonical mismatch');
  const productCount = (html.match(/data-product-id=/g) || []).length;
  assert.equal(productCount, page.products, page.file + ': product count mismatch');

  const imageSources = [...html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
  for (const source of imageSources) {
    if (!source.startsWith('/GameStoreKawasaki/')) continue;
    const relativePath = source.slice('/GameStoreKawasaki/'.length);
    await access('dist/' + relativePath);
  }

  console.log('Verified ' + page.file + ' (' + productCount + ' products)');
}
