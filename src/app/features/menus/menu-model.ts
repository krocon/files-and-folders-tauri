import { ACTIONS, ActionId } from '../../core/actions/action-catalog';
import {
  ActionState,
  ExtraAction,
  ExtraMenuNode,
  MenuChoice,
} from '../../core/actions/action.service';
import { Platform } from '../../core/actions/platform';
import { canonicalShortcut } from '../../core/actions/shortcut';
import {
  MenuItemEnabled,
  NativeMenuNode,
  NativeMenuSpec,
  PredefinedItem,
} from '../../core/menu/menu.models';
import { MenuItem } from '../workspace/context-menu';
import { MENU_TEXTS } from './menu-texts';
import { ACT_TEXTS } from '../actions/actions-texts';

/**
 * Menu definitions (design 014): every entry is an action id of the catalog – the
 * menus only arrange them. `'-'` = separator, `'@tools'` = the tools of
 * `tools.json` (extra actions, design 011 E4), `'@starter'` = the user's starter menu
 * (`starter.json`, design 032), `'@fileActions'` = the double-click actions whose pattern
 * matches the file under the cursor (`file-actions.json`, design 072; HTML menus only),
 * `'@columns'` = the columns of the file list as check entries (design 041 E8).
 */
export type MenuDef =
  | ActionId
  | '-'
  | '@tools'
  | '@starter'
  | '@fileActions'
  | '@localServer'
  | '@themes'
  | '@columns'
  | { readonly sub: string; readonly items: readonly MenuDef[] }
  | { readonly native: PredefinedItem }
  | { readonly heading: string }
  | { readonly when: 'macos' | 'notMacos'; readonly items: readonly MenuDef[] };

export interface TopMenu {
  readonly id: string;
  readonly label: string;
  readonly items: readonly MenuDef[];
  /** Only in the native macOS menu (the application menu). */
  readonly macosOnly?: boolean;
}

/** What the menus need from the {@link ActionService} (keeps the model testable). */
export interface MenuSource {
  state(id: ActionId): ActionState;
  /** This host has the action (design 089 E9); absent = it has all. */
  offered?(id: ActionId): boolean;
  shortcutLabel(id: ActionId): string;
  shortcuts(id: ActionId): readonly string[];
  extras(): readonly ExtraAction[];
  extraShortcutLabel(id: string): string;
  /** Enabled and not vetoed (e.g. no tools inside an archive, design 016). */
  extraReady(id: string): boolean;
  /** The starter menu (design 032); absent = empty. */
  starterTree?(): readonly ExtraMenuNode[];
  /** The colour schemes as radio entries (design 070); absent = none. */
  themeChoices?(): readonly MenuChoice[];
  /** The columns of the file list as check entries (design 041); absent = none. */
  columnChoices?(): readonly MenuChoice[];
  /** Dynamic local web server entries for the context menu; absent = none. */
  localServerItems?(): readonly MenuItem[];
}

/** Extra actions of the tools (`tool:<id>`), not those of the starter menu. */
export const TOOL_ID_PREFIX = 'tool:';

/** Extra actions of the double-click rules (`fileaction:<id>`). */
export const FILE_ACTION_ID_PREFIX = 'fileaction:';

/** The rules that can run on the file under the cursor – one entry per command. */
function fileActionExtras(src: MenuSource): readonly ExtraAction[] {
  const labels = new Set<string>();
  return src.extras().filter((x) => {
    if (!x.id.startsWith(FILE_ACTION_ID_PREFIX) || !src.extraReady(x.id) || labels.has(x.label)) {
      return false;
    }
    labels.add(x.label);
    return true;
  });
}

function toolExtras(src: MenuSource): readonly ExtraAction[] {
  return src.extras().filter((x) => x.id.startsWith(TOOL_ID_PREFIX));
}

/** Labels are getters: they follow the language (design 015) instead of being read at load. */
const T = MENU_TEXTS;

