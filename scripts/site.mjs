#!/usr/bin/env node
// Landing page for krocon.de/products/fnf (prompt 044) – `pnpm site`.
//
// Puts together site/dist/: index.html, i18n.js, favicon.png and img/ with the pictures
// from site/img/ (screenshots/classic-norton and the colour scheme overview). Nothing is built or
// rewritten – the page references img/… and works as it is. Upload the content of
// site/dist/ to the folder /products/fnf of the web space (site/README.md).
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteImages } from './site-lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site', 'dist');
const html = readFileSync(join(ROOT, 'site', 'index.html'), 'utf8');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'img'), { recursive: true });
copyFileSync(join(ROOT, 'site', 'index.html'), join(OUT, 'index.html'));
copyFileSync(join(ROOT, 'site', 'i18n.js'), join(OUT, 'i18n.js'));
copyFileSync(join(ROOT, 'site', 'favicon.png'), join(OUT, 'favicon.png'));
const images = siteImages(html);
for (const name of images) copyFileSync(sourceOf(name), join(OUT, 'img', name));
console.log(`✔ site/dist: index.html, i18n.js, favicon.png, ${images.length} pictures in img/`);

function sourceOf(name) {
  const siteImg = join(ROOT, 'site', 'img', name);
  if (existsSync(siteImg)) return siteImg;
  return name === 'colour-schemes-overview.png'
    ? join(ROOT, 'docs', 'screenshots', name)
    : join(ROOT, 'screenshots', 'classic-norton', name);
}
