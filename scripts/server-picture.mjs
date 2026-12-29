#!/usr/bin/env node
// Pictures of the server version (design 089) for the landing page: the real container with the
// pages of this checkout and a made-up Unraid server in a temporary folder. Writes
// screenshots/site-2x/server.png (two shares side by side) and image-overview.png (site/README.md).
//
//   node scripts/server-picture.mjs --chrome    (--image <name>, --out <dir>)
//
// Needs Docker with the image (`docker pull ghcr.io/krocon/files-and-folders` or one built here)
// and `pnpm build:web`. A container and not the bare program: only there the shares are /mnt/user.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { truncateSync, utimesSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoPhotoSvg } from './screenshots/demo-fs.mjs';
import { parseArgs } from './screenshots/lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
const out =
  typeof args.out === 'string' ? resolve(ROOT, args.out) : join(ROOT, 'screenshots/site-2x');
mkdirSync(out, { recursive: true });
const PASSWORD = 'only for the picture';
const MB = 1024 * 1024;
const GB = 1024 * MB;

const IMAGE = typeof args.image === 'string' ? args.image : 'ghcr.io/krocon/files-and-folders';
const web = join(ROOT, 'dist/web/browser');
if (!existsSync(web)) throw new Error('no pages – pnpm build:web');
const docker = (...command) => execFileSync('docker', command, { encoding: 'utf8' });

// ---- the shares (sparse files: they have a size, but take no space) ----------------------

const work = realpathSync(mkdtempSync(join(tmpdir(), 'fnf-server-picture-')));
const mnt = join(work, 'mnt');
const user = join(mnt, 'user');
const stamp = (path, date) => utimesSync(path, new Date(date), new Date(date));
function put(path, size, date) {
  const file = join(user, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, '');
  truncateSync(file, Math.round(size));
  stamp(file, date);
}
for (const d of ['disk1', 'cache', 'user0', 'disks', 'remotes', 'addons']) {
  mkdirSync(join(mnt, d), { recursive: true });
}
const MOVIES = [
  ['A Quiet Harbour (2024).mkv', 7.8, '2026-03-12T21:14'],
  ['Beyond the Ridge (2023).mkv', 12.1, '2025-11-02T19:40'],
  ['Copper Sky (2021).mkv', 5.7, '2025-08-19T23:03'],
  ['Distant Signals (2025).mkv', 14.2, '2026-07-30T11:12'],
  ['Even the Rain (2022).mp4', 3.1, '2025-05-06T18:55'],
  ['Field Notes (2020).mkv', 4.9, '2024-12-24T12:31'],
  ['Night Train North (2019).mkv', 6.5, '2024-10-04T01:20'],
  ['Paper Boats (2024).mkv', 8.8, '2026-02-01T15:07'],
  ['The Lighthouse Keeper (2023).mkv', 11.3, '2025-09-28T21:36'],
];
for (const [name, gb, date] of MOVIES) put(`Movies/${name}`, gb * GB, date);
for (const [name, size, date] of [
  ['Glass Mountain (2026).mkv', 16.9 * GB, '2026-10-12T00:48'],
  ['The Long Thaw (2026).mkv', 9.4 * GB, '2026-11-21T22:10'],
  ['Winter Songs.flac', 393 * MB, '2026-12-01T09:30'],
  ['invoice-2026-11.pdf', 0.18 * MB, '2026-11-30T11:02'],
  ['ubuntu-26.04-live-server-amd64.iso', 3 * GB, '2026-04-23T19:00'],
]) {
  put(`Downloads/${name}`, size, date);
}
put('appdata/plex/db.sqlite', MB, '2026-12-01T09:30');
put('system/docker/docker.img', GB, '2026-12-01T09:30');

