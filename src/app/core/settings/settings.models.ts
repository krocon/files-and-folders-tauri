import schemaJson from './settings-schema.json';
import type { LayoutId } from '../actions/keyboard-layout';
import { Language } from '../i18n/i18n';

/**
 * Settings DTOs and schema (design 015 E2). The schema JSON is shared with Rust
 * (`settings.rs` includes it); keep `SettingsValues` in sync with it (spec).
 */
export interface SettingsValues {
  'general.language': 'system' | Language;
  'general.startFolder': 'session' | 'home';
  'general.checkForUpdates': boolean;
  /** macOS: show the hint while Full Disk Access is off. */
  'general.diskAccessHint': boolean;
  'view.sizeFormat': 'binary' | 'decimal' | 'bytes';
  'view.dateFormat': 'locale' | 'iso';
  'view.density': 'condensed' | 'normal' | 'spacious';
  /** A bar behind every size in the list: the largest shown entry fills the column. */
  'view.sizeBars': boolean;
  /**
   * While "Download from URLs" writes a file: one row with the future name and the
   * progress, instead of the `.part`/`.ytdl` files of yt-dlp.
   */
  'view.downloadRows': boolean;
  'view.folderBrackets': boolean;
  'view.hideExtension': boolean;
  'view.showHidden': boolean;
  'view.menuBar': boolean;
  /** How dialog buttons show their keys (design 076 E4). */
  'view.dialogKeys': 'keycap' | 'underline';
  /** The columns of the file list in their order (design 041 E1) – read with `sanitizeColumns`. */
  'view.columns': readonly unknown[];
  /** Tile width of the thumbnail view in px (design 041 E6). */
  'view.thumbnailSize': number;
  /** The drawn keyboard of the shortcut dialog (design 092): labels, and whether it is shown. */
  'keyboard.layout': 'auto' | LayoutId;
  'keyboard.showMap': boolean;
  'folderMenu.recentOrder': 'alpha' | 'recent';
  'behavior.deleteToTrash': boolean;
  'behavior.confirmTrash': boolean;
  'behavior.doubleClick': 'open' | 'view';
  'behavior.spaceCalcSize': boolean;
  /** Properties of a folder count files, subfolders and size by themselves. */
  'behavior.propertiesAutoCount': boolean;
  'behavior.rememberFolders': boolean;
  /** Entering a folder (up, down, back/forward, path) starts without marks; tab switch and restart keep them. */
  'behavior.clearMarksOnNavigate': boolean;
  'watch.pollNetwork': boolean;
  'diskUsage.sizeMode': 'allocated' | 'logical';
  'diskUsage.crossFilesystems': boolean;
  'diskUsage.chart': 'sunburst' | 'treemap';
  'shell.enabled': boolean;
  'shell.loginPath': 'off' | 'login' | 'loginInteractive';
  'shell.windowsShell': 'cmd' | 'powershell';
  'terminal.enabled': boolean;
  'terminal.fontSize': number;
  'terminal.scrollback': number;
  /** Programs of the download dialog (design 078); empty = search the PATH. */
  'download.ytDlpPath': string;
  'download.ffmpegPath': string;
  'download.jsRuntimePath': string;
  /** ExifTool, for reading metadata (design 083); empty = search the PATH. */
  'metadata.exiftoolPath': string;
  'search.recent': readonly unknown[];
  'search.templates': readonly unknown[];
  'selectIf.templates': readonly unknown[];
  'dialogs.recent': readonly unknown[];
  'palette.index': boolean;
  'palette.roots': readonly unknown[];
  'palette.excludes': readonly unknown[];
  'palette.maxMemoryMb': number;
  'palette.includeHidden': boolean;
  'palette.systemSearch': boolean;
  'palette.maxHits': number;
  'mcp.enabled': boolean;
  'mcp.allowContent': boolean;
  'mcp.roots': readonly unknown[];
  'mcp.clients': readonly unknown[];
  'imageOverview.tileSize': number;
  'imageOverview.sort': 'name' | 'date' | 'size' | 'type';
  'imageOverview.tree': boolean;
  'imageOverview.treeWidth': number;
  'imageOverview.largeMode': 'window' | 'screen';
}

