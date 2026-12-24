#!/usr/bin/env node
// The live colour editor (design 084) with two real pages – `pnpm studio:e2e --chrome`.
//
// The main window and the studio run as two pages of one browser; mock-backend.js answers
// the commands and passes the messages on like the hub in Rust. Checks what only both
// windows together show, and writes pictures to look at. Not covered: real windows
// (focus, position, closing) – see scripts/theme-studio-app-check.mjs and prompt 087.
//
// Options: --chrome (installed Google Chrome)  --headed  --no-build  --out <dir>
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHarness } from './screenshots/harness.mjs';
import { parseArgs } from './screenshots/lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
const out = resolve(ROOT, typeof args.out === 'string' ? args.out : 'screenshots/theme-studio');
const PLATFORM = 'linux';

if (!args['no-build']) {
  console.log('▸ building the frontend …');
  const res = spawnSync('pnpm', ['build'], {
    cwd: ROOT,
    stdio: ['ignore', 'ignore', 'inherit'],
    shell: process.platform === 'win32',
  });
  if (res.status !== 0) process.exit(1);
}
if (!existsSync(join(ROOT, 'dist/files-and-folders-tauri/browser/index.html'))) {
  console.error('✖ no frontend build – run without --no-build');
  process.exit(1);
}
mkdirSync(out, { recursive: true });

const { chromium } = await import('playwright');
const harness = createHarness(ROOT);
const { baseUrl, close: closeServer } = await harness.startServer();
const browser = await chromium.launch({
  headless: !args.headed,
  ...(args.chrome ? { channel: 'chrome' } : {}),
});

let failed = 0;
function check(ok, what, detail = '') {
  if (!ok) failed += 1;
  console.log(`  ${ok ? '✓' : '✖'} ${what}${ok || detail === '' ? '' : ` – ${detail}`}`);
}
/** Waits until `probe` gives something truthy; its last value. */
async function until(probe, ms = 3000) {
  const end = Date.now() + ms;
  let value = await probe();
  while (!value && Date.now() < end) {
    await new Promise((r) => setTimeout(r, 25));
    value = await probe();
  }
  return value;
}
const token = (page, name) =>
  page.evaluate((n) => document.documentElement.style.getPropertyValue(n).trim(), name);

/** The main window with a scheme, and a way to open the studio like a user does. */
async function session({ theme, language = 'en', studioSize = { width: 380, height: 680 } }) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 760 } });
  const errors = [];
  const watch = (page, name) => {
    page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
    page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
  };
  const main = await context.newPage();
  watch(main, 'main');
  let studio = null;
  let opened;
  const studioReady = new Promise((r) => (opened = r));
  await main.exposeFunction('__fnfOpenStudio', async () => {
    if (studio) return;
    studio = await context.newPage();
    watch(studio, 'studio');
    await studio.setViewportSize(studioSize);
    await studio.exposeFunction('__fnfCloseStudio', () => void studio.close().catch(() => {}));
    await studio.exposeFunction('__fnfFocusMain', () => void main.bringToFront());
    await harness.prepare(
      studio,
      harness.config({ theme, platform: PLATFORM, language, windowLabel: 'theme-studio' }),
    );
    void studio.goto(baseUrl).then(() => opened(studio));
  });
  await harness.prepare(main, harness.config({ theme, platform: PLATFORM, language }));
  await main.goto(baseUrl);
  await main.waitForFunction(() => document.body.innerText.includes('IMG_4711.jpg'), null, {
    timeout: 8000,
  }).catch((err) => {
    throw new Error(`${err.message.split('\n')[0]} ${errors.join(' | ')}`);
  });
  await main.waitForTimeout(300);
  return {
    context,
    main,
    errors,
    async open() {
      await harness.pressAction(main, 'OPEN_THEME_STUDIO', PLATFORM, language);
      const came = await Promise.race([studioReady, main.waitForTimeout(6000)]);
      if (!came) {
        await shot(main, 'failed-open');
        const said = await main.evaluate(() => document.body.innerText.slice(-300));
        throw new Error(`the studio did not open: ${said} ${errors.join(' | ')}`);
      }
      await studio.waitForSelector('app-studio-footer', { timeout: 8000 });
      return studio;
    },
  };
}
const shot = async (page, name) => {
  const file = join(out, `${name}.png`);
  await page.screenshot({ path: file });
  console.log(`  ▣ ${relative(ROOT, file)}`);
};
/** Sets a colour through the list and the text field. */
async function setColour(studio, name, value) {
  await studio.click(`[data-key="${name}"]`);
  const field = studio.locator('app-color-editor input.value');
  await field.fill(value);
  await field.press('Enter');
}