const { chromium } = await import('playwright');
const browser = await chromium.launch(args.chrome ? { channel: 'chrome' } : {});
const container = `fnf-picture-${process.pid}`;
try {
  // photos: drawn, not taken – like in the other pictures
  const painter = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const painted = async (folder, name, date, look = '') => {
    const file = join(user, 'Photos', folder, name);
    mkdirSync(dirname(file), { recursive: true });
    await painter.setContent(
      `<style>body{margin:0}svg{width:1200px;height:800px;display:block}</style>${demoPhotoSvg(name + look)}`,
    );
    await painter.screenshot({ path: file, type: 'jpeg', quality: 85 });
    stamp(file, date);
  };
  for (let i = 0; i < 9; i += 1) {
    await painted('Italy 2026', `IMG_${4711 + i * 3}.jpg`, `2026-09-0${1 + i}T10:1${i}`);
    await painted('Norway 2025', `DSC_0${240 + i * 7}.jpg`, `2025-06-1${i}T21:0${i}`, '#warm');
  }
  await painter.close();

  const config = join(work, 'config');
  mkdirSync(config);
  const norton = 'classic-norton';
  writeFileSync(
    join(config, 'themes.json'),
    JSON.stringify({
      version: 1,
      selection: { mode: 'fixed', theme: norton, light: norton, dark: norton },
      themes: [],
    }),
  );
  const port = await new Promise((done) => {
    const s = createServer().listen(0, '127.0.0.1', () => {
      const { port: p } = s.address();
      s.close(() => done(p));
    });
  });
  docker(
    ...['run', '-d', '--name', container, '-p', `127.0.0.1:${port}:8080`],
    ...['-e', `FNF_PASSWORD=${PASSWORD}`, '-v', `${mnt}:/data/mnt`, '-v', `${config}:/config`],
    ...['-v', `${web}:/app/web:ro`, IMAGE],
  );
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i += 1) {
    if (
      await fetch(`${base}/api/health`).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
    if (i > 200) throw new Error('the server does not start');
    await new Promise((r) => setTimeout(r, 50));
  }

  const context = await browser.newContext({
    httpCredentials: { username: 'fnf', password: PASSWORD },
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 2,
    locale: 'en-US',
    userAgent:
      'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36',
  });
  // the shortcuts of Linux, like the other pictures – whatever computer this runs on
  await context.addInitScript(() =>
    Object.defineProperty(navigator, 'platform', { get: () => 'Linux x86_64' }),
  );
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', (e) => console.error(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400 && r.status() !== 401)
      console.error(r.status(), new URL(r.url()).pathname);
  });
  await page.goto(`${base}/`);
  const row = (side, name) =>
    page.locator(`app-file-panel[side="${side}"]`).getByText(name, { exact: true }).first();
  const go = async (side, path, expected) => {
    await page.keyboard.press(side === 'left' ? 'Alt+1' : 'Alt+2');
    await page.keyboard.press('Control+l');
    const field = page.locator(`app-file-panel[side="${side}"] input.path-input`);
    await field.fill(path);
    await field.press('Enter');
    await row(side, expected).waitFor();
  };
  const shot = async (name) => {
    await page.mouse.move(640, 700);
    await page.waitForTimeout(500);
    await page.screenshot({ path: join(out, name) });
    console.log(`▣ ${relative(ROOT, join(out, name))}`);
  };
  await row('left', 'Movies').waitFor();
  await go('right', '/mnt/user/Movies', MOVIES[0][0]);
  await go('left', '/mnt/user/Downloads', 'Winter Songs.flac');
  await row('left', 'Glass Mountain (2026).mkv').click();
  await page.keyboard.press('Space'); // marks and goes on
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space');
  await shot('server.png');

  await go('left', '/mnt/user/Photos', 'Italy 2026');
  await row('left', 'Italy 2026').click();
  await page.keyboard.press('Control+Shift+I');
  await page.getByRole('checkbox', { name: 'Include subfolders' }).click();
  await page.waitForFunction(
    () =>
      [...document.querySelectorAll('img')].filter(
        (i) => /\/thumb\//.test(i.src) && i.naturalWidth > 0,
      ).length >= 12,
  );
  await shot('image-overview.png');
} finally {
  await browser.close();
  try {
    docker('rm', '-f', container);
  } catch {
    // it never started
  }
  rmSync(work, { recursive: true, force: true });
}