const COPY_AS: MenuDef = {
  get sub() {
    return T.copyAs;
  },
  items: [
    'COPY_2_CLIPBOARD_NAMES',
    'COPY_2_CLIPBOARD_FULLNAMES',
    'COPY_2_CLIPBOARD_NAMES_AS_JSON',
    'COPY_2_CLIPBOARD_FULLNAMES_AS_JSON',
  ],
};
/** The columns of the file list: a check entry each, then the dialog (design 041 E8). */
export const COLUMN_MENU: readonly MenuDef[] = ['@columns', '-', 'OPEN_COLUMNS_DLG'];
const COLUMNS: MenuDef = {
  get sub() {
    return T.columns;
  },
  items: COLUMN_MENU,
};
/** Right click on the column header: the columns and the view modes. */
export const HEADER_MENU: readonly MenuDef[] = [
  ...COLUMN_MENU,
  '-',
  'VIEW_MODE_FULL',
  'VIEW_MODE_BRIEF',
  'VIEW_MODE_THUMBNAILS',
];
/** Selection helpers of a duplicate tab (design 016 E6). */
const DUP_MARK: MenuDef = {
  get sub() {
    return T.duplicates;
  },
  items: [
    'DUP_APPLY_RULES',
    'DUP_RULES_DLG',
    'DUP_DELETE_MARKED',
    'DUP_KEEP_THIS',
    '-',
    'DUP_NEXT_GROUP',
    'DUP_PREV_GROUP',
    '-',
    'DUP_MARK_KEEP_NEWEST',
    'DUP_MARK_KEEP_OLDEST',
    'DUP_MARK_KEEP_FIRST',
  ],
};
const WITH_TOOL: MenuDef = {
  get sub() {
    return T.openWithTool;
  },
  items: ['@tools', '-', 'OPEN_TOOLS_DLG'],
};

