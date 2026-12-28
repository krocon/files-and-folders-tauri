#!/usr/bin/env node
// The server version (design 089) from outside: the real program, the real pages, a small
// Unraid tree in a temporary folder – `pnpm server:e2e --chrome`.
//
// Needs `pnpm build:web` and `cargo build -p files-and-folders-server` (debug or release); starts
// the server itself on a free port and stops it again. Covers what unit tests cannot: password,
// HTTP and event stream together, two browsers at once, a restart under an open page.
//
// Options: --chrome (installed Google Chrome)  --firefox  --headed  --out <dir>  (pictures)
//          --executable <path>  (another Firefox than the one Playwright expects)
//          --only <start of a step's title>  --url <address> --password <p> --data <dir>
//          (a server that runs already, e.g. the container; then without the restart)
import { spawn } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
} from 'node:fs';
import { realpathSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from './screenshots/lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
const PASSWORD = typeof args.password === 'string' ? args.password : 'nur für den test: äöü';
const BASIC = `Basic ${Buffer.from(`marc:${PASSWORD}`).toString('base64')}`;
const MAC = process.platform === 'darwin';
const out = typeof args.out === 'string' ? resolve(ROOT, args.out) : null;
if (out) mkdirSync(out, { recursive: true });

// ---- the server's files ------------------------------------------------------------------

const work = realpathSync(mkdtempSync(join(tmpdir(), 'fnf-server-e2e-')));
const data = typeof args.data === 'string' ? resolve(args.data) : join(work, 'data');
const user = join(data, 'mnt/user');
const put = (path, content) => {
  mkdirSync(dirname(join(user, path)), { recursive: true });
  writeFileSync(join(user, path), content);
};
const has = (path) => existsSync(join(user, path));
const text = (path) => readFileSync(join(user, path), 'utf8');

for (const d of ['disk1/Filme', 'cache', 'user0', 'disks', 'remotes', 'addons']) {
  mkdirSync(join(data, 'mnt', d), { recursive: true });
}
mkdirSync(join(user, 'isos'), { recursive: true });
put('Filme/Film A.mkv', 'Film A '.repeat(5000));
put('Filme/Film B.mkv', 'Film B '.repeat(5000));
put('Dokumente/Notiz Ä.txt', 'Hallo Größe äöü\n');
put('Dokumente/Film B.mkv', 'already here');
put('Dokumente/weg.txt', 'to the trash');
put('system/docker/docker.img', 'locked by default');
put('Backup/geheim.txt', 'locked by the user');
put('appdata/plex/db.sqlite', 'x');
mkdirSync(join(user, 'Fotos'), { recursive: true });
for (const f of ['archives.png', 'jobs.png', 'keyboard.png']) {
  copyFileSync(join(ROOT, 'docs/screenshots/readme', f), join(user, 'Fotos', f));
}

// ---- the server --------------------------------------------------------------------------

let base = typeof args.url === 'string' ? args.url.replace(/\/$/, '') : null;
const own = base === null;
let child = null;
let log = '';
const port = own
  ? await new Promise((done) => {
      const s = createServer().listen(0, '127.0.0.1', () => {
        const { port: p } = s.address();
        s.close(() => done(p));
      });
    })
  : null;
base ??= `http://127.0.0.1:${port}`;

const program = ['release', 'debug']
  .map((p) => join(ROOT, 'src-tauri/target', p, 'files-and-folders-server'))
  .filter((p) => existsSync(p))
  .sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];

