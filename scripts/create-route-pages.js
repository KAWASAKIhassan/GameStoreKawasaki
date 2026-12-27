
import { copyFile, mkdir } from 'node:fs/promises';

const routes = [
  'games',
  'bundles',
  'games/pubg-mobile',
  'games/free-fire',
];

for (const route of routes) {
  const targetDirectory = `dist/${route}`;

  await mkdir(targetDirectory, { recursive: true });
  await copyFile('dist/index.html', `${targetDirectory}/index.html`);

  console.log(`Created: ${targetDirectory}/index.html`);
}
