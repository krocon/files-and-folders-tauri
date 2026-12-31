// README and landing page (prompt 044): every picture exists, anchors resolve, the page
// stays self-contained (only local scripts, zero unsafe DOM sinks, nothing loaded from elsewhere) – node --test.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';
import { IMG_BASE, anchorOf, imgSources, markdownImages, siteImages, siteScripts } from './site-lib.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');
const readme = read('README.md');
const html = read('site/index.html');
const scenes = JSON.parse(read('scripts/screenshots/scenes.json'));
const readmePictures = scenes.readme.images.map((i) => i.file);

test('helpers', () => {
  assert.deepEqual(imgSources('<img alt="x" src="img/a.png"> <img src="b.png" width="1">'), ['img/a.png', 'b.png']);
  assert.deepEqual(siteImages('<img src="img/a.png"><img src="img/a.png"><img src="favicon.png">'), ['a.png']);
  assert.deepEqual(markdownImages('![a b](docs/x.png)\n<img src="y.png">'), ['docs/x.png', 'y.png']);
  assert.deepEqual(markdownImages('![pattern [C].[E] here](m.png)'), ['m.png']);
  assert.equal(anchorOf('FTP, FTPS and SFTP servers'), 'ftp-ftps-and-sftp-servers');
  assert.equal(anchorOf('Two panels, tabs everywhere'), 'two-panels-tabs-everywhere');
});

test('README: every picture exists', () => {
  for (const src of markdownImages(readme).filter((s) => !s.startsWith('http'))) {
    assert.ok(existsSync(join(ROOT, src)), src);
  }
});

test('README: every README picture of scenes.json is shown', () => {
  const used = markdownImages(readme);
  for (const file of readmePictures) {
    assert.ok(used.includes(`docs/screenshots/readme/${file}`), file);
  }
});

