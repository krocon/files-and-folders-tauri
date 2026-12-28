import { afterEach, describe, expect, it } from 'vitest';
import {
  CATALOGS,
  PHRASEBOOKS,
  TRANSLATED_LANGUAGES,
  TranslatedLanguage,
  setLanguage,
} from './i18n';
import { ACTION_IDS, ACTION_LABELS_EN } from '../actions/action-catalog';
import { ACTION_LABELS_DE } from '../actions/action-catalog.de';
import { ACTION_LABELS_ES } from '../actions/action-catalog.es';
import { ACTION_LABELS_FR } from '../actions/action-catalog.fr';
import { ACTION_LABELS_PL } from '../actions/action-catalog.pl';
import { ACTION_LABELS_RU } from '../actions/action-catalog.ru';
import '../actions/action-texts';
import '../fs/fs-error-texts';
import { CONTRAST_PAIRS } from '../theme/theme-logic';
import { GROUP_LABEL_SOURCES, TOKENS } from '../theme/tokens';
import { THEME_LABELS_DE } from '../theme/theme-labels.de';
import { THEME_LABELS_ES } from '../theme/theme-labels.es';
import { THEME_LABELS_FR } from '../theme/theme-labels.fr';
import { THEME_LABELS_PL } from '../theme/theme-labels.pl';
import { THEME_LABELS_RU } from '../theme/theme-labels.ru';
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
  'English',
  'Deutsch',
  'Français',
  'Español',
  'Polski',
  'Русский',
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

const ACTION_LABELS_BY_LANG: Readonly<
  Record<TranslatedLanguage, Readonly<Record<string, string>>>
> = {
  de: ACTION_LABELS_DE,
  fr: ACTION_LABELS_FR,
  es: ACTION_LABELS_ES,
  pl: ACTION_LABELS_PL,
  ru: ACTION_LABELS_RU,
};

const THEME_LABELS_BY_LANG: Readonly<Record<TranslatedLanguage, Readonly<Record<string, string>>>> =
  {
    de: THEME_LABELS_DE,
    fr: THEME_LABELS_FR,
    es: THEME_LABELS_ES,
    pl: THEME_LABELS_PL,
    ru: THEME_LABELS_RU,
  };

const SAMPLE_ARGS: unknown[] = [2, 'x', 3, 4];

function walk(
  path: string,
  lang: TranslatedLanguage,
  en: unknown,
  tr: unknown,
  problems: string[],
  same: string[],
): void {
  if (typeof en === 'string') {
    if (typeof tr !== 'string' || (tr.trim() === '' && en.trim() !== '')) {
      problems.push(`${lang}.${path}: missing or empty`);
    } else if (lang === 'de' && tr === en && !SAME.has(en) && /[a-z]{3}/i.test(en)) {
      same.push(`${path}: "${en}"`);
    } else if (
      lang !== 'de' &&
      tr === en &&
      !SAME.has(en) &&
      /\s/.test(en.trim()) &&
      en.trim().length > 18 &&
      /[a-z]{3}/i.test(en)
    ) {
      same.push(`${lang}.${path}: "${en}"`);
    }
  } else if (typeof en === 'function') {
    if (typeof tr !== 'function') {
      problems.push(`${lang}.${path}: not a function`);
      return;
    }
    if (tr.length !== (en as (...a: unknown[]) => unknown).length) {
      problems.push(`${lang}.${path}: ${tr.length} instead of ${en.length} parameters`);
    }
    let a: unknown;
    let b: unknown;
    try {
      a = (en as (...x: unknown[]) => unknown)(...SAMPLE_ARGS);
      b = (tr as (...x: unknown[]) => unknown)(...SAMPLE_ARGS);
    } catch {
      return; // the sample arguments do not fit this function's types
    }
    if (typeof a === 'string' && (typeof b !== 'string' || b === '')) {
      problems.push(`${lang}.${path}(): no text`);
    }
  } else if (en && typeof en === 'object') {
    if (!tr || typeof tr !== 'object') {
      problems.push(`${lang}.${path}: missing object`);
      return;
    }
    const ek = Object.keys(en).sort();
    const tk = Object.keys(tr).sort();
    for (const k of ek) {
      walk(
        `${path}.${k}`,
        lang,
        (en as Record<string, unknown>)[k],
        (tr as Record<string, unknown>)[k],
        problems,
        same,
      );
    }
    for (const k of tk.filter((k) => !ek.includes(k))) {
      problems.push(`${lang}.${path}.${k}: only in ${lang}`);
    }
  }
}

describe('translation catalogs (design 015)', () => {
  afterEach(() => setLanguage('en'));

  it('registers all catalogs', () => {
    expect(CATALOGS.size).toBeGreaterThanOrEqual(45);
  });

  it('all five translated languages have every key of English with matching signatures', () => {
    const problems: string[] = [];
    const same: string[] = [];
    for (const lang of TRANSLATED_LANGUAGES) {
      for (const [name, { en, tr }] of CATALOGS) {
        if (name.startsWith('test.')) continue;
        walk(name, lang, en, tr[lang], problems, same);
      }
    }
    expect(problems).toEqual([]);
    expect(same).toEqual([]);
  });

  it('every action has a label in all five translated languages', () => {
    for (const lang of TRANSLATED_LANGUAGES) {
      const labels = ACTION_LABELS_BY_LANG[lang];
      for (const id of ACTION_IDS) {
        expect(labels[id]?.trim(), `${lang}.${id}`).toBeTruthy();
      }
      if (lang === 'de') {
        const untranslated = ACTION_IDS.filter(
          (id) => labels[id] === ACTION_LABELS_EN[id] && !SAME.has(ACTION_LABELS_EN[id]),
        );
        expect(untranslated).toEqual([]);
      }
    }
  });

  it('every colour token, group and contrast pair has a label in all five translated languages', () => {
    const labels = [
      ...TOKENS.map((t) => t.label),
      ...CONTRAST_PAIRS.map((p) => p.label),
      ...GROUP_LABEL_SOURCES,
    ];
    expect(PHRASEBOOKS.has('themeLabels')).toBe(true);
    for (const lang of TRANSLATED_LANGUAGES) {
      const map = THEME_LABELS_BY_LANG[lang];
      expect(
        labels.filter((l) => !(l in map) || !map[l]?.trim()),
        lang,
      ).toEqual([]);
      setLanguage(lang);
      expect(TOKENS[0].label, lang).toBe(map['Window background']);
      setLanguage('en');
    }
  });
});
