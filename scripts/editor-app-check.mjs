#!/usr/bin/env node
// The built-in editor (design 090) in the real app:
//
//   pnpm tauri build --debug --no-bundle && node scripts/editor-app-check.mjs
//
// Starts the **debug** build with HOME in a fresh temp folder and lets scripts work in its
// windows (src-tauri/src/debug_driver.rs, editor-app/*.js). Three windows are on screen for
// some seconds. Proves what the unit tests cannot: the component runs under the policy of the
// app, a window reads and writes its own file and nothing else, and the app does not quit
// over unsaved text. Not: real key presses and the native menu.
import { spawn } from 'node:child_process';
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const binary = process.argv[2] ?? join(here, '../src-tauri/target/debug/files-and-folders-tauri');
if (!existsSync(binary)) {
  console.error(`binary not found: ${binary}\nbuild it with: pnpm tauri build --debug --no-bundle`);
  process.exit(2);
}
const home = realpathSync(mkdtempSync(join(realpathSync(tmpdir()), 'fnf-editor-')));
const config =
  process.platform === 'darwin'
    ? join(home, 'Library/Application Support/io.github.krocon.filesandfolders')
    : join(home, '.config/io.github.krocon.filesandfolders');
const folder = join(home, 'files');
const files = {
  a: join(folder, 'a.yml'),
  b: join(folder, 'b.txt'),
  folder,
  binary: join(folder, 'c.bin'),
  big: join(folder, 'd.log'),
  signals: join(home, 'signals'),
};
mkdirSync(config, { recursive: true });
mkdirSync(folder);
mkdirSync(files.signals);
writeFileSync(files.a, Buffer.from('\u00e4: 1\r\n', 'latin1'));
chmodSync(files.a, 0o640);
writeFileSync(files.b, 'b\n');
writeFileSync(files.binary, Buffer.from([0, 1, 2, 3, 0, 255, 0, 9]));
writeFileSync(files.big, Buffer.alloc(32 * 1024 * 1024 + 1, 'x'));
writeFileSync(
  join(config, 'settings.json'),
  JSON.stringify({
    version: 1,
    settings: { 'general.language': 'de', 'general.diskAccessHint': false },
  }),
);
writeFileSync(
  join(config, 'session.json'),
  JSON.stringify({
    version: 1,
    panels: { left: { tabs: [{ path: folder }] }, right: { tabs: [{ path: folder }] } },
  }),
);
const common = readFileSync(join(here, 'theme-studio-app/common.js'), 'utf8');
const script = (name) => {
  const file = join(home, `${name}.js`);
  const body = readFileSync(join(here, `editor-app/${name}.js`), 'utf8');
  writeFileSync(
    file,
    `window.__FNF_CHECK__ = ${JSON.stringify({ files })};\n(() => {\n${common}\n${body}\n})();`,
  );
  return file;
};

let failed = 0;
const check = (ok, what, detail) => {
  if (!ok) failed += 1;
  console.log(`  ${ok ? '✓' : '✖'} ${what}${ok ? '' : ` – ${JSON.stringify(detail)}`}`);
};

