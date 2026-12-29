#!/usr/bin/env node
// The picture of the built-in editor for the README (design 090) – two windows, so it does not
// come from `pnpm screenshots:readme`: the main window and in front of it a file in the editor,
// with a drawn title bar. Writes docs/screenshots/readme/editor.png.
//
//   node scripts/editor-picture.mjs --chrome    (needs `pnpm build` before)
//
// --site: twice as sharp and without the grey ground, to screenshots/site-2x/ (site/README.md).
import { spawnSync } from 'node:child_process';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HOME } from './screenshots/demo-fs.mjs';
import { createHarness } from './screenshots/harness.mjs';
import { parseArgs } from './screenshots/lib.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const args = parseArgs(process.argv.slice(2));
const target = join(
  ROOT,
  args.site ? 'screenshots/site-2x' : 'docs/screenshots/readme',
  'editor.png',
);
const look = { theme: 'classic-norton', platform: 'linux' };
const name = 'docker-compose.yml';
const text = `# the file manager for the shares of the server
services:
  files-and-folders:
    image: ghcr.io/krocon/files-and-folders:latest
    container_name: files-and-folders
    restart: unless-stopped
    ports:
      - "8090:8080"
    environment:
      FNF_PASSWORD: "a long password"
      FNF_EXCLUDE: "/mnt/user/Backup"
      PUID: 99
      PGID: 100
    volumes:
      - /mnt/user/appdata/files-and-folders:/config
      - type: bind
        source: /mnt
        target: /data/mnt
`;

const { chromium } = await import('playwright');
const harness = createHarness(ROOT);
const { baseUrl, close } = await harness.startServer();
const browser = await chromium.launch(args.chrome ? { channel: 'chrome' } : {});
try {
  const context = await browser.newContext(args.site ? { deviceScaleFactor: 2 } : {});
  context.setDefaultTimeout(8000);
  const window = async (size, config) => {
    const page = await context.newPage();
    page.on('console', (m) => m.type() === 'error' && console.error(m.text()));
    page.on('pageerror', (e) => console.error(e.message));
    await page.setViewportSize(size);
    await harness.prepare(page, harness.config({ ...look, ...config }));
    await page.goto(baseUrl);
    return page;
  };
  const picture = async (page) =>
    `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;

  const main = await window({ width: 1280, height: 760 }, {});
  await main.waitForFunction(() => document.body.innerText.includes('IMG_4711.jpg'));
  await main.waitForTimeout(300);
  const editor = await window(
    { width: 720, height: 470 },
    {
      windowLabel: 'editor-1',
      mock: { editorFile: { path: `${HOME}/Documents/${name}`, name, text } },
    },
  );
  await editor.waitForFunction(
    async () => (await document.querySelector('editlicious-editor')?.getValue?.())?.length > 0,
  );
  await editor.waitForTimeout(300); // the caret comes after the text
  for (let i = 0; i < 7; i += 1) await editor.keyboard.press('ArrowDown');
  await editor.keyboard.press('End');
  await editor.waitForTimeout(400);

  const sheet = await context.newPage();
  await sheet.setViewportSize({ width: 1440, height: 800 });
  await sheet.setContent(`<style>
    body { margin: 0; width: 1440px; height: 800px; position: relative; background: ${args.site ? 'none' : '#d9dee6'}; font: 13px system-ui; }
    .app { position: absolute; left: 20px; top: 20px; width: 1280px; border-radius: 8px; box-shadow: ${args.site ? 'none' : '0 6px 24px #0005'}; }
    .win { position: absolute; right: 20px; top: 180px; width: 720px; border-radius: 10px; overflow: hidden; box-shadow: 0 14px 44px #000a, 0 0 0 1px #0006; }
    .bar { height: 30px; line-height: 30px; text-align: center; background: #e9ebef; color: #333; position: relative; }
    .bar i { position: absolute; top: 9px; width: 12px; height: 12px; border-radius: 50%; }
    img { display: block; width: 100%; }
  </style><img class="app" src="${await picture(main)}"><div class="win"><div class="bar"><i style="left:10px;background:#ff5f57"></i><i style="left:30px;background:#febc2e"></i><i style="left:50px;background:#28c840"></i>${name} — Files and Folders</div><img src="${await picture(editor)}"></div>`);
  await sheet.screenshot({ path: target, omitBackground: !!args.site });
} finally {
  await browser.close();
  close();
}
if (args.site) process.exit(0);
const flags = ['--force', '--skip-if-larger', '--strip', '--quality', '70-95'];
const packed = spawnSync('pngquant', [...flags, '--output', target, target]);
console.log(`▣ ${relative(ROOT, target)}${packed.error ? ' (pngquant not found)' : ''}`);
