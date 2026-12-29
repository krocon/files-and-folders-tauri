#!/usr/bin/env node
// The live colour editor (design 084) with two real pages – `pnpm studio:e2e --chrome`.
//
// The main window and the studio run as two pages of one browser; mock-backend.js answers
// the commands and passes the messages on like the hub in Rust. Checks what only both
// windows together show, and writes pictures to look at. Not covered: real windows
// (focus, position, closing) – see scripts/theme-studio-app-check.mjs and prompt 087.
//
// --readme writes only the picture of the README (docs/screenshots/readme/live-colour-editor.png);
// with --site twice as sharp and without the grey ground, to screenshots/site-2x/ (site/README.md).
//
// Options: --only <start of a scenario's title>  --chrome (installed Google Chrome)  --headed  --no-build  --out <dir>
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

/** What a colour of the scheme looks like, links resolved. */
const colourOf = (page, name) =>
  page.evaluate((n) => {
    const probe = document.body.appendChild(document.createElement('i'));
    probe.style.color = `var(${n})`;
    const { color } = getComputedStyle(probe);
    probe.remove();
    return color;
  }, name);

/** The main window with a scheme, and a way to open the studio like a user does. */
async function session({ theme, language = 'en', studioSize = { width: 380, height: 760 } }) {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 760 },
    ...(args.site ? { deviceScaleFactor: 2 } : {}),
  });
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
    // the grip; Rust would keep it on the screen (here: 1000 px high)
    await studio.exposeFunction('__fnfSetHeight', (height) =>
      studio.setViewportSize({
        width: studioSize.width,
        height: Math.max(520, Math.min(1000, height)),
      }),
    );
    await studio.exposeFunction('__fnfFocusMain', () => void main.bringToFront());
    await harness.prepare(
      studio,
      harness.config({ theme, platform: PLATFORM, language, windowLabel: 'theme-studio' }),
    );
    void studio.goto(baseUrl).then(() => opened(studio));
  });
  await harness.prepare(main, harness.config({ theme, platform: PLATFORM, language }));
  await main.goto(baseUrl);
  await main
    .waitForFunction(() => document.body.innerText.includes('IMG_4711.jpg'), null, {
      timeout: 8000,
    })
    .catch((err) => {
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
  const field = studio.locator('app-color-editor input.hex');
  await field.fill(value);
  await field.press('Enter');
}

async function scenario(title, run) {
  if (typeof args.only === 'string' && !title.startsWith(args.only)) return;
  console.log(`▸ ${title}`);
  try {
    const limit = new Promise((_, no) =>
      setTimeout(() => no(new Error('took longer than 60 s')), 60000).unref(),
    );
    await Promise.race([run(), limit]);
  } catch (err) {
    check(false, 'ran to the end', err.message.split('\n')[0]);
  }
}

/** Both windows in one picture: the app, the studio over its right edge with a drawn title bar. */
async function readmePicture() {
  const folder = args.site ? 'screenshots/site-2x' : 'docs/screenshots/readme';
  const target = join(ROOT, folder, 'live-colour-editor.png');
  const s = await session({ theme: 'classic-norton', studioSize: { width: 380, height: 640 } });
  const { main } = s;
  const studio = await s.open();
  await studio.click('[data-id=pointer]');
  await main.waitForSelector('app-pick-overlay');
  const at = await main.evaluate(() => {
    const names = [...document.querySelectorAll('#fnf-pane-left .fnf-name')];
    const r = names
      .find(
        (e) =>
          e.textContent.includes('.') &&
          !e.closest('.fnf-cursor, .fnf-hidden') &&
          e.textContent.trim() !== '..',
      )
      .getBoundingClientRect();
    return { x: r.left + 60, y: r.top + r.height / 2 };
  });
  await main.mouse.move(at.x, at.y);
  await main.waitForTimeout(120);
  await main.mouse.click(at.x, at.y);
  await studio.waitForSelector('app-picked-list');
  await main.click('app-pick-overlay [data-token="--color-list-bg"]');
  await studio.waitForTimeout(250);
  const data = async (page) =>
    `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;
  const [app, editor] = [await data(main), await data(studio)];
  const sheet = await s.context.newPage();
  await sheet.setViewportSize({ width: 1440, height: 800 });
  await sheet.setContent(`<style>
    body { margin: 0; width: 1440px; height: 800px; position: relative; background: ${args.site ? 'none' : '#d9dee6'}; font: 13px system-ui; }
    .app { position: absolute; left: 20px; top: 20px; width: 1280px; border-radius: 8px; box-shadow: ${args.site ? 'none' : '0 6px 24px #0005'}; }
    .win { position: absolute; right: 20px; top: 84px; width: 380px; border-radius: 10px; overflow: hidden; box-shadow: 0 14px 44px #000a, 0 0 0 1px #0006; }
    .bar { height: 30px; line-height: 30px; text-align: center; background: #e9ebef; color: #333; position: relative; }
    .bar i { position: absolute; top: 9px; width: 12px; height: 12px; border-radius: 50%; }
    img { display: block; width: 100%; }
  </style><img class="app" src="${app}"><div class="win"><div class="bar"><i style="left:10px;background:#ff5f57"></i><i style="left:30px;background:#c9ccd1"></i><i style="left:50px;background:#28c840"></i>Edit colours live</div><img src="${editor}"></div>`);
  await sheet.screenshot({ path: target, omitBackground: !!args.site });
  await s.context.close();
  if (args.site) return;
  const packed = spawnSync('pngquant', [
    '--force',
    '--skip-if-larger',
    '--strip',
    '--quality',
    '70-95',
    '--output',
    target,
    target,
  ]);
  console.log(
    `▣ ${relative(ROOT, target)}${packed.error ? ' (pngquant not found: not compressed)' : ''}`,
  );
}
if (args.readme) {
  await readmePicture();
  await browser.close();
  closeServer();
  process.exit(0);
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
  const painted = await s.main.evaluate(() =>
    getComputedStyle(document.querySelector('.ge-table')).getPropertyValue('--ge-table-bg'),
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
  check(
    (await status.textContent()) === 'Saved as “Norton (2)”',
    'saved',
    await status.textContent(),
  );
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

// ---- pointer (085) ----
/** Middle of an element (`text`: of its text), in the main window. */
const spot = (page, selector, { text, side, edge } = {}) =>
  page.evaluate(
    ({ selector, text, side, edge }) => {
      const root = side ? document.querySelector(`#fnf-pane-${side}`) : document;
      const el = [...root.querySelectorAll(selector)].find(
        (e) => (!text || e.textContent.trim() === text) && e.getBoundingClientRect().width > 0,
      );
      if (!el) return null;
      const node = text && [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      let r = el.getBoundingClientRect();
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        r = range.getBoundingClientRect();
      }
      if (edge === 'bottom') return { x: r.left + r.width / 2, y: r.bottom - 0.5 };
      if (edge === 'left') return { x: r.left + 3, y: r.top + r.height / 2 };
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    },
    { selector, text, side, edge },
  );
const calloutTokens = (page) =>
  page.$$eval('app-pick-overlay .callout [data-index]', (rows) => rows.map((r) => r.dataset.token));
/** Moves the mouse there and compares the first colours of the callout. */
async function expectAt(page, what, at, wanted) {
  if (!at) return check(false, what, 'nothing there to point at');
  await page.mouse.move(at.x + 1, at.y);
  await page.mouse.move(at.x, at.y);
  let got = [];
  const ok = await until(async () => {
    got = await calloutTokens(page);
    return wanted.every((w) => got.includes(w)) && got[0] === wanted[0];
  }, 1200);
  check(ok, `${what}: ${wanted.map((w) => w.replace('--color-', '')).join(', ')}`, got.join(', '));
}

await scenario('pointer: every area names its colours (Norton)', async () => {
  const s = await session({ theme: 'classic-norton' });
  const { main } = s;
  const act = (id) => harness.pressAction(main, id, PLATFORM);
  await act('SELECT_RIGHT_PANEL');
  await act('TOGGLE_MARK_AND_ADVANCE');
  await act('TOGGLE_MARK_AND_ADVANCE');
  await main.keyboard.press('ArrowDown');
  const studio = await s.open();
  const pointer = async (id = 'pointer') => {
    await studio.click(`[data-id="${id}"]`);
    if (id === 'pointer') await main.waitForSelector('app-pick-overlay');
  };
  await pointer();
  const c = (...names) => names.map((n) => `--color-${n}`);
  const list = await main.evaluate(() => {
    const row = (side, pick) =>
      [...document.querySelectorAll(`#fnf-pane-${side} .fnf-name`)].find(pick)?.textContent.trim();
    const free = (e) => !e.closest('.fnf-cursor, .fnf-marked') && !e.closest('.fnf-hidden');
    return {
      left: row('left', (e) => free(e) && e.textContent.trim() !== '..'),
      right: row('right', (e) => free(e) && e.textContent.trim() !== '..'),
      cursor: row('right', (e) => e.closest('.fnf-cursor')),
      marked: row('right', (e) => e.closest('.fnf-marked') && !e.closest('.fnf-cursor')),
    };
  });
  const name = (side, text) => spot(main, '.fnf-name', { side, text });
  await expectAt(main, 'list', await name('left', list.left), c('list-text', 'list-bg'));
  await expectAt(
    main,
    'active list',
    await name('right', list.right),
    c('active-list-text', 'active-list-bg'),
  );
  await expectAt(main, 'cursor', await name('right', list.cursor), c('cursor-text', 'cursor-bg'));
  await expectAt(
    main,
    'marked',
    await name('right', list.marked),
    c('active-marked', 'active-marked-bg'),
  );
  await expectAt(
    main,
    'column header',
    await spot(main, '.ge-table-label', { side: 'left' }),
    c('list-header-bg', 'list-header-text'),
  );
  const tab = await spot(main, 'app-tab-bar.fnf-active-panel .tab.selected');
  await expectAt(
    main,
    'selected tab, active panel',
    tab,
    c('active-panel-tab-text', 'active-panel-tab-bg', 'active-panel-accent'),
  );
  await expectAt(
    main,
    'tab',
    await spot(main, 'app-tab-bar:not(.fnf-active-panel) .tab:not(.selected)'),
    c('tab-text', 'header-bg'),
  );
  await expectAt(main, 'path', await spot(main, '.crumb.current'), c('header-text', 'header-bg'));
  await expectAt(
    main,
    'status line',
    await spot(main, 'footer.status span'),
    c('footer-text', 'footer-bg'),
  );
  await expectAt(
    main,
    'function button',
    await spot(main, '.fbtn', { edge: 'left' }),
    c('footer-button-bg'),
  );
  await expectAt(main, 'keycap', await spot(main, 'kbd.badge'), c('shortcut-text', 'shortcut-bg'));
  await shot(main, 'pointer-status');

  // keep the tab, change it, look
  await main.mouse.move(tab.x, tab.y);
  await main.waitForTimeout(80);
  await main.mouse.click(tab.x, tab.y);
  await studio.waitForSelector('app-picked-list');
  const heading = () => studio.locator('app-color-editor h2').innerText();
  check(
    await until(async () => (await heading()) === 'Selected tab text'),
    'a click opens the colour in the studio',
    await heading(),
  );
  await main.click('app-pick-overlay [data-token="--color-active-panel-tab-bg"]');
  check(
    await until(async () => (await heading()) === 'Selected tab background'),
    'another row, another colour',
    await heading(),
  );
  await shot(main, 'pointer-tab');
  await shot(studio, 'studio-spot');
  const field = studio.locator('app-color-editor input.hex');
  await field.fill('#aa0000');
  await field.press('Enter');
  const value = main.locator('app-pick-overlay [data-token="--color-active-panel-tab-bg"] .value');
  check(
    await until(async () => (await value.innerText()) === '#aa0000'),
    'the kept callout follows the draft',
  );
  const url = await main.evaluate(() => document.querySelector('.crumb.current').textContent);
  await main.mouse.dblclick((await name('left', list.left)).x, (await name('left', list.left)).y);
  await main.keyboard.press('F8');
  check(
    (await main.evaluate(() => document.querySelector('.crumb.current').textContent)) === url &&
      (await main.locator('app-modal').count()) === 0,
    'the app gets neither clicks nor keys',
  );

  // what a look costs
  const ms = await main.evaluate(async () => {
    const own = document.querySelector('app-pick-overlay');
    const all = [];
    for (let i = 0; i < 200; i++) {
      const at = { clientX: (i * 137) % innerWidth, clientY: (i * 89) % innerHeight };
      window.dispatchEvent(new PointerEvent('pointermove', at));
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
      all.push(Number(own.dataset.probeMs));
    }
    return all.sort((a, b) => a - b);
  });
  check(
    ms[189] <= 8,
    `a look takes ${ms[100]} ms (median), ${ms[189]} ms (p95), ${ms[199]} ms (max)`,
  );

  await main.keyboard.press('Escape');
  check(
    await until(async () => (await main.locator('app-pick-overlay').count()) === 0),
    'Esc ends it',
  );
  check(
    await main.evaluate(
      () => !document.querySelector('#fnf-probe') && !document.documentElement.classList.length,
    ),
    'and nothing is left in the page',
  );
  check(
    (await studio.locator('[data-id=pointer]').getAttribute('aria-pressed')) === 'false',
    'the studio knows',
  );

  await act('OPEN_COPY_DLG');
  await main.waitForSelector('app-modal .dialog');
  await pointer();
  await expectAt(
    main,
    'dialog button',
    await spot(main, 'app-modal .btn.primary', { edge: 'left' }),
    c('button-primary-bg', 'button-primary-text', 'shortcut-bg'),
  );
  await expectAt(
    main,
    'dialog field',
    await spot(main, 'app-modal input[type=text]'),
    c('input-text', 'input-bg'),
  );
  const flicker = await main.evaluate(async () => {
    const button = document.querySelector('app-modal .btn.primary');
    const colour = () => getComputedStyle(button).backgroundColor;
    const seen = new Set([colour()]);
    for (let i = 0; i < 12; i++) {
      const r = button.getBoundingClientRect();
      const at = { clientX: r.left + 4 + i, clientY: r.top + (i % 2 ? 4 : r.height + 20) };
      window.dispatchEvent(new PointerEvent('pointermove', at));
      await new Promise((ok) => requestAnimationFrame(ok));
      seen.add(colour());
    }
    return [...seen];
  });
  check(flicker.length === 1, 'looking never changes what is on screen', flicker.join(' | '));
  await shot(main, 'pointer-dialog');
  await main.keyboard.press('Escape');
  await main.waitForTimeout(80);
  check((await main.locator('app-modal').count()) === 1, 'Esc ends the pointer, not the dialog');
  await main.keyboard.press('Escape');
  await main.waitForTimeout(150);

  await pointer('pointer-delayed');
  await main.waitForSelector('app-pick-overlay');
  await act('OPEN_CONTEXT_MENU');
  const item = await until(() => spot(main, '[role=menu] [role=menuitem]', { edge: 'left' }));
  await main.waitForFunction(
    () => !document.querySelector('app-pick-overlay')?.classList.contains('through'),
    null,
    { timeout: 5000 },
  );
  check((await main.locator('[role=menu]').count()) > 0, 'the menu stays open under the pointer');
  const menuItem = await spot(main, '[role=menu]', { edge: 'bottom' });
  await main.mouse.move(menuItem.x, menuItem.y - 8);
  await main.waitForTimeout(100);
  const menuTokens = await calloutTokens(main);
  check(menuTokens.length > 0 && menuTokens.every((t) => t), 'context menu', menuTokens.join(', '));
  await main.mouse.move(item.x + 30, item.y);
  await main.waitForTimeout(100);
  await shot(main, 'pointer-menu');
  await main.keyboard.press('Escape');
  await main.waitForTimeout(80);
  await main.keyboard.press('Escape');
  await main.waitForSelector('[role=menu]', { state: 'detached' });

  await act('OPEN_DISK_USAGE');
  await main.waitForSelector('app-disk-usage-chart path[data-theme-tokens]', { timeout: 6000 });
  await pointer();
  const segment = await main.evaluate(() => {
    const p = document.querySelector('app-disk-usage-chart path[data-theme-tokens]');
    const at = p.getPointAtLength(p.getTotalLength() * 0.2);
    const m = p.getScreenCTM();
    // from the edge a little towards the middle of the shape
    const r = p.getBoundingClientRect();
    const [x, y] = [at.x * m.a + m.e, at.y * m.d + m.f];
    for (let k = 0; k < 1; k += 0.05) {
      const q = { x: x + (r.left + r.width / 2 - x) * k, y: y + (r.top + r.height / 2 - y) * k };
      if (k > 0.05 && document.elementsFromPoint(q.x, q.y).includes(p))
        return { ...q, token: p.dataset.themeTokens };
    }
    return null;
  });
  await expectAt(main, 'usage chart', segment, [segment?.token ?? '?']);
  await main.keyboard.press('Escape');
  await main.waitForTimeout(80);
  await act('CLOSE_TAB');

  await act('TOGGLE_TERMINAL');
  await main
    .waitForSelector('[data-terminal-screen] .xterm-screen', { timeout: 6000 })
    .catch(async (e) => {
      await shot(main, 'failed-terminal');
      throw e;
    });
  await pointer();
  await expectAt(
    main,
    'terminal',
    await spot(main, '[data-terminal-screen]'),
    c('terminal-text', 'terminal-bg', 'terminal-cursor'),
  );
  await shot(main, 'pointer-terminal');
  await main.keyboard.press('Escape');
  check(s.errors.length === 0, 'no errors in the console', s.errors.join(' | '));
  await s.context.close();
});

// ---- colour editor (086) ----
await scenario('editor: drag, keys, links, wrong values', async () => {
  const s = await session({ theme: 'dark' });
  const studio = await s.open();
  const accent = () => token(s.main, '--color-cursor-bg');
  await studio.click('[data-key="--color-cursor-bg"]');
  const start = await accent();
  const hue = await studio.locator('app-strip-slider').first().boundingBox();
  const y = hue.y + hue.height / 2;
  await studio.mouse.move(hue.x + 20, y);
  await studio.mouse.down();
  const seen = new Set();
  for (let x = 40; x < hue.width; x += 40) {
    await studio.mouse.move(hue.x + x, y);
    await studio.waitForTimeout(40);
    seen.add(await accent());
  }
  check(seen.size >= 4, 'the main window follows while the slider is still held', [...seen].join());
  await studio.mouse.up();
  await studio.keyboard.press('Control+z');
  check(
    await until(async () => (await accent()) === start),
    'one undo takes the whole drag back',
    await accent(),
  );

  // keyboard only: the hue slider has the focus from the drag
  await studio.keyboard.press('Shift+ArrowRight');
  check(await until(async () => (await accent()) !== start), 'the arrow keys change it');
  await studio.keyboard.press('Control+z');
  await until(async () => (await accent()) === start);
  await studio.waitForTimeout(50); // the field shows it, too

  const field = studio.locator('app-color-editor input.hex');
  await field.fill('nonsense');
  await field.press('Enter');
  check(
    await until(async () => (await studio.locator('#studio-invalid').count()) === 1),
    'a wrong value is named',
  );
  check((await accent()) === start, 'and changes nothing');

  // eyedropper: the value of a spot, for the colour in the editor
  const main = s.main;
  await studio.click('app-color-editor .pipette button:first-child');
  await main.waitForSelector('app-pick-overlay');
  const text = await spot(main, '.crumb.current');
  const wanted = await main.evaluate(() => {
    const [r, g, b] = getComputedStyle(document.querySelector('.crumb.current')).color.match(
      /\d+/g,
    );
    return '#' + [r, g, b].map((v) => Number(v).toString(16).padStart(2, '0')).join('');
  });
  await main.mouse.move(text.x, text.y);
  await main.waitForTimeout(120);
  await shot(main, 'eyedropper');
  // a double click: the second half must not get through to the path
  await main.mouse.dblclick(text.x, text.y);
  check(
    await until(async () => (await accent()) === wanted),
    'the eyedropper takes the value of the spot',
    `${await accent()} / ${wanted}`,
  );
  check(
    await until(async () => (await main.locator('app-pick-overlay').count()) === 0),
    'and is off afterwards',
  );
  check(
    (await main.locator('app-file-panel input.path, app-file-panel .path-input').count()) === 0,
    'a double click stays with the eyedropper',
  );
  check(
    (await studio.locator('app-color-editor h2').innerText()) === 'Cursor background',
    'the colour in the editor stays',
    await studio.locator('app-color-editor h2').innerText(),
  );
  await studio.click('[data-id=undo]');
  check(await until(async () => (await accent()) === start), 'one undo takes it back');

  await studio.locator('app-token-list input').fill('selected tab background');
  await studio.click('[data-key="--color-tab-selected-bg"]');
  check(
    (await studio.locator('.link').innerText()).includes('follows “Background”'),
    'a link is shown',
  );
  await studio.click('app-used-colours button:nth-child(3)');
  check(
    await until(async () => !(await token(s.main, '--color-tab-selected-bg')).startsWith('var')),
    'a used colour replaces it',
  );
  await studio.click('[data-id=undo]');
  check(
    await until(
      async () => (await token(s.main, '--color-tab-selected-bg')) === 'var(--color-list-bg)',
    ),
    'undo links it again',
  );
  check(s.errors.length === 0, 'no errors in the console', s.errors.join(' | '));
  await s.context.close();
});

await scenario('together: other items with this colour, and a taller window', async () => {
  const s = await session({ theme: 'classic-norton' });
  const studio = await s.open();
  const values = (names) => Promise.all(names.map((n) => colourOf(s.main, n)));
  await studio.click('[data-key="--color-list-bg"]');
  const grip = await studio.locator('app-studio-grip').boundingBox();
  await studio.mouse.move(grip.x + grip.width / 2, grip.y + 6);
  await studio.mouse.down();
  await studio.mouse.move(grip.x + grip.width / 2, grip.y + 106, { steps: 5 });
  await studio.mouse.up();
  const height = () => studio.evaluate(() => innerHeight);
  check(
    await until(async () => (await height()) === 860),
    'the grip makes it taller',
    await height(),
  );
  await studio.locator('app-studio-grip').dblclick();
  check(await until(async () => (await height()) === 1000), 'a double click: all there is');
  const before = (await values(['--color-list-bg']))[0];
  await studio.click('app-same-colour .find');
  await studio.waitForSelector('app-same-colour li');
  const names = await studio
    .locator('app-same-colour li')
    .evaluateAll((all) => all.map((l) => l.innerText.replace(/\s+/g, ' ').trim()));
  check(names.length > 1, `found ${names.length} others`, names.join(' | '));
  await shot(studio, 'together');
  const same = await s.main.evaluate(
    ([wanted, own]) => {
      const probe = document.body.appendChild(document.createElement('i'));
      const names = [...document.documentElement.style].filter((n) => {
        probe.style.color = '';
        probe.style.color = `var(${n})`;
        return n.startsWith('--color-') && n !== own && getComputedStyle(probe).color === wanted;
      });
      probe.remove();
      return names;
    },
    [before, '--color-list-bg'],
  );
  check(same.length === names.length, 'as many as the main window has', same.join(', '));
  const field = studio.locator('app-color-editor input.hex');
  await field.fill('#402010');
  await field.press('Enter');
  const all = ['--color-list-bg', ...same];
  check(
    await until(async () => (await values(all)).every((v) => v === 'rgb(64, 32, 16)')),
    'one value changes all of them in the main window',
    (await values(all)).join(' | '),
  );
  await shot(s.main, 'together-main');
  await studio.click('[data-id=undo]');
  check(
    await until(async () => (await values(all)).every((v) => v === before)),
    'one undo takes all of them back',
  );
  check(s.errors.length === 0, 'no errors in the console', s.errors.join(' | '));
  await s.context.close();
});

await scenario('pictures', async () => {
  await Promise.all(
    [
      { theme: 'light', language: 'en', file: 'light-en' },
      { theme: 'dark', language: 'de', file: 'dark-de' },
      {
        theme: 'light',
        language: 'de',
        file: 'light-de-small',
        studioSize: { width: 340, height: 520 },
      },
      {
        theme: 'classic-norton',
        language: 'fr',
        file: 'norton-fr-tall',
        studioSize: { width: 460, height: 1000 },
      },
    ].map(async ({ theme, language, file, studioSize }) => {
      const s = await session({ theme, language, studioSize });
      const studio = await s.open();
      if (!studioSize) await shot(studio, `studio-${file}-empty`);
      await studio.click('[data-key="--color-tab-selected-bg"]');
      await studio.waitForTimeout(100);
      await shot(studio, `studio-${file}-link`);
      await studio.click('[data-key="--color-cursor-bg"]');
      await studio.locator('app-color-editor input.hex').fill('#7a2fd0');
      await studio.keyboard.press('Enter');
      if (file === 'light-en') await studio.click('app-color-fields .tabs button:nth-child(3)');
      await studio.waitForTimeout(150);
      await shot(studio, `studio-${file}`);
      check(s.errors.length === 0, `${file}: no errors in the console`, s.errors.join(' | '));
      await s.context.close();
    }),
  );
});

await browser.close();
closeServer();
console.log(failed ? `✖ ${failed} failed` : '✔ all checks passed');
process.exit(failed ? 1 : 0);
