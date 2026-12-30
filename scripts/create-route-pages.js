import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist/server/entry-server.js';

const SITE_URL = 'https://kawasakihassan.github.io/GameStoreKawasaki';

const routes = [
  {
    path: 'games',
    title: 'الألعاب المتاحة | GameStoreKawasaki',
    description: 'تصفح ألعاب PUBG Mobile وFree Fire المتاحة للشحن في متجر GameStoreKawasaki، واختر اللعبة المناسبة.',
  },
  {
    path: 'bundles',
    title: 'باقات شحن PUBG وFree Fire والأسعار | GameStoreKawasaki',
    description: 'قارن باقات شدات PUBG Mobile UC وجواهر Free Fire، وشاهد الأسعار بالريال اليمني والدولار واطلب عبر واتساب.',
  },
  {
    path: 'games/pubg-mobile',
    title: 'شحن شدات ببجي موبايل UC في اليمن | GameStoreKawasaki',
    description: 'اشحن شدات ببجي موبايل PUBG Mobile UC في اليمن. تصفح الباقات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
  },
  {
    path: 'games/free-fire',
    title: 'شحن جواهر فري فاير Free Fire في اليمن | GameStoreKawasaki',
    description: 'اشحن جواهر فري فاير Free Fire في اليمن. تصفح الفئات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
  },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function setMeta(html, attribute, key, value) {
  const escapedValue = escapeHtml(value);
  const pattern = new RegExp(
    '<meta\\s+[^>]*' + attribute + '=["\\x27]' + key + '["\\x27][^>]*>',
    'i'
  );
  const replacement = '<meta ' + attribute + '="' + key + '" content="' + escapedValue + '">';

  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace('</head>', '  ' + replacement + '\n</head>');
}

function setCanonical(html, url) {
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const replacement = '<link rel="canonical" href="' + url + '">';

  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace('</head>', '  ' + replacement + '\n</head>');
}

function setRenderedContent(html, pathname) {
  if (!html.includes('<span id="app-html-placeholder"></span>')) {
    throw new Error('Missing prerender placeholder for ' + pathname);
  }
  return html.replace('<span id="app-html-placeholder"></span>', render(pathname));
}

const shellHtml = await readFile('dist/index.html', 'utf8');
const homeHtml = setCanonical(shellHtml, SITE_URL + '/');
await writeFile('dist/index.html', setRenderedContent(homeHtml, '/'), 'utf8');
console.log('Prerendered homepage: dist/index.html');

for (const route of routes) {
  const targetDirectory = 'dist/' + route.path;
  const canonicalUrl = SITE_URL + '/' + route.path + '/';

  await mkdir(targetDirectory, { recursive: true });

  let html = shellHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(route.title) + '</title>');
  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:url', canonicalUrl);
  html = setCanonical(html, canonicalUrl);
  html = setRenderedContent(html, '/' + route.path + '/');

  await writeFile(targetDirectory + '/index.html', html, 'utf8');
  console.log('Created prerendered SEO page: ' + targetDirectory + '/index.html');
}