export type SettingKey = keyof SettingsValues;

export type SettingSpec =
  | { readonly type: 'bool'; readonly default: boolean }
  | { readonly type: 'enum'; readonly values: readonly string[]; readonly default: string }
  | { readonly type: 'int'; readonly min: number; readonly max: number; readonly default: number }
  | { readonly type: 'string'; readonly default: string; readonly maxLength: number }
  | {
      readonly type: 'json';
      readonly default: unknown;
      readonly maxItems: number;
      readonly maxBytes: number;
    };

export const SCHEMA = schemaJson as unknown as Readonly<Record<SettingKey, SettingSpec>>;
export const SETTING_KEYS = Object.keys(SCHEMA) as SettingKey[];

export const DEFAULTS: SettingsValues = Object.fromEntries(
  SETTING_KEYS.map((k) => [k, SCHEMA[k].default]),
) as unknown as SettingsValues;

/** Row height per density (px); `normal` = the list's `ROW_HEIGHT` (30 px), `spacious` = mr's 34 px. */
export const ROW_HEIGHTS: Readonly<Record<SettingsValues['view.density'], number>> = {
  condensed: 24,
  normal: 30,
  spacious: 34,
};

/** Same rules as Rust `Spec::accepts`. */
export function acceptsValue(spec: SettingSpec, v: unknown): boolean {
  switch (spec.type) {
    case 'bool':
      return typeof v === 'boolean';
    case 'enum':
      return typeof v === 'string' && spec.values.includes(v);
    case 'int':
      return Number.isInteger(v) && (v as number) >= spec.min && (v as number) <= spec.max;
    case 'string':
      // like Rust: counted in characters, no control characters
      return typeof v === 'string' && [...v].length <= spec.maxLength && !/\p{Cc}/u.test(v);
    case 'json':
      return (
        Array.isArray(v) &&
        v.length <= spec.maxItems &&
        new TextEncoder().encode(JSON.stringify(v)).length <= spec.maxBytes
      );
  }
}

export function isSettingKey(key: string): key is SettingKey {
  return Object.prototype.hasOwnProperty.call(SCHEMA, key);
}

/** Equal by value (JSON) – a value equal to the default is not stored. */
export function sameValue(a: unknown, b: unknown): boolean {
  return a === b || JSON.stringify(a) === JSON.stringify(b);
}

export type SettingsWarningCode =
  | 'broken'
  | 'unreadable'
  | 'newer_version'
  | 'invalid_value'
  | 'unknown_dropped'
  | 'not_saved'
  | 'part_skipped'
  | 'part_failed'
  /** Only here, not from Rust (design 091); `key` = name of the language. */
  | 'language_not_loaded';

export interface SettingsWarning {
  readonly code: SettingsWarningCode | string;
  readonly key: string | null;
  readonly path: string | null;
}

export interface LoadedSettings {
  /** Values that differ from the defaults (plus unknown keys of a newer version). */
  readonly settings: Readonly<Record<string, unknown>>;
  readonly warnings: readonly SettingsWarning[];
  readonly persist: boolean;
}

export type SettingsPart =
  | 'settings'
  | 'keymap'
  | 'themes'
  | 'renamePresets'
  | 'tools'
  | 'buttons'
  | 'fileTypes'
  | 'starter'
  | 'fileActions'
  | 'urlDownload'
  | 'connections';
export const SETTINGS_PARTS: readonly SettingsPart[] = [
  'settings',
  'keymap',
  'themes',
  'renamePresets',
  'tools',
  'buttons',
  'fileTypes',
  'starter',
  'fileActions',
  'urlDownload',
  'connections',
];

export interface ImportReport {
  readonly imported: readonly SettingsPart[];
  readonly warnings: readonly SettingsWarning[];
}
