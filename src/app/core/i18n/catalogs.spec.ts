// @ts-expect-error no Node types in the specs; only the report reads and writes files
import { readFileSync, writeFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { compareTexts, Comparison, flatten } from '../../../testing/i18n-compare';
import { ACTION_IDS } from '../actions/action-catalog';
import { CONTRAST_PAIRS } from '../theme/theme-logic';
import { GROUP_LABEL_SOURCES, TOKENS } from '../theme/tokens';
import { CATALOGS, PHRASEBOOKS, setLanguage, useLanguage } from './i18n';
import { Language, LANGUAGE_CODES, LANGUAGES } from './languages';
import '../actions/action-texts';
import '../fs/fs-error-texts';
import '../../features/about/about-texts';
import '../../features/actions/actions-texts';
import '../../features/archive/archive-texts';
import '../../features/attributes/attributes-texts';
import '../../features/checksum/checksum-texts';
import '../../features/columns/columns-texts';
import '../../features/diff/diff-texts';
import '../../features/editor/editor-texts';
import '../../features/cleanfolders/clean-texts';
import '../../features/config/config-texts';
import '../../features/dnd/dnd-logic';
import '../../features/diskusage/disk-usage-texts';
import '../../features/duplicates/duplicates-texts';
import '../../features/flat/flat-texts';
import '../../features/imageoverview/image-overview-texts';
import '../../features/groupfiles/groupfiles-texts';
import '../../features/jobs/job-format';
import '../../features/localserver/local-server-texts';
import '../../features/menus/menu-texts';
import '../../features/metadata/metadata-texts';
import '../../features/mcp/mcp-texts';
import '../../features/mole/mole-texts';
import '../../features/multimkdir/multimkdir-texts';
import '../../features/multirename/multirename-texts';
import '../../features/mrimport/mr-import-texts';
import '../../features/ops/ops-texts';
import '../../features/packagescripts/package-scripts-texts';
import '../../features/palette/palette-texts';
import '../../features/osintegration/os-texts';
import '../../features/preview/preview-texts';
import '../../features/remote/remote-texts';
import '../../features/selectif/select-if-texts';
import '../../features/sync/sync-texts';
import '../../features/search/search-texts';
import '../../features/seriesgroup/series-texts';
import '../../features/settings/settings-texts';
import '../../features/shell/shell-texts';
import '../../features/terminal/terminal-texts';
import '../../features/fileactions/file-actions-texts';
import '../../features/starter/starter-texts';
import '../../features/themes/theme-texts';
import '../../features/theme-studio/shared/studio-texts';
import '../../features/update/update-texts';
import '../../features/diskaccess/disk-access-texts';
import '../../features/urldownload/urldownload-texts';
import '../../features/workspace/texts';
import '../../shared/dialog/dialog-key-texts';
import '../../../web/web-texts';

declare const process: { env: Record<string, string | undefined> };

/** The English texts as they were when the languages were translated last (design 091 E4). */
const SOURCE = 'src/app/i18n/source.json';

/** Same in English and German on purpose (names, symbols, technical terms). */
const SAME = new Set([
  'Terminal',
  'Terminals',
  'OK',
  'MCP',
  'Client',
  'Tool',
  'UTF-8',
  'Server',
  'Port',
  'Port 1–65535.',
  'FTP',
  'FTPS',
  'SFTP',
  'Esc',
  'Name',
  'Tabs',
  'Tab',
  'Filter',
  'Regex',
  'Glob',
  'Text',
  'Tag',
  'Info',
  'Status',
  'Details',
  'Home',
  'Tasks',
  'Tools',
  'Start',
  'Links',
  'Nr.',
  'In',
  'Audio',
  'Videos',
  'Comics',
  'System',
  'Archiv',
  'Syntax',
  'Normal',
  'Bytes',
  'Shell',
  'cmd.exe',
  'PowerShell',
  'Files and Folders',
  'Tauri 2 · Angular · Rust',
  'Marc Kronberg',
  '100 %',
  '–',
  '∞',
  'Hex',
  'Pause',
  'in',
  'Code',
  'Cursor',
  'Tooltip',
  'Buttons',
  'Tool-Konfiguration',
  'min.',
  'max.',
  'Version',
  'Tasks…',
  'Build',
  'Tauri',
  'GuiExpert Table',
  'github.com/krocon/files-and-folders-tauri',
  'macOS',
  'Windows',
  'Linux',
  'Format',
  'ZIP',
  'TAR',
  'TAR.GZ',
  'RAR',
  'Video',
  'Container',
  'Playlist',
  'Extras',
  'macOS (Homebrew)',
  'Windows (winget)',
]);

const LABELS = [
  ...TOKENS.map((t) => t.en ?? t.label),
  ...CONTRAST_PAIRS.map((p) => p.label),
  ...GROUP_LABEL_SOURCES,
  // messages of the import (theme-logic.ts, legacy-theme.ts)
  'The file is not a colour scheme.',
  'The colour scheme has no usable values.',
];

/** Every English text: the catalogs, and the phrase book as "text → text". */
function english(): Map<string, object> {
  const all = new Map([...CATALOGS].filter(([name]) => !name.startsWith('test.')));
  all.set('themeLabels', Object.fromEntries(LABELS.map((l) => [l, l])));
  return all;
}

async function compare(lang: Language): Promise<Comparison> {
  const { default: pack } = await LANGUAGES[lang].load();
  const all: Comparison = { missing: [], obsolete: [], problems: [] };
  for (const [name, en] of english()) {
    const own = compareTexts(en, pack[name] ?? {}, name);
    all.missing.push(...own.missing);
    all.obsolete.push(...own.obsolete);
    all.problems.push(...own.problems);
  }
  all.obsolete.push(...Object.keys(pack).filter((name) => !english().has(name)));
  return all;
}

const flat = (texts: Iterable<readonly [string, object]>): Record<string, string> =>
  Object.assign({}, ...[...texts].map(([name, own]) => flatten(own, name)));

describe('translation catalogs (designs 015, 091)', () => {
  const others = LANGUAGE_CODES.filter((l) => l !== 'en');

  afterEach(() => setLanguage('en'));

  it('registers all catalogs', () => {
    expect(english().size).toBeGreaterThanOrEqual(53);
    expect([...PHRASEBOOKS].filter((n) => !n.startsWith('test.'))).toEqual(['themeLabels']);
    expect(Object.keys(CATALOGS.get('actions')!)).toHaveLength(ACTION_IDS.length);
  });

  for (const lang of others) {
    it(`${lang}: no text lost a value or belongs to nothing`, async () => {
      const { obsolete, problems } = await compare(lang);
      expect(problems).toEqual([]);
      expect(obsolete).toEqual([]);
    });
  }

  it('German is complete – with English it is what every change brings along', async () => {
    expect((await compare('de')).missing).toEqual([]);
  });

  it('no text was forgotten in English', async () => {
    const en = flat(english());
    const same: string[] = [];
    for (const lang of others) {
      const { default: pack } = await LANGUAGES[lang].load();
      for (const [key, text] of Object.entries(flat(Object.entries(pack)))) {
        const words = text.split('\n')[0].replace(/[\d\W]|Zqx./g, '');
        const long = /\s/.test(text.trim()) && words.length > 16;
        const said = /\n|Zqx/i.test(text); // by a function: names and numbers are the same
        if (text === en[key] && !SAME.has(text) && (long || (lang === 'de' && !said))) {
          if (words.length > 2) {
            same.push(`${lang}.${key}: ${text}`);
          }
        }
      }
    }
    expect(same).toEqual([]);
  });

  it('the colour labels follow the language', async () => {
    await useLanguage('de');
    expect(TOKENS[0].label).toBe('Fensterhintergrund');
  });

  // `pnpm i18n:missing` and `pnpm i18n:done` (scripts/i18n.mjs)
  it.runIf(process.env['I18N_REPORT'] || process.env['I18N_DONE'])('report', async () => {
    const now = flat(english());
    if (process.env['I18N_DONE']) {
      writeFileSync(SOURCE, `${JSON.stringify(now, null, 2)}\n`);
      return;
    }
    const then = JSON.parse(readFileSync(SOURCE, 'utf8')) as Record<string, string>;
    const changed = Object.keys(now).filter((k) => k in then && then[k] !== now[k]);
    const report: Record<string, readonly string[]> = {};
    for (const lang of others) {
      report[lang] = (await compare(lang)).missing;
    }
    writeFileSync(process.env['I18N_REPORT']!, JSON.stringify({ changed, missing: report }));
  });
});
