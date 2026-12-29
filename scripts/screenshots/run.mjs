#!/usr/bin/env node
// Screenshots of the app for every colour scheme – `pnpm screenshots` (see docs/screenshots.md).
//
// Like the screenshot tool of files-and-folders-mr (apps/screenshot): every scene of
// scenes.json is captured once per colour scheme. Here the real Angular frontend runs
// in Chromium (Playwright) and mock-backend.js answers the Tauri commands from a demo
// file system (demo-fs.mjs) – no Rust build, no window, no OS permissions, and the
// same pictures on macOS, Windows and Linux.
//
//   pnpm screenshots                                all schemes × all scenes → screenshots/
//   pnpm screenshots --theme classic-norton --scene main,actions-menu
//   pnpm screenshots --out docs/screenshots --flat  one scheme, files named <scene>.png
//   pnpm screenshots:docs                           the doc pictures (scenes.json "docs") +
//                                                   an overview of all schemes, compressed with pngquant
//   pnpm screenshots:readme                         one picture per README feature (scenes.json "readme",
//                                                   Norton) → docs/screenshots/readme, compressed
//
// Options: --theme a,b  --scene a,b  --out <dir>  --flat  --platform linux|windows|macos
//          --lang en|de|… (every language of the app)  --width 1280 --height 760  --scale 1|2  --jobs 4
//          --no-build (use the existing dist/)  --headed  --chrome (installed Google Chrome)
//          --list (print schemes and scenes)  --verbose (browser console)  --docs  --readme
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHarness, KEY_DELAY_MS } from './harness.mjs';
import { list, parseArgs, pick, toPlaywrightStrokes } from './lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..', '..');
const DIST = join(ROOT, 'dist', 'files-and-folders-tauri', 'browser');
const SETTLE_MS = 700;

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

const args = (() => {
  try {
    return parseArgs(process.argv.slice(2));
  } catch (err) {
    return fail(err.message);
  }
})();

const config = JSON.parse(readFileSync(join(HERE, 'scenes.json'), 'utf8'));
const allThemes = config.themes;
const allScenes = config.scenes.map((s) => s.name);

if (args.list) {
  console.log(`colour schemes: ${allThemes.join(', ')}`);
  console.log(`scenes:         ${allScenes.join(', ')}`);
  process.exit(0);
}

let themes;
let sceneNames;
try {
  themes = pick(allThemes, list(args.theme), 'colour scheme');
  sceneNames = pick(allScenes, list(args.scene), 'scene');
} catch (err) {
  fail(err.message);
}
const platform = args.platform ?? 'linux';
if (!['linux', 'windows', 'macos'].includes(platform)) fail(`unknown platform "${platform}"`);
const lang = args.lang ?? 'en';
const LANGUAGES = JSON.parse(
  readFileSync(join(ROOT, 'src/app/core/settings/settings-schema.json'), 'utf8'),
)['general.language'].values.filter((l) => l !== 'system');
if (!LANGUAGES.includes(lang)) fail(`unknown language "${lang}"`);
const width = Number(args.width ?? 1280);
const height = Number(args.height ?? 760);
const scale = Number(args.scale ?? 1);
const jobs = Math.max(1, Number(args.jobs ?? 4));
const flat = Boolean(args.flat);
if (flat && themes.length > 1) fail('--flat needs exactly one --theme');
const docs = Boolean(args.docs);
const readme = Boolean(args.readme);
if (docs && readme) fail('--docs and --readme are separate runs');
if ((docs || readme) && (args.theme || args.scene || args.out || flat)) {
  fail(
    `--${docs ? 'docs' : 'readme'} takes its pictures from scenes.json ("${docs ? 'docs' : 'readme'}")`,
  );
}
const outDir = resolve(
  ROOT,
  docs
    ? config.docs.out
    : readme
      ? config.readme.out
      : typeof args.out === 'string'
        ? args.out
        : 'screenshots',
);

