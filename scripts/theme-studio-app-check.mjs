#!/usr/bin/env node
// The live colour editor (design 084) in the real app:
//
//   pnpm tauri build --debug --no-bundle && node scripts/theme-studio-app-check.mjs
//
// Starts the **debug** build with HOME in a fresh temp folder (never the settings of an
// installed app) and lets two scripts work in its windows (src-tauri/src/debug_driver.rs,
// theme-studio-app/*.js). Two windows are on screen for some seconds. Proves what the
// two-page check in a browser cannot: the second window, the relay and the command gate
// in Rust, and the saved file. Not: mouse, focus, menu shortcuts (list in prompt 087).
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const binary = process.argv[2] ?? join(root, 'src-tauri/target/debug/files-and-folders-tauri');
if (!existsSync(binary)) {
  console.error(`binary not found: ${binary}\nbuild it with: pnpm tauri build --debug --no-bundle`);
  process.exit(2);
}
const home = realpathSync(mkdtempSync(join(realpathSync(tmpdir()), 'fnf-studio-')));
const config =
  process.platform === 'darwin'
    ? join(home, 'Library/Application Support/io.github.krocon.filesandfolders')
    : join(home, '.config/io.github.krocon.filesandfolders');
mkdirSync(config, { recursive: true });
writeFileSync(
  join(config, 'settings.json'),
  JSON.stringify({
    version: 1,
    settings: { 'general.language': 'en', 'general.diskAccessHint': false },
  }),
);
// where the studio was "last time" (design 084 E20)
const place = { x: 260, y: 140, width: 420, height: 700, maximized: false };
writeFileSync(join(config, 'session.json'), JSON.stringify({ version: 1, studioWindow: place }));
const common = readFileSync(join(here, 'theme-studio-app/common.js'), 'utf8');
const script = (name) => {
  const file = join(home, `${name}.js`);
  const body = readFileSync(join(here, `theme-studio-app/${name}.js`), 'utf8');
  writeFileSync(file, `(() => {\n${common}\n${body}\n})();`);
  return file;
};

let failed = 0;
const check = (ok, what, detail) => {
  if (!ok) failed += 1;
  console.log(`  ${ok ? '✓' : '✖'} ${what}${ok ? '' : ` – ${JSON.stringify(detail)}`}`);
};

// a sleeping display is no monitor for macOS, and no place is on a screen then
const awake = process.platform === 'darwin' ? spawn('caffeinate', ['-u', '-t', '90']) : null;
const app = spawn(binary, [], {
  env: {
    ...process.env,
    HOME: home,
    XDG_CONFIG_HOME: join(home, '.config'),
    FNF_DEBUG_DRIVE_MAIN: script('main'),
    FNF_DEBUG_DRIVE_STUDIO: script('studio'),
  },
  stdio: ['ignore', 'pipe', 'pipe'],
});
// stopped from outside (Ctrl+C, a time limit): never leave the app behind
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    app.kill('SIGKILL');
    awake?.kill();
    rmSync(home, { recursive: true, force: true });
    process.exit(1);
  });
let stderr = '';
app.stderr.on('data', (d) => (stderr += d));
const got = new Map();
const wake = new Set();
createInterface({ input: app.stdout }).on('line', (line) => {
  const m = /^FNF-REPORT (\S+) (.*)$/.exec(line);
  if (!m) return;
  const { key, value } = JSON.parse(m[2]);
  got.set(`${m[1]}.${key}`, value);
  wake.forEach((f) => f());
});
app.on('exit', () => wake.forEach((f) => f()));

/** Waits for a report; gives up on a script error, the end of the app or after `ms`. */
const report = (key, ms = 25000) =>
  new Promise((done) => {
    const look = () => {
      if (got.has(key)) return finish(got.get(key));
      if (app.exitCode !== null || got.has('main.error') || got.has('theme-studio.error'))
        finish(undefined);
    };
    const finish = (value) => {
      clearTimeout(timer);
      wake.delete(look);
      done(value);
    };
    const timer = setTimeout(() => finish(undefined), ms);
    wake.add(look);
    look();
  });

try {
  console.log('▸ the live colour editor in real windows');
  const open = await report('theme-studio.open');
  check(open?.name?.endsWith('(2)') && open.rows > 100, 'the second window shows the draft', open);
  const gate = await report('theme-studio.gate');
  check(gate === 'window_not_allowed', 'it may not list folders', gate);
  const gateHost = await report('theme-studio.gate-host');
  check(gateHost === 'window_not_allowed', 'nor speak for the main window', gateHost);
  const followed = await report('main.followed');
  check(
    followed?.token === '#ff0000' && followed.lists.includes('#ff0000'),
    'the main window follows',
    followed,
  );
  const saved = await report('theme-studio.saved');
  check(saved?.startsWith('Saved as'), 'saved as a copy', saved);
  const size = await report('theme-studio.size', 5000);
  // behind a locked screen a WebView is hidden: its own numbers stand still, timers crawl.
  // What Rust measures (session.json below) is right in both cases.
  const { state } = (await report('main.visible')) ?? {};
  const seen = state === 'visible';
  if (seen) {
    check(
      size?.width === place.width && size.height === place.height,
      'the page has the size of last time',
      size,
    );
    check(size?.x === place.x && Math.abs(size.y - place.y) <= 40, 'and it is where it was', size);
  } else
    console.log(
      `  – windows are ${state} (locked screen?): size in the page and speed not measured`,
    );
  const tokens = await report('main.tokens');
  const has = (key, name) => tokens?.[key]?.includes(`--color-${name}`);
  check(
    has('tab', 'active-panel-tab-bg') &&
      has('status', 'footer-bg') &&
      has('button', 'footer-button-bg') &&
      has('keycap', 'shortcut-bg'),
    'the pointer names the colours',
    tokens,
  );
  const ms = await report('main.ms', 60000);
  // over 8 ms the pointer waits for the mouse to rest (design 084 R3); this is the sanity limit
  if (seen)
    check(
      ms?.p95 <= 40,
      `a look takes ${ms?.median} ms (median), ${ms?.p95} ms (p95), ${ms?.max} ms (max)`,
      ms,
    );
  check(await report('main.clean'), 'it leaves nothing behind');
  check(await report('theme-studio.pointer-off'), 'the studio knows that it is off');
  check(await report('main.session'), 'the session is saved after the studio closed');
  const kept = JSON.parse(readFileSync(join(config, 'session.json'), 'utf8')).studioWindow;
  check(
    JSON.stringify(kept) === JSON.stringify(place),
    'the studio was where it was last time (measured by Rust)',
    kept,
  );
  const file = join(config, 'themes.json');
  const themes = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
  const copy = themes?.themes?.find((t) => t.name === open?.name);
  check(copy?.tokens['--color-list-bg'] === '#ff0000', 'themes.json has the copy', themes);
  check(themes?.selection.theme === copy?.id, 'and it is selected', themes?.selection);
  for (const w of ['main', 'theme-studio'])
    if (got.has(`${w}.error`)) check(false, `${w}: script`, got.get(`${w}.error`));
} finally {
  awake?.kill();
  app.kill();
  await Promise.race([
    new Promise((r) => app.once('exit', r)),
    new Promise((r) => setTimeout(r, 3000)),
  ]);
  if (app.exitCode === null && app.signalCode === null) app.kill('SIGKILL');
  if (failed && stderr) console.log(stderr.slice(-1500));
  rmSync(home, { recursive: true, force: true });
}
console.log(failed ? `✖ ${failed} failed` : '✔ all checks passed');
process.exit(failed ? 1 : 0);