/** The menu bar (design 014 E8) – native on macOS, in the window elsewhere. */
export const MENU_BAR: readonly TopMenu[] = [
  {
    id: 'app',
    get label() {
      return T.appName;
    },
    macosOnly: true,
    items: [
      { native: 'about' },
      'CHECK_FOR_UPDATES',
      'OPEN_DISK_ACCESS_DLG',
      '-',
      'OPEN_SETUP_DLG',
      'OPEN_SHORTCUT_DLG',
      '-',
      { native: 'services' },
      '-',
      { native: 'hide' },
      { native: 'hideOthers' },
      { native: 'showAll' },
      '-',
      { native: 'quit' },
    ],
  },
  {
    id: 'file',
    get label() {
      return T.file;
    },
    items: [
      'NAVIGATE_OPEN',
      'OPEN_IN_NEW_TAB',
      'OPEN_VIEW_DLG',
      'OPEN_METADATA_VIEW',
      'OPEN_EDIT_DLG',
      'OPEN_INTERNAL_EDITOR',
      '-',
      'OPEN_CREATE_FILE_DLG',
      'OPEN_MKDIR_DLG',
      'OPEN_MULTIMKDIR_DLG',
      '-',
      'OPEN_COPY_DLG',
      'OPEN_MOVE_DLG',
      'OPEN_LINK_DLG',
      'OPEN_RENAME_DLG',
      'RENAME_INLINE',
      'OPEN_DELETE_DLG',
      'DELETE_PERMANENT',
      '-',
      'OPEN_PACK_DLG',
      'OPEN_UNPACK_DLG',
      '-',
      'OPEN_ATTRIBUTE_DLG',
      'OPEN_CHANGE_ATTRIBUTES_DLG',
      { when: 'notMacos', items: ['-', 'QUIT_APP'] },
    ],
  },
  {
    id: 'edit',
    get label() {
      return T.edit;
    },
    items: [
      {
        when: 'macos',
        items: [
          { native: 'undo' },
          { native: 'redo' },
          '-',
          { native: 'cut' },
          { native: 'copy' },
          { native: 'paste' },
          { native: 'selectAll' },
          '-',
        ],
      },
      // after the native Paste: text fields keep ⌘V, the file list gets it from the dispatcher
      'PASTE_FILES',
      '-',
      'SELECT_ALL',
      'DESELECT_ALL',
      'INVERT_MARKS',
      'TOGGLE_MARK_AND_ADVANCE',
      'OPEN_MARK_PATTERN_DLG',
      'OPEN_UNMARK_PATTERN_DLG',
      'OPEN_SELECT_IF_DLG',
      DUP_MARK,
      '-',
      COPY_AS,
    ],
  },
  {
    id: 'view',
    get label() {
      return T.view;
    },
    items: [
      'RELOAD_DIR',
      'CANCEL_LOADING',
      'TOGGLE_HIDDEN_FILES',
      'TOGGLE_FILTER',
      'CALC_DIR_SIZES',
      'TOGGLE_FLAT_VIEW',
      'TOGGLE_FLAT_VIEW_DIRS',
      'TOGGLE_IMAGE_OVERVIEW',
      '-',
      // design 041: how the tab shows its folder, and which columns
      'VIEW_MODE_FULL',
      'VIEW_MODE_BRIEF',
      'VIEW_MODE_THUMBNAILS',
      COLUMNS,
      '-',
      'QUICK_VIEW',
      'DISK_USAGE_TOGGLE_CHART',
      'DISK_USAGE_SHOW_CHART',
      'DISK_USAGE_LARGEST',
      '-',
      // the helpers of both live one level down, so the menu stays short (056: ≤ 25 entries)
      'TOGGLE_SHELL',
      {
        get sub() {
          return T.shellBar;
        },
        items: [
          'SHELL_INSERT_NAMES',
          'SHELL_INSERT_PATHS',
          'SHELL_CLEAR_OUTPUT',
          'SHELL_LOGIN_STATUS',
        ],
      },
      'TOGGLE_TERMINAL',
      {
        get sub() {
          return T.terminal;
        },
        items: [
          'FOCUS_TERMINAL',
          '-',
          'TERMINAL_NEW_TAB',
          'TERMINAL_CLOSE_TAB',
          'TERMINAL_SPLIT',
          '-',
          'TERMINAL_FIND',
          'TERMINAL_CLEAR',
          'TERMINAL_CD_HERE',
          '-',
          'TERMINAL_KILL_ALL',
        ],
      },
      '-',
      'SPLITTER_RESET',
      { when: 'notMacos', items: ['TOGGLE_FULLSCREEN'] },
      '-',
      // the colour schemes by name (design 070), the picker with thumbnails on top
      {
        get sub() {
          return T.colourScheme;
        },
        items: [
          'OPEN_THEME_PICKER',
          '-',
          '@themes',
          '-',
          'NEXT_THEME',
          'THEME_FOLLOW_SYSTEM',
          'OPEN_THEMES_DLG',
          'OPEN_THEME_STUDIO',
          'THEME_STUDIO_PICK',
        ],
      },
      '-',
      'OPEN_ACTIONS_MENU',
    ],
  },
  {
    id: 'go',
    get label() {
      return T.go;
    },
    items: [
      'NAVIGATE_PARENT',
      'NAVIGATE_BACK',
      'NAVIGATE_FORWARD',
      'OPEN_CHDIR_DLG',
      '-',
      'OPEN_FOLDER_MENU_LEFT',
      'OPEN_FOLDER_MENU_RIGHT',
      'OPEN_FOLDER_FINDER_DLG',
      'OPEN_COMMAND_PALETTE',
      'OPEN_GOTO_ANYTHING_DLG',
      'OPEN_DO_ANYTHING_DLG',
      'GOTO_FILE',
      'TOGGLE_FAVORITE',
      '-',
      'OPEN_CONNECTIONS_DLG',
      'REMOTE_RECONNECT',
      'REMOTE_DISCONNECT',
      '-',
      'REVEAL_IN_FILE_MANAGER',
      'OPEN_TERMINAL_HERE',
    ],
  },
  // the file tools of the Actions menu's third column (056, Total Commander: "Commands")
  {
    id: 'commands',
    get label() {
      return T.commands;
    },
    items: [
      'OPEN_FIND_DLG',
      'RERUN_SEARCH',
      '-',
      'OPEN_MULTIRENAME_DLG',
      'UNDO_RENAME',
      'OPEN_GROUPFILES_DLG',
      'OPEN_SERIES_GROUP_DLG',
      'OPEN_DELETE_EMPTY_FOLDERS_DLG',
      // Mole drives a macOS program (design 082)
      { when: 'macos', items: ['OPEN_MOLE_CLEAN_DLG'] },
      '-',
      'COMPARE_FILES',
      'COMPARE_DIRS',
      'OPEN_SYNC_DIRS_DLG',
      '-',
      'OPEN_FIND_DUPLICATES_DLG',
      {
        get sub() {
          return T.checksums;
        },
        items: ['OPEN_CHECKSUM_CREATE_DLG', 'CHECKSUM_VERIFY', 'COPY_CHECKSUM'],
      },
      'OPEN_DISK_USAGE',
      'OPEN_DISK_USAGE_VOLUME',
      'OPEN_URL_DOWNLOAD_DLG',
      '-',
      'LOCAL_SERVER_OPEN',
      'LOCAL_SERVER_STOP',
      '-',
      WITH_TOOL,
      'OPEN_CALL_ACTION_DLG',
    ],
  },
  // the fourth column of the Actions menu: configuration (056)
  {
    id: 'tools',
    get label() {
      return T.tools;
    },
    items: [
      { when: 'notMacos', items: ['OPEN_SETUP_DLG'] },
      'OPEN_THEMES_DLG',
      'OPEN_THEME_STUDIO',
      'OPEN_BUTTON_CONFIG_DLG',
      'OPEN_TOOL_CONFIG_DLG',
      'OPEN_STARTER_CONFIG_DLG',
      'OPEN_FILE_ACTIONS_DLG',
      'OPEN_FILETYPE_CONFIG_DLG',
      'OPEN_SHORTCUT_DLG',
      '-',
      'MCP_SHOW_LOG',
      'MCP_DISCONNECT_ALL',
      '-',
      'OPEN_IMPORT_OLD_CONFIG_DLG',
    ],
  },
  {
    id: 'start',
    get label() {
      return T.start;
    },
    items: ['@starter', '-', 'OPEN_STARTER_CONFIG_DLG'],
  },
  {
    id: 'window',
    get label() {
      return T.window;
    },
    items: [
      {
        when: 'macos',
        items: [{ native: 'minimize' }, { native: 'maximize' }, { native: 'fullscreen' }, '-'],
      },
      'TOGGLE_PANEL',
      'SELECT_LEFT_PANEL',
      'SELECT_RIGHT_PANEL',
      '-',
      'SWAP_PANELS',
      'SWAP_PANELS_WITH_TABS',
      'TARGET_EQUALS_SOURCE',
      'OPEN_CURSOR_IN_LEFT',
      'OPEN_CURSOR_IN_RIGHT',
      '-',
      'NEXT_TAB',
      'PREV_TAB',
      'CLONE_TAB',
      'CLOSE_TAB',
      'MOVE_TAB_LEFT',
      'MOVE_TAB_RIGHT',
      'MOVE_TAB_TO_OTHER_SIDE',
      'COPY_TAB_TO_OTHER_SIDE',
      '-',
      'OPEN_TASK_DLG',
    ],
  },
  {
    id: 'help',
    get label() {
      return T.help;
    },
    items: [
      'OPEN_SHORTCUT_DLG',
      'OPEN_COMMAND_PALETTE',
      { when: 'notMacos', items: ['-', 'CHECK_FOR_UPDATES', 'OPEN_ABOUT_DLG'] },
    ],
  },
];

