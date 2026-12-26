#!/usr/bin/env node
// A picture from a browser (design 088) in the real app – everything but the browser:
//
//   1. drag a picture out of a browser (anywhere: this check reads what the last drag left)
//   2. pnpm tauri build --debug --no-bundle && node scripts/image-drop-app-check.mjs
//
// Starts the **debug** build with HOME in a fresh temp folder and lets a script work in
// its window (src-tauri/src/debug_driver.rs): it sends the events Tauri sends for a drag
// without paths, dropped on the left list. Proves the command on the main thread, the
// hint, the job over the real network and the reloaded list. macOS only (the drag
// pasteboard). Not: the browser's side of the drag, the mouse.
import { spawn } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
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
const root = join(here, '..');
const binary = process.argv[2] ?? join(root, 'src-tauri/target/debug/files-and-folders-tauri');
if (process.platform !== 'darwin') {
  console.log('– only macOS keeps the drag readable after the drop: nothing to check here');
  process.exit(0);
}
if (!existsSync(binary)) {
  console.error(`binary not found: ${binary}\nbuild it with: pnpm tauri build --debug --no-bundle`);
  process.exit(2);
}
const home = realpathSync(mkdtempSync(join(realpathSync(tmpdir()), 'fnf-image-')));
const config = join(home, 'Library/Application Support/io.github.krocon.filesandfolders');
mkdirSync(config, { recursive: true });
writeFileSync(
  join(config, 'settings.json'),
  JSON.stringify({
    version: 1,
    settings: { 'general.language': 'en', 'general.diskAccessHint': false },
  }),
);
// the scripts live outside HOME: the folder the panel shows stays empty
const scripts = realpathSync(mkdtempSync(join(realpathSync(tmpdir()), 'fnf-image-js-')));
const common = readFileSync(join(here, 'theme-studio-app/common.js'), 'utf8');
const body = readFileSync(join(here, 'image-drop-app/main.js'), 'utf8');
const script = join(scripts, 'main.js');
writeFileSync(script, `(() => {\n${common}\n${body}\n})();`);

let failed = 0;
const check = (ok, what, detail) => {
  if (!ok) failed += 1;
  console.log(`  ${ok ? '✓' : '✖'} ${what}${ok ? '' : ` – ${JSON.stringify(detail)}`}`);
};

const awake = spawn('caffeinate', ['-u', '-t', '90']);
const app = spawn(binary, [], {
  env: { ...process.env, HOME: home, FNF_DEBUG_DRIVE_MAIN: script },
  stdio: ['ignore', 'pipe', 'pipe'],
});
const cleanUp = () => {
  awake.kill();
  rmSync(home, { recursive: true, force: true });
  rmSync(scripts, { recursive: true, force: true });
};
// stopped from outside (Ctrl+C, a time limit): never leave the app behind
for (const signal of ['SIGINT', 'SIGTERM'])
  process.on(signal, () => {
    app.kill('SIGKILL');
    cleanUp();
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
  got.set(key, value);
  wake.forEach((f) => f());
});
app.on('exit', () => wake.forEach((f) => f()));

/** Waits for a report; gives up on a script error, the end of the app or after `ms`. */
const report = (key, ms = 25000) =>
  new Promise((done) => {
    const look = () => {
      if (got.has(key)) return finish(got.get(key));
      if (app.exitCode !== null || got.has('error')) finish(undefined);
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
  console.log('▸ a picture from a browser in the real window');
  const dragged = await report('dragged');
  if (dragged === null && !got.has('error')) {
    console.log('  – the last drag carried no picture: drag one out of a browser first');
  } else {
    check(!!dragged?.host, `the drag names a picture (on ${dragged?.host})`, dragged);
    const hint = await report('hint');
    check(hint?.startsWith('Save image here → '), `the hint: “${hint}”`, hint);
    const listed = await report('listed', 60000);
    check(!!listed, `the list shows it: ${listed}`, listed);
    const files = readdirSync(home).filter((n) => n !== 'Library');
    const pictures = files.filter((n) => !n.startsWith('.'));
    check(
      pictures.length === 1 && statSync(join(home, pictures[0])).size > 0,
      `saved as ${pictures[0]} (${pictures[0] ? statSync(join(home, pictures[0])).size : 0} bytes)`,
      files,
    );
    check(!files.some((n) => n.endsWith('.part')), 'no part file stays', files);
  }
  if (got.has('error')) check(false, 'script', got.get('error'));
} finally {
  app.kill();
  await Promise.race([
    new Promise((r) => app.once('exit', r)),
    new Promise((r) => setTimeout(r, 3000)),
  ]);
  if (app.exitCode === null && app.signalCode === null) app.kill('SIGKILL');
  if (failed && stderr) console.log(stderr.slice(-1500));
  cleanUp();
}
console.log(failed ? `✖ ${failed} failed` : '✔ all checks passed');
process.exit(failed ? 1 : 0);
