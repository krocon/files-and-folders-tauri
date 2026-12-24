import { ActionId } from '../../core/actions/action-catalog';
import { Platform } from '../../core/actions/platform';

/**
 * `'-'` = divider, `'@tools'` = the configured tools (tools.json), `{ when: 'macos' }` = entries
 * only macOS has (the same form as in the menu bar, `MenuDef`).
 */
export type ActionsMenuEntry =
  ActionId | '-' | '@tools' | { readonly when: 'macos'; readonly items: readonly ActionId[] };

/**
 * The four columns of the Actions menu ▴ as in the old version (mr
 * `buttonpanel.component.ts` menuItems0–3, design 020 E1). Left out (✖, see design):
 * Download (HTTP transport), Server Shell (the terminal is a tool), Theme
 * Configuration (same dialog as the theme editor), File Type and Prompt
 * Configuration (no such configuration yet). Added: Find Duplicates, Shortcuts,
 * Connect to Server (034, next to Change Dir – it is a way to go somewhere), Swap Panels and
 * Target = Source (040, next to the panel entries), Toggle Flat View (038, under Toggle Hidden Files),
 * Quick View (010, under Toggle Shell – Marc, 2026-10-24), Double-click actions (072, next to the starter
 * menu – Marc, 2026-11-07), Go to anything / Do anything (the palette with files and folders only / with
 * actions only, under Command Palette – Marc, 2026-11-19), Download from URLs (078) and Clean up Mac (Mole,
 * 082, macOS only) in the last column under the tools, after a divider of their own – both drive a program
 * the user installed (Marc, 2026-12-22; the download stood at the end of the file column before).
 */
export const ACTIONS_MENU_COLUMNS: readonly (readonly ActionsMenuEntry[])[] = [
  [
    'OPEN_COMMAND_PALETTE',
    'OPEN_GOTO_ANYTHING_DLG',
    'OPEN_DO_ANYTHING_DLG',
    '-',
    'RELOAD_DIR',
    'OPEN_CHDIR_DLG',
    'OPEN_CONNECTIONS_DLG',
    'TOGGLE_FILTER',
    'TOGGLE_HIDDEN_FILES',
    'TOGGLE_FLAT_VIEW',
    'TOGGLE_SHELL',
    'QUICK_VIEW',
    '-',
    'COPY_2_CLIPBOARD_NAMES',
    'COPY_2_CLIPBOARD_FULLNAMES',
    'COPY_2_CLIPBOARD_NAMES_AS_JSON',
    'COPY_2_CLIPBOARD_FULLNAMES_AS_JSON',
  ],
  [
    'OPEN_FIND_DLG',
    '-',
    'OPEN_MARK_PATTERN_DLG',
    'OPEN_UNMARK_PATTERN_DLG',
    'OPEN_SELECT_IF_DLG',
    'INVERT_MARKS',
    'SELECT_ALL',
    'DESELECT_ALL',
    '-',
    'NAVIGATE_PARENT',
    'NAVIGATE_BACK',
    '-',
    'SELECT_LEFT_PANEL',
    'SELECT_RIGHT_PANEL',
    'TOGGLE_PANEL',
    'SWAP_PANELS',
    'TARGET_EQUALS_SOURCE',
    '-',
    'CLONE_TAB',
    'CLOSE_TAB',
  ],
  [
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_DELETE_DLG',
    'DELETE_PERMANENT',
    'OPEN_MKDIR_DLG',
    'OPEN_RENAME_DLG',
    'OPEN_ATTRIBUTE_DLG',
    'OPEN_CHANGE_ATTRIBUTES_DLG',
    'OPEN_UNPACK_DLG',
    'OPEN_PACK_DLG',
    '-',
    'OPEN_MULTIRENAME_DLG',
    'OPEN_MULTIMKDIR_DLG',
    'OPEN_GROUPFILES_DLG',
    'OPEN_SERIES_GROUP_DLG',
    'OPEN_DELETE_EMPTY_FOLDERS_DLG',
    'OPEN_FIND_DUPLICATES_DLG',
    'OPEN_DISK_USAGE',
  ],
  [
    'OPEN_SETUP_DLG',
    'OPEN_THEMES_DLG',
    'OPEN_THEME_STUDIO',
    'OPEN_BUTTON_CONFIG_DLG',
    'OPEN_TOOL_CONFIG_DLG',
    'OPEN_STARTER_CONFIG_DLG',
    'OPEN_FILE_ACTIONS_DLG',
    'OPEN_SHORTCUT_DLG',
    'OPEN_ABOUT_DLG',
    '-',
    '@tools',
    '-',
    'OPEN_URL_DOWNLOAD_DLG',
    { when: 'macos', items: ['OPEN_MOLE_CLEAN_DLG'] },
  ],
];

/** The actions of the menu on `platform`, in reading order (no dividers, no tools). */
export function actionsMenuIds(platform: Platform): ActionId[] {
  return ACTIONS_MENU_COLUMNS.flat().flatMap((entry) => {
    if (typeof entry === 'object') {
      return platform === 'macos' ? [...entry.items] : [];
    }
    return entry === '-' || entry === '@tools' ? [] : [entry];
  });
}

/**
 * Entries whose label ends in „…“ (055): „…“ = opens a dialog (also a confirmation such as Delete with the
 * default `behavior.confirmTrash`), the command palette, or asks for an input first (Change Dir opens the
 * path field). Everything that acts at once (toggle, reload, clipboard, marks, panels, tabs, starting the
 * Disk Usage scan, tools) has none. `actions-menu.spec.ts` keeps the labels in line with this list.
 */
export const OPENS_DIALOG: ReadonlySet<ActionId> = new Set<ActionId>([
  'OPEN_COMMAND_PALETTE',
  'OPEN_GOTO_ANYTHING_DLG',
  'OPEN_DO_ANYTHING_DLG',
  'OPEN_CHDIR_DLG',
  'OPEN_CONNECTIONS_DLG',
  'OPEN_FIND_DLG',
  'OPEN_MARK_PATTERN_DLG',
  'OPEN_UNMARK_PATTERN_DLG',
  'OPEN_SELECT_IF_DLG',
  'OPEN_COPY_DLG',
  'OPEN_MOVE_DLG',
  'OPEN_DELETE_DLG',
  'DELETE_PERMANENT',
  'OPEN_MKDIR_DLG',
  'OPEN_RENAME_DLG',
  'OPEN_ATTRIBUTE_DLG',
  'OPEN_CHANGE_ATTRIBUTES_DLG',
  'OPEN_UNPACK_DLG',
  'OPEN_PACK_DLG',
  'OPEN_MULTIRENAME_DLG',
  'OPEN_MULTIMKDIR_DLG',
  'OPEN_GROUPFILES_DLG',
  'OPEN_SERIES_GROUP_DLG',
  'OPEN_DELETE_EMPTY_FOLDERS_DLG',
  'OPEN_FIND_DUPLICATES_DLG',
  'OPEN_URL_DOWNLOAD_DLG',
  'OPEN_MOLE_CLEAN_DLG',
  'OPEN_SETUP_DLG',
  'OPEN_THEMES_DLG',
  'OPEN_THEME_STUDIO',
  'OPEN_BUTTON_CONFIG_DLG',
  'OPEN_TOOL_CONFIG_DLG',
  'OPEN_STARTER_CONFIG_DLG',
  'OPEN_FILE_ACTIONS_DLG',
  'OPEN_SHORTCUT_DLG',
  'OPEN_ABOUT_DLG',
]);