/** The starter menu as a popup – Alt+S at the list, Start ▴ in the button bar (design 032). */
export const STARTER_POPUP: readonly MenuDef[] = ['@starter', '-', 'OPEN_STARTER_CONFIG_DLG'];

/** Where a context menu was opened (design 014 E2). */
export type ContextKind =
  | 'file'
  | 'archiveFile'
  | 'folder'
  | 'marked'
  | 'resultMarked'
  | 'empty'
  | 'result'
  | 'resultFolder'
  | 'archive';

const MARKED_ITEMS: readonly MenuDef[] = [
  'OPEN_COPY_DLG',
  'OPEN_MOVE_DLG',
  'OPEN_DELETE_DLG',
  'COMPARE_FILES',
  'OPEN_MULTIRENAME_DLG',
  'OPEN_GROUPFILES_DLG',
  'OPEN_DELETE_EMPTY_FOLDERS_DLG',
  'OPEN_PACK_DLG',
  'OPEN_UNPACK_DLG',
  'OPEN_DISK_USAGE',
  '-',
  WITH_TOOL,
  COPY_AS,
  'OPEN_ATTRIBUTE_DLG',
  'OPEN_CHANGE_ATTRIBUTES_DLG',
  '-',
  'DESELECT_ALL',
  'INVERT_MARKS',
  'OPEN_SELECT_IF_DLG',
];