async function scenario(title, run) {
  console.log(`▸ ${title}`);
  try {
    const limit = new Promise((_, no) =>
      setTimeout(() => no(new Error('took longer than 40 s')), 40000).unref(),
    );
    await Promise.race([run(), limit]);
  } catch (err) {
    check(false, 'ran to the end', err.message.split('\n')[0]);
  }
}

await scenario('open, change, save as a copy, discard (Norton)', async () => {
  const s = await session({ theme: 'classic-norton' });
  const studio = await s.open();
  const name = studio.locator('app-studio-header input[type=text]');
  check((await name.inputValue()) === 'Norton (2)', 'the draft is a copy', await name.inputValue());
  const rows = await studio.locator('.token').count();
  check(rows >= 100, 'all colours are listed', `${rows}`);

  const before = await token(s.main, '--color-list-bg');
  await setColour(studio, '--color-list-bg', '#ff0000');
  const start = Date.now();
  const red = await until(async () => (await token(s.main, '--color-list-bg')) === '#ff0000', 500);
  check(red, `the main window follows (${Date.now() - start} ms)`);
  const painted = await s.main.evaluate(
    () => getComputedStyle(document.querySelector('.ge-table')).getPropertyValue('--ge-table-bg'),
  );
  check(painted.trim() === '#ff0000', 'the file list is painted with it', painted);
  await shot(s.main, 'main-norton');

  await s.main.evaluate(() => (window.__fnfFailNextSave = true));
  await studio.click('app-studio-footer [data-id=save]');
  const status = studio.locator('app-studio-footer [role=status]');
  check(
    await until(async () => (await status.textContent()).startsWith('Not saved')),
    'a failed save is reported and the changes stay',
    await status.textContent(),
  );
  check((await studio.locator('[data-id=close]').innerText()).includes('Cancel'), 'still unsaved');

  await studio.click('app-studio-footer [data-id=save]');
  await until(async () => (await status.textContent()).startsWith('Saved'));
  check((await status.textContent()) === 'Saved as “Norton (2)”', 'saved', await status.textContent());
  const file = await s.main.evaluate(() => window.__fnfSavedThemes);
  const saved = file?.themes.find((t) => t.name === 'Norton (2)');
  check(saved?.tokens['--color-list-bg'] === '#ff0000', 'themes.json has the copy');
  check(file?.selection.theme === saved?.id, 'and it is selected');

  await setColour(studio, '--color-list-bg', '#00ff00');
  await until(async () => (await token(s.main, '--color-list-bg')) === '#00ff00');
  await studio.click('[data-id=close]');
  await studio.waitForSelector('[data-id=discard]');
  await shot(studio, 'studio-question');
  await studio.click('[data-id=discard]');
  check(await until(() => studio.isClosed()), 'the window closes after "Discard"');
  check(
    await until(async () => (await token(s.main, '--color-list-bg')) === '#ff0000'),
    'the main window shows the saved scheme again',
    `${await token(s.main, '--color-list-bg')} (was ${before})`,
  );
  check(s.errors.length === 0, 'no errors in the console', s.errors.join(' | '));
  await s.context.close();
});

await scenario('pictures', async () => {
  await Promise.all(
    [
      { theme: 'light', language: 'en', file: 'studio-light-en' },
      { theme: 'dark', language: 'de', file: 'studio-dark-de' },
    ].map(async ({ theme, language, file }) => {
      const s = await session({ theme, language });
      const studio = await s.open();
      await shot(studio, `${file}-empty`);
      await studio.click('[data-key="--color-cursor-bg"]');
      await setColour(studio, '--color-cursor-bg', '#7a2fd0');
      await studio.waitForTimeout(150);
      await shot(studio, file);
      check(s.errors.length === 0, `${file}: no errors in the console`, s.errors.join(' | '));
      await s.context.close();
    }),
  );
});

await browser.close();
closeServer();
console.log(failed ? `✖ ${failed} failed` : '✔ all checks passed');
process.exit(failed ? 1 : 0);
