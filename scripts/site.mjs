#!/usr/bin/env node
// Landing page for krocon.de/products/fnf (prompt 044) – `pnpm site`.
//
// Puts together site/dist/: index.html, privacy.html, the scripts, favicon.png and img/ with the pictures
// from site/img/ (how they are made: site/README.md). Nothing is built or rewritten – the page
// references img/… and works as it is. Upload the content of site/dist/ to the folder
// /products/fnf of the web space.
import { copyFileSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteImages, siteScripts } from './site-lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'site', 'dist');
const html = readFileSync(join(ROOT, 'site', 'index.html'), 'utf8');

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'img'), { recursive: true });
copyFileSync(join(ROOT, 'site', 'index.html'), join(OUT, 'index.html'));
copyFileSync(join(ROOT, 'site', 'privacy.html'), join(OUT, 'privacy.html'));
const scripts = siteScripts(html);
for (const name of scripts) copyFileSync(join(ROOT, 'site', name), join(OUT, name));
copyFileSync(join(ROOT, 'site', 'favicon.png'), join(OUT, 'favicon.png'));
const images = siteImages(html);
for (const name of images) copyFileSync(join(ROOT, 'site', 'img', name), join(OUT, 'img', name));
console.log(
  `✔ site/dist: index.html, privacy.html, ${scripts.join(', ')}, favicon.png, ${images.length} pictures in img/`,
);