// ---- frontend build ------------------------------------------------------------------
if (!args['no-build']) {
  console.log('▸ building the frontend (pnpm build) …');
  const pnpm = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm';
  const res = spawnSync(pnpm, ['build'], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (res.status !== 0) fail('pnpm build failed');
}
if (!existsSync(join(DIST, 'index.html')))
  fail(`no frontend build in ${relative(ROOT, DIST)} – run without --no-build`);

// ---- playwright ------------------------------------------------------------------------
let chromium;
try {
  ({ chromium } = await import('playwright'));
} catch {
  fail('Playwright is missing – run `pnpm install`');
}

// ---- demo data, static server, keymaps: shared with scripts/theme-studio-e2e.mjs ---------
const harness = createHarness(ROOT, { lang });
const { baseUrl, close: closeServer } = await harness.startServer();
const { pressAction } = harness;

// ---- one screenshot ---------------------------------------------------------------------
async function runStep(page, step, plat) {
  if (step.action) await pressAction(page, step.action, plat);
  else if (step.key) await page.keyboard.press(step.key);
  else if (step.type) await page.keyboard.type(step.type, { delay: 30 });
  // a modifier stays held for the shot (057: letters on dialog buttons), e.g. { "hold": "Mod" }
  else if (step.hold) {
    for (const key of toPlaywrightStrokes(`${step.hold}+X`, plat)[0].split('+').slice(0, -1)) {
      await page.keyboard.down(key);
    }
  } else if (step.wait) await page.waitForTimeout(step.wait);
  else if (step.click) await page.click(step.click, step.button ? { button: step.button } : {});
  else if (step.dblclick) await page.dblclick(step.dblclick);
  else if (step.hover)
    await page.hover(step.hover, step.position ? { position: step.position } : {});
  // a measurement for the report (049): evaluates the expression in the page and prints the result
  else if (step.log)
    console.log(`  ${step.log} → ${JSON.stringify(await page.evaluate(step.log))}`);
  else throw new Error(`unknown step ${JSON.stringify(step)}`);
  await page.waitForTimeout(KEY_DELAY_MS);
}

async function capture(browser, theme, scene, target) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    locale: lang === 'en' ? 'en-US' : lang === 'de' ? 'de-DE' : lang,
    timezoneId: 'UTC',
    colorScheme: 'light',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || args.verbose) errors.push(`[${msg.type()}] ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`[pageerror] ${err.message}`));
  const plat = scene.platform ?? platform;
  // a scene may set its own settings (041: date format, columns)
  const cfg = harness.config({
    theme,
    platform: plat,
    settings: scene.settings,
    mock: scene.mock,
  });
  await harness.prepare(page, cfg);
  try {
    await page.goto(baseUrl, { waitUntil: 'load' });
    // ready: both lists rendered with a known name (a scene may name another one)
    await page.waitForFunction(
      (ready) =>
        document.querySelectorAll('guiexpert-table, guiexpert-table-signal').length >= 2 &&
        document.body.innerText.includes(ready),
      scene.ready ?? 'IMG_4711.jpg',
      { timeout: 20000 },
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const prelude = scene.prelude === false ? [] : (config.prelude ?? []);
    for (const step of [...prelude, ...scene.steps]) await runStep(page, step, plat);
    await page.waitForTimeout(SETTLE_MS);
    const file = target ?? join(flat ? outDir : join(outDir, theme), `${scene.name}.png`);
    mkdirSync(dirname(file), { recursive: true });
    await page.screenshot({ path: file });
    return { file, errors };
  } catch (err) {
    // --verbose: what the page showed and said when a scene did not get ready
    if (args.verbose) {
      const text = await page
        .evaluate(() => document.body.innerText.slice(0, 400))
        .catch(() => '(page gone)');
      err.message += `\n    page: ${JSON.stringify(text)}\n    ${errors.slice(0, 8).join('\n    ')}`;
    }
    throw err;
  } finally {
    await context.close();
  }
}

// ---- docs: overview of all schemes, compression ------------------------------------------
/** One picture with a tile per colour scheme (the `main` scene), labelled with its name. */
async function renderOverview(browser, dir, file) {
  const { columns, tileWidth } = config.docs.overview;
  const tileHeight = Math.round((tileWidth * height) / width);
  const tiles = allThemes
    .map((theme) => {
      const data = readFileSync(join(dir, `${theme}.png`)).toString('base64');
      const name = config.themeNames?.[theme] ?? theme;
      return `<figure><img src="data:image/png;base64,${data}" alt=""><figcaption>${name}</figcaption></figure>`;
    })
    .join('');
  const html = `<!doctype html><meta charset="utf-8"><style>
    body { margin: 0; padding: 16px; background: #f4f5f7; font: 600 15px/1.3 system-ui, sans-serif; color: #24292f; }
    main { display: grid; grid-template-columns: repeat(${columns}, ${tileWidth}px); gap: 16px; }
    figure { margin: 0; }
    img { display: block; width: ${tileWidth}px; height: ${tileHeight}px; border-radius: 6px;
          box-shadow: 0 1px 3px rgb(0 0 0 / 0.25); }
    figcaption { padding: 6px 2px 0; text-align: center; }
  </style><main>${tiles}</main>`;
  const page = await browser.newPage({
    viewport: { width: columns * tileWidth + (columns - 1) * 16 + 32, height: 400 },
    deviceScaleFactor: 1,
  });
  try {
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({ path: file, fullPage: true });
  } finally {
    await page.close();
  }
}

/** pngquant if installed (60–70 % smaller, no visible loss); otherwise leave the files. */
function compress(files) {
  const probe = spawnSync('pngquant', ['--version'], { encoding: 'utf8' });
  if (probe.status !== 0) {
    console.log(
      '  ! pngquant not found – pictures stay uncompressed (brew install pngquant / apt install pngquant)',
    );
    return;
  }
  let before = 0;
  let after = 0;
  for (const f of files) {
    before += statSync(f).size;
    spawnSync('pngquant', [
      '--force',
      '--skip-if-larger',
      '--strip',
      '--quality',
      '70-95',
      '--output',
      f,
      f,
    ]);
    after += statSync(f).size;
  }
  const kb = (n) => `${Math.round(n / 1024)} KB`;
  console.log(`  ✓ pngquant: ${kb(before)} → ${kb(after)}`);
}

// ---- run ---------------------------------------------------------------------------------
const launchOptions = { headless: !args.headed };
if (args.chrome) launchOptions.channel = 'chrome';
if (process.env.FNF_SCREENSHOT_CHROMIUM)
  launchOptions.executablePath = process.env.FNF_SCREENSHOT_CHROMIUM;
let browser;
try {
  browser = await chromium.launch(launchOptions);
} catch (err) {
  closeServer();
  fail(
    `${err.message.split('\n')[0]}\n  → install the browser once: pnpm screenshots:install\n` +
      '    (or use your Google Chrome: pnpm screenshots --chrome)',
  );
}

const sceneByName = new Map(config.scenes.map((s) => [s.name, s]));
const scenes = config.scenes.filter((s) => sceneNames.includes(s.name));
let queue = themes.flatMap((theme) => scenes.map((scene) => ({ theme, scene })));
const overviewDir = docs ? mkdtempSync(join(tmpdir(), 'fnf-overview-')) : null;
if (docs) {
  const { images, overview } = config.docs;
  queue = [
    ...images.map((img) => ({
      theme: img.theme,
      scene: sceneByName.get(img.scene),
      file: join(outDir, img.file),
    })),
    ...allThemes.map((theme) => ({
      theme,
      scene: sceneByName.get(overview.scene),
      file: join(overviewDir, `${theme}.png`),
    })),
  ];
  for (const item of queue)
    if (!item.scene) fail(`scenes.json "docs": unknown scene for ${item.file}`);
}
if (readme) {
  const { theme, images } = config.readme;
  queue = images.map((img) => ({
    theme,
    scene: sceneByName.get(img.scene),
    file: join(outDir, img.file),
  }));
  for (const item of queue)
    if (!item.scene) fail(`scenes.json "readme": unknown scene for ${item.file}`);
}
const total = queue.length;
let done = 0;
let failed = 0;
const started = Date.now();
console.log(
  docs || readme
    ? `▸ ${total} screenshots for the ${docs ? 'docs' : 'README'} (${platform}, ${lang}) → ${relative(ROOT, outDir)}`
    : `▸ ${total} screenshots (${themes.length} schemes × ${scenes.length} scenes, ${platform}, ${lang}) → ${relative(ROOT, outDir) || '.'}`,
);

async function worker() {
  for (let item = queue.shift(); item; item = queue.shift()) {
    const { theme, scene } = item;
    try {
      const { file, errors } = await capture(browser, theme, scene, item.file);
      done += 1;
      const shown =
        overviewDir && file.startsWith(overviewDir) ? `(overview) ${theme}` : relative(ROOT, file);
      console.log(`  ✓ [${done}/${total}] ${shown}`);
      for (const line of errors) console.log(`      ${line}`);
    } catch (err) {
      done += 1;
      failed += 1;
      const said = args.verbose ? err.message : err.message.split('\n')[0];
      console.log(`  ✖ [${done}/${total}] ${theme}/${scene.name}: ${said}`);
    }
  }
}
await Promise.all(Array.from({ length: Math.min(jobs, total) }, worker));
if (docs && failed === 0) {
  const file = join(outDir, config.docs.overview.file);
  await renderOverview(browser, overviewDir, file);
  console.log(`  ✓ ${relative(ROOT, file)}`);
  compress([...config.docs.images.map((img) => join(outDir, img.file)), file]);
}
if (readme && failed === 0) compress(config.readme.images.map((img) => join(outDir, img.file)));
if (overviewDir) rmSync(overviewDir, { recursive: true, force: true });
await browser.close();
closeServer();
const secs = ((Date.now() - started) / 1000).toFixed(1);
console.log(`${failed ? '✖' : '✔'} ${total - failed}/${total} screenshots in ${secs} s`);
process.exit(failed ? 1 : 0);