const CONTEXT: Readonly<Record<ContextKind, readonly MenuDef[]>> = {
  file: [
    'NAVIGATE_OPEN',
    '@fileActions',
    '@localServer',
    'OPEN_VIEW_DLG',
    'OPEN_METADATA_VIEW',
    'OPEN_EDIT_DLG',
    'OPEN_INTERNAL_EDITOR',
    WITH_TOOL,
    '-',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_RENAME_DLG',
    'OPEN_DELETE_DLG',
    '-',
    COPY_AS,
    'REVEAL_IN_FILE_MANAGER',
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
  ],
  // the cursor is on a ZIP/TAR file (design 016): open it like a folder or unpack it
  archiveFile: [
    'NAVIGATE_OPEN',
    'OPEN_IN_NEW_TAB',
    'OPEN_UNPACK_DLG',
    WITH_TOOL,
    '-',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_RENAME_DLG',
    'OPEN_DELETE_DLG',
    '-',
    COPY_AS,
    'REVEAL_IN_FILE_MANAGER',
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
  ],
  folder: [
    'NAVIGATE_OPEN',
    'OPEN_IN_NEW_TAB',
    '@localServer',
    'CALC_DIR_SIZES',
    'OPEN_DISK_USAGE',
    WITH_TOOL,
    '-',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_RENAME_DLG',
    'OPEN_DELETE_DLG',
    // the folder under the cursor is what "clean folders" judges (design 077 E5)
    'OPEN_DELETE_EMPTY_FOLDERS_DLG',
    '-',
    COPY_AS,
    'REVEAL_IN_FILE_MANAGER',
    'OPEN_TERMINAL_HERE',
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
  ],
  marked: MARKED_ITEMS,
  resultMarked: ['OPEN_IN_NEW_TAB', '-', ...MARKED_ITEMS],
  empty: [
    'OPEN_MKDIR_DLG',
    'OPEN_CREATE_FILE_DLG',
    'OPEN_MULTIMKDIR_DLG',
    'PASTE_FILES',
    '-',
    'RELOAD_DIR',
    'TOGGLE_HIDDEN_FILES',
    'TOGGLE_FILTER',
    '-',
    'SELECT_ALL',
    'OPEN_MARK_PATTERN_DLG',
    'OPEN_SELECT_IF_DLG',
    '-',
    // no REVEAL_IN_FILE_MANAGER / CALC_DIR_SIZES: they act on the cursor row,
    // which a click on free space does not move (review 014 #2)
    'OPEN_TERMINAL_HERE',
  ],
  result: [
    'GOTO_FILE',
    'OPEN_IN_NEW_TAB',
    'NAVIGATE_OPEN',
    '@fileActions',
    '@localServer',
    'OPEN_VIEW_DLG',
    'OPEN_METADATA_VIEW',
    'OPEN_EDIT_DLG',
    'OPEN_INTERNAL_EDITOR',
    WITH_TOOL,
    '-',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_DELETE_DLG',
    '-',
    COPY_AS,
    'REVEAL_IN_FILE_MANAGER',
    'RERUN_SEARCH',
    DUP_MARK,
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
  ],
  // a folder in a result tab (060): open it here or as a normal folder tab next to the result;
  // no View/Edit (they do nothing on a folder)
  resultFolder: [
    'NAVIGATE_OPEN',
    'OPEN_IN_NEW_TAB',
    'GOTO_FILE',
    '@localServer',
    WITH_TOOL,
    '-',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_DELETE_DLG',
    '-',
    COPY_AS,
    'REVEAL_IN_FILE_MANAGER',
    'RERUN_SEARCH',
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
  ],
  // inside an archive (read-only, design 016): extract, marks, names
  archive: [
    'NAVIGATE_OPEN',
    'OPEN_UNPACK_DLG',
    'OPEN_COPY_DLG',
    '-',
    COPY_AS,
    '-',
    'SELECT_ALL',
    'DESELECT_ALL',
    'INVERT_MARKS',
    'OPEN_MARK_PATTERN_DLG',
    'OPEN_SELECT_IF_DLG',
  ],
};

