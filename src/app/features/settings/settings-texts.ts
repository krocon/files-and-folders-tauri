import { translatable } from '../../core/i18n/i18n';

/** Texts of the settings dialog (design 015 E6). */
export const SETTINGS_EN = {
  title: 'Settings',
  search: 'Search settings',
  searchPlaceholder: 'Search settings…',
  categories: 'Categories',
  results: (n: number) => (n === 1 ? '1 setting found' : `${n} settings found`),
  noResults: 'No setting matches.',
  resetSection: 'Reset section',
  resetSectionOf: (name: string) => `Reset section ${name}`,
  close: 'Close',
  changed: 'changed',
  restart: 'Applies at the next start.',
  newTabs: 'Applies to new tabs.',
  cat: {
    general: 'General',
    view: 'View',
    behavior: 'Behaviour',
    shell: 'Shell',
    palette: 'Palette & index',
    mcp: 'MCP (AI agents)',
    keyboard: 'Keyboard',
    tools: 'Tools',
    customize: 'Buttons & file types',
    data: 'Data',
  },
  items: {
    'general.language': {
      label: 'Language',
      help: 'Language of the user interface; dates and numbers follow it.',
      keywords: 'locale deutsch english français español polski русский',
    },
    'general.startFolder': {
      label: 'At start',
      help: 'What both panels show when the app starts.',
      keywords: 'start folder session tabs home',
    },
    'general.checkForUpdates': {
      label: 'Check for updates automatically',
      help: 'Once a day, sends one request to GitHub (no personal data) and shows a hint when a newer version is published.',
      keywords: 'update version release new github internet network',
    },
    'general.diskAccessHint': {
      label: 'Hint for Full Disk Access (macOS)',
      help: 'Shows a hint while macOS still asks for every protected folder separately. The hint leads to the switch in System Settings.',
      keywords: 'full disk access permission privacy macos documents allow prompt',
    },
    'view.sizeFormat': {
      label: 'File sizes',
      help: 'Binary (1 KB = 1024 bytes), decimal (1 kB = 1000 bytes) or exact bytes.',
      keywords: 'size bytes kb mb units',
    },
    'view.dateFormat': {
      label: 'Date format',
      help: 'As in your language, or year-month-day with time (as in the old version).',
      keywords: 'date time iso format',
    },
    'view.density': {
      label: 'Row height',
      help: 'Condensed 24 px, normal 30 px, spacious 34 px (as in the old version).',
      keywords: 'density compact condensed row height',
    },
    'view.sizeBars': {
      label: 'Size bars in the list',
      help: 'A soft bar behind every size, growing from the right: the largest entry shown fills the column, the others in proportion. Folders take part once their size is known.',
      keywords: 'size bar bars chart graph proportion largest column',
    },
    'view.downloadRows': {
      label: 'Show downloads as the file they become',
      help: 'While "Download from URLs" is writing a file, the list shows one row with its future name and the progress – in italics, it cannot be marked or used. Off: the list shows the .part and .ytdl files of yt-dlp as they are.',
      keywords: 'download url yt-dlp part ytdl progress bar arriving placeholder',
    },
    'view.folderBrackets': {
      label: 'Folders in brackets',
      help: 'Shows folders as [Name] (old version).',
      keywords: 'folder brackets name',
    },
    'view.hideExtension': {
      label: 'Names without extension',
      help: 'The extension stays visible in the Ext column.',
      keywords: 'extension suffix name',
    },
    'view.showHidden': {
      label: 'Show hidden files',
      help: 'Default for new tabs; the toggle (Ctrl+H / ⌘⇧.) changes the current tab.',
      keywords: 'hidden dot files',
    },
    'view.menuBar': {
      label: 'Menu bar',
      help: 'Windows and Linux; without it the menu bar shows up while you use it (Alt+M).',
      keywords: 'menu bar',
    },
    'view.dialogKeys': {
      label: 'Shortcuts on dialog buttons',
      help: 'Keycap: the shortcut after the label (⌘D, Enter, Esc). Underlined letter: Alt (⌥ on the Mac) + the underlined letter, chosen from the label in the current language; Enter and Esc keep working, irreversible buttons keep their keycap.',
      keywords: 'dialog button shortcut key mnemonic underline alt keycap',
    },
    'view.columns': {
      label: 'Columns of the file list',
      help: 'Which columns the list shows and in which order, for both panels and all tabs. Also: right click on the column header, menu View → Columns. Widths are kept per tab.',
      keywords: 'columns created accessed permissions attributes type order hide show',
    },
    'view.thumbnailSize': {
      label: 'Thumbnail view: tile size',
      help: 'Width of a tile in pixels (64–320) in the thumbnail view of a tab (View → Thumbnails).',
      keywords: 'thumbnails tiles size pictures photos preview view mode',
    },
    'keyboard.layout': {
      label: 'Keyboard layout',
      help: 'Labels of the keys in the “Keyboard shortcuts” dialog. Automatic: found out from the keys you type. If the drawn keyboard has the wrong labels, choose yours here.',
      keywords: 'keyboard layout qwerty qwertz keys labels',
    },
    'keyboard.showMap': {
      label: 'Show the keyboard in the shortcut dialog',
      help: 'A drawn keyboard above the list shows what every key does. It needs a window of at least 1000 × 700 pixels.',
      keywords: 'keyboard drawing map keys shortcuts',
    },
    'folderMenu.recentOrder': {
      label: 'Recent folders in the folder menu ▾',
      help: 'Alphabetical (folders of the same place stand together) or the most recent first.',
      keywords: 'folder menu recent history order sort',
    },
    'behavior.deleteToTrash': {
      label: 'Delete moves to the trash',
      help: 'Off: Delete (F8) deletes permanently – always with a question.',
      keywords: 'delete trash recycle bin permanently',
    },
    'behavior.confirmTrash': {
      label: 'Ask before moving to the trash',
      help: 'Deleting permanently always asks.',
      keywords: 'confirm question delete trash',
    },
    'behavior.doubleClick': {
      label: 'Double-click on a file',
      help: 'Folders always open.',
      keywords: 'double click mouse open view',
    },
    'behavior.spaceCalcSize': {
      label: 'Space calculates folder sizes',
      help: 'Marking a folder with Space also calculates its size.',
      keywords: 'space mark folder size',
    },
    'behavior.propertiesAutoCount': {
      label: 'Count automatically in Properties',
      help: 'The properties of a folder count its files, subfolders and size right away. Off: only after "Calculate".',
      keywords: 'properties folder size count files subfolders calculate automatic',
    },
    'behavior.rememberFolders': {
      label: 'Remember cursor and marks per folder',
      help: 'Each tab remembers cursor, marks and scroll position of its last 50 folders, also across restarts (folder-memory.json). Switching it off forgets what was kept.',
      keywords: 'remember cursor marks selection folder restart memory history',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Clear marks when changing folders',
      help: 'Entering a folder – one level up or down, back/forward or a new path – starts without marks, also when you come back. Cursor and scroll position are still remembered; switching tabs and restarting keep the marks.',
      keywords: 'clear unmark marks selection deselect navigate folder up down back',
    },
    'diskUsage.sizeMode': {
      label: 'Disk usage: sizes',
      help: 'On disk counts the blocks a file takes (sparse and cloud files take little); the size is what the file reports. Applies to new scans.',
      keywords: 'disk usage space allocated logical size blocks',
    },
    'diskUsage.crossFilesystems': {
      label: 'Disk usage: scan other drives below',
      help: 'Off: drives mounted inside the scanned folder are shown but not scanned.',
      keywords: 'disk usage mount drive volume network file system',
    },
    'diskUsage.chart': {
      label: 'Disk usage: chart',
      help: 'Rings show the folder levels, tiles show big files deep inside best.',
      keywords: 'disk usage chart sunburst treemap rings tiles',
    },
    'watch.pollNetwork': {
      label: 'Watch network drives by polling',
      help: 'Network drives send no change events; polling refreshes them every few seconds (more load).',
      keywords: 'watch refresh network nfs smb polling',
    },
    'shell.enabled': {
      label: 'Shell bar',
      help: 'The command line above the buttons (Shift+F11). It runs only what you type and confirm with Enter.',
      keywords: 'shell command line terminal console cmd prompt',
    },
    'shell.loginPath': {
      label: 'Programs from the login shell',
      help: 'Reads PATH and language from your login shell, so programs from Homebrew, nvm, pnpm or cargo are found. “With .zshrc/.bashrc” also reads the interactive start file, where many tools extend PATH; “Login shell” reads only .zprofile/.bash_profile – then set PATH there.',
      keywords: 'path homebrew brew environment login profile zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell on Windows',
      help: 'cmd.exe like Total Commander, or PowerShell (pwsh if installed).',
      keywords: 'windows cmd powershell pwsh',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'The terminal field at the bottom of the window (Mod+J): real shells with tabs. Only what you type there reaches a shell. A settings import never changes this switch.',
      keywords: 'terminal console pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Terminal font size',
      help: 'In pixels.',
      keywords: 'terminal font size',
    },
    'terminal.scrollback': {
      label: 'Terminal scrollback lines',
      help: 'How many lines of output a terminal keeps for scrolling back and searching.',
      keywords: 'terminal scrollback history lines buffer',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Download from URLs)',
      help: 'Full path of the yt-dlp program. Empty: it is searched in the PATH of your login shell and the usual places (Homebrew …). The app never downloads or updates yt-dlp.',
      keywords: 'download url yt-dlp youtube video audio program path',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Download from URLs)',
      help: 'Full path of ffmpeg (ffprobe is expected next to it). Empty: searched. Needed for audio only, mp4/mkv containers and embedding.',
      keywords: 'download ffmpeg ffprobe merge audio mp3 program path',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript runtime (Download from URLs)',
      help: 'Full path of deno or node. Empty: searched (deno first). YouTube needs one.',
      keywords: 'download deno node javascript runtime youtube program path',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool program',
      help: 'Full path of the exiftool program. Empty: it is searched in the PATH of your login shell and the usual places (Homebrew …). Used to read metadata only; the app never updates it.',
      keywords: 'metadata exif exiftool photo music tags program path',
    },
    'search.recent': {
      label: 'Recent searches',
      help: 'The last 10 searches are kept across restarts.',
      keywords: 'search find history recent',
    },
    'search.templates': {
      label: 'Own search templates',
      help: 'Templates saved in the find dialog (up to 50); delete single ones there.',
      keywords: 'search find template preset own',
    },
    'selectIf.templates': {
      label: 'Own “Select if” templates',
      help: 'Templates saved in the “Select if…” dialog (up to 50); delete single ones there.',
      keywords: 'select if mark companion sidecar template preset own',
    },
    'dialogs.recent': {
      label: 'Last inputs of the tool dialogs',
      help: 'Select if, Group files, Clean folders, Create several folders and Create checksums open with the values of their last run.',
      keywords: 'remember last inputs dialog select if group clean folders mkdir template',
    },
    'palette.index': {
      label: 'Name index for the palette',
      help: 'Names, sizes and dates of the entries below the search folders, built in the background and kept up to date – only in memory, never on disk, no file contents. Off: the palette searches the folders directly (slower).',
      keywords: 'palette index search find files everything quick open',
    },
    'palette.roots': {
      label: 'Search folders',
      help: 'One folder per line; empty = the home folder. Server and archive folders are searched only when listed here (directly, not indexed).',
      keywords: 'palette index roots folders search where',
    },
    'palette.excludes': {
      label: 'Skipped names',
      help: 'Names or patterns separated by ";" – such files and folders are not indexed or searched (e.g. node_modules; .git; *.tmp).',
      keywords: 'palette index exclude skip ignore node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Index memory (MB)',
      help: 'Upper limit of the index in memory (about 50 MB per million entries). When full, the rest is searched directly.',
      keywords: 'palette index memory ram limit size megabytes',
    },
    'palette.includeHidden': {
      label: 'Hidden entries in the palette',
      help: 'Dot files and hidden folders are indexed and found as well.',
      keywords: 'palette hidden dot files index',
    },
    'palette.systemSearch': {
      label: 'Use the system search',
      help: 'Also asks Spotlight (macOS) or plocate/locate (Linux); every result is checked. Not available on Windows.',
      keywords: 'palette spotlight mdfind locate plocate system search',
    },
    'palette.maxHits': {
      label: 'Hits per query',
      help: 'At most this many files and folders per query (memory per query stays small).',
      keywords: 'palette hits limit results count',
    },
    'mcp.enabled': {
      label: 'Let AI agents work with this app (MCP)',
      help: 'Off: nothing listens. On: an MCP client on this computer (Claude Desktop, Claude Code) can see the panels, search in the allowed folders and propose file operations – every new client is asked about, and nothing is changed without your confirmation in this window.',
      keywords: 'mcp model context protocol ai agent claude assistant interface socket',
    },
    'mcp.allowContent': {
      label: 'Allow file contents',
      help: 'Agents may read text files (up to 256 KiB each) and search inside files. Off: names, sizes and dates only. Files that usually hold credentials (.ssh, .env …) are never read.',
      keywords: 'mcp content read text privacy',
    },
    'mcp.roots': {
      label: 'Folders agents may see',
      help: 'One folder per line; empty = your home folder. Everything outside is refused – also through a link. The folders of this app (settings, connections) are never visible.',
      keywords: 'mcp roots folders scope allowed',
    },
    'mcp.clients': {
      label: 'Clients that are always allowed',
      help: 'Names you answered with “Always allow”, one per line. Delete a line to take it back: the client is disconnected and asked about again.',
      keywords: 'mcp clients pairing always revoke',
    },
    'imageOverview.tileSize': {
      label: 'Image overview: tile size',
      help: 'Width of a tile in pixels (96–640); also with the slider, Mod+= / Mod+- and Mod+mouse wheel.',
      keywords: 'image overview thumbnails tiles size pictures photos',
    },
    'imageOverview.sort': {
      label: 'Image overview: order',
      help: 'Order of the images in the image overview (Mod+Shift+I).',
      keywords: 'image overview sort order pictures',
    },
    'imageOverview.tree': {
      label: 'Image overview: folder tree',
      help: 'Shows the folder and its subfolders left of the images.',
      keywords: 'image overview tree folders',
    },
    'imageOverview.treeWidth': {
      label: 'Image overview: width of the tree',
      help: 'In pixels; also by dragging its edge.',
      keywords: 'image overview tree width',
    },
    'imageOverview.largeMode': {
      label: 'Image overview: large view',
      help: 'Where a double click shows an image; F switches while it is shown.',
      keywords: 'image overview large view full screen window',
    },
  },
  values: {
    auto: 'Automatic',
    system: 'System',
    session: 'Restore the tabs',
    home: 'Home folder',
    binary: 'Binary (KB)',
    decimal: 'Decimal (kB)',
    bytes: 'Bytes',
    locale: 'Language format',
    iso: 'yyyy-mm-dd hh:mm',
    condensed: 'Condensed',
    normal: 'Normal',
    spacious: 'Spacious',
    open: 'Open with the default app',
    download: 'Download',
    view: 'View (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Off',
    login: 'Login shell (.zprofile)',
    loginInteractive: 'Login shell with .zshrc/.bashrc',
    allocated: 'On disk',
    logical: 'Size',
    sunburst: 'Rings',
    treemap: 'Tiles',
    alpha: 'Alphabetical',
    recent: 'Most recent first',
    window: 'In the window',
    screen: 'Whole screen',
    name: 'Name',
    date: 'Date',
    size: 'Size',
    keycap: 'Keycap',
    underline: 'Underlined letter',
    type: 'Type',
  } as Readonly<Record<string, string>>,
  on: 'On',
  clearRecent: 'Clear',
  shellIntro: 'The shell history is kept in shell-history.json in the app folder (100 commands).',
  mcpIntro:
    'MCP lets an AI agent work with the running app: it sees what you see and proposes; you confirm. There is no tool for the shell, for opening files, for passwords or for connecting to servers.',
  mcpSetup:
    'Set up the client with the command of this app and the argument --mcp (docs/mcp.md). Only programs of your user account on this computer can connect.',
  mcpShowLog: 'Connections and log…',
  paletteIntro:
    'The Command Palette (Mod+Shift+P) finds actions, folders and files. The index lives only in memory and goes with the app.',
  indexState: {
    off: 'The index is off.',
    waiting: 'The index starts in a moment.',
    building: 'The index is being built…',
    ready: 'The index is ready.',
  } as Readonly<Record<string, string>>,
  indexInfo: (entries: number, mb: number, max: number, ms: number) =>
    `${entries.toLocaleString()} entries, ${mb} of ${max} MB, built in ${(ms / 1000).toFixed(1)} s`,
  indexFull: 'Memory limit reached: not every entry is in the index.',
  indexProblems: (list: readonly string[]) =>
    `Left out (not a usable folder or pattern): ${list.join(', ')}`,
  indexWakesDisks:
    'Building the index reads every folder and wakes sleeping disks. Without it the palette searches live and finds less.',
  indexNotWatching: 'Changes are not watched (too many folders) – the index is renewed every hour.',
  rebuildIndex: 'Build again',
  clearIndex: 'Remove from memory',
  linesPlaceholder: 'One per line',
  clearShellHistory: 'Clear shell history',
  shellHistoryCleared: 'The shell history was cleared.',
  recentCount: (n: number) => (n === 1 ? '1 search remembered' : `${n} searches remembered`),
  templateCount: (n: number) => (n === 1 ? '1 own template' : `${n} own templates`),
  dialogCount: (n: number) => (n === 1 ? '1 dialog remembered' : `${n} dialogs remembered`),
  // keyboard
  keyboardIntro: 'Shortcuts per action; your changes are kept in keymap.json.',
  editShortcuts: 'Edit shortcuts…',
  resetShortcuts: 'Reset all shortcuts',
  overridden: (n: number) => (n === 1 ? '1 action changed' : `${n} actions changed`),
  conflicts: (n: number) =>
    n === 0 ? 'No conflicts.' : n === 1 ? '1 conflict:' : `${n} conflicts:`,
  // tools
  toolsIntro: 'External tools are configured in tools.json (no shell, argument lists).',
  editTools: 'Tool configuration…',
  toolCount: (n: number) => (n === 1 ? '1 tool' : `${n} tools`),
  // colours
  // buttons & file types (design 022)
  customizeIntro:
    'The buttons of the bottom bar (buttons.json) and the file types for icons and marking (filetypes.json).',
  editButtons: 'Button configuration…',
  editFileTypes: 'File types…',
  editColumns: 'Columns…',
  buttonSetsChanged: (n: number) =>
    n === 0
      ? 'Buttons: built in.'
      : n === 1
        ? 'Buttons: 1 set changed.'
        : `Buttons: ${n} sets changed.`,
  fileTypesInfo: (n: number, own: boolean) =>
    `File types: ${n} ${n === 1 ? 'category' : 'categories'}${own ? ' (your own)' : ' (built in)'}.`,
  // data
  dataIntro:
    'All settings in one file: settings, shortcuts, colour schemes, rename presets, tools, buttons, file types.',
  exportTo: 'Export into folder',
  export: 'Export',
  exported: (path: string) => `Exported to ${path}`,
  importFrom: 'Import file',
  import: 'Import',
  importParts: 'Import',
  parts: {
    settings: 'Settings',
    keymap: 'Shortcuts',
    themes: 'Colour schemes',
    renamePresets: 'Rename presets',
    tools: 'Tools',
    buttons: 'Buttons',
    fileTypes: 'File types',
    starter: 'Starter menu',
    fileActions: 'Double-click actions',
    urlDownload: 'Download presets',
    connections: 'Server connections (without passwords)',
  },
  toolsWarning:
    'Tools, starter entries and double-click actions start programs – import them only from a file you trust.',
  imported: (parts: string) => `Imported: ${parts}.`,
  importedNothing: 'Nothing was imported.',
  skipped: (part: string) => `${part}: missing or invalid in the file – skipped.`,
  failed: (part: string, path: string) => `${part}: could not be written (${path}).`,
  resetAll: 'Reset all settings',
  resetAllConfirm: 'Reset all settings to the defaults? Shortcuts, colour schemes and tools stay.',
  resetAllTitle: 'Reset settings',
  resetAllButton: 'Reset',
  fileHint: 'The active panel’s folder and the file under the cursor are suggested.',
  // warnings (codes from Rust)
  warnings: {
    language_not_loaded: (name: string | null) =>
      `${name} could not be loaded – the language stays as it is. Reload the page or start the app again.`,
    broken: (path: string | null) =>
      path
        ? `The settings file was damaged; the defaults are used. The old file was kept as ${path}.`
        : 'The settings file was damaged; the defaults are used and changes are not saved in this session.',
    unreadable: (path: string | null) =>
      `The settings file could not be read (${path ?? 'settings.json'}); changes are not saved in this session.`,
    newer_version: () =>
      'The settings file comes from a newer version; it is used but not overwritten.',
    invalid_value: (key: string | null) =>
      `Setting ${key ?? ''} had an invalid value – default used.`,
    unknown_dropped: (key: string | null) =>
      `Unknown setting ${key ?? ''} was dropped (too large).`,
    not_saved: () => 'The settings are not saved in this session.',
    other: (code: string) => `Settings: ${code}`,
  },
  saveFailed: (msg: string) => `The settings could not be saved: ${msg}`,
};

export const SETTINGS_TEXTS = translatable('settings', SETTINGS_EN);