async function startServer() {
  if (!program) throw new Error('no server program – cargo build -p files-and-folders-server');
  child = spawn(program, {
    env: {
      FNF_CONFIG_DIR: join(work, 'config'),
      FNF_DATA_DIR: data,
      FNF_PASSWORD: PASSWORD,
      FNF_EXCLUDE: '/mnt/user/Backup',
      FNF_PORT: String(port),
      FNF_WEB_DIR: join(ROOT, 'dist/web/browser'),
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  for (const s of [child.stdout, child.stderr]) s.on('data', (d) => (log += d));
  const up = await until(() =>
    fetch(`${base}/api/health`).then(
      (r) => r.ok,
      () => false,
    ),
  );
  if (!up) throw new Error(`the server does not start:\n${log}`);
}
async function stopServer() {
  if (!child) return 0;
  const at = Date.now();
  const gone = new Promise((done) => child.once('exit', done));
  child.kill('SIGTERM');
  await gone;
  child = null;
  return Date.now() - at;
}

// ---- checks ------------------------------------------------------------------------------

let failed = 0;
function check(ok, what, detail = '') {
  if (!ok) failed += 1;
  console.log(`  ${ok ? '✓' : '✖'} ${what}${ok || detail === '' ? '' : ` – ${detail}`}`);
}
/** Waits until `probe` gives something truthy; its last value. */
async function until(probe, ms = 6000) {
  const end = Date.now() + ms;
  let value = await probe();
  while (!value && Date.now() < end) {
    await new Promise((r) => setTimeout(r, 40));
    value = await probe();
  }
  return value;
}

const playwright = await import('playwright');
/** A name for this computer that is not localhost – known to the browser only. */
const TOWER = 'tower';
const browser = args.firefox
  ? await playwright.firefox.launch({
      headless: !args.headed,
      firefoxUserPrefs: { 'network.dns.localDomains': TOWER },
      ...(typeof args.executable === 'string' ? { executablePath: args.executable } : {}),
    })
  : await playwright.chromium.launch({
      headless: !args.headed,
      args: [`--host-resolver-rules=MAP ${TOWER} 127.0.0.1`],
      ...(args.chrome ? { channel: 'chrome' } : {}),
    });

/** Answers the page should never get, with the text of the server. */
const refused = [];
const errors = [];

/** A command of the server, without a page. */
const call = (command, body = {}) =>
  fetch(`${base}/api/${command}`, {
    method: 'POST',
    headers: {
      authorization: BASIC,
      'content-type': 'application/json',
      'x-fnf-request': '1',
      'x-fnf-client': 'server-e2e-0000000',
    },
    body: JSON.stringify(body),
  }).then((r) => r.json());

/** The page as if another tab were in front. */
const hide = (x) =>
  x.page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { get: () => 'hidden', configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });

/** Switches a box in the settings, section "View". */
async function tick(x, label) {
  await x.page.keyboard.press('ControlOrMeta+,');
  await x.dialog.waitFor();
  await x.dialog.getByRole('tab', { name: /^View/ }).click();
  await x.dialog.getByRole('checkbox', { name: label }).click();
  await x.page.keyboard.press('Escape');
  await x.dialog.waitFor({ state: 'hidden' });
}

const newContext = () =>
  browser.newContext({
    // another Firefox than Playwright's own does not take the credentials: send them ourselves
    ...(args.executable
      ? { extraHTTPHeaders: { authorization: BASIC } }
      : { httpCredentials: { username: 'marc', password: PASSWORD } }),
    viewport: { width: 1280, height: 760 },
    locale: 'en-US',
    acceptDownloads: true,
  });

/** A browser of its own, or another tab of `context`. */
async function open(tabOf = null) {
  const context = tabOf ?? (await newContext());
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('response', async (r) => {
    // closing the image overview draws its tiles once more without an id, in the desktop app too
    if (/\/thumb\/\./.test(r.url())) return;
    if (r.status() >= 400 && r.status() !== 401) {
      refused.push(`${r.status()} ${new URL(r.url()).pathname} ${await r.text().catch(() => '')}`);
    }
  });
  await page.goto(`${base}/`);
  const panel = (side) => page.locator(`app-file-panel[side="${side}"]`);
  const row = (side, name) => panel(side).getByText(name, { exact: true }).first();
  const app = {
    context,
    page,
    panel,
    row,
    dialog: page.locator('[role=dialog], [role=alertdialog]'),
    /** Shows a folder by its typed path (`~` = the shares). */
    async go(side, path, expected) {
      await page.keyboard.press(side === 'left' ? 'Alt+1' : 'Alt+2');
      await page.keyboard.press('ControlOrMeta+l');
      const field = panel(side).locator('input.path-input');
      await field.fill(path);
      await field.press('Enter');
      if (expected === null) return; // refused: the field stays open
      await field.waitFor({ state: 'detached' });
      if (expected) await row(side, expected).waitFor();
    },
    async cursor(side, name) {
      await row(side, name).click();
    },
    async shot(name) {
      if (out) await page.screenshot({ path: join(out, `${name}.png`) });
    },
  };
  // another tab starts where the last one was
  await (tabOf ? panel('left').getByRole('tab').first() : row('left', 'Filme')).waitFor();
  return app;
}

// a rejection while another wait is running must not end the script before the clean-up
process.on('unhandledRejection', (err) => check(false, 'waited for', String(err?.message ?? err)));

const steps = [];
const step = (title, run) => steps.push({ title, run });
let a;
let b;

step('password: nothing without it, not even the page', async () => {
  const plain = await fetch(`${base}/`);
  check(plain.status === 401, 'the page asks for it', String(plain.status));
  const api = await fetch(`${base}/api/list_directory`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-fnf-request': '1' },
    body: '{}',
  });
  check(api.status === 401, 'the commands ask for it', String(api.status));
  const foreign = await fetch(`${base}/api/list_directory`, {
    method: 'POST',
    headers: {
      authorization: BASIC,
      'content-type': 'text/plain',
      origin: 'http://evil.example',
    },
    body: '{}',
  });
  check(foreign.status === 403, 'another page may not send, also with it', String(foreign.status));
});

step('start: the shares, without the locked ones', async () => {
  a = await open();
  const names = await a.panel('left').innerText();
  check(/Filme/.test(names) && /appdata/.test(names), 'the shares are listed');
  check(!/system/.test(names), 'the system share is not');
  check(!/Backup/.test(names), 'FNF_EXCLUDE is not');
  check(await a.page.getByRole('menubar').isVisible(), 'the app shows its own menu bar');
  await a.shot('start');
  check(
    refused.length === 0,
    'the server knows every command of the start',
    refused.join('\n    '),
  );
});

step('start: a page wakes no disk – the name index stays off', async () => {
  const states = new Set();
  let done = false;
  const watching = (async () => {
    while (!done) states.add((await call('palette_status')).state);
  })();
  await a.page.reload();
  await a.row('left', 'Filme').waitFor();
  await a.page.waitForTimeout(1200); // the page sends its settings with a delay
  done = true;
  await watching;
  check([...states].join() === 'off', 'also while the page loads', [...states].join());
});

const tabs = [];
let tabsHidden = 0;
step('tabs of one browser: each has its own folders', async () => {
  const second = await open(a.context);
  tabs.push(second);
  await a.go('left', '~/Filme', 'Film A.mkv');
  await second.go('left', '~/Fotos', 'jobs.png');
  await second.page.waitForTimeout(700); // the session is stored with a delay
  await a.page.reload();
  await a.row('left', 'Film A.mkv').waitFor();
  check(true, 'loaded again, a tab shows its own folder');
  // what one stores does not undo what the other one stored
  const stored = async () => (await call('load_settings')).settings;
  await tick(second, 'Show hidden files');
  check(await until(async () => (await stored())['view.showHidden']), 'a setting is stored');
  await tick(a, 'Size bars in the list');
  await until(async () => (await stored())['view.sizeBars'] === false);
  const now = await stored();
  check(
    now['view.showHidden'] && now['view.sizeBars'] === false && now['palette.index'] === false,
    'one from another tab, opened before, leaves it as it is',
    JSON.stringify(now),
  );
  await a.go('left', '~');
  // more tabs than a browser has connections: those in the background give theirs back
  tabs.push(...(await Promise.all([open(a.context), open(a.context), open(a.context)])));
  await Promise.all(tabs.map(hide));
  tabsHidden = Date.now();
});

step('locked: a typed path does not get around it', async () => {
  const before = refused.length;
  await a.go('left', '~/system/docker', null);
  const told = await until(async () => /locked/i.test(await a.panel('left').innerText()));
  check(told, 'the panel tells that the folder is locked', await a.panel('left').innerText());
  check(
    refused.slice(before).some((r) => r.includes('path_excluded')),
    'the server refused it',
  );
  await a.shot('locked');
  await a.page.keyboard.press('Escape');
  await a.panel('left').locator('input.path-input').waitFor({ state: 'detached' });
  refused.length = 0;
});

step('copy: file, progress over the event stream, both panels', async () => {
  await a.go('left', '~/Filme', 'Film A.mkv');
  await a.go('right', '~/isos');
  await a.cursor('left', 'Film A.mkv');
  await a.page.keyboard.press('F5');
  await a.dialog.waitFor();
  await a.shot('copy');
  await a.page.getByTestId('copy-confirm').click();
  check(await until(() => has('isos/Film A.mkv')), 'the file is there');
  check(text('isos/Film A.mkv') === text('Filme/Film A.mkv'), 'its content is the same as before');
  await a.row('right', 'Film A.mkv').waitFor();
  check(true, 'the other panel shows it by itself');
});

step('two browsers: the question of a task can be answered in either', async () => {
  b = await open();
  await a.go('right', '~/Dokumente', 'Notiz Ä.txt');
  await a.cursor('left', 'Film B.mkv');
  await a.page.keyboard.press('F5');
  await a.dialog.waitFor();
  await a.page.getByTestId('copy-confirm').click();
  const question = (x) => x.dialog.filter({ hasText: 'Film B.mkv' });
  await question(a).waitFor();
  await question(b).waitFor();
  check(true, 'both show the question');
  await b.shot('conflict');
  check(text('Dokumente/Film B.mkv') === 'already here', 'nothing is overwritten meanwhile');
  await b.page.route('**/api/resolve_conflict', (r) => r.abort(), { times: 1 });
  await question(b).getByRole('button', { name: /^Skip/ }).click();
  await question(b).getByRole('alert').waitFor();
  check(true, 'an answer that does not arrive: the question comes back and says so');
  await question(b)
    .getByRole('button', { name: /^Overwrite/ })
    .first()
    .click();
  await question(b).waitFor({ state: 'hidden' });
  await question(a).waitFor({ state: 'hidden' });
  check(true, 'answered in the second, gone in the first');
  check(
    await until(() => text('Dokumente/Film B.mkv') === text('Filme/Film B.mkv')),
    'and the answer counts',
  );
});

step('delete: into the trash of the share', async () => {
  await a.go('left', '~/Dokumente', 'weg.txt');
  await a.cursor('left', 'weg.txt');
  await a.page.keyboard.press('F8');
  await a.dialog.waitFor();
  await a.shot('delete');
  await a.page.getByTestId('delete-confirm').click();
  check(await until(() => !has('Dokumente/weg.txt')), 'gone from the folder');
  check(has('Dokumente/.Recycle.Bin/weg.txt'), 'kept in .Recycle.Bin of the share');
});

step('open: Enter downloads', async () => {
  const load = a.page.waitForEvent('download');
  await a.row('left', 'Notiz Ä.txt').click();
  await a.page.keyboard.press('Enter');
  const file = await load;
  check(file.suggestedFilename() === 'Notiz Ä.txt', 'with its name', file.suggestedFilename());
  check(readFileSync(await file.path(), 'utf8') === text('Dokumente/Notiz Ä.txt'), 'and content');
  check(await a.row('left', 'Notiz Ä.txt').isVisible(), 'the page stays');
});

step('look: text, image and the image overview', async () => {
  await a.row('left', 'Notiz Ä.txt').click();
  await a.page.keyboard.press('F3');
  await a.dialog.getByText('Hallo Größe äöü').waitFor();
  check(true, 'text');
  await a.page.keyboard.press('Escape');
  await a.go('left', '~/Fotos', 'archives.png');
  await a.cursor('left', 'archives.png');
  await a.page.keyboard.press('F3');
  const wide = (scope) => () =>
    scope
      .locator('img')
      .first()
      .evaluate((i) => i.naturalWidth, null, { timeout: 5000 });
  check(await until(wide(a.dialog)), 'image');
  await a.shot('viewer');
  await a.page.keyboard.press('Escape');
  await a.page.keyboard.press('ControlOrMeta+Shift+I');
  const tiles = () =>
    a.page.evaluate(
      () =>
        [...document.querySelectorAll('img')].filter(
          (i) => /\/thumb\//.test(i.src) && i.naturalWidth,
        ).length,
    );
  check(await until(async () => (await tiles()) === 3), 'thumbnails', String(await tiles()));
  await a.shot('image-overview');
  await a.page.keyboard.press('Escape');
});

step('buttons: View and Edit are the first two', async () => {
  put('Dokumente/knopf.txt', 'per Knopf\n');
  await a.go('left', '~/Dokumente', 'knopf.txt');
  await a.cursor('left', 'knopf.txt');
  const button = (i) => a.page.locator('.functions .fbtn').nth(i);
  check(/F3/.test(await button(0).innerText()), 'View', await button(0).innerText());
  check(/F4/.test(await button(1).innerText()), 'Edit', await button(1).innerText());
  await a.shot('buttons');
  await button(0).click();
  await a.dialog.getByText('per Knopf').waitFor();
  check(true, 'View shows the file');
  await a.page.keyboard.press('Escape');
  const opened = a.context.waitForEvent('page');
  await button(1).click();
  const tab = await opened;
  check(await until(async () => /^knopf\.txt/.test(await tab.title())), 'Edit opens its tab');
  await tab.close();
});

step('edit: a text file in a tab of its own', async () => {
  const path = 'Dokumente/config.yml';
  put(path, 'port: 1\r\nname: Größe\r\n');
  await a.go('left', '~/Dokumente', 'config.yml');
  await a.cursor('left', 'config.yml');
  const opened = a.context.waitForEvent('page');
  await a.page.keyboard.press('F4');
  const tab = await opened;
  tab.setDefaultTimeout(6000);
  tab.on('pageerror', (e) => errors.push(String(e)));
  const bad = [];
  tab.on('console', (m) => {
    // 422 is an answer: somebody else changed the file
    if (m.type() === 'error' && !/status of 422/.test(m.text())) bad.push(m.text());
  });
  const el = (x, id) => x.locator(`[data-id="${id}"]`);
  const written = (x) => x.locator('editlicious-editor').evaluate((e) => e.getValue());
  const unsaved = (x) => until(() => el(x, 'save').isEnabled());
  await until(async () => /name/.test(await written(tab).catch(() => '')));
  check((await written(tab)) === 'port: 1\r\nname: Größe\r\n', 'the text of the file');
  const drawn = await tab.locator('editlicious-editor').evaluate((e) => {
    const r = e.getBoundingClientRect();
    const at = e.shadowRoot.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return at && at !== e ? at.getBoundingClientRect().height : 0;
  });
  check(drawn > 300, 'and it is drawn', String(drawn));
  check(/^config\.yml/.test(await tab.title()), 'the tab has its name', await tab.title());
  // no click: the caret is there at once
  await tab.keyboard.type('# äöü');
  await tab.keyboard.press('Enter');
  check(await unsaved(tab), 'typing makes it unsaved');
  await tab.keyboard.press('ControlOrMeta+s');
  check(
    await until(() => text(path) === '# äöü\r\nport: 1\r\nname: Größe\r\n'),
    'Mod+S writes it, with the line endings of the file',
    JSON.stringify(text(path)),
  );
  // ⌘← and Alt+← would leave the page
  await tab.keyboard.press(MAC ? 'Meta+ArrowLeft' : 'Home');
  await tab.keyboard.type('x');
  check(await unsaved(tab), 'a key for the caret stays in the text');
  await tab.keyboard.press('ControlOrMeta+z');
  await tab.keyboard.press('ControlOrMeta+s');
  await until(() => el(tab, 'save').isDisabled());
  if (out) await tab.screenshot({ path: join(out, 'editor.png') });

  // the same file again: the tab it has, with its unsaved text
  await tab.keyboard.type('mine ');
  await unsaved(tab);
  const count = a.context.pages().length;
  await a.page.bringToFront();
  await a.page.keyboard.press('F4');
  await a.page.waitForTimeout(300);
  check(a.context.pages().length === count, 'one tab per file');
  check(/mine /.test(await written(tab)), 'and nothing was loaded again');

  // another browser edits it meanwhile
  const second = b ?? (await open());
  const other = await second.context.newPage();
  await other.goto(tab.url());
  await until(async () => /name/.test(await written(other).catch(() => '')));
  await other.locator('editlicious-editor').click();
  await other.keyboard.type('theirs ');
  await unsaved(other);
  await other.keyboard.press('ControlOrMeta+s');
  await until(() => /theirs /.test(text(path)));
  await tab.bringToFront();
  await tab.locator('editlicious-editor').click();
  await tab.keyboard.press('ControlOrMeta+s');
  await el(tab, 'overwrite').waitFor();
  check(/theirs /.test(text(path)), 'what another browser wrote is not overwritten unasked');
  refused.length = 0; // `changed_on_disk` is an answer here
  await el(tab, 'stay').click();
  await el(tab, 'overwrite').waitFor({ state: 'detached' });

  // the colours of the app are changed in the other tab
  const bg = () =>
    tab.locator('editlicious-editor').evaluate((e) => e.style.getPropertyValue('--ed-bg'));
  const before = await bg();
  await a.page.bringToFront();
  await a.row('left', 'config.yml').click();
  await a.page.keyboard.press(MAC ? 'Meta+Control+Alt+t' : 'Control+Alt+Shift+T');
  check(await until(async () => (await bg()) !== before), 'a new colour scheme reaches the tab');

  // closing it with unsaved text: the browser asks
  let asked = 0;
  // Firefox closes the tab before it says that the answer arrived
  tab.on('dialog', (d) => ((asked += 1), d.accept().catch(() => undefined)));
  await tab.close({ runBeforeUnload: true });
  check(await until(() => tab.isClosed() && asked === 1), 'closing it asks first', String(asked));
  await other.close();
  if (!b) await second.context.close();
  check(!/mine /.test(text(path)), 'and what was not saved is not there');
  check(bad.length === 0, 'nothing was against the policy of the page', bad.join('\n    '));

  // a locked folder is locked here, too
  const locked = await call('editor_load', { path: join(user, 'Backup/geheim.txt') });
  check(locked.code === 'path_excluded', 'a locked file is not opened', JSON.stringify(locked));
});

step('edit: nothing that was typed is lost', async () => {
  const path = 'Dokumente/notes.yml';
  const start = 'port: 80\nport: 81\n';
  put(path, start);
  const tab = await a.context.newPage();
  tab.setDefaultTimeout(6000);
  tab.on('pageerror', (e) => errors.push(String(e)));
  await tab.goto(`${new URL(a.page.url()).origin}/#editor=${encodeURIComponent(join(user, path))}`);
  const el = (id) => tab.locator(`[data-id="${id}"]`);
  const editor = tab.locator('editlicious-editor');
  const written = () => editor.evaluate((e) => e.getValue());
  // which element has the keyboard, also inside the component
  const focus = () =>
    tab.evaluate(() => {
      let at = document.activeElement;
      while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
      return `${at?.tagName} ${at?.getAttribute('aria-label') ?? ''}`;
    });
  await until(async () => (await written().catch(() => '')) === start);
  await until(async () => /TEXTAREA/.test(await focus()));

  // the component tells of a key only some milliseconds later
  await tab.keyboard.press('x');
  await tab.keyboard.press('ControlOrMeta+s');
  check(await until(() => text(path) === `x${start}`), 'a key and Mod+S at once', text(path));

  // saving while the find bar is open: the next letters still belong to the search
  await tab.keyboard.press('Enter');
  const inText = await focus();
  await tab.keyboard.press('ControlOrMeta+f');
  await until(async () => (await focus()) !== inText);
  await tab.keyboard.type('po', { delay: 40 });
  await tab.keyboard.press('ControlOrMeta+s');
  await until(() => el('save').isDisabled());
  await tab.waitForTimeout(150);
  await tab.keyboard.type('rt', { delay: 40 });
  await tab.waitForTimeout(150);
  check((await written()) === `x\n${start}`, 'the find bar keeps the keys', await written());
  await tab.keyboard.press('Escape');

  // on the way through the menu nothing is read again
  await el('encoding').focus();
  await tab.keyboard.press('Enter');
  await tab.locator('[role=menu]').waitFor();
  for (let i = 0; i < 4; i++) await tab.keyboard.press('ArrowDown');
  check(/UTF-8/.test(await el('encoding').innerText()), 'arrow keys choose nothing yet');
  await tab.keyboard.press('Enter');
  check(await until(async () => /Latin-1/.test(await el('encoding').innerText())), 'Enter does');
  await until(async () => (await focus()) === inText);

  // another program changes the file, the user keeps the text shown: it is not on disk
  put(path, 'theirs\n');
  await tab.evaluate(() => window.dispatchEvent(new Event('focus')));
  await el('keep').click();
  check(await until(() => el('save').isEnabled()), 'a text only this tab has counts as unsaved');
  await tab.keyboard.press('ControlOrMeta+s');
  await el('overwrite').click();
  check(await until(() => text(path) === `x\n${start}`), 'and can be saved', text(path));
  refused.length = 0; // `changed_on_disk` is an answer here
  const before = await written();
  await tab.keyboard.type('more');
  check(
    await until(async () => (await written()).length === before.length + 4),
    'after the answer the keys go into the text again',
  );
  await tab.keyboard.press('ControlOrMeta+s');
  await until(() => /more/.test(text(path)));

  rmSync(join(user, path));
  await tab.evaluate(() => window.dispatchEvent(new Event('focus')));
  await el('disk').waitFor();
  let asked = 0;
  tab.on('dialog', (d) => ((asked += 1), d.accept().catch(() => undefined)));
  await tab.close({ runBeforeUnload: true });
  await until(() => tab.isClosed());
  check(asked === 1, 'the only copy of a deleted file is not closed unasked', String(asked));
});

// `http://tower:8090`: such a page has no `navigator.clipboard`, one on localhost has. This step
// uses the clipboard of the computer.
step('edit: copy, cut and paste without HTTPS', async () => {
  if (!own) return console.log('  – only with a server of its own');
  const path = 'Dokumente/clip.txt';
  put(path, 'one äö\ntwo\nthree\n');
  const context = await newContext();
  const tab = await context.newPage();
  tab.setDefaultTimeout(6000);
  tab.on('pageerror', (e) => errors.push(String(e)));
  const at = encodeURIComponent(join(user, path));
  await tab.goto(`http://${TOWER}:${port}/#editor=${at}`);
  const written = () => tab.locator('editlicious-editor').evaluate((e) => e.getValue());
  // an engine that is compiled on an unencrypted page takes its time
  await until(async () => /three/.test(await written().catch(() => '')), 20000);
  await tab.waitForTimeout(200);
  check(
    await tab.evaluate(() => !isSecureContext && !navigator.clipboard),
    'the page has no clipboard of its own',
  );
  // the pauses of a fast typist: the engine needs up to 10 ms until a copy is on the clipboard
  const press = async (...keys) => {
    for (const k of keys) {
      await tab.keyboard.press(k);
      await tab.waitForTimeout(40);
    }
    await tab.waitForTimeout(160);
  };
  // the first line, cut and put back at the end
  await press('Shift+End', 'ControlOrMeta+x');
  check((await written()) === '\ntwo\nthree\n', 'Mod+X takes the text away', await written());
  await press('ArrowDown', 'End', 'ControlOrMeta+v');
  check(
    (await written()) === '\ntwoone äö\nthree\n',
    'and Mod+V puts it where the caret is',
    JSON.stringify(await written()),
  );
  await press('ArrowDown', 'End', 'Shift+Home', 'ControlOrMeta+c', 'End', 'ControlOrMeta+v');
  check(
    (await written()) === '\ntwoone äö\nthreethree\n',
    'Mod+C copies',
    JSON.stringify(await written()),
  );
  await press('ControlOrMeta+s');
  check(await until(() => /threethree/.test(text(path))), 'and it can be saved', text(path));
  await context.close();
});

step('search and palette: found without an index', async () => {
  await a.go('left', '~', 'Filme');
  await a.page.keyboard.press('Alt+p');
  await a.dialog.waitFor();
  await a.page.keyboard.type('Notiz');
  check(
    await until(async () =>
      /Notiz Ä/.test(await a.page.locator('app-command-palette').innerText()),
    ),
    'the palette finds a file',
  );
  await a.shot('palette');
  await a.page.keyboard.press('Escape');
  await a.dialog.waitFor({ state: 'hidden' });
});

step('changes from elsewhere: the list follows', async () => {
  await a.go('left', '~/isos', 'Film A.mkv');
  put('isos/von aussen.iso', 'x');
  await a.row('left', 'von aussen.iso').waitFor({ timeout: 8000 });
  check(true, 'a file written on the server appears');
  await b.go('left', '~/isos', 'von aussen.iso');
  await b.page.keyboard.press('F7');
  await b.dialog.waitFor();
  await b.page.keyboard.type('Neu');
  await b.page.keyboard.press('Enter');
  await a.row('left', 'Neu').waitFor({ timeout: 8000 });
  check(statSync(join(user, 'isos/Neu')).isDirectory(), 'so does a folder of the other browser');
});

step('tabs of one browser: more than it has connections', async () => {
  await a.page.waitForTimeout(Math.max(0, 11000 - (Date.now() - tabsHidden)));
  const more = await Promise.all([open(a.context), open(a.context)]);
  tabs.push(...more);
  await more[1].go('left', '~/Filme', 'Film A.mkv');
  check(true, `the ${tabs.length + 1}th still works`);
  put('Filme/neu.txt', 'x');
  await more[1].row('left', 'neu.txt').waitFor({ timeout: 8000 });
  check(true, 'and hears what happens');
  await Promise.all(tabs.splice(0).map((t) => t.page.close()));
});

step('keys: a dialog keeps the page', async () => {
  await a.row('left', 'Film A.mkv').click();
  await a.page.keyboard.press('F5');
  await a.dialog.waitFor();
  await a.page.evaluate(() => {
    window.kept = [];
    window.addEventListener('keydown', (e) => window.kept.push(e.defaultPrevented), true);
  });
  await a.page.keyboard.press('F5');
  await a.page.keyboard.press(MAC ? 'Meta+r' : 'Control+r');
  const kept = await a.page.evaluate(() => [window.kept[0], window.kept.at(-1)]);
  check(kept.every(Boolean), 'F5 and "reload" do nothing there', kept.join());
  await a.page.keyboard.press('Escape');
  await a.dialog.waitFor({ state: 'hidden' });
});

step('keys: tabs without the keys of the browser', async () => {
  const tabs = () => a.panel('left').getByRole('tab').count();
  const before = await tabs();
  await a.row('left', 'Film A.mkv').click();
  await a.page.keyboard.press('Alt+t');
  check(await until(async () => (await tabs()) === before + 1), 'Alt+T: a new tab');
  await a.page.keyboard.press('Alt+w');
  check(await until(async () => (await tabs()) === before), 'Alt+W closes it');
});

step('language: each one comes from the server when it is chosen', async () => {
  const packs = [];
  const loaded = (r) => r.url().endsWith('.js') && packs.push(r.status());
  a.page.on('response', loaded);
  const speaks = (lang, word) =>
    until(async () => {
      const [html, buttons] = await Promise.all([
        a.page.evaluate(() => document.documentElement.lang),
        a.page.locator('app-button-bar').innerText(),
      ]);
      return html === lang && buttons.includes(word);
    });
  const choose = async (lang) => {
    await a.page.keyboard.press('ControlOrMeta+,');
    await a.dialog.waitFor();
    // the dialog opens where it was left; "General" is the first section in every language
    await a.dialog.getByRole('tab').first().click();
    await a.dialog.locator(`select:has(option[lang="${lang}"])`).selectOption(lang);
    await a.page.keyboard.press('Escape');
    await a.dialog.waitFor({ state: 'hidden' });
  };
  await choose('el');
  check(await speaks('el', 'Διαγραφή'), 'Greek, without loading the page again');
  await a.shot('language');
  check(packs.length > 0 && packs.every((s) => s === 200), 'its texts were loaded', packs.join());
  // the settings are stored with a delay
  const stored = async () => (await call('load_settings')).settings['general.language'];
  await until(async () => (await stored()) === 'el');
  await a.page.reload();
  check(await speaks('el', 'Διαγραφή'), 'and it stays', await stored());
  await choose('en');
  check(await speaks('en', 'Delete'), 'back to English');
  a.page.off('response', loaded);
});

step('restart: the page comes back by itself, where it was', async () => {
  if (!own) return console.log('  – skipped: not our server');
  await new Promise((r) => setTimeout(r, 600)); // the session is stored with a delay
  // a page with an open dialog is not reloaded under the user's hands
  await b.page.keyboard.press('F7');
  await b.dialog.waitFor();
  // one that has not heard anything from the server yet
  const idle = await open(a.context);
  const ms = await stopServer();
  check(ms < 5000, 'the server stops in time', `${ms} ms`);
  const bar = (x) => x.page.locator('app-connection-bar');
  await a.page.waitForTimeout(3500);
  check(/No connection/.test(await bar(a).innerText()), 'the page tells that the server is away');
  await a.shot('offline');
  const again = [a, idle].map((x) => x.page.waitForEvent('load', { timeout: 12000 }));
  await startServer();
  await Promise.all(again);
  await idle.page.close();
  await a.row('left', 'von aussen.iso').waitFor();
  check(true, 'it loads itself and shows the folder it had');
  await until(async () => /restarted/.test(await bar(b).innerText()), 12000);
  check(await b.dialog.isVisible(), 'the page with a dialog waits');
  await b.shot('restarted');
  await bar(b).getByRole('button').click();
  await b.dialog.waitFor({ state: 'hidden' });
  await b.row('left', 'Neu').waitFor();
  check(true, 'and comes back with its button');
  refused.length = 0;
});

step('afterwards', async () => {
  check(refused.length === 0, 'no request was refused', refused.join('\n    '));
  check(errors.length === 0, 'no error in the pages', errors.join('\n    '));
  check(
    readdirSync(join(user, 'Backup')).join() === 'geheim.txt' &&
      text('system/docker/docker.img') === 'locked by default',
    'the locked folders are as they were',
  );
  check(!/Film|Notiz|geheim|test: /.test(log), 'the log names no file and no password', log);
});

try {
  if (own) await startServer();
  for (const { title, run } of steps) {
    if (typeof args.only === 'string' && !/^start/.test(title) && !title.startsWith(args.only)) {
      continue;
    }
    console.log(`▸ ${title}`);
    try {
      await run();
    } catch (err) {
      check(
        false,
        'runs through',
        String(err.message ?? err)
          .split('\n')
          .slice(0, 14)
          .join('\n    '),
      );
      for (const [name, x] of [
        ['a', a],
        ['b', b],
      ])
        await x?.shot(`failed-${name}`);
      break;
    }
  }
} finally {
  await browser.close();
  await stopServer();
  rmSync(work, { recursive: true, force: true });
}
console.log(failed === 0 ? '✔ all checks passed' : `✖ ${failed} checks failed`);
process.exit(failed === 0 ? 0 : 1);