/** Definitions of a context menu; `marked` > 0 adds the heading "N marked entries". */
export function contextMenuFor(kind: ContextKind, marked = 0): readonly MenuDef[] {
  if (kind === 'marked' || kind === 'resultMarked' || (kind === 'archive' && marked > 0)) {
    return [{ heading: T.marked(marked) }, ...CONTEXT[kind]];
  }
  return CONTEXT[kind];
}

/** Which context a right click / Shift+F10 means (design 014 E2/E3). */
export function contextKind(input: {
  readonly resultTab: boolean;
  readonly markedCount: number;
  /** Entry under the cursor (after the right click moved it), null on free space or `..`. */
  readonly entry: { readonly kind: string } | null;
  /** The panel shows a folder inside an archive (design 016). */
  readonly inArchive?: boolean;
  /** The entry is a ZIP/TAR file (`isArchiveEntry`). */
  readonly archiveFile?: boolean;
}): ContextKind {
  if (input.inArchive) {
    return 'archive';
  }
  if (input.markedCount > 0) {
    return input.resultTab && input.entry !== null ? 'resultMarked' : 'marked';
  }
  if (!input.entry) {
    return 'empty';
  }
  if (input.resultTab) {
    return input.entry.kind === 'directory' ? 'resultFolder' : 'result';
  }
  if (input.entry.kind === 'directory') {
    return 'folder';
  }
  return input.archiveFile ? 'archiveFile' : 'file';
}

function expand(defs: readonly MenuDef[], platform: Platform): MenuDef[] {
  const out: MenuDef[] = [];
  for (const d of defs) {
    if (typeof d === 'object' && 'when' in d) {
      if ((d.when === 'macos') === (platform === 'macos')) {
        out.push(...expand(d.items, platform));
      }
    } else {
      out.push(d);
    }
  }
  return out;
}

/** No separator first, last or twice in a row (a hidden tool list can leave one). */
function tidy<T>(items: T[], isSeparator: (t: T) => boolean): T[] {
  const out: T[] = [];
  for (const item of items) {
    if (isSeparator(item) && (out.length === 0 || isSeparator(out[out.length - 1]))) {
      continue;
    }
    out.push(item);
  }
  while (out.length > 0 && isSeparator(out[out.length - 1])) {
    out.pop();
  }
  return out;
}

let separatorSeq = 0;

/** Definitions → items of the HTML menus (label, badge, dimmed + hint). Native-only entries are left out. */
export function resolveMenu(
  defs: readonly MenuDef[],
  src: MenuSource,
  platform: Platform,
  labels: Readonly<Record<string, string>> = {},
): MenuItem[] {
  const items: MenuItem[] = [];
  for (const d of expand(defs, platform)) {
    if (d === '-') {
      items.push({ id: `-${++separatorSeq}`, label: '', separator: true });
    } else if (d === '@tools') {
      for (const x of toolExtras(src)) {
        items.push(extraItem(x, src));
      }
    } else if (d === '@fileActions') {
      for (const x of fileActionExtras(src)) {
        items.push(extraItem(x, src));
      }
    } else if (d === '@localServer') {
      if (src.offered?.('LOCAL_SERVER_OPEN') ?? true) {
        items.push(...(src.localServerItems?.() ?? []));
      }
    } else if (d === '@starter') {
      if (src.offered?.('OPEN_STARTER_MENU') ?? true) {
        items.push(...starterItems(src.starterTree?.() ?? [], src));
      }
    } else if (d === '@themes' || d === '@columns') {
      const choices = d === '@themes' ? src.themeChoices?.() : src.columnChoices?.();
      for (const c of choices ?? []) {
        items.push({ id: c.id, label: c.label, checked: c.checked });
      }
    } else if (typeof d === 'string') {
      if (!(src.offered?.(d) ?? true)) {
        continue;
      }
      const state = src.state(d);
      items.push({
        id: d,
        label: labels[d] ?? ACTIONS[d].label,
        shortcut: src.shortcutLabel(d),
        disabled: state !== 'ready',
        hint: state === 'unavailable' ? T.comingIn(ACTIONS[d].availableIn) : undefined,
      });
    } else if ('sub' in d) {
      const children = resolveMenu(d.items, src, platform, labels);
      if (children.length === 0) {
        continue; // nothing of it on this host
      }
      items.push({
        id: `sub:${d.sub}`,
        label: d.sub,
        children,
        disabled: children.every((c) => c.disabled || c.separator),
      });
    } else if ('heading' in d) {
      items.push({ id: `h:${d.heading}`, label: d.heading, heading: true });
    }
  }
  return tidy(items, (i) => i.separator === true);
}

