import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist/server/entry-server.js';

const SITE_URL = 'https://kawasakihassan.github.io/GameStoreKawasaki';

const routes = [
  {
    path: 'games',
    title: 'ألعاب الشحن المتاحة | PUBG Mobile وFree Fire | GameStoreKawasaki',
    description: 'اختر PUBG Mobile لشحن شدات UC أو Free Fire لشحن الجواهر. تصفح صفحات الألعاب والباقات والأسعار بالريال اليمني والدولار.',
    breadcrumbs: [{ name: 'الرئيسية', item: SITE_URL + '/' }, { name: 'الألعاب' }],
  },
  {
    path: 'bundles',
    title: 'باقات شحن PUBG وFree Fire والأسعار | GameStoreKawasaki',
    description: 'قارن 24 خياراً لشحن شدات PUBG Mobile UC وجواهر Free Fire. الأسعار بالريال اليمني والدولار، وإرسال الطلب عبر WhatsApp.',
    breadcrumbs: [{ name: 'الرئيسية', item: SITE_URL + '/' }, { name: 'الباقات' }],
  },
  {
    path: 'games/pubg-mobile',
    title: 'شحن شدات ببجي موبايل UC في اليمن | GameStoreKawasaki',
    description: 'اشحن شدات ببجي موبايل PUBG Mobile UC في اليمن. تصفح الباقات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
    breadcrumbs: [{ name: 'الرئيسية', item: SITE_URL + '/' }, { name: 'الألعاب', item: SITE_URL + '/games/' }, { name: 'ببجي موبايل' }],
  },
  {
    path: 'games/free-fire',
    title: 'شحن جواهر فري فاير Free Fire في اليمن | GameStoreKawasaki',
    description: 'اشحن جواهر فري فاير Free Fire في اليمن. تصفح الفئات والأسعار بالريال اليمني والدولار، وأرسل طلبك عبر واتساب.',
    breadcrumbs: [{ name: 'الرئيسية', item: SITE_URL + '/' }, { name: 'الألعاب', item: SITE_URL + '/games/' }, { name: 'فري فاير' }],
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

function injectJsonLd(html, data) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const script = '<script type="application/ld+json">' + json + '</script>';
  return html.replace('</head>', '  ' + script + '\n</head>');
}

function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.item ? { item: item.item } : {}),
    })),
  };
}

function setRenderedContent(html, pathname) {
  const placeholder = '<span id="app-html-placeholder"></span>';
  if (!html.includes(placeholder)) {
    throw new Error('Missing prerender placeholder for ' + pathname);
  }
  return html.replace(placeholder, render(pathname));
}

const shellHtml = await readFile('dist/index.html', 'utf8');
let homeHtml = setCanonical(shellHtml, SITE_URL + '/');
homeHtml = setMeta(homeHtml, 'name', 'twitter:title', 'شحن شدات ببجي وجواهر فري فاير في اليمن | GameStoreKawasaki');
homeHtml = setMeta(homeHtml, 'name', 'twitter:description', 'متجر شحن في اليمن لشدات PUBG Mobile UC وجواهر Free Fire. قارن الباقات والأسعار بالريال اليمني والدولار، وجهّز طلبك عبر WhatsApp.');

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'OnlineStore',
      '@id': SITE_URL + '/#store',
      name: 'GameStoreKawasaki',
      url: SITE_URL + '/',
      description: 'متجر إلكتروني لعرض باقات شحن PUBG Mobile UC وجواهر Free Fire، مع عرض الأسعار بالريال اليمني والدولار واستقبال الطلبات عبر WhatsApp.',
      logo: {
        '@type': 'ImageObject',
        url: SITE_URL + '/kawasaki-mark.svg',
        width: 512,
        height: 512,
      },
      telephone: '+967776826653',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+967776826653',
        contactType: 'customer support',
        availableLanguage: 'Arabic',
      },
    },
    {
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      url: SITE_URL + '/',
      name: 'GameStoreKawasaki',
      inLanguage: 'ar-YE',
      publisher: { '@id': SITE_URL + '/#store' },
    },
  ],
};

homeHtml = injectJsonLd(homeHtml, homeStructuredData);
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
  html = setMeta(html, 'name', 'twitter:title', route.title);
  html = setMeta(html, 'name', 'twitter:description', route.description);
  html = setCanonical(html, canonicalUrl);
  html = injectJsonLd(html, breadcrumbSchema(route.breadcrumbs));
  html = setRenderedContent(html, '/' + route.path + '/');

  await writeFile(targetDirectory + '/index.html', html, 'utf8');
  console.log('Created prerendered SEO page: ' + targetDirectory + '/index.html');
}
