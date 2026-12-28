// What the screenshot run (run.mjs) and the two-window check of the live colour editor
// (../theme-studio-e2e.mjs) share: the static server for the built frontend, the demo
// data behind mock-backend.js, and actions by shortcut or command palette.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { HOME, PHOTOS, PROJECT, buildDemoFs, demoPhotoSvg, demoTexts } from './demo-fs.mjs';
import { actionLabel, firstBinding, toPlaywrightStrokes } from './lib.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const KEY_DELAY_MS = 120;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
};
const tab = (id, path, extra = {}) => ({
  id,
  path,
  title: path.slice(path.lastIndexOf('/') + 1),
  history: [],
  cursor: null,
  hiddenVisible: false,
  filterActive: false,
  filterText: '',
  table: null,
  ...extra,
});
const session = {
  version: 1,
  activeSide: 'right',
  splitter: 0.5,
  favorites: [PROJECT, PHOTOS],
  recent: [`${HOME}/Downloads`, `${HOME}/Music`, `${HOME}/Documents`],
  panels: {
    left: {
      activeTab: 0,
      tabs: [
        tab('l1', PROJECT, { cursor: `${PROJECT}/src-tauri` }),
        tab('l2', `${HOME}/Downloads`),
        tab('l3', `${HOME}/Music`),
      ],
    },
    right: {
      activeTab: 0,
      tabs: [tab('r1', PHOTOS, { cursor: `${PHOTOS}/IMG_4738.jpg` }), tab('r2', HOME)],
    },
  },
  shell: { visible: false, outputOpen: true, outputHeight: 160 },
};

export function createHarness(root, { lang = 'en' } = {}) {
  const dist = join(root, 'dist', 'files-and-folders-tauri', 'browser');
  const demoFs = buildDemoFs(root);
  const texts = demoTexts(root);
  const actionsDir = join(root, 'src', 'app', 'core', 'actions');
  // a scene may ask for its own platform (`"platform": "macos"`, design 082: Mole is macOS only)
  const keymaps = Object.fromEntries(
    ['linux', 'windows', 'macos'].map((p) => [
      p,
      JSON.parse(readFileSync(join(actionsDir, 'keymaps', `${p}.json`), 'utf8')),
    ]),
  );
  const catalog = readFileSync(join(actionsDir, 'action-catalog.ts'), 'utf8');
  /** What the command palette finds an action by, in the language of the page. */
  const labelOf = (actionId, language) => {
    if (language === 'en') return actionLabel(catalog, actionId);
    const file =
      language === 'de'
        ? join(actionsDir, 'action-catalog.de.ts')
        : join(root, 'src', 'app', 'i18n', language, 'action-catalog.ts');
    const label = new RegExp(`^\\s*${actionId}:\\s*(['"])(.+)\\1,$`, 'm');
    return label.exec(readFileSync(file, 'utf8'))?.[2].replace(/…$/, '');
  };
  const appVersion = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
  const mockScript = readFileSync(join(HERE, 'mock-backend.js'), 'utf8');

  /** Static server for dist/ (SPA fallback to index.html) on a free local port. */
  async function startServer() {
    const server = createServer((req, res) => {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (urlPath.startsWith('/__demo-image/')) {
        res.writeHead(200, { 'content-type': 'image/svg+xml' });
        res.end(demoPhotoSvg(urlPath.slice('/__demo-image/'.length)));
        return;
      }
      let file = normalize(join(dist, urlPath));
      if (!file.startsWith(dist + sep) && file !== dist) {
        res.writeHead(403).end();
        return;
      }
      if (!existsSync(file) || statSync(file).isDirectory()) file = join(dist, 'index.html');
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
      createReadStream(file).pipe(res);
    });
    await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
    return {
      baseUrl: `http://127.0.0.1:${server.address().port}/`,
      close: () => server.close(),
    };
  }

  /** The configuration mock-backend.js answers from. */
  function config({ theme, platform, windowLabel = 'main', settings, mock, language = lang }) {
    return {
      fs: demoFs,
      texts,
      theme,
      platform,
      windowLabel,
      session,
      settings: { 'general.language': language, 'view.dateFormat': 'iso', ...(settings ?? {}) },
      appVersion,
      mock: mock ?? {},
    };
  }

  /** Installs the fake backend in a page, before the app starts. */
  async function prepare(page, cfg) {
    await page.addInitScript({ content: `window.__FNF_SCREENSHOT__ = ${JSON.stringify(cfg)};` });
    await page.addInitScript({ content: mockScript });
  }

  async function pressAction(page, actionId, plat, language = lang) {
    const binding = firstBinding(keymaps[plat], actionId);
    if (binding) {
      for (const stroke of toPlaywrightStrokes(binding, plat)) {
        await page.keyboard.press(stroke);
        await page.waitForTimeout(KEY_DELAY_MS);
      }
      return;
    }
    // no shortcut: through the command palette, by its label
    const label = labelOf(actionId, language);
    if (!label) throw new Error(`unknown action ${actionId}`);
    await pressAction(page, 'OPEN_COMMAND_PALETTE', plat);
    await page.keyboard.type(label, { delay: 10 });
    await page.waitForTimeout(KEY_DELAY_MS * 2);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(KEY_DELAY_MS);
  }

  return { startServer, config, prepare, pressAction };
}
