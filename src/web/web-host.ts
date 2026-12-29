import type { ActionId } from '../app/core/actions/action-catalog';
import type { RawBindings } from '../app/core/actions/keymap';
import type { Platform } from '../app/core/actions/platform';
import type { ButtonSetsOverride } from '../app/core/config/config.models';
import type { Host } from '../app/core/host/host';
import type { SettingKey } from '../app/core/settings/settings.models';
import type { ModifierSet } from '../app/features/workspace/button-bar/button-config';

/**
 * What the browser version does not have (design 089 E9). Three reasons: it would run a program
 * on the server (and so get around every locked folder), it belongs to the computer in front of
 * the user, or a browser does it itself. The server refuses the commands behind it as well –
 * this list only keeps dead entries out of the menus.
 */
export const WEB_OFF: readonly ActionId[] = [
  // a shell or another program
  'TOGGLE_SHELL',
  'SHELL_INSERT_NAMES',
  'SHELL_INSERT_PATHS',
  'SHELL_CLEAR_OUTPUT',
  'SHELL_LOGIN_STATUS',
  'TOGGLE_TERMINAL',
  'FOCUS_TERMINAL',
  'TERMINAL_NEW_TAB',
  'TERMINAL_CLOSE_TAB',
  'TERMINAL_SPLIT',
  'TERMINAL_FIND',
  'TERMINAL_CLEAR',
  'TERMINAL_CD_HERE',
  'TERMINAL_KILL_ALL',
  'OPEN_EDIT_DLG',
  'OPEN_TOOL_CONFIG_DLG',
  'OPEN_TOOLS_DLG',
  'OPEN_STARTER_MENU',
  'OPEN_STARTER_CONFIG_DLG',
  'OPEN_FILE_ACTIONS_DLG',
  'OPEN_URL_DOWNLOAD_DLG',
  'OPEN_METADATA_VIEW',
  'OPEN_MOLE_CLEAN_DLG',
  'LOCAL_SERVER_OPEN',
  'LOCAL_SERVER_STOP',
  // the desktop around the app
  'REVEAL_IN_FILE_MANAGER',
  'OPEN_TERMINAL_HERE',
  'PASTE_FILES',
  'OPEN_DISK_ACCESS_DLG',
  'OPEN_DISK_USAGE_VOLUME',
  'OPEN_THEME_STUDIO',
  'THEME_STUDIO_PICK',
  'OPEN_IMPORT_OLD_CONFIG_DLG',
  'MCP_SHOW_LOG',
  'MCP_DISCONNECT_ALL',
  // the image is updated by Unraid, the window belongs to the browser
  'CHECK_FOR_UPDATES',
  'TOGGLE_FULLSCREEN',
  'QUIT_APP',
  // passwords of other servers: later (design 089 "not in the first version")
  'OPEN_CONNECTIONS_DLG',
  'REMOTE_DISCONNECT',
  'REMOTE_RECONNECT',
];

export const WEB_OFF_SETTINGS: readonly SettingKey[] = [
  'general.checkForUpdates',
  'general.diskAccessHint',
  'view.downloadRows',
  'shell.enabled',
  'shell.loginPath',
  'shell.windowsShell',
  'terminal.enabled',
  'terminal.fontSize',
  'terminal.scrollback',
  'download.ytDlpPath',
  'download.ffmpegPath',
  'download.jsRuntimePath',
  'metadata.exiftoolPath',
  'palette.systemSearch',
  'mcp.enabled',
  'mcp.allowContent',
  'mcp.roots',
  'mcp.clients',
];

/**
 * Shortcuts a browser never gives to a page (its own tabs and windows), or where taking it would
 * surprise: the same actions with `Alt`.
 */