function extraItem(x: ExtraAction, src: MenuSource): MenuItem {
  return {
    id: x.id,
    label: x.label,
    shortcut: src.extraShortcutLabel(x.id),
    disabled: !src.extraReady(x.id),
    hint: x.hint,
  };
}

/** The starter tree → HTML menu items (an empty starter menu says so, dimmed). */
function starterItems(nodes: readonly ExtraMenuNode[], src: MenuSource, top = true): MenuItem[] {
  const out: MenuItem[] = [];
  for (const n of nodes) {
    if (n.kind === 'separator') {
      out.push({ id: `-${++separatorSeq}`, label: '', separator: true });
    } else if (n.kind === 'sub') {
      const children = starterItems(n.items, src, false);
      out.push({
        id: `sub:starter:${++separatorSeq}`,
        label: n.label,
        children: children.length > 0 ? children : [emptyStarter()],
        disabled: children.every((c) => c.disabled || c.separator),
      });
    } else {
      const x = src.extras().find((e) => e.id === n.id);
      if (x) {
        out.push(extraItem(x, src));
      }
    }
  }
  return top && out.length === 0 ? [emptyStarter()] : tidy(out, (i) => i.separator === true);
}

function emptyStarter(): MenuItem {
  return { id: `starter-empty:${++separatorSeq}`, label: T.starterEmpty, disabled: true };
}

/**
 * Labels of the menu bar (056): an action of the Actions menu ▴ has the same name in both
 * menus – the Actions menu's words (mr, curated in 054/055); all others the catalog's.
 */
export function menuBarLabels(): Readonly<Record<string, string>> {
  return ACT_TEXTS.menu;
}

/** The menu bar for the HTML menus of Windows/Linux. */
export function resolveMenuBar(
  src: MenuSource,
  platform: Platform,
): { id: string; label: string; items: MenuItem[] }[] {
  return MENU_BAR.filter((m) => !m.macosOnly || platform === 'macos')
    .map((m) => ({
      id: m.id,
      label: m.label,
      items: resolveMenu(m.items, src, platform, menuBarLabels()),
    }))
    .filter((m) => m.items.length > 0);
}

/**
 * The native menu (design 014 E6/E7): shortcuts in keymap notation (the first one,
 * like the badges – Rust keeps only the safe ones); `blocked` (a dialog is open)
 * disables every action but leaves the native Edit items working.
 */
