import { copyFile } from 'node:fs/promises';
import { studio } from '../content/studio.mjs';
for (const file of [...studio.pages.map(p => p.path), 'robots.txt', 'sitemap.xml']) {
  await copyFile('dist/'+file,file);
}
