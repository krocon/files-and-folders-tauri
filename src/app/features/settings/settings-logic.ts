import { LayoutId, layoutName } from '../../core/actions/keyboard-layout';
import { Language, LANGUAGES } from '../../core/i18n/languages';
import { SCHEMA, SettingKey } from '../../core/settings/settings.models';
import { SETTINGS_TEXTS } from './settings-texts';

/** Sections of the settings dialog (design 015 E6). */
export type SectionId =
  | 'general'
  | 'view'
  | 'behavior'
  | 'shell'
  | 'palette'
  | 'mcp'
  | 'keyboard'
  | 'tools'
  | 'customize'
  | 'data';

export interface Section {
  readonly id: SectionId;
  /** The settings shown as controls (others have own content). */
  readonly keys: readonly SettingKey[];
}

export const SECTIONS: readonly Section[] = [
  {
    id: 'general',
    keys: [
      'general.language',
      'general.startFolder',
      'general.checkForUpdates',
      'general.diskAccessHint',
    ],
  },
  {
    id: 'view',
    keys: [
      'view.sizeFormat',
      'view.dateFormat',
      'view.density',
      'view.sizeBars',
      'view.downloadRows',
      'view.folderBrackets',
      'view.hideExtension',
      'view.showHidden',
      'view.menuBar',
      'view.dialogKeys',
      'view.columns',
      'view.thumbnailSize',
      'folderMenu.recentOrder',
      'imageOverview.tileSize',
      'imageOverview.sort',
      'imageOverview.tree',
      'imageOverview.treeWidth',
      'imageOverview.largeMode',
    ],
  },
  {
    id: 'behavior',
    keys: [
      'behavior.deleteToTrash',
      'behavior.confirmTrash',
      'behavior.doubleClick',
      'behavior.spaceCalcSize',
      'behavior.propertiesAutoCount',
      'behavior.rememberFolders',
      'behavior.clearMarksOnNavigate',
      'watch.pollNetwork',
      'diskUsage.sizeMode',
      'diskUsage.crossFilesystems',
      'diskUsage.chart',
      'search.recent',
      'search.templates',
      'selectIf.templates',
      'dialogs.recent',
    ],
  },
  {
    id: 'shell',
    keys: [
      'shell.enabled',
      'shell.loginPath',
      'shell.windowsShell',
      'terminal.enabled',
      'terminal.fontSize',
      'terminal.scrollback',
    ],
  },
  {
    id: 'palette',
    keys: [
      'palette.index',
      'palette.roots',
      'palette.excludes',
      'palette.maxMemoryMb',
      'palette.includeHidden',
      'palette.systemSearch',
      'palette.maxHits',
    ],
  },
  // design 071: off by default; the names under "always" are revoked by deleting a line
  { id: 'mcp', keys: ['mcp.enabled', 'mcp.allowContent', 'mcp.roots', 'mcp.clients'] },
  { id: 'keyboard', keys: ['keyboard.layout', 'keyboard.showMap'] },
  // designs 078 and 083: external programs (empty = searched)
  {
    id: 'tools',
    keys: [
      'download.ytDlpPath',
      'download.ffmpegPath',
      'download.jsRuntimePath',
      'metadata.exiftoolPath',
    ],
  },
  { id: 'customize', keys: [] },
  { id: 'data', keys: [] },
];

/** Sections about programs and files of this computer – a browser page has none (design 089 E9). */
const DESKTOP_SECTIONS: ReadonlySet<SectionId> = new Set<SectionId>([
  'shell',
  'mcp',
  'tools',
  'data',
]);

export function sectionsFor(web: boolean): readonly Section[] {
  return web ? SECTIONS.filter((s) => !DESKTOP_SECTIONS.has(s.id)) : SECTIONS;
}

/** A note under the control: when the setting applies, if not at once. */
export const NOTES: Partial<Record<SettingKey, 'restart' | 'newTabs'>> = {
  'general.startFolder': 'restart',
  'view.showHidden': 'newTabs',
};

/** Lower case without diacritics (`Größe` → `grosse`, `ä` → `a`). */
export function fold(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/ß/g, 'ss');
}

/** The searchable text of a setting in the current language: label, help, keywords, values. */
export function settingText(key: SettingKey): string {
  const t = SETTINGS_TEXTS;
  const item = t.items[key];
  const spec = SCHEMA[key];
  const values = spec.type === 'enum' ? spec.values.map((v) => valueLabel(key, v, false)) : [];
  return [item.label, item.help, item.keywords, ...values].join(' ');
}

/** The searchable text of a section with own content (keyboard, tools, …). */
export function sectionText(id: SectionId): string {
  const t = SETTINGS_TEXTS;
  switch (id) {
    case 'keyboard':
      return [t.cat.keyboard, t.keyboardIntro, t.editShortcuts, t.resetShortcuts].join(' ');
    case 'tools':
      return [t.cat.tools, t.toolsIntro, t.editTools].join(' ');
    case 'customize':
      return [t.cat.customize, t.customizeIntro, t.editButtons, t.editFileTypes].join(' ');
    case 'data':
      return [t.cat.data, t.dataIntro, t.export, t.import].join(' ');
    case 'shell':
      return [t.cat.shell, t.shellIntro, t.clearShellHistory].join(' ');
    case 'mcp':
      return [t.cat.mcp, t.mcpIntro, t.mcpSetup, t.mcpShowLog].join(' ');
    default:
      return t.cat[id];
  }
}

/** Every word of the query occurs in the text (diacritics and case ignored). */
export function matches(query: string, text: string): boolean {
  const words = fold(query).split(/\s+/).filter(Boolean);
  const hay = fold(text);
  return words.every((w) => hay.includes(w));
}

export interface SearchHitSection {
  readonly id: SectionId;
  readonly keys: readonly SettingKey[];
  /** The section's own content matched (keyboard, tools, data). */
  readonly content: boolean;
}

/** Matching settings grouped by section; empty query = nothing. */
export function searchSettings(
  query: string,
  hidden: ReadonlySet<SettingKey> = new Set(),
  sections: readonly Section[] = SECTIONS,
): SearchHitSection[] {
  if (!query.trim()) {
    return [];
  }
  const out: SearchHitSection[] = [];
  for (const s of sections) {
    const keys = s.keys.filter((k) => !hidden.has(k) && matches(query, settingText(k)));
    const content = s.keys.length === 0 && matches(query, sectionText(s.id));
    if (keys.length > 0 || content) {
      out.push({ id: s.id, keys, content });
    }
  }
  return out;
}

/** Number of hits (settings + sections with own content). */
export function hitCount(hits: readonly SearchHitSection[]): number {
  return hits.reduce((n, h) => n + h.keys.length + (h.content ? 1 : 0), 0);
}

/** A choice of a setting; "open" in a browser means a download (design 089 E9). */
export function valueLabel(key: SettingKey, value: string, web: boolean): string {
  if (key === 'general.language' && value in LANGUAGES) {
    return LANGUAGES[value as Language].name; // a language is always listed by its own name
  }
  if (key === 'keyboard.layout' && value !== 'auto') {
    return layoutName(value as LayoutId);
  }
  const { values } = SETTINGS_TEXTS;
  const name = web && key === 'behavior.doubleClick' && value === 'open' ? 'download' : value;
  return values[name] ?? value;
}
