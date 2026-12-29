import type { Translation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from './settings-texts';

export const SETTINGS_DE: Translation<typeof SETTINGS_EN> = {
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
    'keyboard.layout': {
      label: 'Tastaturlayout',
      help: 'Beschriftung der Tasten im Dialog „Tastenkürzel“. Automatisch: erkannt an den Tasten, die Sie tippen. Stimmt die gezeichnete Tastatur nicht mit Ihrer überein, wählen Sie hier Ihre aus.',
      keywords: 'tastatur layout belegung qwertz qwerty tasten beschriftung',
    },
    'keyboard.showMap': {
      label: 'Tastatur im Kürzel-Dialog zeigen',
      help: 'Eine gezeichnete Tastatur über der Liste zeigt, was jede Taste tut. Sie braucht ein Fenster von mindestens 1000 × 700 Pixeln.',
      keywords: 'tastatur zeichnung tasten kürzel karte',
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
    auto: 'Automatisch',
    system: 'System',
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
    language_not_loaded: (name) =>
      `${name} ließ sich nicht laden – die Sprache bleibt, wie sie ist. Seite neu laden oder App neu starten.`,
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
