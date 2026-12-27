import { translatable, Translation } from '../../core/i18n/i18n';
import { SETTINGS_ES } from './settings-texts.es';
import { SETTINGS_FR } from './settings-texts.fr';
import { SETTINGS_PL } from './settings-texts.pl';
import { SETTINGS_RU } from './settings-texts.ru';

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
    colors: 'Colours',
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
    system: 'System',
    en: 'English',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español',
    pl: 'Polski',
    ru: 'Русский',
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
  colorsIntro: 'Colour schemes: built-in, your own, or following the system.',
  editColors: 'Colour schemes…',
  currentScheme: (name: string, system: boolean) =>
    system ? `${name} (follows the system)` : name,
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

const SETTINGS_DE: Translation<typeof SETTINGS_EN> = {
  title: 'Einstellungen',
  search: 'Einstellungen durchsuchen',
  searchPlaceholder: 'Einstellungen durchsuchen…',
  categories: 'Bereiche',
  results: (n) => (n === 1 ? '1 Einstellung gefunden' : `${n} Einstellungen gefunden`),
  noResults: 'Keine Einstellung passt.',
  resetSection: 'Bereich zurücksetzen',
  resetSectionOf: (name) => `Bereich ${name} zurücksetzen`,
  close: 'Schließen',
  changed: 'geändert',
  restart: 'Wirkt beim nächsten Start.',
  newTabs: 'Gilt für neue Tabs.',
  cat: {
    general: 'Allgemein',
    view: 'Ansicht',
    behavior: 'Verhalten',
    shell: 'Shell',
    palette: 'Palette & Index',
    mcp: 'MCP (KI-Agenten)',
    keyboard: 'Tastatur',
    tools: 'Tools',
    colors: 'Farben',
    customize: 'Buttons & Dateitypen',
    data: 'Daten',
  },
  items: {
    'general.language': {
      label: 'Sprache',
      help: 'Sprache der Oberfläche; Datum und Zahlen folgen ihr.',
      keywords: 'locale deutsch english français español polski русский sprache',
    },
    'general.startFolder': {
      label: 'Beim Start',
      help: 'Was beide Seiten beim Start der App zeigen.',
      keywords: 'start ordner sitzung tabs home',
    },
    'general.checkForUpdates': {
      label: 'Automatisch nach Updates suchen',
      help: 'Einmal am Tag eine Anfrage an GitHub (ohne persönliche Daten); ein Hinweis erscheint, wenn eine neuere Version veröffentlicht ist.',
      keywords: 'update aktualisierung version neu github internet netzwerk',
    },
    'general.diskAccessHint': {
      label: 'Hinweis zum Festplattenvollzugriff (macOS)',
      help: 'Zeigt einen Hinweis, solange macOS noch für jeden geschützten Ordner einzeln fragt. Der Hinweis führt zum Schalter in den Systemeinstellungen.',
      keywords:
        'festplattenvollzugriff vollzugriff rechte berechtigung datenschutz macos dokumente erlauben',
    },
    'view.sizeFormat': {
      label: 'Dateigrößen',
      help: 'Binär (1 KB = 1024 Bytes), dezimal (1 kB = 1000 Bytes) oder genaue Bytes.',
      keywords: 'größe bytes kb mb einheiten',
    },
    'view.dateFormat': {
      label: 'Datumsformat',
      help: 'Wie in Ihrer Sprache oder Jahr-Monat-Tag mit Uhrzeit (wie in der alten Version).',
      keywords: 'datum uhrzeit iso format',
    },
    'view.density': {
      label: 'Zeilenhöhe',
      help: 'Kompakt 24 px, normal 30 px, großzügig 34 px (wie in der alten Version).',
      keywords: 'dichte kompakt zeile höhe',
    },
    'view.sizeBars': {
      label: 'Größenbalken in der Liste',
      help: 'Ein dezenter Balken hinter jeder Größe, von rechts wachsend: Der größte gezeigte Eintrag füllt die Spalte, die anderen im Verhältnis dazu. Ordner zählen mit, sobald ihre Größe bekannt ist.',
      keywords: 'größe balken diagramm verhältnis größte spalte anzeige',
    },
    'view.downloadRows': {
      label: 'Downloads als künftige Datei zeigen',
      help: 'Während „Von URLs laden“ eine Datei schreibt, zeigt die Liste eine Zeile mit ihrem künftigen Namen und dem Fortschritt – kursiv, sie lässt sich nicht markieren oder benutzen. Aus: Die Liste zeigt die .part- und .ytdl-Dateien von yt-dlp, wie sie sind.',
      keywords: 'download url yt-dlp part ytdl fortschritt balken platzhalter laden',
    },
    'view.folderBrackets': {
      label: 'Ordner in Klammern',
      help: 'Zeigt Ordner als [Name] (alte Version).',
      keywords: 'ordner klammern name',
    },
    'view.hideExtension': {
      label: 'Namen ohne Endung',
      help: 'Die Endung bleibt in der Spalte „Endung“ sichtbar.',
      keywords: 'endung erweiterung suffix name',
    },
    'view.showHidden': {
      label: 'Versteckte Dateien zeigen',
      help: 'Vorgabe für neue Tabs; der Schalter (Strg+H / ⌘⇧.) ändert den aktuellen Tab.',
      keywords: 'versteckt punkt dateien',
    },
    'view.menuBar': {
      label: 'Menüleiste',
      help: 'Windows und Linux; ohne sie erscheint die Menüleiste, während Sie sie benutzen (Alt+M).',
      keywords: 'menü leiste',
    },
    'view.dialogKeys': {
      label: 'Tastenkürzel an Dialog-Knöpfen',
      help: 'Tastenkappe: das Kürzel steht hinter der Beschriftung (⌘D, Enter, Esc). Unterstrichener Buchstabe: Alt (⌥ auf dem Mac) + der unterstrichene Buchstabe, gewählt aus der Beschriftung in der aktuellen Sprache; Enter und Esc gelten weiter, nicht umkehrbare Knöpfe behalten ihre Tastenkappe.',
      keywords: 'dialog knopf taste kürzel unterstrichen buchstabe alt tastenkappe',
    },
    'view.columns': {
      label: 'Spalten der Dateiliste',
      help: 'Welche Spalten die Liste zeigt und in welcher Reihenfolge, für beide Seiten und alle Tabs. Auch: Rechtsklick auf den Spaltenkopf, Menü Ansicht → Spalten. Die Breiten gelten je Tab.',
      keywords: 'spalten erstellt zugriff rechte attribute typ reihenfolge ausblenden einblenden',
    },
    'view.thumbnailSize': {
      label: 'Miniaturansicht: Kachelgröße',
      help: 'Breite einer Kachel in Pixeln (64–320) in der Miniaturansicht eines Tabs (Ansicht → Miniaturen).',
      keywords: 'miniaturen kacheln größe bilder fotos vorschau ansicht',
    },
    'folderMenu.recentOrder': {
      label: 'Zuletzt besuchte Ordner im Ordnermenü ▾',
      help: 'Alphabetisch (Ordner am selben Ort stehen beieinander) oder die zuletzt besuchten zuerst.',
      keywords: 'ordnermenü zuletzt verlauf reihenfolge sortieren',
    },
    'behavior.deleteToTrash': {
      label: 'Löschen verschiebt in den Papierkorb',
      help: 'Aus: Löschen (F8) löscht endgültig – immer mit Rückfrage.',
      keywords: 'löschen papierkorb endgültig',
    },
    'behavior.confirmTrash': {
      label: 'Vor dem Papierkorb fragen',
      help: 'Endgültiges Löschen fragt immer.',
      keywords: 'bestätigen frage löschen papierkorb',
    },
    'behavior.doubleClick': {
      label: 'Doppelklick auf eine Datei',
      help: 'Ordner werden immer geöffnet.',
      keywords: 'doppelklick maus öffnen ansehen',
    },
    'behavior.spaceCalcSize': {
      label: 'Leertaste berechnet Ordnergrößen',
      help: 'Markieren eines Ordners mit der Leertaste berechnet auch seine Größe.',
      keywords: 'leertaste markieren ordner größe',
    },
    'behavior.propertiesAutoCount': {
      label: 'Automatisch zählen in den Eigenschaften',
      help: 'Die Eigenschaften eines Ordners zählen Dateien, Unterordner und Größe sofort. Aus: erst nach „Berechnen“.',
      keywords: 'eigenschaften ordner größe zählen dateien unterordner berechnen automatisch',
    },
    'behavior.rememberFolders': {
      label: 'Cursor und Markierung je Ordner merken',
      help: 'Jeder Tab merkt sich Cursor, Markierung und Scrollposition seiner letzten 50 Ordner, auch über einen Neustart (folder-memory.json). Ausschalten vergisst das Gemerkte.',
      keywords: 'merken cursor markierung auswahl ordner neustart gedächtnis verlauf',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Markierung beim Ordnerwechsel aufheben',
      help: 'Wer einen Ordner betritt – eine Ebene hoch oder runter, zurück/vor oder über einen neuen Pfad –, findet ihn ohne Markierung vor, auch beim Zurückkommen. Cursor und Scrollposition bleiben gemerkt; Tabwechsel und Neustart behalten die Markierung.',
      keywords: 'markierung aufheben auswahl abwählen navigieren ordner hoch runter zurück',
    },
    'diskUsage.sizeMode': {
      label: 'Speicherbelegung: Größen',
      help: 'Belegt zählt die Blöcke auf dem Datenträger (Sparse- und Cloud-Dateien belegen wenig); die Größe ist die, die die Datei meldet. Gilt für neue Scans.',
      keywords: 'speicherbelegung platz belegt logisch größe blöcke',
    },
    'diskUsage.crossFilesystems': {
      label: 'Speicherbelegung: andere Laufwerke darunter scannen',
      help: 'Aus: Laufwerke, die im gescannten Ordner eingehängt sind, werden gezeigt, aber nicht gescannt.',
      keywords: 'speicherbelegung laufwerk einhängepunkt netzwerk dateisystem',
    },
    'diskUsage.chart': {
      label: 'Speicherbelegung: Diagramm',
      help: 'Ringe zeigen die Ordnerebenen, Kacheln zeigen große Dateien tief im Baum am besten.',
      keywords: 'speicherbelegung diagramm ringe kacheln sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Netzlaufwerke per Polling überwachen',
      help: 'Netzlaufwerke melden keine Änderungen; Polling aktualisiert sie alle paar Sekunden (mehr Last).',
      keywords: 'überwachen aktualisieren netzwerk nfs smb polling',
    },
    'shell.enabled': {
      label: 'Shell-Zeile',
      help: 'Die Befehlszeile über den Buttons (Shift+F11). Sie führt nur aus, was eingetippt und mit Enter bestätigt wird.',
      keywords: 'shell befehlszeile kommandozeile terminal konsole cmd',
    },
    'shell.loginPath': {
      label: 'Programme aus der Login-Shell',
      help: 'Liest PATH und Sprache aus der Login-Shell, damit Programme aus Homebrew, nvm, pnpm oder cargo gefunden werden. „Mit .zshrc/.bashrc“ liest auch die interaktive Startdatei, in der viele Werkzeuge den PATH erweitern; „Login-Shell“ liest nur .zprofile/.bash_profile – dann den PATH dort setzen.',
      keywords: 'path homebrew brew umgebung login profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell unter Windows',
      help: 'cmd.exe wie im Total Commander oder PowerShell (pwsh, falls installiert).',
      keywords: 'windows cmd powershell pwsh eingabeaufforderung',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Das Terminal-Feld unten im Fenster (Mod+J): echte Shells mit Tabs. Nur was dort getippt wird, erreicht eine Shell. Ein Einstellungs-Import ändert diesen Schalter nie.',
      keywords: 'terminal konsole pty shell zsh bash powershell xterm',
    },
    'terminal.fontSize': {
      label: 'Schriftgröße im Terminal',
      help: 'In Pixeln.',
      keywords: 'terminal schrift größe',
    },
    'terminal.scrollback': {
      label: 'Zeilen im Terminal-Verlauf',
      help: 'Wie viele Zeilen Ausgabe ein Terminal zum Zurückblättern und Suchen behält.',
      keywords: 'terminal verlauf zeilen puffer scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Von URLs laden)',
      help: 'Voller Pfad des Programms yt-dlp. Leer: es wird im PATH der Login-Shell und an den üblichen Orten gesucht (Homebrew …). Die App lädt oder aktualisiert yt-dlp nie selbst.',
      keywords: 'download herunterladen url yt-dlp youtube video audio programm pfad',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Von URLs laden)',
      help: 'Voller Pfad von ffmpeg (ffprobe wird daneben erwartet). Leer: wird gesucht. Nötig für „nur Audio“, die Container mp4/mkv und das Einbetten.',
      keywords: 'download ffmpeg ffprobe zusammenführen audio mp3 programm pfad',
    },
    'download.jsRuntimePath': {
      label: 'JavaScript-Laufzeit (Von URLs laden)',
      help: 'Voller Pfad von deno oder node. Leer: wird gesucht (deno zuerst). YouTube braucht eine.',
      keywords: 'download deno node javascript laufzeit youtube programm pfad',
    },
    'metadata.exiftoolPath': {
      label: 'ExifTool-Programm',
      help: 'Voller Pfad des Programms exiftool. Leer: es wird im PATH der Login-Shell und an den üblichen Orten gesucht (Homebrew …). Es liest nur Metadaten; die App aktualisiert es nie selbst.',
      keywords: 'metadaten exif exiftool foto musik tags programm pfad',
    },
    'search.recent': {
      label: 'Letzte Suchen',
      help: 'Die letzten 10 Suchen bleiben über Neustarts erhalten.',
      keywords: 'suche finden verlauf zuletzt',
    },
    'search.templates': {
      label: 'Eigene Suchvorlagen',
      help: 'Im Suchdialog gespeicherte Vorlagen (bis 50); einzelne dort löschen.',
      keywords: 'suche finden vorlage muster eigene',
    },
    'selectIf.templates': {
      label: 'Eigene „Select if“-Vorlagen',
      help: 'Im Dialog „Markieren, wenn…“ gespeicherte Vorlagen (bis 50); einzelne dort löschen.',
      keywords: 'select if bedingt markieren begleitdatei vorlage eigene',
    },
    'dialogs.recent': {
      label: 'Letzte Eingaben der Werkzeug-Dialoge',
      help: 'Bedingt markieren, Dateien gruppieren, Ordner aufräumen, Mehrere Ordner anlegen und Prüfsummen erzeugen öffnen mit den Werten ihres letzten Laufs.',
      keywords:
        'merken letzte eingaben dialog select if gruppieren aufräumen ordner anlegen vorlage',
    },
    'palette.index': {
      label: 'Namensindex für die Palette',
      help: 'Namen, Größen und Daten der Einträge unter den Suchordnern, im Hintergrund aufgebaut und aktuell gehalten – nur im Speicher, nie auf der Platte, keine Dateiinhalte. Aus: Die Palette durchsucht die Ordner direkt (langsamer).',
      keywords: 'palette index suche finden dateien schnell öffnen',
    },
    'palette.roots': {
      label: 'Suchordner',
      help: 'Ein Ordner je Zeile; leer = der Home-Ordner. Server- und Archivordner werden nur durchsucht, wenn sie hier stehen (direkt, nicht im Index).',
      keywords: 'palette index wurzeln ordner suche wo',
    },
    'palette.excludes': {
      label: 'Übersprungene Namen',
      help: 'Namen oder Muster, getrennt durch „;“ – solche Dateien und Ordner werden weder indiziert noch durchsucht (z. B. node_modules; .git; *.tmp).',
      keywords: 'palette index ausschließen überspringen ignorieren node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Speicher des Index (MB)',
      help: 'Obergrenze des Index im Speicher (etwa 50 MB je Million Einträge). Ist er voll, wird der Rest direkt durchsucht.',
      keywords: 'palette index speicher ram grenze größe megabyte',
    },
    'palette.includeHidden': {
      label: 'Versteckte Einträge in der Palette',
      help: 'Punkt-Dateien und versteckte Ordner werden mit indiziert und gefunden.',
      keywords: 'palette versteckt punkt dateien index',
    },
    'palette.systemSearch': {
      label: 'Systemsuche mitbenutzen',
      help: 'Fragt zusätzlich Spotlight (macOS) oder plocate/locate (Linux); jedes Ergebnis wird geprüft. Unter Windows nicht verfügbar.',
      keywords: 'palette spotlight mdfind locate plocate systemsuche',
    },
    'palette.maxHits': {
      label: 'Treffer je Anfrage',
      help: 'Höchstens so viele Dateien und Ordner je Anfrage (der Speicher je Anfrage bleibt klein).',
      keywords: 'palette treffer grenze ergebnisse anzahl',
    },
    'mcp.enabled': {
      label: 'KI-Agenten mit dieser App arbeiten lassen (MCP)',
      help: 'Aus: nichts lauscht. An: ein MCP-Client auf diesem Rechner (Claude Desktop, Claude Code) kann die Panels sehen, in den erlaubten Ordnern suchen und Dateioperationen vorschlagen – bei jedem neuen Client wird gefragt, und ohne deine Bestätigung in diesem Fenster wird nichts geändert.',
      keywords: 'mcp model context protocol ki agent claude assistent schnittstelle socket',
    },
    'mcp.allowContent': {
      label: 'Dateiinhalte erlauben',
      help: 'Agenten dürfen Textdateien lesen (je bis 256 KiB) und in Dateien suchen. Aus: nur Namen, Größen und Datum. Dateien, die üblicherweise Zugangsdaten enthalten (.ssh, .env …), werden nie gelesen.',
      keywords: 'mcp inhalt lesen text privatsphäre',
    },
    'mcp.roots': {
      label: 'Ordner, die Agenten sehen dürfen',
      help: 'Ein Ordner je Zeile; leer = dein Home-Ordner. Alles außerhalb wird abgelehnt – auch über einen Link. Die Ordner dieser App (Einstellungen, Verbindungen) sind nie sichtbar.',
      keywords: 'mcp wurzeln ordner bereich erlaubt',
    },
    'mcp.clients': {
      label: 'Clients, die immer erlaubt sind',
      help: 'Namen, bei denen du „Immer erlauben“ gewählt hast, einer je Zeile. Lösche eine Zeile, um es zurückzunehmen: Der Client wird getrennt und es wird wieder gefragt.',
      keywords: 'mcp clients kopplung immer widerrufen',
    },
    'imageOverview.tileSize': {
      label: 'Bilder-Übersicht: Kachelgröße',
      help: 'Breite einer Kachel in Pixeln (96–640); auch mit dem Regler, Mod+= / Mod+- und Mod+Mausrad.',
      keywords: 'bilder übersicht vorschaubilder kacheln größe fotos',
    },
    'imageOverview.sort': {
      label: 'Bilder-Übersicht: Reihenfolge',
      help: 'Reihenfolge der Bilder in der Bilder-Übersicht (Mod+Shift+I).',
      keywords: 'bilder übersicht sortierung reihenfolge',
    },
    'imageOverview.tree': {
      label: 'Bilder-Übersicht: Ordnerbaum',
      help: 'Zeigt den Ordner und seine Unterordner links neben den Bildern.',
      keywords: 'bilder übersicht baum ordner',
    },
    'imageOverview.treeWidth': {
      label: 'Bilder-Übersicht: Breite des Baums',
      help: 'In Pixeln; auch durch Ziehen am Rand.',
      keywords: 'bilder übersicht baum breite',
    },
    'imageOverview.largeMode': {
      label: 'Bilder-Übersicht: Großansicht',
      help: 'Wo ein Doppelklick ein Bild zeigt; F wechselt, solange es zu sehen ist.',
      keywords: 'bilder übersicht großansicht vollbild fenster',
    },
  },
  values: {
    system: 'System',
    en: 'English',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español',
    pl: 'Polski',
    ru: 'Русский',
    session: 'Tabs wiederherstellen',
    home: 'Home-Ordner',
    binary: 'Binär (KB)',
    decimal: 'Dezimal (kB)',
    bytes: 'Bytes',
    locale: 'Format der Sprache',
    iso: 'jjjj-mm-tt hh:mm',
    condensed: 'Kompakt',
    normal: 'Normal',
    spacious: 'Großzügig',
    open: 'Mit der Standard-App öffnen',
    download: 'Herunterladen',
    view: 'Ansehen (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Aus',
    login: 'Login-Shell (.zprofile)',
    loginInteractive: 'Login-Shell mit .zshrc/.bashrc',
    allocated: 'Belegt',
    logical: 'Größe',
    sunburst: 'Ringe',
    treemap: 'Kacheln',
    alpha: 'Alphabetisch',
    recent: 'Zuletzt besuchte zuerst',
    window: 'Im Fenster',
    screen: 'Ganzer Bildschirm',
    name: 'Name',
    date: 'Datum',
    size: 'Größe',
    keycap: 'Tastenkappe',
    underline: 'Unterstrichener Buchstabe',
    type: 'Typ',
  },
  on: 'An',
  clearRecent: 'Leeren',
  shellIntro: 'Der Shell-Verlauf liegt in shell-history.json im App-Ordner (100 Befehle).',
  mcpIntro:
    'Mit MCP arbeitet ein KI-Agent mit der laufenden App: Er sieht, was du siehst, und schlägt vor; du bestätigst. Es gibt kein Tool für die Shell, zum Öffnen von Dateien, für Passwörter oder zum Verbinden mit Servern.',
  mcpSetup:
    'Richte den Client mit dem Befehl dieser App und dem Argument --mcp ein (docs/mcp.md). Verbinden können sich nur Programme deines Benutzerkontos auf diesem Rechner.',
  mcpShowLog: 'Verbindungen und Protokoll…',
  paletteIntro:
    'Die Befehlspalette (Mod+Umschalt+P) findet Aktionen, Ordner und Dateien. Der Index liegt nur im Speicher und endet mit der App.',
  indexState: {
    off: 'Der Index ist aus.',
    waiting: 'Der Index startet gleich.',
    building: 'Der Index wird aufgebaut…',
    ready: 'Der Index ist bereit.',
  },
  indexInfo: (entries, mb, max, ms) =>
    `${entries.toLocaleString('de-DE')} Einträge, ${mb} von ${max} MB, aufgebaut in ${(ms / 1000).toLocaleString('de-DE', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Speichergrenze erreicht: Nicht jeder Eintrag ist im Index.',
  indexProblems: (list) =>
    `Ausgelassen (kein nutzbarer Ordner oder kein Muster): ${list.join(', ')}`,
  indexWakesDisks:
    'Der Aufbau des Index liest jeden Ordner und weckt schlafende Platten. Ohne ihn sucht die Palette live und findet weniger.',
  indexNotWatching:
    'Änderungen werden nicht überwacht (zu viele Ordner) – der Index wird stündlich erneuert.',
  rebuildIndex: 'Neu aufbauen',
  clearIndex: 'Aus dem Speicher entfernen',
  linesPlaceholder: 'Eine je Zeile',
  clearShellHistory: 'Shell-Verlauf leeren',
  shellHistoryCleared: 'Der Shell-Verlauf wurde geleert.',
  recentCount: (n) => (n === 1 ? '1 Suche gemerkt' : `${n} Suchen gemerkt`),
  templateCount: (n) => (n === 1 ? '1 eigene Vorlage' : `${n} eigene Vorlagen`),
  dialogCount: (n) => (n === 1 ? '1 Dialog gemerkt' : `${n} Dialoge gemerkt`),
  keyboardIntro: 'Kürzel je Aktion; Ihre Änderungen stehen in keymap.json.',
  editShortcuts: 'Kürzel bearbeiten…',
  resetShortcuts: 'Alle Kürzel zurücksetzen',
  overridden: (n) => (n === 1 ? '1 Aktion geändert' : `${n} Aktionen geändert`),
  conflicts: (n) => (n === 0 ? 'Keine Konflikte.' : n === 1 ? '1 Konflikt:' : `${n} Konflikte:`),
  toolsIntro: 'Externe Tools stehen in tools.json (keine Shell, Argumentlisten).',
  editTools: 'Tool-Konfiguration…',
  toolCount: (n) => (n === 1 ? '1 Tool' : `${n} Tools`),
  colorsIntro: 'Farbschemata: eingebaut, eigene oder dem System folgend.',
  editColors: 'Farbschemata…',
  currentScheme: (name, system) => (system ? `${name} (folgt dem System)` : name),
  customizeIntro:
    'Die Buttons der unteren Leiste (buttons.json) und die Dateitypen für Symbole und Markieren (filetypes.json).',
  editButtons: 'Button-Konfiguration…',
  editFileTypes: 'Dateitypen…',
  editColumns: 'Spalten…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Buttons: eingebaut.'
      : n === 1
        ? 'Buttons: 1 Satz geändert.'
        : `Buttons: ${n} Sätze geändert.`,
  fileTypesInfo: (n, own) =>
    `Dateitypen: ${n} ${n === 1 ? 'Kategorie' : 'Kategorien'}${own ? ' (eigene)' : ' (eingebaut)'}.`,
  dataIntro:
    'Alle Einstellungen in einer Datei: Einstellungen, Kürzel, Farbschemata, Rename-Vorlagen, Tools, Buttons, Dateitypen.',
  exportTo: 'Export in den Ordner',
  export: 'Exportieren',
  exported: (path) => `Exportiert nach ${path}`,
  importFrom: 'Datei importieren',
  import: 'Importieren',
  importParts: 'Importieren',
  parts: {
    settings: 'Einstellungen',
    keymap: 'Kürzel',
    themes: 'Farbschemata',
    renamePresets: 'Rename-Vorlagen',
    tools: 'Tools',
    buttons: 'Buttons',
    fileTypes: 'Dateitypen',
    starter: 'Startermenü',
    fileActions: 'Doppelklick-Aktionen',
    urlDownload: 'Download-Vorlagen',
    connections: 'Server-Verbindungen (ohne Passwörter)',
  },
  toolsWarning:
    'Tools, Startermenü und Doppelklick-Aktionen starten Programme – nur aus einer Datei importieren, der Sie vertrauen.',
  imported: (parts) => `Importiert: ${parts}.`,
  importedNothing: 'Es wurde nichts importiert.',
  skipped: (part) => `${part}: fehlt in der Datei oder ist ungültig – übersprungen.`,
  failed: (part, path) => `${part}: konnte nicht geschrieben werden (${path}).`,
  resetAll: 'Alle Einstellungen zurücksetzen',
  resetAllConfirm:
    'Alle Einstellungen auf die Vorgaben zurücksetzen? Kürzel, Farbschemata und Tools bleiben.',
  resetAllTitle: 'Einstellungen zurücksetzen',
  resetAllButton: 'Zurücksetzen',
  fileHint: 'Vorgeschlagen werden der Ordner der aktiven Seite und die Datei unter dem Cursor.',
  warnings: {
    broken: (path) =>
      path
        ? `Die Einstellungsdatei war beschädigt; es gelten die Vorgaben. Die alte Datei liegt jetzt unter ${path}.`
        : 'Die Einstellungsdatei war beschädigt; es gelten die Vorgaben, und Änderungen werden in dieser Sitzung nicht gespeichert.',
    unreadable: (path) =>
      `Die Einstellungsdatei konnte nicht gelesen werden (${path ?? 'settings.json'}); Änderungen werden in dieser Sitzung nicht gespeichert.`,
    newer_version: () =>
      'Die Einstellungsdatei stammt von einer neueren Version; sie wird benutzt, aber nicht überschrieben.',
    invalid_value: (key) =>
      `Einstellung ${key ?? ''} hatte einen ungültigen Wert – Vorgabe benutzt.`,
    unknown_dropped: (key) => `Unbekannte Einstellung ${key ?? ''} wurde verworfen (zu groß).`,
    not_saved: () => 'Die Einstellungen werden in dieser Sitzung nicht gespeichert.',
    other: (code) => `Einstellungen: ${code}`,
  },
  saveFailed: (msg) => `Die Einstellungen konnten nicht gespeichert werden: ${msg}`,
};

export const SETTINGS_TEXTS = translatable('settings', SETTINGS_EN, {
  de: SETTINGS_DE,
  fr: SETTINGS_FR,
  es: SETTINGS_ES,
  pl: SETTINGS_PL,
  ru: SETTINGS_RU,
});