export const WEB_KEYS: RawBindings = {
  NEXT_TAB: ['Alt+PageDown'],
  PREV_TAB: ['Alt+PageUp'],
  CLONE_TAB: ['Alt+T'],
  CLOSE_TAB: ['Alt+W'],
  MOVE_TAB_LEFT: ['Alt+Shift+PageUp'],
  MOVE_TAB_RIGHT: ['Alt+Shift+PageDown'],
  QUICK_VIEW: ['Alt+Q'],
  // free here: the tool `edit` would run on the server
  OPEN_INTERNAL_EDITOR: ['F4'],
  // Firefox opens a private window with Mod+Shift+P
  OPEN_COMMAND_PALETTE: ['Mod+Shift+P', 'Alt+P'],
  OPEN_CURSOR_IN_LEFT: ['Alt+Shift+ArrowLeft'],
  OPEN_CURSOR_IN_RIGHT: ['Alt+Shift+ArrowRight'],
} satisfies Partial<Record<ActionId, readonly string[]>>;

/**
 * What Chromium never hands to a page in a normal tab: `kReservedCommandIds` in
 * `chrome/browser/ui/accelerator_table.cc` and the keys of these commands there, in
 * `accelerators_cocoa.mm` and `global_keyboard_shortcuts_mac.mm` (read in December 2026).
 * Firefox and Safari keep much the same.
 */
export function webReservedKeys(platform: Platform): readonly string[] {
  const everywhere = [
    ...['Mod+T', 'Mod+W', 'Mod+N', 'Mod+Shift+T', 'Mod+Shift+W', 'Mod+Shift+N', 'Mod+Q'],
    ...['Ctrl+Tab', 'Ctrl+Shift+Tab', 'Ctrl+PageDown', 'Ctrl+PageUp'],
  ];
  return platform === 'macos'
    ? [...everywhere, 'Mod+Alt+ArrowLeft', 'Mod+Alt+ArrowRight', 'Mod+Shift+[', 'Mod+Shift+]']
    : [...everywhere, 'Mod+F4', 'Alt+F4'];
}

/**
 * The button bar: View and Edit first (the tool `edit` of the built-in sets runs a program).
 * Every set has them in the same place, so no button moves while a key is held.
 */
export const WEB_BUTTONS: ButtonSetsOverride = {
  default: [
    'OPEN_VIEW_DLG',
    'OPEN_INTERNAL_EDITOR',
    'OPEN_COPY_DLG',
    'OPEN_MOVE_DLG',
    'OPEN_MKDIR_DLG',
    'OPEN_DELETE_DLG',
  ],
  shift: [
    'OPEN_VIEW_DLG',
    'OPEN_CREATE_FILE_DLG',
    'OPEN_COPY_DLG',
    'OPEN_RENAME_DLG',
    'OPEN_MKDIR_DLG',
    'DELETE_PERMANENT',
  ],
  cmd: [
    'OPEN_VIEW_DLG',
    'OPEN_INTERNAL_EDITOR',
    'OPEN_COPY_DLG',
    'OPEN_MULTIRENAME_DLG',
    'OPEN_MKDIR_DLG',
    'OPEN_DELETE_DLG',
  ],
  ctrl: [
    'OPEN_VIEW_DLG',
    'OPEN_INTERNAL_EDITOR',
    'OPEN_COPY_DLG',
    'OPEN_MULTIRENAME_DLG',
    'OPEN_MKDIR_DLG',
    'OPEN_DELETE_DLG',
  ],
  alt: [
    'OPEN_VIEW_DLG',
    'OPEN_INTERNAL_EDITOR',
    'OPEN_PACK_DLG',
    'OPEN_MULTIRENAME_DLG',
    'OPEN_MKDIR_DLG',
    'OPEN_DELETE_DLG',
  ],
} satisfies Record<ModifierSet, readonly ActionId[]>;

export const WEB: Host = {
  web: true,
  offActions: new Set(WEB_OFF),
  offSettings: new Set(WEB_OFF_SETTINGS),
  keys: WEB_KEYS,
  reservedKeys: webReservedKeys,
  buttons: WEB_BUTTONS,
  // the only editor here: its button just says "Edit"
  buttonNames: { OPEN_INTERNAL_EDITOR: 'OPEN_EDIT_DLG' },
  metadata: false,
};