export function toNativeSpec(
  src: MenuSource,
  platform: Platform,
  blocked: boolean,
): NativeMenuSpec {
  const nodes = (defs: readonly MenuDef[]): NativeMenuNode[] => {
    const out: NativeMenuNode[] = [];
    for (const d of expand(defs, platform)) {
      if (d === '-') {
        out.push({ kind: 'separator' });
      } else if (d === '@tools') {
        for (const x of toolExtras(src)) {
          out.push(extraNode(x));
        }
      } else if (d === '@fileActions' || d === '@localServer') {
        // depends on the cursor row: only in the context menus
      } else if (d === '@starter') {
        out.push(...starterNodes(src.starterTree?.() ?? []));
      } else if (d === '@themes' || d === '@columns') {
        const choices = d === '@themes' ? src.themeChoices?.() : src.columnChoices?.();
        for (const c of choices ?? []) {
          out.push({
            kind: 'item',
            id: c.id,
            label: nativeLabel(c.label),
            accelerator: null,
            enabled: !blocked,
            checked: c.checked,
          });
        }
      } else if (typeof d === 'string') {
        out.push({
          kind: 'item',
          id: d,
          label: nativeLabel(menuBarLabels()[d] ?? ACTIONS[d].label),
          accelerator: nativeAccelerator(src.shortcuts(d)[0]),
          enabled: !blocked && src.state(d) === 'ready',
        });
      } else if ('sub' in d) {
        out.push({ kind: 'submenu', label: nativeLabel(d.sub), items: nodes(d.items) });
      } else if ('native' in d) {
        out.push({ kind: 'predefined', name: d.native });
      }
    }
    return tidy(out, (n) => n.kind === 'separator');
  };
  const extraNode = (x: ExtraAction): NativeMenuNode => {
    const shown = src.extraShortcutLabel(x.id) !== '' && x.shortcut;
    return {
      kind: 'item',
      id: x.id,
      label: nativeLabel(x.label),
      accelerator: shown ? nativeAccelerator(canonicalShortcut(x.shortcut!, platform)) : null,
      enabled: !blocked && src.extraReady(x.id),
    };
  };
  // ids of the dimmed "no entries" item – unique per spec, stable for the structure key
  let empty = 0;
  const emptyNode = (): NativeMenuNode => ({
    kind: 'item',
    id: `starter-empty:${++empty}`,
    label: nativeLabel(T.starterEmpty),
    accelerator: null,
    enabled: false,
  });
  const starterNodes = (tree: readonly ExtraMenuNode[], top = true): NativeMenuNode[] => {
    const out: NativeMenuNode[] = [];
    for (const n of tree) {
      if (n.kind === 'separator') {
        out.push({ kind: 'separator' });
      } else if (n.kind === 'sub') {
        const items = starterNodes(n.items, false);
        out.push({
          kind: 'submenu',
          label: nativeLabel(n.label),
          items: items.length > 0 ? items : [emptyNode()],
        });
      } else {
        const x = src.extras().find((e) => e.id === n.id);
        if (x) {
          out.push(extraNode(x));
        }
      }
    }
    return top && out.length === 0 ? [emptyNode()] : tidy(out, (o) => o.kind === 'separator');
  };
  return {
    menus: MENU_BAR.filter((m) => !m.macosOnly || platform === 'macos').map((m) => ({
      kind: 'submenu',
      label: m.label,
      items: nodes(m.items),
    })),
  };
}

/**
 * macOS moves the punctuation keys of a menu to other keys on other keyboards: ⌘[ becomes ⌘Ö on
 * a German one, while the app listens for ⌘Ü. Such an entry shows no shortcut, so that the keymap
 * stays the only truth (design 092 E11). Comma and full stop stay where they are.
 */
function nativeAccelerator(shortcut: string | null | undefined): string | null {
  return shortcut && !/[^A-Za-z0-9,.]$/.test(shortcut) ? shortcut : null;
}

/** Longest label Rust accepts (`app_menu::MAX_LABEL`). */
export const NATIVE_MAX_LABEL = 120;

/**
 * A label the native menu accepts (review 014 #4): control characters and runs of
 * whitespace become one space, at most {@link NATIVE_MAX_LABEL} characters – one
 * odd tool label must not cost the whole menu bar.
 */
export function nativeLabel(label: string): string {
  // eslint-disable-next-line no-control-regex
  const clean = label.replace(/[\u0000-\u001f\u007f-\u009f\s]+/g, ' ').trim();
  const chars = [...clean];
  return (
    (chars.length > NATIVE_MAX_LABEL
      ? chars.slice(0, NATIVE_MAX_LABEL - 1).join('') + '…'
      : clean) || '?'
  );
}

/** The spec without the enabled flags: equal keys = same menu, only states differ (review 014 #7). */
export function nativeStructureKey(spec: NativeMenuSpec): string {
  return JSON.stringify(spec, (key, value: unknown) => (key === 'enabled' ? undefined : value));
}

/** Enabled flag per item id (an action in several menus has one state). */
export function nativeEnabled(spec: NativeMenuSpec): ReadonlyMap<string, boolean> {
  const out = new Map<string, boolean>();
  const walk = (nodes: readonly NativeMenuNode[]) => {
    for (const n of nodes) {
      if (n.kind === 'submenu') {
        walk(n.items);
      } else if (n.kind === 'item') {
        out.set(n.id, n.enabled);
      }
    }
  };
  walk(spec.menus);
  return out;
}

/** Items whose enabled flag differs between two specs of the same structure. */
export function enabledChanges(
  prev: ReadonlyMap<string, boolean>,
  next: ReadonlyMap<string, boolean>,
): MenuItemEnabled[] {
  const out: MenuItemEnabled[] = [];
  for (const [id, enabled] of next) {
    if (prev.get(id) !== enabled) {
      out.push({ id, enabled });
    }
  }
  return out;
}
