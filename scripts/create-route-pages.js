
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';

const SITE_URL = 'https://kawasakihassan.github.io/GameStoreKawasaki';

const routes = [
  {
    path: 'games',
    title: 'الألعاب المتاحة | GameStoreKawasaki',
    description:
      'تصفح الألعاب المتاحة في متجر GameStoreKawasaki واختر اللعبة التي تريد شحنها.',
  },
  {
    path: 'bundles',
    title: 'جميع باقات الشحن | GameStoreKawasaki',
    description:
      'تصفح باقات PUBG Mobile وFree Fire المتاحة في متجر GameStoreKawasaki.',
  },
  {
    path: 'games/pubg-mobile',
    title: 'شحن شدات PUBG Mobile UC في اليمن | GameStoreKawasaki',
    description:
      'تصفح باقات شدات PUBG Mobile UC واختر الكمية المناسبة لشحن حسابك.',
  },
  {
    path: 'games/free-fire',
    title: 'شحن جواهر Free Fire في اليمن | GameStoreKawasaki',
    description:
      'تصفح باقات جواهر Free Fire واختر الفئة المناسبة لشحن حسابك.',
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
    `<meta\\s+[^>]*${attribute}=["']${key}["'][^>]*>`,
    'i'
  );

  const replacement = `<meta ${attribute}="${key}" content="${escapedValue}">`;

  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }

  return html.replace('</head>', `  ${replacement}\n</head>`);
}

function setCanonical(html, url) {
  const pattern = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const replacement = `<link rel="canonical" href="${url}">`;

  if (pattern.test(html)) {
    return html.replace(pattern, replacement);
  }

  return html.replace('</head>', `  ${replacement}\n</head>`);
}

const mainHtml = await readFile('dist/index.html', 'utf8');

for (const route of routes) {
  const targetDirectory = `dist/${route.path}`;
  const canonicalUrl = `${SITE_URL}/${route.path}/`;

  await mkdir(targetDirectory, { recursive: true });

  let html = mainHtml;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(route.title)}</title>`
  );

  html = setMeta(html, 'name', 'description', route.description);
  html = setMeta(html, 'property', 'og:title', route.title);
  html = setMeta(html, 'property', 'og:description', route.description);
  html = setMeta(html, 'property', 'og:url', canonicalUrl);
  html = setCanonical(html, canonicalUrl);

  await writeFile(`${targetDirectory}/index.html`, html, 'utf8');

  console.log(`Created SEO page: ${targetDirectory}/index.html`);
}