const awake = process.platform === 'darwin' ? spawn('caffeinate', ['-u', '-t', '90']) : null;
const app = spawn(binary, [], {
  env: {
    ...process.env,
    HOME: home,
    XDG_CONFIG_HOME: join(home, '.config'),
    FNF_DEBUG_DRIVE_MAIN: script('main'),
    FNF_DEBUG_DRIVE_EDITOR: script('editor'),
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
// `a.ready` = the report "ready" of the window that shows a.yml
const got = new Map();
const nameOf = new Map([['main', 'main']]);
const places = new Map();
const wake = new Set();
createInterface({ input: app.stdout }).on('line', (line) => {
  const at = /^FNF-PLACE (\S+) (\S+) (\S+)$/.exec(line);
  if (at) places.set(nameOf.get(at[1]) ?? at[1], [at[2], at[3]]);
  const m = /^FNF-REPORT (\S+) (.*)$/.exec(line);
  if (!m) return;
  const { key, value } = JSON.parse(m[2]);
  if (value?.name) nameOf.set(m[1], value.name[0]);
  got.set(`${nameOf.get(m[1]) ?? m[1]}.${key}`, value);
  wake.forEach((f) => f());
});
const gone = new Promise((r) => app.once('exit', r));
app.on('exit', () => wake.forEach((f) => f()));
const errors = () => [...got.keys()].filter((k) => k.endsWith('.error'));

/** Waits for a report; a script error, the end of the app or `ms` without one end the check. */
const report = (key, ms = 15000) =>
  new Promise((done, fail) => {
    const look = () => {
      if (got.has(key)) return finish(got.get(key));
      if (app.exitCode !== null || errors().length)
        finish(undefined, 'the script or the app ended');
    };
    const finish = (value, why) => {
      clearTimeout(timer);
      wake.delete(look);
      if (why) fail(new Error(`no "${key}": ${why}`));
      else done(value);
    };
    const timer = setTimeout(() => finish(undefined, 'time is up'), ms);
    wake.add(look);
    look();
  });
const latin = (file) => readFileSync(file).toString('latin1');

try {
  console.log('▸ the built-in editor in real windows');
  const a = await report('a.ready');
  check(a?.text === 'ä: 1\r\n', `the shortcut opens the file (${a?.ms} ms to the text)`, a);
  check(/Windows-1252/.test(a?.status) && /CRLF/.test(a?.status), 'it knows how it is written', a);
  check(a?.lang === 'de' && a.colours.every((c) => c.startsWith('#')), 'language and colours', a);
  check(a?.height > 300 && a.save === true, 'the text fills the window, nothing to save', a);
  check(a?.focus === 'TEXTAREA', 'the caret is in it', a);
  const gate = await report('a.gate');
  check(
    gate?.length === 3 && gate.every((c) => c === 'window_not_allowed'),
    'it may do nothing but edit its file',
    gate,
  );
  check((await report('a.saved')) !== undefined, 'Mod+S saves');
  check(latin(files.a) === '\u00e4: 2\r\n', 'in the encoding of the file', latin(files.a));
  check((statSync(files.a).mode & 0o777) === 0o640, 'with its permissions', statSync(files.a).mode);
  await new Promise((r) => setTimeout(r, 50));
  writeFileSync(files.a, 'theirs');
  const conflict = await report('a.conflict');
  check(
    conflict?.focus === 'stay',
    'a file changed by others is not overwritten unasked',
    conflict,
  );
  const violations = await report('a.overwritten');
  check(
    latin(files.a).startsWith('\u00f6') || latin(files.a).includes('\u00f6'),
    'only on demand',
    latin(files.a),
  );
  check(violations?.length === 0, 'nothing was against the policy of the page', violations);

  for (const [key, code] of [
    ['folder', 'not_a_file'],
    ['binary', 'not_text'],
    ['big', 'file_too_large'],
  ]) {
    const said = await report(`main.${key}`);
    check(said === code, `no window for: ${key}`, said);
  }
  check(await report('b.unsaved'), 'a second window with unsaved text');
  // opened in the same moment: a page nobody sees nearly stands still
  const [one, two] = ['a', 'b'].map((n) => places.get(n));
  check(one?.[0] !== two?.[0] && one?.[1] !== two?.[1], 'it does not cover the first', [one, two]);
  check([...nameOf.values()].filter((n) => n === 'b').length === 1, 'one window per file');
  writeFileSync(join(files.signals, 'quit'), '');
  const asked = await report('b.asked');
  check(asked?.focus === 'save-close', 'quitting asks first', asked);
  const code = await Promise.race([gone, new Promise((r) => setTimeout(r, 8000, 'still there'))]);
  check(code === 0, 'then the app is gone', code);
  check(latin(files.b) === 'not saved b\n', 'and the text is on disk', latin(files.b));
  const kept = JSON.parse(readFileSync(join(config, 'session.json'), 'utf8')).editorWindow;
  check(kept?.width > 0, 'the place of the window is remembered', kept);
} catch (e) {
  check(false, e.message, Object.fromEntries(got));
} finally {
  awake?.kill();
  if (app.exitCode === null && app.signalCode === null) {
    app.kill();
    await Promise.race([gone, new Promise((r) => setTimeout(r, 3000))]);
    if (app.exitCode === null && app.signalCode === null) app.kill('SIGKILL');
  }
  if (failed && stderr) console.log(stderr.slice(-1500));
  rmSync(home, { recursive: true, force: true });
}
console.log(failed ? `✖ ${failed} failed` : '✔ all checks passed');
process.exit(failed ? 1 : 0);