test('README: the feature list links to headings that exist', () => {
  const anchors = new Set([...readme.matchAll(/^#{2,3} (.+)$/gm)].map((m) => anchorOf(m[1])));
  const list = readme.split('## Main features')[1].split('\n## ')[0];
  const links = [...list.matchAll(/\]\(#([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(links.length >= 12 && links.length <= 24, `${links.length} features`);
  for (const a of links) assert.ok(anchors.has(a), a);
});

test('site: every picture comes from img/ and exists in the repository', () => {
  for (const src of imgSources(html)) {
    assert.ok(src === 'favicon.png' || src.startsWith(IMG_BASE), src);
  }
  assert.ok(existsSync(join(ROOT, 'site/favicon.png')), 'favicon.png in site');
  for (const name of siteImages(html)) {
    assert.ok(existsSync(join(ROOT, 'site/img', name)), `${name} in site/img`);
  }
  // …and nothing is left behind that the page no longer shows
  const files = readdirSync(join(ROOT, 'site/img')).filter((name) => /\.(png|webp)$/.test(name));
  assert.deepEqual(files.sort(), siteImages(html).sort());
});

test('site: static, nothing from elsewhere, every picture with alt and size', () => {
  const scripts = [...html.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>|<script\b[^>]*>/gi)].map((m) => m[0]);
  const names = ['i18n.js', 'themes.js', 'page.js'];
  assert.deepEqual(
    scripts,
    names.map((name) => `<script src="${name}" defer></script>`),
  );
  assert.deepEqual(siteScripts(html), names);
  for (const name of names) {
    const source = read(`site/${name}`);
    assert.doesNotMatch(source, /\b(?:innerHTML|outerHTML|insertAdjacentHTML|document\.write)\b/, name);
    assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|sendBeacon|WebSocket|eval)\s*\(/, name);
  }
  assert.doesNotMatch(html, /<link\b[^>]*rel="stylesheet"/i);
  assert.doesNotMatch(html, /@import|url\(\s*['"]?https?:/i);
  for (const src of imgSources(html)) assert.ok(!/^https?:/.test(src), src);
  for (const tag of html.match(/<img\b[^>]*>/g)) {
    assert.match(tag, /\balt="/, tag);
    assert.match(tag, /\bwidth="\d+"/, tag);
    assert.match(tag, /\bheight="\d+"/, tag);
  }
  assert.match(html, /<html lang="en">/);
  assert.match(html, new RegExp(`IMG_BASE: ${IMG_BASE}`));
});

test('site: the colours in themes.js are those of the app', () => {
  const window = {};
  vm.runInNewContext(read('site/themes.js'), { window });
  const { names, list } = window.FNF_THEMES;
  const ids = JSON.parse(read('scripts/screenshots/scenes.json')).themes?.map((t) => t.id ?? t) ?? [];
  for (const id of ids) assert.ok(list.some(([known]) => known === id), id);
  assert.equal(list.length, 27, 'the page says twenty-seven');
  for (const [id, name, colours] of list) {
    assert.ok(name, id);
    assert.equal(colours.split(' ').length, names.split(' ').length, id);
  }
  // the schemes the page shows on its own exist
  const shown = /for \(const id of \[([^\]]+)\]\)/.exec(read('site/page.js'))[1].match(/[a-z0-9-]+/g);
  for (const id of shown) assert.ok(list.some(([known]) => known === id), id);
});

test('site: in-page links point to existing ids', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(id), id);
});

test('site: 6-language i18n covers all keys, resolution order, and live switching', () => {
  const i18nSource = read('site/i18n.js');
  const expectedLangs = ['en', 'de', 'fr', 'es', 'pl', 'ru'];

  function mount({ url = 'https://krocon.de/products/fnf/', storedLang = null, languages = ['en-US'] } = {}) {
    const dom = new JSDOM(html, { url, runScripts: 'outside-only' });
    const { window } = dom;
    if (storedLang !== null) window.localStorage.setItem('fnf-site-lang', storedLang);
    Object.defineProperty(window.navigator, 'languages', { value: languages, configurable: true });
    Object.defineProperty(window.navigator, 'language', { value: languages[0] ?? 'en', configurable: true });
    vm.runInContext(i18nSource, dom.getInternalVMContext());
    return dom;
  }

  // Capture static English HTML before executing i18n.js so drift against TRANSLATIONS.en is caught.
  const staticDoc = new JSDOM(html, { url: 'https://krocon.de/products/fnf/' }).window.document;
  const domKeys = new Set(['meta.title', 'meta.description', 'meta.ogDescription']);
  const staticTexts = new Map();
  const staticAlts = new Map();
  const staticArias = new Map();
  for (const el of staticDoc.querySelectorAll('[data-i18n]')) {
    const key = el.getAttribute('data-i18n');
    domKeys.add(key);
    staticTexts.set(key, el.textContent);
  }
  for (const el of staticDoc.querySelectorAll('[data-i18n-aria]')) {
    const key = el.getAttribute('data-i18n-aria');
    domKeys.add(key);
    staticArias.set(key, el.getAttribute('aria-label'));
  }
  for (const el of staticDoc.querySelectorAll('[data-i18n-alt]')) {
    const key = el.getAttribute('data-i18n-alt');
    domKeys.add(key);
    staticAlts.set(key, el.getAttribute('alt'));
  }

  // Inspect catalog completeness directly (zero missing or stale keys across all 6 languages).
  const probeDom = new JSDOM(html, { url: 'https://krocon.de/products/fnf/', runScripts: 'outside-only' });
  const exported = vm.runInContext(
    i18nSource.replace(/\}\)\(\);\s*$/, 'return { TRANSLATIONS, SUPPORTED }; })()'),
    probeDom.getInternalVMContext(),
  );
  assert.deepEqual([...exported.SUPPORTED], expectedLangs);
  assert.deepEqual(Object.keys(exported.TRANSLATIONS), expectedLangs);

  const enKeys = Object.keys(exported.TRANSLATIONS.en).sort();
  assert.deepEqual(enKeys, [...domKeys].sort(), 'English catalog matches DOM i18n keys');
  for (const lang of expectedLangs) {
    assert.deepEqual(Object.keys(exported.TRANSLATIONS[lang]).sort(), enKeys, `key parity for ${lang}`);
    for (const key of enKeys) {
      const val = exported.TRANSLATIONS[lang][key];
      assert.ok(
        (typeof val === 'string' && val.trim().length > 0) || (Array.isArray(val) && val.length > 0),
        `non-empty value for ${lang}.${key}`,
      );
    }
  }

  // Verify accessible switcher markup and static English matches en catalog verbatim.
  const enDom = mount({ url: 'https://krocon.de/products/fnf/?lang=en' });
  const enDoc = enDom.window.document;
  const select = enDoc.getElementById('site-lang-select');
  assert.ok(select, '#site-lang-select exists');
  assert.ok(enDoc.querySelector('label.sr-only[for="site-lang-select"]'), 'sr-only label exists');
  assert.deepEqual(
    [...select.options].map((o) => [o.value, o.getAttribute('lang'), o.textContent]),
    [
      ['en', 'en', 'English'],
      ['de', 'de', 'Deutsch'],
      ['fr', 'fr', 'Français'],
      ['es', 'es', 'Español'],
      ['pl', 'pl', 'Polski'],
      ['ru', 'ru', 'Русский'],
    ],
  );
  assert.equal(enDoc.title, staticDoc.title, 'static <title> matches en');
  assert.equal(
    enDoc.querySelector('meta[name="description"]').getAttribute('content'),
    staticDoc.querySelector('meta[name="description"]').getAttribute('content'),
    'static meta description matches en',
  );
  assert.equal(
    enDoc.querySelector('meta[property="og:description"]').getAttribute('content'),
    staticDoc.querySelector('meta[property="og:description"]').getAttribute('content'),
    'static og:description matches en',
  );
  for (const [key, expectedText] of staticTexts) {
    assert.equal(enDoc.querySelector(`[data-i18n="${key}"]`).textContent, expectedText, `static text for ${key}`);
  }
  for (const [key, expectedAria] of staticArias) {
    assert.equal(
      enDoc.querySelector(`[data-i18n-aria="${key}"]`).getAttribute('aria-label'),
      expectedAria,
      `static aria-label for ${key}`,
    );
  }
  for (const [key, expectedAlt] of staticAlts) {
    assert.equal(
      enDoc.querySelector(`[data-i18n-alt="${key}"]`).getAttribute('alt'),
      expectedAlt,
      `static alt for ${key}`,
    );
  }

  // Render all 6 languages via ?lang= and verify metadata, visible headings, rich links, and alt text.
  const seenTitles = new Set();
  const seenIntros = new Set();
  const seenAlts = new Set();
  for (const lang of expectedLangs) {
    const dom = mount({ url: `https://krocon.de/products/fnf/?lang=${lang}` });
    const d = dom.window.document;
    assert.equal(d.documentElement.lang, lang);
    assert.equal(d.getElementById('site-lang-select').value, lang);
    assert.ok(d.title.length > 10, `${lang} title`);
    assert.ok(d.querySelector('meta[name="description"]').getAttribute('content').length > 20, `${lang} meta desc`);
    assert.ok(d.querySelector('meta[property="og:description"]').getAttribute('content').length > 20, `${lang} og desc`);
    assert.equal(
      d.querySelector('[data-i18n="hero.note"] a')?.getAttribute('href'),
      'https://github.com/krocon/files-and-folders-tauri/releases',
      `${lang} hero note link`,
    );
    assert.equal(d.querySelectorAll('[data-i18n="faq.a2"] a').length, 2, `${lang} faq.a2 links`);
    assert.equal(d.querySelectorAll('[data-i18n="f.safe.keysWin"] kbd').length, 2, `${lang} f.safe.keysWin kbd`);
    seenTitles.add(d.title);
    seenIntros.add(d.getElementById('intro-title').textContent);
    seenAlts.add(d.querySelector('img[data-i18n-alt="hero.imgAlt"]').getAttribute('alt'));
  }
  assert.equal(seenTitles.size, 6, 'all 6 languages have distinct <title>');
  assert.equal(seenIntros.size, 6, 'all 6 languages have distinct intro heading');
  assert.equal(seenAlts.size, 6, 'all 6 languages have distinct hero image alt');

  // Verify resolution precedence: ?lang= > localStorage > navigator.languages > fallback en.
  assert.equal(
    mount({ url: 'https://krocon.de/products/fnf/?lang=pl', storedLang: 'de', languages: ['fr-FR'] }).window.document
      .documentElement.lang,
    'pl',
  );
  assert.equal(
    mount({ url: 'https://krocon.de/products/fnf/?lang=xx', storedLang: 'es', languages: ['de-DE'] }).window.document
      .documentElement.lang,
    'es',
  );
  assert.equal(
    mount({ url: 'https://krocon.de/products/fnf/', languages: ['ja-JP', 'ru-RU'] }).window.document.documentElement
      .lang,
    'ru',
  );
  assert.equal(
    mount({ url: 'https://krocon.de/products/fnf/', languages: ['ja-JP'] }).window.document.documentElement.lang,
    'en',
  );

  // Verify live switching via <select> persists to localStorage and preserves URL hash.
  const liveDom = mount({ url: 'https://krocon.de/products/fnf/#platforms', languages: ['en-US'] });
  const liveSelect = liveDom.window.document.getElementById('site-lang-select');
  liveSelect.value = 'fr';
  liveSelect.dispatchEvent(new liveDom.window.Event('change', { bubbles: true }));
  assert.equal(liveDom.window.document.documentElement.lang, 'fr');
  assert.equal(liveDom.window.localStorage.getItem('fnf-site-lang'), 'fr');
  assert.equal(liveDom.window.location.search, '?lang=fr');
  assert.equal(liveDom.window.location.hash, '#platforms');
  assert.equal(liveDom.window.document.getElementById('faq-title').textContent, 'Questions');
  assert.equal(liveDom.window.document.querySelector('[data-i18n="hero.ctaReleases"]').textContent, 'Télécharger pour macOS, Windows, Linux');
});

test('privacy page: linked, at the address of the winget manifest, static, nothing from elsewhere', () => {
  const page = read('site/privacy.html');
  assert.match(html, /href="privacy\.html"/);
  assert.match(page, /<link rel="canonical" href="https:\/\/krocon\.de\/products\/fnf\/privacy\.html">/);
  assert.doesNotMatch(page, /<script|<iframe|@import|url\(/i);
  assert.deepEqual(imgSources(page), ['favicon.png']);
});
