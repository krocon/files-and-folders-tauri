(() => {
  'use strict';

  const STORAGE_KEY = 'fnf-site-lang';
  const SUPPORTED = ['en', 'de', 'fr', 'es', 'pl', 'ru'];

  const LINKS = Object.freeze({
    releases: 'https://github.com/krocon/files-and-folders-tauri/releases',
    readme: 'https://github.com/krocon/files-and-folders-tauri#development',
    server: 'https://github.com/krocon/files-and-folders-tauri/blob/main/docs/unraid.md',
  });

  const ALLOWED_TAGS = new Set(['b', 'i', 'code', 'kbd', 'a']);

  const b = (text) => ({ tag: 'b', text });
  const i = (text) => ({ tag: 'i', text });
  const code = (text) => ({ tag: 'code', text });
  const kbd = (text) => ({ tag: 'kbd', text });
  const link = (linkKey, text) => ({ tag: 'a', link: linkKey, text });

  const TRANSLATIONS = {
    en: {
      'meta.title': 'Files and Folders (FnF) – a two-panel file manager for macOS, Windows and Linux',
      'meta.description':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux in the spirit of Norton Commander and Total Commander. Free and open source (MIT).',
      'meta.ogDescription':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux. Free and open source.',
      skip: 'Skip to the features',
      'lang.label': 'Language',

      'hero.pitch':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux – in the spirit of Norton Commander and Total Commander.',
      'hero.ctaReleases': 'Releases on GitHub',
      'hero.ctaSource': 'Source on GitHub',
      'hero.note': [
        'Free and open source (MIT). Version 1.21.0 is available – ',
        link('releases', 'download it from GitHub'),
        ' for macOS, Windows and Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders in the classic Norton colour scheme: the project folder on the left, holiday photos on the right with four of them marked, the function-key bar at the bottom',

      'nav.ariaLabel': 'Sections',
      'nav.features': 'Features',
      'nav.keys': 'Keys',
      'nav.colours': 'Colours',
      'nav.platforms': 'Platforms',
      'nav.faq': 'FAQ',

      'intro.title': 'Become a master of file management',
      'intro.body':
        'I have been building file managers for myself since 2016 – first one that ran in the browser, now a real desktop app. FnF puts two folders side by side, lets you do everything with the keyboard and runs the slow work in the background while you go on.',

      'f.panels.title': 'Two panels, tabs everywhere',
      'f.panels.lead': 'Source on the left, target on the right – the fastest way to move files around.',
      'f.panels.body':
        'Each side has a clickable path, favourites and as many tabs as you like. Drag tabs to reorder them or onto the other side, swap the panels, or make the target show the same folder as the source. The folder menu brings drives with their free space, servers, favourites and recent folders together. Tabs, cursor, marks and sort order survive a restart – every tab even remembers its last 50 folders.',
      'f.panels.alt':
        'Two panels with tabs; the folder menu of the right panel lists Home, three drives with free space, servers, favourites and recent folders',

      'f.keyboard.title': 'Keyboard first',
      'f.keyboard.lead':
        'Every function is an action with a name and a shortcut – type a few letters, press Enter.',
      'f.keyboard.body':
        'The Command Palette finds any action and shows its key, so you learn the shortcuts on the way. The classic keys are where you expect them: F3 view, F5 copy, F6 move, F7 new folder, F8 delete.',
      'f.keyboard.alt':
        'The Command Palette: typing co lists Copy, Connect to server, Colour schemes and more, each with its shortcut',

      'f.palette.title': 'Find anything from the Command Palette',
      'f.palette.lead': 'Type invoice 2025 – files from all your folders, actions and folders in one list.',
      'f.palette.body':
        'A name index built in the background (names, sizes and dates only, in memory only) answers in a few milliseconds, your tabs and recent folders are searched directly. Narrow it down with ext:pdf, in:Projects, size>10m or modified:2025. On a hit the keys you know work: Enter opens, F3 previews, F5 and F6 copy or move it to the other side, Tab shows more – go to its location, find similar files, analyse the folder.',
      'f.palette.alt':
        'The Command Palette for invoice 2025: five files from Downloads, Documents and Projects with the words highlighted',

      'f.jobs.title': 'Jobs in the background',
      'f.jobs.lead': 'Start a big copy and keep working – the window never freezes.',
      'f.jobs.body':
        'Copy, move, delete, pack and search run as jobs with progress, rate and remaining time. Pause, resume or cancel them; slow network drives and servers are handled the same way.',
      'f.jobs.alt':
        'The task list: a copy at 62 percent with rate and a pause button, a waiting move and a finished delete',

      'f.safe.title': 'Safe by default',
      'f.safe.lead': 'Delete goes to the trash, nothing is overwritten without asking.',
      'f.safe.body':
        'If a file already exists you see both versions with size and date and decide once – or for all further conflicts. Copies are written under a temporary name first, so there is never a half-written file under the real name.',
      'f.safe.keysWin': [kbd('F8'), ' trash, ', kbd('Shift+F8'), ' permanently'],
      'f.safe.keysMac': [kbd('F8'), ' trash, ', kbd('⇧F8'), ' permanently'],
      'f.safe.alt':
        'The question when a file exists: new and existing photo with size and date, buttons Overwrite, Skip, Rename and Overwrite if newer',

      'f.multirename.title': 'Multi rename with preview and undo',
      'f.multirename.lead': 'Rename hundreds of files in one go – and see every new name first.',
      'f.multirename.body':
        'Name, extension, counter and date macros, case rules, search and replace with regular expressions, presets. Problems show up in the preview, and a finished rename can be undone.',
      'f.multirename.alt':
        'Multi rename: the pattern Italy 2026 - [C].[E] turns four photos into Italy 2026 - 0001.jpg and so on',

      'f.search.title': 'Search into a tab',
      'f.search.lead': 'Results land in a tab you work with like a folder.',
      'f.search.body':
        'Search by name, content, size, date and depth; hits stream in while the search runs. Copy, move, rename or view them right there, and keep favourite searches as templates.',
      'f.search.alt': 'A search for *.jpg: 22 hits in their own tab with a folder column',

      'f.flat.title': 'Flat view',
      'f.flat.lead': 'Every file below a folder in one list.',
      'f.flat.body':
        'All files of all subfolders in the same tab, with a Path column. Sort, mark, copy, delete or rename across all of them at once – the same key brings the normal view back.',
      'f.flat.alt':
        'Flat view of the photo folder: 36 entries from the folder and its subfolders Edited, Panorama and Videos',

      'f.duplicates.title': 'Duplicates and similar images',
      'f.duplicates.lead': 'Free space without fear: rules decide which copy stays.',
      'f.duplicates.body':
        'Find identical files, similar photos in another size or quality, or similar comics. Rules like “keep the oldest” or “keep the higher resolution” mark the rest; you check each group with thumbnails before anything goes to the trash.',
      'f.duplicates.alt':
        'Similar images: an original photo and its edited copy as thumbnails side by side, the list marks the smaller copy for deletion',

      'f.disk.title': 'Disk usage',
      'f.disk.lead': 'See at a glance what eats your disk.',
      'f.disk.body':
        'Sizes with share bars next to rings or tiles, the largest files of a folder, and a basket that collects what can go – removed with F8.',
      'f.disk.alt':
        'Disk usage of the home folder: list by size with share bars and a ring chart, two folders marked for removal',

      'f.archives.title': 'Archives as folders',
      'f.archives.lead': 'Open ZIP, TAR, 7z and RAR like any other folder.',
      'f.archives.body1':
        'Browse, view and open files inside, pack and unpack, with passwords that are only kept in memory. Archives from elsewhere are treated as hostile – no zip-slip, no zip-bombs.',
      'f.archives.body2':
        'ZIP, TAR and TAR.GZ can be changed, too: copy or move files in, delete entries, create folders. The archive is rewritten next to the original and replaced only when the new one is complete – a cancel leaves it as it was.',
      'f.archives.alt': 'Inside the archive Italy 2026 best of.zip: folders and photos',

      'f.remote.title': 'FTP, FTPS and SFTP servers',
      'f.remote.lead': 'Your web space as a folder in the panel.',
      'f.remote.body':
        'Browse, copy in both directions, rename and delete like on your own disk. Passwords live only in your system keychain; host keys and certificates are checked, and plain FTP is marked as unencrypted.',
      'f.remote.alt': 'The right panel shows the folder example.org on an SFTP server',

      'f.viewer.title': 'Viewer and quick view',
      'f.viewer.lead': 'Look into files without opening another program.',
      'f.viewer.body':
        'Text with search, hex and images in the viewer; the quick view shows the file under the cursor in the other panel while you move through the list.',
      'f.viewer.alt': 'Quick view: the left panel shows the photo under the cursor of the right panel',

      'f.editor.title': 'Built-in editor',
      'f.editor.lead': 'Change a text file right where you are.',
      'f.editor.body':
        'Every file opens in a window of its own, in the colours of your scheme: syntax highlighting, find and replace, several carets, undo. Encoding and line ends stay as they are – and if another program changes the file meanwhile, nothing is overwritten without asking. F4 still opens your own editor.',
      'f.editor.alt':
        'The built-in editor in front of the main window in Norton blue: docker-compose.yml with coloured syntax',

      'f.compare.title': 'Compare files',
      'f.compare.lead': 'Two files side by side, the differences in colour.',
      'f.compare.body':
        'Ignore white space or case, show the whole file or only the changes, jump from one difference to the next. Binary files are compared byte by byte.',
      'f.compare.keysLabel': 'Menu',
      'f.compare.keysValue': 'File, Compare files…',
      'f.compare.alt': 'Two configuration files compared side by side with three coloured differences',

      'f.sync.title': 'Compare and synchronise folders',
      'f.sync.lead': 'Which files differ – and make both sides equal.',
      'f.sync.body':
        'Compare two folders with all subfolders by size and date (with a tolerance for FAT and network drives) or byte by byte. Every row gets a suggested action – copy left or right, delete, nothing – that you can change before you start. Copies go through temporary files, deletes to the trash, and nothing that changed since the comparison is overwritten.',
      'f.sync.alt':
        'Synchronise folders: the photo folder against its backup, eleven files to copy to the right and one to the left',

      'f.group.title': 'Group files and clean folders',
      'f.group.lead': 'Bring order into a messy folder in one step.',
      'f.group.body':
        'Move files into folders made from their names, remove empty folders and what a download left behind (.nfo files, samples, .DS_Store) – judged folder by folder –, create many folders from a template – each with a preview first.',
      'f.group.alt': 'Group files: four photos go into the folder IMG, shown in a preview',

      'f.shell.title': 'Shell line',
      'f.shell.lead': 'A command line below the panels, in the folder you are looking at.',
      'f.shell.body':
        'Type a command, press Enter, read the output right there. Marked names go into the line with one key, quoted for your shell.',
      'f.shell.alt': 'The shell line with the output of git status',

      'f.terminal.title': 'Terminal',
      'f.terminal.lead': 'A real terminal below the panels – for everything the shell line cannot do.',
      'f.terminal.body':
        'vim, htop, ssh with its password prompt: the terminal runs your shell in the folder of the active panel. Several terminals in tabs, two side by side, search in the output. While you type there, every key goes to the shell.',
      'f.terminal.alt':
        'Two terminals side by side below the panels, the search has found README twice',

      'f.starter.title': 'Starter menu',
      'f.starter.lead': 'Your own launcher for programs, scripts and folders.',
      'f.starter.body':
        'Submenus, own shortcuts and Total Commander parameters such as %P%N for the file under the cursor. Programs start directly, never through a shell.',
      'f.starter.alt':
        'The starter menu with VS Code, GIMP, Terminal here, two folders and a submenu Scripts',

      'more.title': 'And a lot of small things',
      'more.lead': 'The details you notice on the second day – and miss everywhere else.',
      'more.1': [
        b('Quick filter'),
        ' per tab: ',
        code('*.jpg -thumb'),
        ' shows only what matches; hidden files on and off with one key.',
      ],
      'more.2': [
        b('Folder sizes'),
        ' with ',
        kbd('Space'),
        ' on a folder – cancellable, links are not followed.',
      ],
      'more.3': [
        b('History per tab'),
        ': back and forward with cursor and scroll position, also with the mouse buttons.',
      ],
      'more.4': [
        b('Mark by pattern'),
        ' with wildcards or regex and one-click presets for images, movies, documents …',
      ],
      'more.5': [b('Names and paths to the clipboard'), ', also as JSON.'],
      'more.6': [
        b('Drag & drop'),
        ' between the panels and from and to Finder, Explorer or your file manager – with a modifier as symbolic links.',
      ],
      'more.7': [b('Auto refresh'), ': changes by other programs show up in under a second.'],
      'more.8': [
        b('Properties'),
        ' with times, permissions and owner; ',
        b('change attributes'),
        ' – permissions, Windows attributes, macOS ',
        i('hidden'),
        ', times – for many entries at once.',
      ],
      'more.9': [
        b('Checksums'),
        ': create and verify SHA-256, SHA-512, SHA-1 and MD5 lists, compatible with ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('External tools'),
        ', ',
        i('Open terminal here'),
        ' and ',
        i('Show in Finder/Explorer'),
        ' – started without a shell.',
      ],
      'more.11': [
        b('Your button bar'),
        ': it changes with ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' and ',
        kbd('Ctrl'),
        ', and you decide what is on it; file types with their own icons and colours.',
      ],
      'more.12': [
        b('Settings'),
        ' with a search field; export everything as one file and import it on the next computer.',
      ],
      'more.13': [
        b('Context menu'),
        ' that fits the selection, and a menu bar with every action – native on macOS.',
      ],
      'more.14': [
        b('New files and nested folders'),
        ': ',
        kbd('F7'),
        ' takes ',
        code('a/b/c'),
        ', and after S01 and S02 it suggests S03.',
      ],
      'more.15': [
        b('Colour scheme follows the system'),
        ': a light and a dark one of your choice, switched with the appearance of macOS, Windows or Linux.',
      ],
      'more.16': [
        b('Keyboard only'),
        ': every dialog, menu and list works without a mouse. ARIA labels for screen readers are in place, but not yet tested with one.',
      ],
      'more.17': [
        b('Metadata'),
        ': with ExifTool installed, rename photos by the day they were taken and music by artist and title, or group and search by it.',
      ],
      'more.18': [
        b('Image overview'),
        ': one key turns the window into a grid of thumbnails with a folder tree; a double click shows the image large.',
      ],
      'more.19': [
        b('Download from URLs'),
        ': paste addresses, pick a folder – yt-dlp (installed separately) does the work, with progress in the task list.',
      ],
      'more.20': [
        b('Clean up the Mac'),
        ' with Mole (installed separately): see as a table what a cleanup would remove, before anything is removed.',
      ],
      'more.21': [
        b('AI agents (MCP)'),
        ': a client such as Claude Desktop can look at the panels and propose changes – nothing happens until you confirm it. Off by default.',
      ],

      'keys.title': 'Hands on the keyboard',
      'keys.body':
        'Every action has a name and can have several shortcuts, per operating system. Change them in the app; the Actions menu shows all of them at once.',
      'keys.view': 'View',
      'keys.copyMove': 'Copy, move',
      'keys.newFolder': 'New folder',
      'keys.deleteTrash': 'Delete to the trash',
      'keys.renameInline': 'Rename in the list',
      'keys.mark': 'Mark',
      'keys.otherSide': 'Other side',
      'keys.swapPanels': 'Swap the panels',
      'keys.goToPath': 'Go to a path',
      'keys.findFolder': 'Find folder',
      'keys.packUnpack': 'Pack, unpack',
      'keys.palette': 'Command Palette',
      'keys.alt': 'The Actions menu: every action grouped in four columns with its shortcut',

      'colours.title': 'Norton blue, paper white or your own',
      'colours.body':
        'Twenty-five colour schemes come with the app: the eight classic designs of the earlier versions – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat and Norton – plus modern light, dark, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 and five Rainglow themes (Bold, Earthsong, Legacy, Heroku, Piggy). The live editor checks every colour pair for WCAG contrast; schemes can be exported and shared.',
      'colours.altOverview': 'The main window in all eleven colour schemes, as tiles',
      'colours.altDialog':
        'The colour scheme editor with the Norton scheme selected and the contrast check passed',

      'platforms.title': 'macOS, Windows and Linux',
      'platforms.body':
        'One app, built with Tauri and Rust, with native menus on macOS and a keymap per system. The automated tests run on all three systems; a few platform details still need more testing on real Macs and Windows PCs – tell me what breaks.',
      'platforms.colSystem': 'System',
      'platforms.colNeeds': 'Needs',
      'platforms.colPackage': 'Package',
      'platforms.macNeeds': '12 Monterey or later, Apple Silicon and Intel',
      'platforms.winNeeds': '10 or 11, x64',
      'platforms.winPkg': 'Installer without admin rights, or .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 or later',

      'faq.title': 'Questions',
      'faq.q1': 'Is it free?',
      'faq.a1':
        'Yes. Files and Folders is open source under the MIT license – use it at home and at work, read the code, change it.',
      'faq.q2': 'Where can I download it?',
      'faq.a2': [
        'Version 1.21.0 is on the ',
        link('releases', 'GitHub releases page'),
        ': a .dmg for macOS, an installer or .msi for Windows, and .deb, .rpm or AppImage for Linux. You can also build the app from source with Node.js, pnpm and Rust – the steps are in the ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': 'Are the packages signed?',
      'faq.a3':
        'Partly. The macOS app is signed with an Apple Developer ID and notarized by Apple. The Windows installers are not signed yet: choose More info, Run anyway in SmartScreen.',
      'faq.q4': 'What happens with my data?',
      'faq.a4':
        'It stays on your computer. The app has no account, no telemetry and does not phone home. Server passwords are kept in the keychain of your system, archive passwords only in memory.',
      'faq.q5': 'I used the earlier browser versions. Can I keep my settings?',
      'faq.a5':
        'Yes. The app imports shortcuts, buttons, file types, search patterns, tools and colour schemes of files-and-folders-mr, shows a preview first and keeps a backup of every file it changes.',
      'faq.q6': 'Which languages?',
      'faq.a6': '41 European languages, from English and German to Greek and Ukrainian, switchable while the app runs.',
      'faq.q7': 'Does it run on a NAS?',
      'faq.a7': [
        'Yes. The same file manager comes as a Docker image for Unraid and other servers and is used in the browser: a password is required, and deleted files go to a recycle bin in their share. The steps are in the ',
        link('server', 'guide'),
        '.',
      ],

      'footer.source': 'Source on GitHub',
      'footer.issues': 'Report a problem',
      'footer.license': 'MIT license',
      'footer.imprint': 'Imprint and privacy (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander and Total Commander are trademarks of their owners; this project is not affiliated with them.',
    },

    de: {
      'meta.title': 'Files and Folders (FnF) – ein Zweifenster-Dateimanager für macOS, Windows und Linux',
      'meta.description':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux im Geist von Norton Commander und Total Commander. Kostenlos und Open Source (MIT).',
      'meta.ogDescription':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux. Kostenlos und Open Source.',
      skip: 'Zu den Funktionen springen',
      'lang.label': 'Sprache',

      'hero.pitch':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux – im Geist von Norton Commander und Total Commander.',
      'hero.ctaReleases': 'Releases auf GitHub',
      'hero.ctaSource': 'Quellcode auf GitHub',
      'hero.note': [
        'Kostenlos und Open Source (MIT). Version 1.21.0 ist verfügbar – ',
        link('releases', 'auf GitHub herunterladen'),
        ' für macOS, Windows und Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders im klassischen Norton-Farbschema: links der Projektordner, rechts Urlaubsfotos mit vier markierten Einträgen, unten die Funktionstastenleiste',

      'nav.ariaLabel': 'Abschnitte',
      'nav.features': 'Funktionen',
      'nav.keys': 'Tasten',
      'nav.colours': 'Farben',
      'nav.platforms': 'Plattformen',
      'nav.faq': 'FAQ',

      'intro.title': 'Meistere deine Dateien',
      'intro.body':
        'Seit 2016 baue ich Dateimanager für mich selbst – zuerst im Browser, jetzt als echte Desktop-App. FnF stellt zwei Ordner nebeneinander, lässt sich komplett mit der Tastatur bedienen und erledigt langwierige Aufgaben im Hintergrund, während du weiterarbeitest.',

      'f.panels.title': 'Zwei Fenster, Tabs überall',
      'f.panels.lead': 'Quelle links, Ziel rechts – der schnellste Weg, Dateien zu bewegen.',
      'f.panels.body':
        'Jede Seite bietet einen klickbaren Pfad, Favoriten und beliebig viele Tabs. Ziehe Tabs zum Umsortieren oder auf die andere Seite, tausche beide Seiten oder öffne auf der Zielseite denselben Ordner wie in der Quelle. Das Ordnermenü vereint Laufwerke mit freiem Speicher, Server, Favoriten und letzte Ordner. Tabs, Cursor, Markierungen und Sortierung überleben jeden Neustart – jeder Tab merkt sich sogar seine letzten 50 Ordner.',
      'f.panels.alt':
        'Zwei Fenster mit Tabs; das Ordnermenü rechts zeigt Home, drei Laufwerke mit freiem Speicherplatz, Server, Favoriten und zuletzt besuchte Ordner',

      'f.keyboard.title': 'Tastatur zuerst',
      'f.keyboard.lead':
        'Jede Funktion ist eine Aktion mit Namen und Tastenkürzel – ein paar Buchstaben tippen, Enter drücken.',
      'f.keyboard.body':
        'Die Befehlspalette findet jede Aktion und zeigt ihr Kürzel an, sodass du die Tasten nebenbei lernst. Die Klassiker liegen dort, wo du sie erwartest: F3 ansehen, F5 kopieren, F6 verschieben, F7 neuer Ordner, F8 löschen.',
      'f.keyboard.alt':
        'Die Befehlspalette: Die Eingabe „co“ listet Kopieren, Mit Server verbinden, Farbschemata und weitere Aktionen samt Kürzel auf',

      'f.palette.title': 'Alles aus der Befehlspalette finden',
      'f.palette.lead':
        'Tippe invoice 2025 – Dateien aus all deinen Ordnern, Aktionen und Ordner in einer Liste.',
      'f.palette.body':
        'Ein im Hintergrund aufgebauter Namensindex (nur Namen, Größen und Daten, nur im Arbeitsspeicher) antwortet in wenigen Millisekunden; offene Tabs und letzte Ordner werden direkt durchsucht. Grenze die Treffer mit ext:pdf, in:Projects, size>10m oder modified:2025 ein. Auf jedem Treffer funktionieren die gewohnten Tasten: Enter öffnet, F3 zeigt die Vorschau, F5 und F6 kopieren oder verschieben auf die andere Seite, Tab zeigt mehr – zum Speicherort springen, ähnliche Dateien finden, Ordner analysieren.',
      'f.palette.alt':
        'Die Befehlspalette für „invoice 2025“: fünf Dateien aus Downloads, Documents und Projects mit hervorgehobenen Treffern',

      'f.jobs.title': 'Aufgaben im Hintergrund',
      'f.jobs.lead': 'Starte einen großen Kopiervorgang und arbeite weiter – das Fenster friert nie ein.',
      'f.jobs.body':
        'Kopieren, Verschieben, Löschen, Packen und Suchen laufen als Jobs mit Fortschritt, Geschwindigkeit und Restzeit. Pausiere, setze fort oder brich ab; langsame Netzlaufwerke und Server werden genauso behandelt.',
      'f.jobs.alt':
        'Die Aufgabenliste: ein Kopiervorgang bei 62 Prozent mit Geschwindigkeit und Pause-Taste, ein wartendes Verschieben und ein abgeschlossenes Löschen',

      'f.safe.title': 'Sicher als Standard',
      'f.safe.lead': 'Gelöschtes landet im Papierkorb, nichts wird ungefragt überschrieben.',
      'f.safe.body':
        'Existiert eine Datei bereits, siehst du beide Versionen mit Größe und Datum und entscheidest einmalig – oder für alle weiteren Konflikte. Kopien werden zuerst unter einem temporären Namen geschrieben, damit unter dem echten Namen nie eine halbfertige Datei liegt.',
      'f.safe.keysWin': [kbd('F8'), ' Papierkorb, ', kbd('Shift+F8'), ' endgültig'],
      'f.safe.keysMac': [kbd('F8'), ' Papierkorb, ', kbd('⇧F8'), ' endgültig'],
      'f.safe.alt':
        'Rückfrage bei vorhandener Datei: neues und bestehendes Foto mit Größe und Datum sowie Schaltflächen Überschreiben, Überspringen, Umbenennen und Überschreiben, falls neuer',

      'f.multirename.title': 'Multi-Rename mit Vorschau und Rückgängig',
      'f.multirename.lead':
        'Benenne Hunderte Dateien in einem Rutsch um – und sieh jeden neuen Namen vorher.',
      'f.multirename.body':
        'Makros für Name, Erweiterung, Zähler und Datum, Groß-/Kleinschreibung, Suchen und Ersetzen mit regulären Ausdrücken sowie Vorlagen. Konflikte fallen schon in der Vorschau auf, und ein abgeschlossenes Umbenennen lässt sich rückgängig machen.',
      'f.multirename.alt':
        'Multi-Rename: Das Muster Italy 2026 - [C].[E] macht aus vier Fotos Italy 2026 - 0001.jpg und folgende',

      'f.search.title': 'Suche direkt in einen Tab',
      'f.search.lead': 'Treffer landen in einem Tab, mit dem du wie mit einem Ordner arbeitest.',
      'f.search.body':
        'Suche nach Name, Inhalt, Größe, Datum und Tiefe; Treffer laufen noch während der Suche ein. Kopiere, verschiebe, benenne um oder sieh sie direkt dort an und speichere häufige Suchen als Vorlagen.',
      'f.search.alt': 'Eine Suche nach *.jpg: 22 Treffer in einem eigenen Tab mit Ordnerspalte',

      'f.flat.title': 'Flache Ansicht',
      'f.flat.lead': 'Alle Dateien unterhalb eines Ordners in einer Liste.',
      'f.flat.body':
        'Alle Dateien aller Unterordner im selben Tab, ergänzt um eine Pfad-Spalte. Sortiere, markiere, kopiere, lösche oder benenne über alle hinweg um – dieselbe Taste holt die normale Ansicht zurück.',
      'f.flat.alt':
        'Flache Ansicht des Fotoordners: 36 Einträge aus dem Ordner und seinen Unterordnern Edited, Panorama und Videos',

      'f.duplicates.title': 'Duplikate und ähnliche Bilder',
      'f.duplicates.lead': 'Speicherplatz ohne Angst freigeben: Regeln entscheiden, welche Kopie bleibt.',
      'f.duplicates.body':
        'Finde identische Dateien, ähnliche Fotos in anderer Größe oder Qualität oder ähnliche Comics. Regeln wie „älteste behalten“ oder „höhere Auflösung behalten“ markieren den Rest; jede Gruppe prüfst du mit Vorschaubildern, bevor etwas in den Papierkorb wandert.',
      'f.duplicates.alt':
        'Ähnliche Bilder: Originalfoto und bearbeitete Kopie nebeneinander als Vorschaubilder, die Liste markiert die kleinere Kopie zum Löschen',

      'f.disk.title': 'Speicherbelegung',
      'f.disk.lead': 'Auf einen Blick sehen, was Platz frisst.',
      'f.disk.body':
        'Größen mit Balken neben Ring- oder Kacheldiagramm, die größten Dateien eines Ordners und ein Sammelkorb für alles, was weg kann – gelöscht mit F8.',
      'f.disk.alt':
        'Speicherbelegung des Home-Ordners: Liste nach Größe mit Anteilbalken und Ringdiagramm, zwei Ordner zum Entfernen markiert',

      'f.archives.title': 'Archive wie Ordner',
      'f.archives.lead': 'Öffne ZIP, TAR, 7z und RAR wie jeden anderen Ordner.',
      'f.archives.body1':
        'Stöbere, betrachte und öffne enthaltene Dateien, packe und entpacke mit Passwörtern, die nur im Arbeitsspeicher bleiben. Fremde Archive werden als feindlich behandelt – kein Zip-Slip, keine Zip-Bomben.',
      'f.archives.body2':
        'ZIP, TAR und TAR.GZ lassen sich auch ändern: Dateien hineinkopieren oder -verschieben, Einträge löschen, Ordner anlegen. Das Archiv wird neben dem Original neu geschrieben und erst ersetzt, wenn das neue vollständig ist – ein Abbruch lässt alles unverändert.',
      'f.archives.alt': 'Im Archiv Italy 2026 best of.zip: Ordner und Fotos',

      'f.remote.title': 'FTP-, FTPS- und SFTP-Server',
      'f.remote.lead': 'Dein Webspace als Ordner im Dateifenster.',
      'f.remote.body':
        'Stöbere, kopiere in beide Richtungen, benenne um und lösche wie auf der eigenen Platte. Passwörter liegen ausschließlich im System-Schlüsselbund; Host-Keys und Zertifikate werden geprüft, und unverschlüsseltes FTP ist klar gekennzeichnet.',
      'f.remote.alt': 'Das rechte Fenster zeigt den Ordner example.org auf einem SFTP-Server',

      'f.viewer.title': 'Betrachter und Schnellansicht',
      'f.viewer.lead': 'In Dateien hineinschauen, ohne ein anderes Programm zu öffnen.',
      'f.viewer.body':
        'Text mit Suche, Hex-Ansicht und Bilder im Betrachter; die Schnellansicht zeigt die Datei unter dem Cursor im gegenüberliegenden Fenster, während du durch die Liste gehst.',
      'f.viewer.alt': 'Schnellansicht: Das linke Fenster zeigt das Foto unter dem Cursor des rechten Fensters',

      'f.editor.title': 'Eingebauter Editor',
      'f.editor.lead': 'Eine Textdatei ändern, genau dort, wo du gerade bist.',
      'f.editor.body':
        'Jede Datei öffnet sich in einem eigenen Fenster, in den Farben deines Schemas: Syntaxfarben, Suchen und Ersetzen, mehrere Cursor, Rückgängig. Zeichensatz und Zeilenenden bleiben, wie sie sind – und ändert ein anderes Programm die Datei inzwischen, wird nichts ohne Rückfrage überschrieben. F4 öffnet weiterhin deinen eigenen Editor.',
      'f.editor.alt':
        'Der eingebaute Editor vor dem Hauptfenster in Norton-Blau: docker-compose.yml mit farbiger Syntax',

      'f.compare.title': 'Dateien vergleichen',
      'f.compare.lead': 'Zwei Dateien nebeneinander, die Unterschiede farbig markiert.',
      'f.compare.body':
        'Ignoriere Leerzeichen oder Groß-/Kleinschreibung, zeige die ganze Datei oder nur Änderungen und springe von Unterschied zu Unterschied. Binärdateien werden Byte für Byte verglichen.',
      'f.compare.keysLabel': 'Menü',
      'f.compare.keysValue': 'Datei, Dateien vergleichen…',
      'f.compare.alt': 'Zwei Konfigurationsdateien im Seitenvergleich mit drei farbig hervorgehobenen Unterschieden',

      'f.sync.title': 'Ordner vergleichen und synchronisieren',
      'f.sync.lead': 'Sehen, welche Dateien abweichen – und beide Seiten angleichen.',
      'f.sync.body':
        'Vergleiche zwei Ordner samt Unterordnern nach Größe und Datum (mit Toleranz für FAT und Netzlaufwerke) oder Byte für Byte. Jede Zeile erhält einen Aktionsvorschlag – nach links oder rechts kopieren, löschen, nichts tun –, den du vor dem Start anpassen kannst. Kopien laufen über temporäre Dateien, Löschungen gehen in den Papierkorb, und nichts wird überschrieben, was sich seit dem Vergleich geändert hat.',
      'f.sync.alt':
        'Ordner synchronisieren: der Fotoordner im Vergleich mit dem Backup, elf Dateien nach rechts und eine nach links zu kopieren',

      'f.group.title': 'Dateien gruppieren und Ordner aufräumen',
      'f.group.lead': 'In einem Schritt Ordnung in einen chaotischen Ordner bringen.',
      'f.group.body':
        'Sortiere Dateien in Ordner aus ihren Namen, entferne leere Ordner und Download-Reste (.nfo-Dateien, Samples, .DS_Store) – Ordner für Ordner bewertet –, oder lege viele Ordner aus einer Vorlage an – immer zuerst mit Vorschau.',
      'f.group.alt': 'Dateien gruppieren: vier Fotos landen im Ordner IMG, dargestellt in einer Vorschau',

      'f.shell.title': 'Shell-Zeile',
      'f.shell.lead': 'Eine Kommandozeile unter den Fenstern, direkt im aktuellen Ordner.',
      'f.shell.body':
        'Befehl eingeben, Enter drücken, Ausgabe direkt dort lesen. Markierte Dateinamen wandern mit einer Taste passend gequotet für deine Shell in die Zeile.',
      'f.shell.alt': 'Die Shell-Zeile mit der Ausgabe von git status',

      'f.terminal.title': 'Terminal',
      'f.terminal.lead': 'Ein echtes Terminal unter den Fenstern – für alles, was die Shell-Zeile nicht kann.',
      'f.terminal.body':
        'vim, htop, ssh mit Passwortabfrage: Das Terminal startet deine Shell im Ordner der aktiven Seite. Mehrere Terminals in Tabs, zwei nebeneinander, Suche in der Ausgabe. Solange du dort tippst, geht jede Taste an die Shell.',
      'f.terminal.alt':
        'Zwei Terminals nebeneinander unter den Fenstern, die Suche hat README zweimal gefunden',

      'f.starter.title': 'Startermenü',
      'f.starter.lead': 'Dein eigener Starter für Programme, Skripte und Ordner.',
      'f.starter.body':
        'Untermenüs, eigene Tastenkürzel und Total-Commander-Parameter wie %P%N für die Datei unter dem Cursor. Programme starten direkt, niemals über eine Shell.',
      'f.starter.alt':
        'Das Startermenü mit VS Code, GIMP, Terminal hier öffnen, zwei Ordnern und einem Untermenü Scripts',

      'more.title': 'Und viele kleine Dinge',
      'more.lead': 'Die Details, die am zweiten Tag auffallen – und überall sonst fehlen.',
      'more.1': [
        b('Schnellfilter'),
        ' pro Tab: ',
        code('*.jpg -thumb'),
        ' zeigt nur passende Einträge; versteckte Dateien mit einer Taste ein- und ausblenden.',
      ],
      'more.2': [
        b('Ordnergrößen'),
        ' mit ',
        kbd('Space'),
        ' auf einem Ordner – abbrechbar, symbolischen Links wird nicht gefolgt.',
      ],
      'more.3': [
        b('Verlauf pro Tab'),
        ': vor und zurück samt Cursor- und Scrollposition, auch mit den Maustasten.',
      ],
      'more.4': [
        b('Nach Muster markieren'),
        ' mit Platzhaltern oder Regex sowie Ein-Klick-Vorlagen für Bilder, Filme, Dokumente …',
      ],
      'more.5': [b('Namen und Pfade in die Zwischenablage'), ', auch als JSON.'],
      'more.6': [
        b('Drag & Drop'),
        ' zwischen den Fenstern sowie von und zu Finder, Explorer oder deinem Dateimanager – mit Zusatztaste als symbolischer Link.',
      ],
      'more.7': [
        b('Automatische Aktualisierung'),
        ': Änderungen durch andere Programme erscheinen in unter einer Sekunde.',
      ],
      'more.8': [
        b('Eigenschaften'),
        ' mit Zeitstempeln, Rechten und Eigentümer; ',
        b('Attribute ändern'),
        ' – Rechte, Windows-Attribute, macOS ',
        i('versteckt'),
        ', Zeitstempel – für viele Einträge gleichzeitig.',
      ],
      'more.9': [
        b('Prüfsummen'),
        ': SHA-256-, SHA-512-, SHA-1- und MD5-Listen erstellen und prüfen, kompatibel mit ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('Externe Werkzeuge'),
        ', ',
        i('Terminal hier öffnen'),
        ' und ',
        i('Im Finder/Explorer zeigen'),
        ' – gestartet ohne Shell.',
      ],
      'more.11': [
        b('Deine Buttonleiste'),
        ': sie wechselt mit ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' und ',
        kbd('Ctrl'),
        ', und du bestimmst, was darauf liegt; Dateitypen mit eigenen Symbolen und Farben.',
      ],
      'more.12': [
        b('Einstellungen'),
        ' mit Suchfeld; alles als eine Datei exportieren und auf dem nächsten Rechner importieren.',
      ],
      'more.13': [
        b('Kontextmenü'),
        ' passend zur Auswahl und eine Menüleiste mit jeder Aktion – unter macOS nativ.',
      ],
      'more.14': [
        b('Neue Dateien und verschachtelte Ordner'),
        ': ',
        kbd('F7'),
        ' versteht ',
        code('a/b/c'),
        ' und schlägt nach S01 und S02 automatisch S03 vor.',
      ],
      'more.15': [
        b('Farbschema folgt dem System'),
        ': ein helles und ein dunkles nach Wahl, umgeschaltet mit dem Erscheinungsbild von macOS, Windows oder Linux.',
      ],
      'more.16': [
        b('Rein per Tastatur'),
        ': jeder Dialog, jedes Menü und jede Liste funktioniert ohne Maus. ARIA-Labels für Screenreader sind vorhanden, aber noch nicht damit getestet.',
      ],
      'more.17': [
        b('Metadaten'),
        ': Mit installiertem ExifTool Fotos nach Aufnahmetag und Musik nach Interpret und Titel umbenennen, gruppieren und suchen.',
      ],
      'more.18': [
        b('Bilder-Übersicht'),
        ': Eine Taste macht aus dem Fenster ein Raster aus Miniaturen mit Ordnerbaum; ein Doppelklick zeigt das Bild groß.',
      ],
      'more.19': [
        b('Download von URLs'),
        ': Adressen einfügen, Ordner wählen – yt-dlp (separat zu installieren) lädt, der Fortschritt steht in der Task-Liste.',
      ],
      'more.20': [
        b('Mac aufräumen'),
        ' mit Mole (separat zu installieren): als Tabelle sehen, was entfernt würde, bevor etwas entfernt wird.',
      ],
      'more.21': [
        b('KI-Agenten (MCP)'),
        ': Ein Client wie Claude Desktop kann die Fenster sehen und Änderungen vorschlagen – nichts geschieht, bevor du es bestätigst. Standardmäßig aus.',
      ],

      'keys.title': 'Hände auf die Tastatur',
      'keys.body':
        'Jede Aktion hat einen Namen und kann pro Betriebssystem mehrere Tastenkürzel haben. Passe sie in der App an; das Actions-Menü zeigt alle auf einen Blick.',
      'keys.view': 'Ansehen',
      'keys.copyMove': 'Kopieren, verschieben',
      'keys.newFolder': 'Neuer Ordner',
      'keys.deleteTrash': 'In den Papierkorb löschen',
      'keys.renameInline': 'In der Liste umbenennen',
      'keys.mark': 'Markieren',
      'keys.otherSide': 'Andere Seite',
      'keys.swapPanels': 'Fenster tauschen',
      'keys.goToPath': 'Zu einem Pfad gehen',
      'keys.findFolder': 'Ordner finden',
      'keys.packUnpack': 'Packen, entpacken',
      'keys.palette': 'Befehlspalette',
      'keys.alt': 'Das Actions-Menü: alle Aktionen gruppiert in vier Spalten mit ihren Tastenkürzeln',

      'colours.title': 'Norton-Blau, Papierweiß oder dein eigenes Schema',
      'colours.body':
        'Fünfundzwanzig Farbschemata bringt die App mit: die acht klassischen Designs der früheren Versionen – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat und Norton – plus moderne helle und dunkle Themen, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 sowie fünf Rainglow-Themes (Bold, Earthsong, Legacy, Heroku, Piggy). Der Live-Editor prüft jedes Farbpaar auf WCAG-Kontrast; Schemata lassen sich exportieren und teilen.',
      'colours.altOverview': 'Das Hauptfenster in elf Farbschemata als Kachelübersicht',
      'colours.altDialog':
        'Der Farbschema-Editor mit ausgewähltem Norton-Schema und bestandener Kontrastprüfung',

      'platforms.title': 'macOS, Windows und Linux',
      'platforms.body':
        'Eine App, gebaut mit Tauri und Rust, mit nativen Menüs unter macOS und eigener Tastenbelegung pro System. Die automatisierten Tests laufen auf allen drei Systemen; ein paar Plattform-Details brauchen noch mehr Tests auf echten Macs und Windows-PCs – sag mir Bescheid, wenn etwas klemmt.',
      'platforms.colSystem': 'System',
      'platforms.colNeeds': 'Voraussetzungen',
      'platforms.colPackage': 'Paket',
      'platforms.macNeeds': '12 Monterey oder neuer, Apple Silicon und Intel',
      'platforms.winNeeds': '10 oder 11, x64',
      'platforms.winPkg': 'Installer ohne Admin-Rechte oder .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 oder neuer',

      'faq.title': 'Fragen',
      'faq.q1': 'Ist es kostenlos?',
      'faq.a1':
        'Ja. Files and Folders ist Open Source unter der MIT-Lizenz – privat und beruflich nutzbar, Code lesen, anpassen.',
      'faq.q2': 'Wo kann ich es herunterladen?',
      'faq.a2': [
        'Version 1.21.0 gibt es auf der ',
        link('releases', 'GitHub-Releases-Seite'),
        ': als .dmg für macOS, als Installer oder .msi für Windows sowie als .deb, .rpm oder AppImage für Linux. Du kannst die App auch mit Node.js, pnpm und Rust selbst bauen – die Schritte stehen in der ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': 'Sind die Pakete signiert?',
      'faq.a3':
        'Teilweise. Die macOS-App ist mit einer Apple Developer ID signiert und von Apple notarisiert. Die Windows-Installer sind noch nicht signiert: in SmartScreen „Weitere Informationen“ und „Trotzdem ausführen“ wählen.',
      'faq.q4': 'Was passiert mit meinen Daten?',
      'faq.a4':
        'Sie bleiben auf deinem Rechner. Die App hat kein Konto, keine Telemetrie und telefoniert nicht nach Hause. Server-Passwörter liegen im Schlüsselbund deines Systems, Archiv-Passwörter nur im Arbeitsspeicher.',
      'faq.q5': 'Ich habe die früheren Browser-Versionen genutzt. Kann ich meine Einstellungen behalten?',
      'faq.a5':
        'Ja. Die App importiert Tastenkürzel, Buttons, Dateitypen, Suchmuster, Werkzeuge und Farbschemata aus files-and-folders-mr, zeigt zuerst eine Vorschau und legt von jeder geänderten Datei ein Backup an.',
      'faq.q6': 'Welche Sprachen gibt es?',
      'faq.a6': '41 europäische Sprachen, von Deutsch und Englisch bis Griechisch und Ukrainisch – im laufenden Betrieb umschaltbar.',
      'faq.q7': 'Läuft es auf einem NAS?',
      'faq.a7': [
        'Ja. Denselben Dateimanager gibt es als Docker-Image für Unraid und andere Server, bedient im Browser: Ein Passwort ist Pflicht, und Gelöschtes landet in einem Papierkorb in der jeweiligen Freigabe. Die Schritte stehen in der ',
        link('server', 'Anleitung'),
        ' (englisch).',
      ],

      'footer.source': 'Quellcode auf GitHub',
      'footer.issues': 'Problem melden',
      'footer.license': 'MIT-Lizenz',
      'footer.imprint': 'Impressum und Datenschutz (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander und Total Commander sind Marken ihrer jeweiligen Eigentümer; dieses Projekt steht in keiner Verbindung zu ihnen.',
    },

    fr: {
      'meta.title': 'Files and Folders (FnF) – un gestionnaire de fichiers à deux panneaux pour macOS, Windows et Linux',
      'meta.description':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux dans l’esprit de Norton Commander et Total Commander. Gratuit et open source (MIT).',
      'meta.ogDescription':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux. Gratuit et open source.',
      skip: 'Aller aux fonctionnalités',
      'lang.label': 'Langue',

      'hero.pitch':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux – dans l’esprit de Norton Commander et Total Commander.',
      'hero.ctaReleases': 'Versions sur GitHub',
      'hero.ctaSource': 'Code source sur GitHub',
      'hero.note': [
        'Gratuit et open source (MIT). La version 1.21.0 est disponible – ',
        link('releases', 'téléchargez-la sur GitHub'),
        ' pour macOS, Windows et Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders dans le thème classique Norton : le dossier de projet à gauche, des photos de vacances à droite dont quatre sélectionnées, la barre des touches de fonction en bas',

      'nav.ariaLabel': 'Sections',
      'nav.features': 'Fonctions',
      'nav.keys': 'Touches',
      'nav.colours': 'Couleurs',
      'nav.platforms': 'Systèmes',
      'nav.faq': 'FAQ',

      'intro.title': 'Maîtrisez la gestion de vos fichiers',
      'intro.body':
        'Je développe des gestionnaires de fichiers pour mon propre usage depuis 2016 – d’abord dans le navigateur, aujourd’hui comme une vraie application de bureau. FnF place deux dossiers côte à côte, permet de tout faire au clavier et exécute les tâches longues en arrière-plan pendant que vous continuez.',

      'f.panels.title': 'Deux panneaux, des onglets partout',
      'f.panels.lead': 'Source à gauche, cible à droite – la façon la plus rapide de déplacer des fichiers.',
      'f.panels.body':
        'Chaque côté dispose d’un chemin cliquable, de favoris et d’autant d’onglets que souhaité. Glissez les onglets pour les réordonner ou les déplacer de l’autre côté, inversez les panneaux ou affichez le même dossier des deux côtés. Le menu des dossiers réunit lecteurs avec espace libre, serveurs, favoris et dossiers récents. Onglets, curseur, sélections et tri survivent au redémarrage – chaque onglet retient même ses 50 derniers dossiers.',
      'f.panels.alt':
        'Deux panneaux avec onglets ; le menu des dossiers du panneau droit liste Accueil, trois lecteurs avec leur espace libre, serveurs, favoris et dossiers récents',

      'f.keyboard.title': 'Le clavier d’abord',
      'f.keyboard.lead':
        'Chaque fonction est une action avec un nom et un raccourci – tapez quelques lettres, appuyez sur Entrée.',
      'f.keyboard.body':
        'La palette de commandes trouve n’importe quelle action et affiche sa touche, afin d’apprendre les raccourcis en pratiquant. Les touches classiques sont là où vous les attendez : F3 afficher, F5 copier, F6 déplacer, F7 nouveau dossier, F8 supprimer.',
      'f.keyboard.alt':
        'La palette de commandes : saisir « co » liste Copier, Se connecter au serveur, Thèmes de couleurs et d’autres actions avec leur raccourci',

      'f.palette.title': 'Tout trouver depuis la palette de commandes',
      'f.palette.lead':
        'Tapez invoice 2025 – fichiers de tous vos dossiers, actions et dossiers dans une seule liste.',
      'f.palette.body':
        'Un index de noms construit en arrière-plan (noms, tailles et dates uniquement, en mémoire uniquement) répond en quelques millisecondes ; vos onglets et dossiers récents sont parcourus directement. Affinez avec ext:pdf, in:Projects, size>10m ou modified:2025. Sur un résultat, vos touches habituelles fonctionnent : Entrée ouvre, F3 prévisualise, F5 et F6 copient ou déplacent vers l’autre côté, Tab en montre plus – aller à l’emplacement, trouver des fichiers similaires, analyser le dossier.',
      'f.palette.alt':
        'La palette de commandes pour « invoice 2025 » : cinq fichiers issus de Downloads, Documents et Projects avec les termes mis en évidence',

      'f.jobs.title': 'Tâches en arrière-plan',
      'f.jobs.lead': 'Lancez une grosse copie et continuez à travailler – la fenêtre ne se fige jamais.',
      'f.jobs.body':
        'Copie, déplacement, suppression, compression et recherche s’exécutent comme des tâches avec progression, débit et temps restant. Mettez-les en pause, reprenez-les ou annulez-les ; les lecteurs réseau et serveurs lents sont gérés de la même façon.',
      'f.jobs.alt':
        'La liste des tâches : une copie à 62 pour cent avec débit et bouton pause, un déplacement en attente et une suppression terminée',

      'f.safe.title': 'Sûr par défaut',
      'f.safe.lead': 'La suppression envoie à la corbeille, rien n’est écrasé sans demander.',
      'f.safe.body':
        'Si un fichier existe déjà, vous voyez les deux versions avec taille et date et décidez une fois – ou pour tous les conflits suivants. Les copies sont d’abord écrites sous un nom temporaire : aucun fichier incomplet ne porte jamais le nom final.',
      'f.safe.keysWin': [kbd('F8'), ' corbeille, ', kbd('Shift+F8'), ' définitivement'],
      'f.safe.keysMac': [kbd('F8'), ' corbeille, ', kbd('⇧F8'), ' définitivement'],
      'f.safe.alt':
        'Confirmation lorsqu’un fichier existe déjà : nouvelle photo et photo existante avec taille et date, boutons Écraser, Ignorer, Renommer et Écraser si plus récent',

      'f.multirename.title': 'Renommage multiple avec aperçu et annulation',
      'f.multirename.lead':
        'Renommez des centaines de fichiers d’un seul coup – en voyant d’abord chaque nouveau nom.',
      'f.multirename.body':
        'Macros de nom, d’extension, de compteur et de date, règles de casse, rechercher-remplacer par expressions régulières, préréglages. Les problèmes apparaissent dès l’aperçu, et un renommage terminé peut être annulé.',
      'f.multirename.alt':
        'Renommage multiple : le modèle Italy 2026 - [C].[E] transforme quatre photos en Italy 2026 - 0001.jpg et ainsi de suite',

      'f.search.title': 'Rechercher dans un onglet',
      'f.search.lead': 'Les résultats arrivent dans un onglet qui se manipule comme un dossier.',
      'f.search.body':
        'Recherchez par nom, contenu, taille, date et profondeur ; les résultats s’affichent en continu pendant la recherche. Copiez, déplacez, renommez ou affichez-les sur place, et conservez vos recherches favorites comme modèles.',
      'f.search.alt': 'Une recherche pour *.jpg : 22 résultats dans leur propre onglet avec une colonne Dossier',

      'f.flat.title': 'Vue à plat',
      'f.flat.lead': 'Tous les fichiers sous un dossier dans une seule liste.',
      'f.flat.body':
        'Tous les fichiers de tous les sous-dossiers dans le même onglet, avec une colonne Chemin. Triez, sélectionnez, copiez, supprimez ou renommez l’ensemble en une fois – la même touche rétablit la vue normale.',
      'f.flat.alt':
        'Vue à plat du dossier photo : 36 entrées provenant du dossier et de ses sous-dossiers Edited, Panorama et Videos',

      'f.duplicates.title': 'Doublons et images similaires',
      'f.duplicates.lead': 'Libérez de l’espace sans crainte : des règles décident quelle copie reste.',
      'f.duplicates.body':
        'Trouvez les fichiers identiques, les photos similaires dans une autre taille ou qualité, ou les bandes dessinées similaires. Des règles comme « garder la plus ancienne » ou « garder la meilleure résolution » marquent le reste ; vous vérifiez chaque groupe avec des miniatures avant tout envoi à la corbeille.',
      'f.duplicates.alt':
        'Images similaires : une photo originale et sa copie retouchée côte à côte en miniatures, la liste marque la plus petite copie pour suppression',

      'f.disk.title': 'Occupation du disque',
      'f.disk.lead': 'Voyez d’un coup d’œil ce qui remplit votre disque.',
      'f.disk.body':
        'Tailles avec barres de proportion à côté d’anneaux ou de tuiles, les plus gros fichiers d’un dossier et un panier qui rassemble ce qui peut partir – supprimé avec F8.',
      'f.disk.alt':
        'Occupation du disque du dossier personnel : liste par taille avec barres de part et graphique en anneau, deux dossiers marqués pour suppression',

      'f.archives.title': 'Les archives comme des dossiers',
      'f.archives.lead': 'Ouvrez ZIP, TAR, 7z et RAR comme n’importe quel autre dossier.',
      'f.archives.body1':
        'Parcourez, visualisez et ouvrez les fichiers internes, compressez et extrayez avec des mots de passe conservés uniquement en mémoire. Les archives venues d’ailleurs sont traitées comme hostiles – ni zip-slip, ni bombes ZIP.',
      'f.archives.body2':
        'ZIP, TAR et TAR.GZ peuvent aussi être modifiés : copiez ou déplacez des fichiers dedans, supprimez des entrées, créez des dossiers. L’archive est réécrite à côté de l’originale et remplacée seulement une fois complète – une annulation la laisse intacte.',
      'f.archives.alt': 'À l’intérieur de l’archive Italy 2026 best of.zip : dossiers et photos',

      'f.remote.title': 'Serveurs FTP, FTPS et SFTP',
      'f.remote.lead': 'Votre espace web comme un dossier dans le panneau.',
      'f.remote.body':
        'Parcourez, copiez dans les deux sens, renommez et supprimez comme sur votre propre disque. Les mots de passe restent uniquement dans le trousseau du système ; clés d’hôte et certificats sont vérifiés, et le FTP simple est signalé comme non chiffré.',
      'f.remote.alt': 'Le panneau de droite affiche le dossier example.org sur un serveur SFTP',

      'f.viewer.title': 'Visionneuse et aperçu rapide',
      'f.viewer.lead': 'Inspectez des fichiers sans lancer un autre programme.',
      'f.viewer.body':
        'Texte avec recherche, affichage hexadécimal et images dans la visionneuse ; l’aperçu rapide affiche le fichier sous le curseur dans l’autre panneau pendant que vous parcourez la liste.',
      'f.viewer.alt': 'Aperçu rapide : le panneau gauche affiche la photo sous le curseur du panneau droit',

      'f.editor.title': 'Éditeur intégré',
      'f.editor.lead': 'Modifier un fichier texte sans changer de place.',
      'f.editor.body':
        'Chaque fichier s’ouvre dans sa propre fenêtre, aux couleurs de votre thème : coloration syntaxique, recherche et remplacement, curseurs multiples, annulation. L’encodage et les fins de ligne restent inchangés – et si un autre programme modifie le fichier entre-temps, rien n’est écrasé sans confirmation. F4 ouvre toujours votre propre éditeur.',
      'f.editor.alt':
        'L’éditeur intégré devant la fenêtre principale en bleu Norton : docker-compose.yml avec coloration syntaxique',

      'f.compare.title': 'Comparer des fichiers',
      'f.compare.lead': 'Deux fichiers côte à côte, les différences en couleur.',
      'f.compare.body':
        'Ignorez les espaces ou la casse, affichez tout le fichier ou seulement les modifications, sautez d’une différence à la suivante. Les fichiers binaires sont comparés octet par octet.',
      'f.compare.keysLabel': 'Menu',
      'f.compare.keysValue': 'Fichier, Comparer des fichiers…',
      'f.compare.alt': 'Deux fichiers de configuration comparés côte à côte avec trois différences colorées',

      'f.sync.title': 'Comparer et synchroniser des dossiers',
      'f.sync.lead': 'Identifier les fichiers différents – et aligner les deux côtés.',
      'f.sync.body':
        'Comparez deux dossiers et tous leurs sous-dossiers par taille et date (avec tolérance pour FAT et lecteurs réseau) ou octet par octet. Chaque ligne propose une action – copier à gauche ou à droite, supprimer, ne rien faire – modifiable avant le lancement. Les copies passent par des fichiers temporaires, les suppressions vont à la corbeille et rien de modifié depuis la comparaison n’est écrasé.',
      'f.sync.alt':
        'Synchroniser des dossiers : le dossier photo face à sa sauvegarde, onze fichiers à copier à droite et un à gauche',

      'f.group.title': 'Regrouper des fichiers et nettoyer des dossiers',
      'f.group.lead': 'Remettez de l’ordre dans un dossier encombré en une étape.',
      'f.group.body':
        'Rangez les fichiers dans des dossiers créés à partir de leur nom, supprimez les dossiers vides et les résidus de téléchargement (fichiers .nfo, samples, .DS_Store) – évalués dossier par dossier –, créez plusieurs dossiers depuis un modèle – toujours avec un aperçu d’abord.',
      'f.group.alt': 'Regrouper des fichiers : quatre photos vont dans le dossier IMG, affichées en aperçu',

      'f.shell.title': 'Ligne de commande intégrée',
      'f.shell.lead': 'Une ligne de commande sous les panneaux, dans le dossier affiché.',
      'f.shell.body':
        'Tapez une commande, appuyez sur Entrée, lisez la sortie juste là. Les noms sélectionnés s’insèrent dans la ligne avec une touche, correctement échappés pour votre shell.',
      'f.shell.alt': 'La ligne de commande avec la sortie de git status',

      'f.terminal.title': 'Terminal',
      'f.terminal.lead': 'Un vrai terminal sous les panneaux – pour tout ce que la ligne de commande intégrée ne peut pas faire.',
      'f.terminal.body':
        'vim, htop, ssh avec sa demande de mot de passe : le terminal lance votre shell dans le dossier du panneau actif. Plusieurs terminaux en onglets, deux côte à côte, recherche dans la sortie. Pendant que vous y tapez, chaque touche va au shell.',
      'f.terminal.alt':
        'Deux terminaux côte à côte sous les panneaux, la recherche a trouvé README deux fois',

      'f.starter.title': 'Menu de démarrage',
      'f.starter.lead': 'Votre propre lanceur de programmes, scripts et dossiers.',
      'f.starter.body':
        'Sous-menus, raccourcis personnalisés et paramètres Total Commander tels que %P%N pour le fichier sous le curseur. Les programmes démarrent directement, jamais via un shell.',
      'f.starter.alt':
        'Le menu de démarrage avec VS Code, GIMP, Terminal ici, deux dossiers et un sous-menu Scripts',

      'more.title': 'Et une foule de petits détails',
      'more.lead': 'Les détails qu’on remarque le deuxième jour – et qui manquent partout ailleurs.',
      'more.1': [
        b('Filtre rapide'),
        ' par onglet : ',
        code('*.jpg -thumb'),
        ' n’affiche que ce qui correspond ; fichiers cachés affichés ou masqués d’une touche.',
      ],
      'more.2': [
        b('Taille des dossiers'),
        ' avec ',
        kbd('Space'),
        ' sur un dossier – annulable, sans suivre les liens symboliques.',
      ],
      'more.3': [
        b('Historique par onglet'),
        ' : précédent et suivant avec position du curseur et du défilement, aussi aux boutons de la souris.',
      ],
      'more.4': [
        b('Sélection par motif'),
        ' avec jokers ou expressions régulières et préréglages en un clic pour images, vidéos, documents …',
      ],
      'more.5': [b('Noms et chemins vers le presse-papiers'), ', également en JSON.'],
      'more.6': [
        b('Glisser-déposer'),
        ' entre les panneaux et depuis ou vers le Finder, l’Explorateur ou votre gestionnaire de fichiers – avec une touche de modification comme liens symboliques.',
      ],
      'more.7': [
        b('Actualisation automatique'),
        ' : les changements faits par d’autres programmes apparaissent en moins d’une seconde.',
      ],
      'more.8': [
        b('Propriétés'),
        ' avec dates, permissions et propriétaire ; ',
        b('modifier les attributs'),
        ' – permissions, attributs Windows, attribut macOS ',
        i('masqué'),
        ', dates – pour de nombreuses entrées à la fois.',
      ],
      'more.9': [
        b('Sommes de contrôle'),
        ' : créez et vérifiez des listes SHA-256, SHA-512, SHA-1 et MD5, compatibles avec ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('Outils externes'),
        ', ',
        i('Ouvrir le terminal ici'),
        ' et ',
        i('Afficher dans le Finder/l’Explorateur'),
        ' – lancés sans shell.',
      ],
      'more.11': [
        b('Votre barre de boutons'),
        ' : elle change avec ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' et ',
        kbd('Ctrl'),
        ', et vous choisissez son contenu ; types de fichiers avec leurs propres icônes et couleurs.',
      ],
      'more.12': [
        b('Réglages'),
        ' avec champ de recherche ; exportez tout en un fichier et importez-le sur l’ordinateur suivant.',
      ],
      'more.13': [
        b('Menu contextuel'),
        ' adapté à la sélection et barre de menus complète – native sur macOS.',
      ],
      'more.14': [
        b('Nouveaux fichiers et dossiers imbriqués'),
        ' : ',
        kbd('F7'),
        ' accepte ',
        code('a/b/c'),
        ', et après S01 et S02 il propose S03.',
      ],
      'more.15': [
        b('Le thème suit le système'),
        ' : un thème clair et un sombre au choix, basculés automatiquement selon l’apparence de macOS, Windows ou Linux.',
      ],
      'more.16': [
        b('Tout au clavier'),
        ' : chaque dialogue, menu et liste fonctionne sans souris. Les libellés ARIA pour lecteurs d’écran sont en place, mais pas encore testés avec un lecteur.',
      ],
      'more.17': [
        b('Métadonnées'),
        ' : avec ExifTool installé, renommez les photos selon la date de prise de vue et la musique selon l’artiste et le titre, ou servez-vous-en pour grouper et chercher.',
      ],
      'more.18': [
        b('Vue d’ensemble des images'),
        ' : une touche transforme la fenêtre en grille de miniatures avec arborescence ; un double-clic affiche l’image en grand.',
      ],
      'more.19': [
        b('Téléchargement depuis des URL'),
        ' : collez des adresses, choisissez un dossier – yt-dlp (à installer séparément) s’en charge, avec la progression dans la liste des tâches.',
      ],
      'more.20': [
        b('Nettoyer le Mac'),
        ' avec Mole (à installer séparément) : voyez dans un tableau ce qui serait supprimé, avant toute suppression.',
      ],
      'more.21': [
        b('Agents IA (MCP)'),
        ' : un client comme Claude Desktop peut voir les panneaux et proposer des modifications – rien ne se passe avant votre confirmation. Désactivé par défaut.',
      ],

      'keys.title': 'Les mains sur le clavier',
      'keys.body':
        'Chaque action porte un nom et peut avoir plusieurs raccourcis, par système d’exploitation. Modifiez-les dans l’application ; le menu Actions les affiche tous à la fois.',
      'keys.view': 'Afficher',
      'keys.copyMove': 'Copier, déplacer',
      'keys.newFolder': 'Nouveau dossier',
      'keys.deleteTrash': 'Supprimer vers la corbeille',
      'keys.renameInline': 'Renommer dans la liste',
      'keys.mark': 'Sélectionner',
      'keys.otherSide': 'Autre panneau',
      'keys.swapPanels': 'Inverser les panneaux',
      'keys.goToPath': 'Aller à un chemin',
      'keys.findFolder': 'Trouver un dossier',
      'keys.packUnpack': 'Compresser, extraire',
      'keys.palette': 'Palette de commandes',
      'keys.alt': 'Le menu Actions : chaque action regroupée sur quatre colonnes avec son raccourci',

      'colours.title': 'Bleu Norton, blanc papier ou vos propres couleurs',
      'colours.body':
        'Vingt-cinq thèmes de couleurs sont inclus : les huit styles classiques des versions précédentes – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat et Norton – plus des thèmes clair et sombre modernes, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 et cinq thèmes Rainglow (Bold, Earthsong, Legacy, Heroku, Piggy). L’éditeur en direct vérifie chaque paire de couleurs selon le contraste WCAG ; les thèmes peuvent être exportés et partagés.',
      'colours.altOverview': 'La fenêtre principale présentée en vignettes dans onze thèmes de couleurs',
      'colours.altDialog':
        'L’éditeur de thème de couleurs avec le thème Norton sélectionné et le contrôle de contraste validé',

      'platforms.title': 'macOS, Windows et Linux',
      'platforms.body':
        'Une seule application, conçue avec Tauri et Rust, avec des menus natifs sur macOS et une disposition de raccourcis par système. Les tests automatisés tournent sur les trois plateformes ; certains détails nécessitent encore davantage d’essais sur de vrais Mac et PC Windows – signalez ce qui cloche.',
      'platforms.colSystem': 'Système',
      'platforms.colNeeds': 'Prérequis',
      'platforms.colPackage': 'Paquet',
      'platforms.macNeeds': '12 Monterey ou ultérieur, Apple Silicon et Intel',
      'platforms.winNeeds': '10 ou 11, x64',
      'platforms.winPkg': 'Installeur sans droits administrateur ou .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 ou ultérieur',

      'faq.title': 'Questions',
      'faq.q1': 'Est-ce gratuit ?',
      'faq.a1':
        'Oui. Files and Folders est open source sous licence MIT – utilisez-le chez vous et au travail, lisez le code, modifiez-le.',
      'faq.q2': 'Où puis-je le télécharger ?',
      'faq.a2': [
        'La version 1.21.0 est sur la ',
        link('releases', 'page des versions GitHub'),
        ' : un .dmg pour macOS, un installeur ou .msi pour Windows et .deb, .rpm ou AppImage pour Linux. Vous pouvez aussi compiler l’application depuis les sources avec Node.js, pnpm et Rust – les étapes figurent dans le ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': 'Les paquets sont-ils signés ?',
      'faq.a3':
        'En partie. L’application macOS est signée avec un Apple Developer ID et notarisée par Apple. Les installeurs Windows ne sont pas encore signés : choisissez Informations complémentaires puis Exécuter quand même dans SmartScreen.',
      'faq.q4': 'Qu’advient-il de mes données ?',
      'faq.a4':
        'Elles restent sur votre ordinateur. L’application n’a ni compte, ni télémétrie et ne contacte aucun serveur distant. Les mots de passe de serveur restent dans le trousseau du système, ceux des archives uniquement en mémoire.',
      'faq.q5': 'J’utilisais les anciennes versions navigateur. Puis-je garder mes réglages ?',
      'faq.a5':
        'Oui. L’application importe raccourcis, boutons, types de fichiers, modèles de recherche, outils et thèmes de couleurs de files-and-folders-mr, affiche d’abord un aperçu et sauvegarde chaque fichier modifié.',
      'faq.q6': 'Quelles langues sont disponibles ?',
      'faq.a6': '41 langues européennes, du français et de l’anglais au grec et à l’ukrainien, commutables à chaud pendant l’utilisation.',
      'faq.q7': 'Fonctionne-t-il sur un NAS ?',
      'faq.a7': [
        'Oui. Le même gestionnaire de fichiers existe en image Docker pour Unraid et d’autres serveurs et s’utilise dans le navigateur : un mot de passe est obligatoire et les fichiers supprimés vont dans une corbeille de leur partage. Les étapes sont dans le ',
        link('server', 'guide'),
        ' (en anglais).',
      ],

      'footer.source': 'Code source sur GitHub',
      'footer.issues': 'Signaler un problème',
      'footer.license': 'Licence MIT',
      'footer.imprint': 'Mentions légales et confidentialité (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander et Total Commander sont des marques de leurs propriétaires respectifs ; ce projet n’y est pas affilié.',
    },

    es: {
      'meta.title': 'Files and Folders (FnF) – gestor de archivos de doble panel para macOS, Windows y Linux',
      'meta.description':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux en el espíritu de Norton Commander y Total Commander. Gratis y de código abierto (MIT).',
      'meta.ogDescription':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux. Gratis y de código abierto.',
      skip: 'Saltar a las funciones',
      'lang.label': 'Idioma',

      'hero.pitch':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux – en el espíritu de Norton Commander y Total Commander.',
      'hero.ctaReleases': 'Versiones en GitHub',
      'hero.ctaSource': 'Código en GitHub',
      'hero.note': [
        'Gratis y de código abierto (MIT). La versión 1.21.0 está disponible – ',
        link('releases', 'descárgala desde GitHub'),
        ' para macOS, Windows y Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders con el esquema clásico Norton: la carpeta del proyecto a la izquierda, fotos de vacaciones a la derecha con cuatro marcadas y la barra de teclas de función abajo',

      'nav.ariaLabel': 'Secciones',
      'nav.features': 'Funciones',
      'nav.keys': 'Teclas',
      'nav.colours': 'Colores',
      'nav.platforms': 'Sistemas',
      'nav.faq': 'FAQ',

      'intro.title': 'Domina la gestión de archivos',
      'intro.body':
        'Llevo creando gestores de archivos para uso propio desde 2016 – primero uno que funcionaba en el navegador, ahora una aplicación de escritorio real. FnF coloca dos carpetas lado a lado, te permite hacerlo todo con el teclado y ejecuta las tareas lentas en segundo plano mientras sigues trabajando.',

      'f.panels.title': 'Dos paneles, pestañas en todas partes',
      'f.panels.lead': 'Origen a la izquierda, destino a la derecha – la forma más rápida de mover archivos.',
      'f.panels.body':
        'Cada lado tiene una ruta clicable, favoritos y tantas pestañas como quieras. Arrastra pestañas para reordenarlas o pasarlas al otro lado, intercambia los paneles o haz que el destino muestre la misma carpeta que el origen. El menú de carpetas reúne unidades con su espacio libre, servidores, favoritos y carpetas recientes. Pestañas, cursor, marcas y orden sobreviven al reinicio – cada pestaña recuerda incluso sus últimas 50 carpetas.',
      'f.panels.alt':
        'Dos paneles con pestañas; el menú de carpetas del panel derecho muestra Inicio, tres unidades con espacio libre, servidores, favoritos y carpetas recientes',

      'f.keyboard.title': 'El teclado primero',
      'f.keyboard.lead':
        'Cada función es una acción con nombre y atajo – escribe unas letras y pulsa Enter.',
      'f.keyboard.body':
        'La paleta de comandos encuentra cualquier acción y muestra su tecla, así aprendes los atajos sobre la marcha. Las teclas clásicas están donde esperas: F3 ver, F5 copiar, F6 mover, F7 nueva carpeta, F8 eliminar.',
      'f.keyboard.alt':
        'La paleta de comandos: al escribir «co» aparecen Copiar, Conectar al servidor, Esquemas de color y más, cada uno con su atajo',

      'f.palette.title': 'Encuentra cualquier cosa desde la paleta de comandos',
      'f.palette.lead':
        'Escribe invoice 2025 – archivos de todas tus carpetas, acciones y carpetas en una sola lista.',
      'f.palette.body':
        'Un índice de nombres creado en segundo plano (solo nombres, tamaños y fechas, solo en memoria) responde en pocos milisegundos; tus pestañas y carpetas recientes se buscan directamente. Filtra con ext:pdf, in:Projects, size>10m o modified:2025. Sobre un resultado funcionan las teclas habituales: Enter abre, F3 previsualiza, F5 y F6 copian o mueven al otro lado, Tab muestra más opciones – ir a su ubicación, buscar archivos similares, analizar la carpeta.',
      'f.palette.alt':
        'La paleta de comandos para «invoice 2025»: cinco archivos de Downloads, Documents y Projects con las palabras resaltadas',

      'f.jobs.title': 'Tareas en segundo plano',
      'f.jobs.lead': 'Lanza una copia grande y sigue trabajando – la ventana nunca se congela.',
      'f.jobs.body':
        'Copiar, mover, eliminar, comprimir y buscar se ejecutan como tareas con progreso, velocidad y tiempo restante. Páusalas, reanúdalas o cancélalas; las unidades de red y servidores lentos se gestionan igual.',
      'f.jobs.alt':
        'La lista de tareas: una copia al 62 por ciento con velocidad y botón de pausa, un movimiento en espera y un borrado finalizado',

      'f.safe.title': 'Seguro por defecto',
      'f.safe.lead': 'Borrar envía a la papelera y nada se sobrescribe sin preguntar.',
      'f.safe.body':
        'Si un archivo ya existe, ves ambas versiones con tamaño y fecha y decides una vez – o para todos los conflictos siguientes. Las copias se escriben primero con un nombre temporal para que nunca quede un archivo a medio escribir con el nombre real.',
      'f.safe.keysWin': [kbd('F8'), ' papelera, ', kbd('Shift+F8'), ' permanente'],
      'f.safe.keysMac': [kbd('F8'), ' papelera, ', kbd('⇧F8'), ' permanente'],
      'f.safe.alt':
        'Confirmación cuando un archivo ya existe: foto nueva y existente con tamaño y fecha, botones Sobrescribir, Omitir, Renombrar y Sobrescribir si es más reciente',

      'f.multirename.title': 'Renombrado múltiple con vista previa y deshacer',
      'f.multirename.lead':
        'Renombra cientos de archivos de una vez – viendo antes cada nuevo nombre.',
      'f.multirename.body':
        'Macros de nombre, extensión, contador y fecha, reglas de mayúsculas y minúsculas, buscar y reemplazar con expresiones regulares y preajustes. Los problemas se detectan en la vista previa y un renombrado terminado puede deshacerse.',
      'f.multirename.alt':
        'Renombrado múltiple: el patrón Italy 2026 - [C].[E] convierte cuatro fotos en Italy 2026 - 0001.jpg y sucesivas',

      'f.search.title': 'Buscar en una pestaña',
      'f.search.lead': 'Los resultados llegan a una pestaña con la que trabajas como si fuera una carpeta.',
      'f.search.body':
        'Busca por nombre, contenido, tamaño, fecha y profundidad; los resultados van apareciendo mientras corre la búsqueda. Cópialos, muévelos, renómbralos o ábrelos ahí mismo y guarda búsquedas frecuentes como plantillas.',
      'f.search.alt': 'Búsqueda de *.jpg: 22 resultados en su propia pestaña con columna de carpeta',

      'f.flat.title': 'Vista plana',
      'f.flat.lead': 'Todos los archivos bajo una carpeta en una sola lista.',
      'f.flat.body':
        'Todos los archivos de todas las subcarpetas en la misma pestaña, con una columna Ruta. Ordena, marca, copia, borra o renombra sobre todos a la vez – la misma tecla devuelve la vista normal.',
      'f.flat.alt':
        'Vista plana de la carpeta de fotos: 36 entradas de la carpeta y sus subcarpetas Edited, Panorama y Videos',

      'f.duplicates.title': 'Duplicados e imágenes similares',
      'f.duplicates.lead': 'Libera espacio sin miedo: las reglas deciden qué copia se queda.',
      'f.duplicates.body':
        'Encuentra archivos idénticos, fotos similares en otro tamaño o calidad o cómics parecidos. Reglas como «conservar el más antiguo» o «conservar mayor resolución» marcan el resto; revisas cada grupo con miniaturas antes de enviar nada a la papelera.',
      'f.duplicates.alt':
        'Imágenes similares: una foto original y su copia editada como miniaturas lado a lado, la lista marca la copia más pequeña para borrar',

      'f.disk.title': 'Uso del disco',
      'f.disk.lead': 'Ve de un vistazo qué ocupa tu disco.',
      'f.disk.body':
        'Tamaños con barras de proporción junto a anillos o mosaicos, los archivos más grandes de una carpeta y una cesta que reúne lo que puede eliminarse – se borra con F8.',
      'f.disk.alt':
        'Uso del disco de la carpeta personal: lista por tamaño con barras de proporción y gráfico de anillo, dos carpetas marcadas para eliminar',

      'f.archives.title': 'Archivos comprimidos como carpetas',
      'f.archives.lead': 'Abre ZIP, TAR, 7z y RAR como cualquier otra carpeta.',
      'f.archives.body1':
        'Explora, visualiza y abre archivos internos, comprime y descomprime con contraseñas guardadas solo en memoria. Los archivos externos se tratan como hostiles – sin zip-slip ni bombas ZIP.',
      'f.archives.body2':
        'ZIP, TAR y TAR.GZ también se pueden modificar: copia o mueve archivos dentro, elimina entradas, crea carpetas. El archivo se reescribe junto al original y solo se sustituye cuando el nuevo está completo – cancelar lo deja intacto.',
      'f.archives.alt': 'Dentro del archivo Italy 2026 best of.zip: carpetas y fotos',

      'f.remote.title': 'Servidores FTP, FTPS y SFTP',
      'f.remote.lead': 'Tu espacio web como una carpeta más en el panel.',
      'f.remote.body':
        'Explora, copia en ambos sentidos, renombra y borra como en tu propio disco. Las contraseñas solo viven en el llavero del sistema; se verifican claves de host y certificados, y el FTP plano se marca como no cifrado.',
      'f.remote.alt': 'El panel derecho muestra la carpeta example.org en un servidor SFTP',

      'f.viewer.title': 'Visor y vista rápida',
      'f.viewer.lead': 'Mira dentro de los archivos sin abrir otro programa.',
      'f.viewer.body':
        'Texto con búsqueda, vista hexadecimal e imágenes en el visor; la vista rápida muestra en el otro panel el archivo bajo el cursor mientras recorres la lista.',
      'f.viewer.alt': 'Vista rápida: el panel izquierdo muestra la foto bajo el cursor del panel derecho',

      'f.editor.title': 'Editor integrado',
      'f.editor.lead': 'Cambia un archivo de texto justo donde estás.',
      'f.editor.body':
        'Cada archivo se abre en su propia ventana, con los colores de tu esquema: resaltado de sintaxis, buscar y reemplazar, varios cursores, deshacer. La codificación y los finales de línea se conservan, y si otro programa cambia el archivo entretanto, nada se sobrescribe sin preguntar. F4 sigue abriendo tu propio editor.',
      'f.editor.alt':
        'El editor integrado delante de la ventana principal en azul Norton: docker-compose.yml con sintaxis en color',

      'f.compare.title': 'Comparar archivos',
      'f.compare.lead': 'Dos archivos lado a lado con las diferencias en color.',
      'f.compare.body':
        'Ignora espacios o mayúsculas, muestra el archivo entero o solo los cambios y salta de una diferencia a la siguiente. Los archivos binarios se comparan byte a byte.',
      'f.compare.keysLabel': 'Menú',
      'f.compare.keysValue': 'Archivo, Comparar archivos…',
      'f.compare.alt': 'Dos archivos de configuración comparados lado a lado con tres diferencias en color',

      'f.sync.title': 'Comparar y sincronizar carpetas',
      'f.sync.lead': 'Descubre qué archivos difieren – e iguala ambos lados.',
      'f.sync.body':
        'Compara dos carpetas con todas sus subcarpetas por tamaño y fecha (con tolerancia para FAT y unidades de red) o byte a byte. Cada fila recibe una acción sugerida – copiar a izquierda o derecha, borrar, nada – que puedes cambiar antes de empezar. Las copias pasan por archivos temporales, los borrados van a la papelera y nunca se sobrescribe algo que cambió tras la comparación.',
      'f.sync.alt':
        'Sincronizar carpetas: la carpeta de fotos frente a su copia de seguridad, once archivos para copiar a la derecha y uno a la izquierda',

      'f.group.title': 'Agrupar archivos y limpiar carpetas',
      'f.group.lead': 'Pon orden en una carpeta caótica en un solo paso.',
      'f.group.body':
        'Mueve archivos a carpetas creadas a partir de sus nombres, elimina carpetas vacías y restos de descargas (archivos .nfo, muestras, .DS_Store) – evaluados carpeta por carpeta –, crea muchas carpetas desde una plantilla – siempre con vista previa antes.',
      'f.group.alt': 'Agrupar archivos: cuatro fotos pasan a la carpeta IMG, mostradas en vista previa',

      'f.shell.title': 'Línea de shell',
      'f.shell.lead': 'Una línea de comandos debajo de los paneles, en la carpeta actual.',
      'f.shell.body':
        'Escribe un comando, pulsa Enter y lee la salida allí mismo. Los nombres marcados entran en la línea con una tecla, entrecomillados para tu shell.',
      'f.shell.alt': 'La línea de shell con la salida de git status',

      'f.terminal.title': 'Terminal',
      'f.terminal.lead': 'Una terminal de verdad debajo de los paneles, para todo lo que la línea de shell no puede hacer.',
      'f.terminal.body':
        'vim, htop, ssh con su petición de contraseña: la terminal ejecuta tu shell en la carpeta del panel activo. Varias terminales en pestañas, dos en paralelo, búsqueda en la salida. Mientras escribes ahí, cada tecla va al shell.',
      'f.terminal.alt':
        'Dos terminales en paralelo debajo de los paneles; la búsqueda ha encontrado README dos veces',

      'f.starter.title': 'Menú de inicio',
      'f.starter.lead': 'Tu propio lanzador de programas, scripts y carpetas.',
      'f.starter.body':
        'Submenús, atajos propios y parámetros de Total Commander como %P%N para el archivo bajo el cursor. Los programas se inician directamente, nunca mediante una shell.',
      'f.starter.alt':
        'El menú de inicio con VS Code, GIMP, Terminal aquí, dos carpetas y un submenú Scripts',

      'more.title': 'Y un montón de pequeños detalles',
      'more.lead': 'Los detalles que notas al segundo día – y echas de menos en cualquier otro sitio.',
      'more.1': [
        b('Filtro rápido'),
        ' por pestaña: ',
        code('*.jpg -thumb'),
        ' muestra solo lo que coincide; archivos ocultos visibles u ocultos con una tecla.',
      ],
      'more.2': [
        b('Tamaño de carpetas'),
        ' con ',
        kbd('Space'),
        ' sobre una carpeta – cancelable, sin seguir enlaces simbólicos.',
      ],
      'more.3': [
        b('Historial por pestaña'),
        ': atrás y adelante con posición de cursor y desplazamiento, también con los botones del ratón.',
      ],
      'more.4': [
        b('Marcar por patrón'),
        ' con comodines o regex y preajustes de un clic para imágenes, vídeos, documentos …',
      ],
      'more.5': [b('Nombres y rutas al portapapeles'), ', también en JSON.'],
      'more.6': [
        b('Arrastrar y soltar'),
        ' entre los paneles y desde o hacia Finder, Explorador o tu gestor de archivos – con una tecla modificadora como enlaces simbólicos.',
      ],
      'more.7': [
        b('Actualización automática'),
        ': los cambios hechos por otros programas aparecen en menos de un segundo.',
      ],
      'more.8': [
        b('Propiedades'),
        ' con fechas, permisos y propietario; ',
        b('cambiar atributos'),
        ' – permisos, atributos de Windows, ',
        i('oculto'),
        ' en macOS, fechas – para muchas entradas a la vez.',
      ],
      'more.9': [
        b('Sumas de verificación'),
        ': crea y verifica listas SHA-256, SHA-512, SHA-1 y MD5, compatibles con ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('Herramientas externas'),
        ', ',
        i('Abrir terminal aquí'),
        ' y ',
        i('Mostrar en Finder/Explorador'),
        ' – lanzadas sin shell.',
      ],
      'more.11': [
        b('Tu barra de botones'),
        ': cambia con ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' y ',
        kbd('Ctrl'),
        ', y tú decides qué contiene; tipos de archivo con sus propios iconos y colores.',
      ],
      'more.12': [
        b('Ajustes'),
        ' con campo de búsqueda; exporta todo en un solo archivo e impórtalo en otro equipo.',
      ],
      'more.13': [
        b('Menú contextual'),
        ' adaptado a la selección y una barra de menús con cada acción – nativa en macOS.',
      ],
      'more.14': [
        b('Archivos nuevos y carpetas anidadas'),
        ': ',
        kbd('F7'),
        ' admite ',
        code('a/b/c'),
        ', y tras S01 y S02 sugiere S03.',
      ],
      'more.15': [
        b('El esquema de color sigue al sistema'),
        ': elige un tema claro y otro oscuro que cambian con el aspecto de macOS, Windows o Linux.',
      ],
      'more.16': [
        b('Solo con teclado'),
        ': cada diálogo, menú y lista funciona sin ratón. Las etiquetas ARIA para lectores de pantalla están preparadas, aunque todavía sin probar con uno.',
      ],
      'more.17': [
        b('Metadatos'),
        ': con ExifTool instalado, renombra fotos por el día en que se tomaron y música por artista y título, o agrupa y busca con ellos.',
      ],
      'more.18': [
        b('Vista general de imágenes'),
        ': una tecla convierte la ventana en una cuadrícula de miniaturas con árbol de carpetas; un doble clic muestra la imagen en grande.',
      ],
      'more.19': [
        b('Descargar desde URL'),
        ': pega direcciones, elige una carpeta y yt-dlp (se instala aparte) hace el trabajo, con el progreso en la lista de tareas.',
      ],
      'more.20': [
        b('Limpiar el Mac'),
        ' con Mole (se instala aparte): mira en una tabla qué se eliminaría antes de eliminar nada.',
      ],
      'more.21': [
        b('Agentes de IA (MCP)'),
        ': un cliente como Claude Desktop puede ver los paneles y proponer cambios; nada ocurre hasta que lo confirmas. Desactivado por defecto.',
      ],

      'keys.title': 'Las manos en el teclado',
      'keys.body':
        'Cada acción tiene nombre y puede tener varios atajos por sistema operativo. Cámbialos en la aplicación; el menú Acciones los muestra todos de una vez.',
      'keys.view': 'Ver',
      'keys.copyMove': 'Copiar, mover',
      'keys.newFolder': 'Nueva carpeta',
      'keys.deleteTrash': 'Eliminar a la papelera',
      'keys.renameInline': 'Renombrar en la lista',
      'keys.mark': 'Marcar',
      'keys.otherSide': 'Otro panel',
      'keys.swapPanels': 'Intercambiar paneles',
      'keys.goToPath': 'Ir a una ruta',
      'keys.findFolder': 'Buscar carpeta',
      'keys.packUnpack': 'Comprimir, descomprimir',
      'keys.palette': 'Paleta de comandos',
      'keys.alt': 'El menú Acciones: todas las acciones agrupadas en cuatro columnas con su atajo',

      'colours.title': 'Azul Norton, blanco papel o tu propio tema',
      'colours.body':
        'La aplicación incluye veinticinco esquemas de color: los ocho diseños clásicos de versiones anteriores – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat y Norton – más temas claro y oscuro modernos, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 y cinco temas Rainglow (Bold, Earthsong, Legacy, Heroku, Piggy). El editor en vivo comprueba el contraste WCAG de cada par de colores; los esquemas se pueden exportar y compartir.',
      'colours.altOverview': 'La ventana principal en once esquemas de color mostrados en mosaico',
      'colours.altDialog':
        'El editor de esquemas de color con el tema Norton seleccionado y la comprobación de contraste superada',

      'platforms.title': 'macOS, Windows y Linux',
      'platforms.body':
        'Una sola aplicación, construida con Tauri y Rust, con menús nativos en macOS y un mapa de teclas por sistema. Las pruebas automatizadas corren en los tres sistemas; algunos detalles de plataforma aún necesitan más pruebas en Macs y PCs Windows reales – avísame si algo falla.',
      'platforms.colSystem': 'Sistema',
      'platforms.colNeeds': 'Requisitos',
      'platforms.colPackage': 'Paquete',
      'platforms.macNeeds': '12 Monterey o posterior, Apple Silicon e Intel',
      'platforms.winNeeds': '10 u 11, x64',
      'platforms.winPkg': 'Instalador sin permisos de administrador o .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 o posterior',

      'faq.title': 'Preguntas',
      'faq.q1': '¿Es gratis?',
      'faq.a1':
        'Sí. Files and Folders es código abierto bajo licencia MIT – úsalo en casa y en el trabajo, lee el código, modifícalo.',
      'faq.q2': '¿Dónde puedo descargarlo?',
      'faq.a2': [
        'La versión 1.21.0 está en la ',
        link('releases', 'página de versiones de GitHub'),
        ': un .dmg para macOS, un instalador o .msi para Windows y .deb, .rpm o AppImage para Linux. También puedes compilarla desde el código fuente con Node.js, pnpm y Rust – los pasos están en el ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': '¿Están firmados los paquetes?',
      'faq.a3':
        'En parte. La aplicación de macOS está firmada con un Apple Developer ID y notarizada por Apple. Los instaladores de Windows todavía no están firmados: elige Más información y Ejecutar de todas formas en SmartScreen.',
      'faq.q4': '¿Qué ocurre con mis datos?',
      'faq.a4':
        'Se quedan en tu ordenador. La aplicación no tiene cuenta ni telemetría y no envía nada a casa. Las contraseñas de servidor se guardan en el llavero del sistema y las de archivos comprimidos solo en memoria.',
      'faq.q5': 'Usaba las versiones anteriores del navegador. ¿Puedo conservar mis ajustes?',
      'faq.a5':
        'Sí. La aplicación importa atajos, botones, tipos de archivo, patrones de búsqueda, herramientas y esquemas de color de files-and-folders-mr, muestra una vista previa antes y guarda copia de seguridad de cada archivo que modifica.',
      'faq.q6': '¿Qué idiomas incluye?',
      'faq.a6': '41 idiomas europeos, del español y el inglés al griego y el ucraniano, intercambiables en caliente mientras se ejecuta.',
      'faq.q7': '¿Funciona en un NAS?',
      'faq.a7': [
        'Sí. El mismo gestor de archivos existe como imagen de Docker para Unraid y otros servidores y se usa en el navegador: la contraseña es obligatoria y los archivos eliminados van a una papelera en su recurso compartido. Los pasos están en la ',
        link('server', 'guía'),
        ' (en inglés).',
      ],

      'footer.source': 'Código en GitHub',
      'footer.issues': 'Informar de un problema',
      'footer.license': 'Licencia MIT',
      'footer.imprint': 'Aviso legal y privacidad (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander y Total Commander son marcas de sus respectivos propietarios; este proyecto no está afiliado a ellos.',
    },

    pl: {
      'meta.title': 'Files and Folders (FnF) – dwupanelowy menedżer plików dla macOS, Windows i Linux',
      'meta.description':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux w duchu Norton Commandera i Total Commandera. Darmowy i open source (MIT).',
      'meta.ogDescription':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux. Darmowy i open source.',
      skip: 'Przejdź do funkcji',
      'lang.label': 'Język',

      'hero.pitch':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux – w duchu Norton Commandera i Total Commandera.',
      'hero.ctaReleases': 'Wydania na GitHubie',
      'hero.ctaSource': 'Kod na GitHubie',
      'hero.note': [
        'Darmowy i open source (MIT). Wersja 1.21.0 jest dostępna – ',
        link('releases', 'pobierz ją z GitHuba'),
        ' dla macOS, Windows i Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders w klasycznym schemacie kolorów Norton: po lewej folder projektu, po prawej zdjęcia z wakacji z czterema zaznaczonymi, na dole pasek klawiszy funkcyjnych',

      'nav.ariaLabel': 'Sekcje',
      'nav.features': 'Funkcje',
      'nav.keys': 'Klawisze',
      'nav.colours': 'Kolory',
      'nav.platforms': 'Systemy',
      'nav.faq': 'FAQ',

      'intro.title': 'Zostań mistrzem zarządzania plikami',
      'intro.body':
        'Buduję menedżery plików dla siebie od 2016 roku – najpierw w przeglądarce, dziś jako prawdziwą aplikację desktopową. FnF stawia dwa foldery obok siebie, pozwala zrobić wszystko z klawiatury i wykonuje wolniejsze zadania w tle, podczas gdy pracujesz dalej.',

      'f.panels.title': 'Dwa panele, karty wszędzie',
      'f.panels.lead': 'Źródło po lewej, cel po prawej – najszybszy sposób na porządkowanie plików.',
      'f.panels.body':
        'Każda strona ma klikalną ścieżkę, ulubione i dowolną liczbę kart. Przeciągaj karty, aby zmienić ich kolejność lub przenieść na drugą stronę, zamieniaj panele miejscami albo otwórz po drugiej stronie ten sam folder. Menu folderów łączy dyski z wolnym miejscem, serwery, ulubione i ostatnie katalogi. Karty, kursor, zaznaczenia i sortowanie przetrwają restart – każda karta pamięta nawet 50 ostatnich folderów.',
      'f.panels.alt':
        'Dwa panele z kartami; menu folderów prawego panelu pokazuje Katalog domowy, trzy dyski z wolnym miejscem, serwery, ulubione i ostatnie foldery',

      'f.keyboard.title': 'Przede wszystkim klawiatura',
      'f.keyboard.lead':
        'Każda funkcja to akcja z nazwą i skrótem – wpisz kilka liter i naciśnij Enter.',
      'f.keyboard.body':
        'Paleta poleceń znajduje dowolną akcję i pokazuje jej skrót, więc uczysz się klawiszy przy okazji. Klasyczne klawisze są tam, gdzie ich oczekujesz: F3 podgląd, F5 kopiowanie, F6 przenoszenie, F7 nowy folder, F8 usuwanie.',
      'f.keyboard.alt':
        'Paleta poleceń: wpisanie „co” wyświetla Kopiuj, Połącz z serwerem, Schematy kolorów i inne akcje wraz ze skrótami',

      'f.palette.title': 'Znajdź wszystko z palety poleceń',
      'f.palette.lead':
        'Wpisz invoice 2025 – pliki ze wszystkich folderów, akcje i katalogi na jednej liście.',
      'f.palette.body':
        'Indeks nazw budowany w tle (tylko nazwy, rozmiary i daty, wyłącznie w pamięci) odpowiada w kilka milisekund, a otwarte karty i ostatnie foldery są przeszukiwane bezpośrednio. Zawężaj wyniki przez ext:pdf, in:Projects, size>10m lub modified:2025. Na trafieniu działają znane klawisze: Enter otwiera, F3 pokazuje podgląd, F5 i F6 kopiują lub przenoszą na drugą stronę, Tab daje więcej – przejdź do lokalizacji, znajdź podobne pliki, przeanalizuj folder.',
      'f.palette.alt':
        'Paleta poleceń dla „invoice 2025”: pięć plików z Downloads, Documents i Projects z podświetlonymi słowami',

      'f.jobs.title': 'Zadania w tle',
      'f.jobs.lead': 'Uruchom duże kopiowanie i pracuj dalej – okno nigdy nie zastyga.',
      'f.jobs.body':
        'Kopiowanie, przenoszenie, usuwanie, pakowanie i wyszukiwanie działają jako zadania z postępem, prędkością i pozostałym czasem. Wstrzymuj je, wznawiaj lub anuluj; wolne dyski sieciowe i serwery obsługiwane są tak samo.',
      'f.jobs.alt':
        'Lista zadań: kopiowanie na 62 procent z prędkością i przyciskiem pauzy, oczekujące przenoszenie oraz zakończone usuwanie',

      'f.safe.title': 'Bezpieczeństwo domyślnie',
      'f.safe.lead': 'Usuwanie trafia do kosza, nic nie jest nadpisywane bez pytania.',
      'f.safe.body':
        'Gdy plik już istnieje, widzisz obie wersje z rozmiarem i datą i decydujesz raz – lub dla wszystkich kolejnych konfliktów. Kopie zapisywane są najpierw pod nazwą tymczasową, więc pod docelową nazwą nigdy nie zostanie wpół zapisany plik.',
      'f.safe.keysWin': [kbd('F8'), ' kosz, ', kbd('Shift+F8'), ' trwale'],
      'f.safe.keysMac': [kbd('F8'), ' kosz, ', kbd('⇧F8'), ' trwale'],
      'f.safe.alt':
        'Pytanie, gdy plik istnieje: nowe i istniejące zdjęcie z rozmiarem i datą oraz przyciski Nadpisz, Pomiń, Zmień nazwę i Nadpisz, jeśli nowszy',

      'f.multirename.title': 'Wielokrotna zmiana nazw z podglądem i cofaniem',
      'f.multirename.lead':
        'Zmień nazwy setek plików naraz – i zobacz każdą nową nazwę z góry.',
      'f.multirename.body':
        'Makra nazwy, rozszerzenia, licznika i daty, reguły wielkości liter, znajdź i zamień z wyrażeniami regularnymi oraz zestawy ustawień. Problemy widać od razu w podglądzie, a wykonaną zmianę nazw można cofnąć.',
      'f.multirename.alt':
        'Wielokrotna zmiana nazw: wzór Italy 2026 - [C].[E] zamienia cztery zdjęcia w Italy 2026 - 0001.jpg i kolejne',

      'f.search.title': 'Wyszukiwanie do karty',
      'f.search.lead': 'Wyniki trafiają do karty, na której pracujesz jak w zwykłym folderze.',
      'f.search.body':
        'Szukaj po nazwie, treści, rozmiarze, dacie i głębokości; trafienia spływają na bieżąco w trakcie wyszukiwania. Kopiuj, przenoś, zmieniaj nazwy lub podglądaj na miejscu i zapisuj częste wyszukiwania jako szablony.',
      'f.search.alt': 'Wyszukiwanie *.jpg: 22 trafienia we własnej karcie z kolumną folderu',

      'f.flat.title': 'Widok płaski',
      'f.flat.lead': 'Wszystkie pliki spod wybranego folderu na jednej liście.',
      'f.flat.body':
        'Wszystkie pliki ze wszystkich podfolderów w tej samej karcie, z kolumną Ścieżka. Sortuj, zaznaczaj, kopiuj, usuwaj i zmieniaj nazwy naraz – ten sam skrót przywraca normalny widok.',
      'f.flat.alt':
        'Widok płaski folderu ze zdjęciami: 36 pozycji z folderu i jego podfolderów Edited, Panorama i Videos',

      'f.duplicates.title': 'Duplikaty i podobne obrazy',
      'f.duplicates.lead': 'Zwalniaj miejsce bez obaw: reguły decydują, która kopia zostaje.',
      'f.duplicates.body':
        'Znajduj identyczne pliki, podobne zdjęcia w innym rozmiarze lub jakości oraz podobne komiksy. Reguły takie jak „zachowaj najstarszy” albo „zachowaj wyższą rozdzielczość” zaznaczają resztę; każdą grupę sprawdzasz na miniaturach, zanim cokolwiek trafi do kosza.',
      'f.duplicates.alt':
        'Podobne obrazy: oryginalne zdjęcie i jego edytowana kopia jako miniatury obok siebie, lista zaznacza mniejszą kopię do usunięcia',

      'f.disk.title': 'Użycie dysku',
      'f.disk.lead': 'Zobacz na pierwszy rzut oka, co zjada dysk.',
      'f.disk.body':
        'Rozmiary z paskami udziału obok pierścieni lub kafelków, największe pliki folderu i koszyk zbierający zbędne pozycje – usuwane klawiszem F8.',
      'f.disk.alt':
        'Użycie dysku w folderze domowym: lista według rozmiaru z paskami udziału i wykresem pierścieniowym, dwa foldery zaznaczone do usunięcia',

      'f.archives.title': 'Archiwa jak foldery',
      'f.archives.lead': 'Otwieraj ZIP, TAR, 7z i RAR jak każdy inny folder.',
      'f.archives.body1':
        'Przeglądaj, podglądaj i otwieraj pliki w środku, pakuj i rozpakowuj z hasłami przechowywanymi tylko w pamięci. Obce archiwa traktowane są jak potencjalnie wrogie – bez zip-slip i bez bomb ZIP.',
      'f.archives.body2':
        'ZIP, TAR i TAR.GZ można też zmieniać: kopiować lub przenosić pliki do środka, usuwać wpisy, tworzyć foldery. Archiwum zapisywane jest na nowo obok oryginału i podmieniane dopiero po ukończeniu – anulowanie zostawia je nienaruszone.',
      'f.archives.alt': 'Wnętrze archiwum Italy 2026 best of.zip: foldery i zdjęcia',

      'f.remote.title': 'Serwery FTP, FTPS i SFTP',
      'f.remote.lead': 'Twój serwer WWW jako zwykły folder w panelu.',
      'f.remote.body':
        'Przeglądaj, kopiuj w obie strony, zmieniaj nazwy i usuwaj jak na własnym dysku. Hasła przechowywane są wyłącznie w pęku kluczy systemu; klucze hostów i certyfikaty są sprawdzane, a zwykłe FTP jest oznaczone jako nieszyfrowane.',
      'f.remote.alt': 'Prawy panel pokazuje folder example.org na serwerze SFTP',

      'f.viewer.title': 'Podgląd i szybki podgląd',
      'f.viewer.lead': 'Zaglądasz do plików bez uruchamiania innego programu.',
      'f.viewer.body':
        'Tekst z wyszukiwaniem, tryb szesnastkowy i obrazy w podglądzie; szybki podgląd wyświetla plik pod kursorem w drugim panelu podczas przeglądania listy.',
      'f.viewer.alt': 'Szybki podgląd: lewy panel pokazuje zdjęcie pod kursorem prawego panelu',

      'f.editor.title': 'Wbudowany edytor',
      'f.editor.lead': 'Zmień plik tekstowy dokładnie tam, gdzie jesteś.',
      'f.editor.body':
        'Każdy plik otwiera się we własnym oknie, w kolorach Twojego motywu: kolorowanie składni, wyszukiwanie i zamiana, wiele kursorów, cofanie. Kodowanie i końce wierszy pozostają bez zmian – a jeśli w międzyczasie plik zmieni inny program, nic nie zostanie nadpisane bez pytania. F4 nadal otwiera Twój własny edytor.',
      'f.editor.alt':
        'Wbudowany edytor przed głównym oknem w błękicie Nortona: docker-compose.yml z kolorowaniem składni',

      'f.compare.title': 'Porównywanie plików',
      'f.compare.lead': 'Dwa pliki obok siebie, różnice oznaczone kolorami.',
      'f.compare.body':
        'Ignoruj białe znaki lub wielkość liter, pokazuj cały plik albo same zmiany, skacz od różnicy do różnicy. Pliki binarne porównywane są bajt po bajcie.',
      'f.compare.keysLabel': 'Menu',
      'f.compare.keysValue': 'Plik, Porównaj pliki…',
      'f.compare.alt': 'Dwa pliki konfiguracyjne porównane obok siebie z trzema kolorowymi różnicami',

      'f.sync.title': 'Porównywanie i synchronizacja folderów',
      'f.sync.lead': 'Zobacz, które pliki się różnią – i wyrównaj obie strony.',
      'f.sync.body':
        'Porównuj dwa foldery ze wszystkimi podfolderami według rozmiaru i daty (z tolerancją dla FAT i dysków sieciowych) lub bajt po bajcie. Każdy wiersz dostaje proponowaną akcję – kopiuj w lewo lub w prawo, usuń, pomiń – którą możesz zmienić przed startem. Kopie idą przez pliki tymczasowe, usunięcia trafiają do kosza i nic zmienionego po porównaniu nie zostanie nadpisane.',
      'f.sync.alt':
        'Synchronizacja folderów: folder zdjęć wobec kopii zapasowej, jedenaście plików do skopiowania w prawo i jeden w lewo',

      'f.group.title': 'Grupowanie plików i sprzątanie folderów',
      'f.group.lead': 'Zaprowadź porządek w zabałaganionym folderze jednym krokiem.',
      'f.group.body':
        'Przenoś pliki do folderów tworzonych z ich nazw, usuwaj puste katalogi i pozostałości po pobieraniu (pliki .nfo, sample, .DS_Store) – oceniane folder po folderze –, twórz wiele folderów z szablonu – zawsze najpierw z podglądem.',
      'f.group.alt': 'Grupowanie plików: cztery zdjęcia trafiają do folderu IMG, widoczne w podglądzie',

      'f.shell.title': 'Linia powłoki',
      'f.shell.lead': 'Wiersz poleceń pod panelami, w aktualnie otwartym folderze.',
      'f.shell.body':
        'Wpisz polecenie, naciśnij Enter i odczytaj wynik na miejscu. Zaznaczone nazwy trafiają do wiersza jednym klawiszem, odpowiednio zacytowane dla Twojej powłoki.',
      'f.shell.alt': 'Linia powłoki z wynikiem polecenia git status',

      'f.terminal.title': 'Terminal',
      'f.terminal.lead': 'Prawdziwy terminal pod panelami – do wszystkiego, czego nie potrafi linia powłoki.',
      'f.terminal.body':
        'vim, htop, ssh z pytaniem o hasło: terminal uruchamia Twoją powłokę w folderze aktywnego panelu. Kilka terminali w kartach, dwa obok siebie, wyszukiwanie w wyjściu. Gdy w nim piszesz, każdy klawisz trafia do powłoki.',
      'f.terminal.alt':
        'Dwa terminale obok siebie pod panelami, wyszukiwanie znalazło README dwa razy',

      'f.starter.title': 'Menu startowe',
      'f.starter.lead': 'Twój własny launcher programów, skryptów i folderów.',
      'f.starter.body':
        'Podmenu, własne skróty i parametry Total Commandera, takie jak %P%N dla pliku pod kursorem. Programy uruchamiają się bezpośrednio, nigdy przez powłokę.',
      'f.starter.alt':
        'Menu startowe z VS Code, GIMP, Terminal tutaj, dwoma folderami i podmenu Scripts',

      'more.title': 'I mnóstwo drobiazgów',
      'more.lead': 'Szczegóły, które doceniasz drugiego dnia – i za którymi tęsknisz wszędzie indziej.',
      'more.1': [
        b('Szybki filtr'),
        ' dla każdej karty: ',
        code('*.jpg -thumb'),
        ' pokazuje tylko pasujące pliki; ukryte pliki włączane i wyłączane jednym klawiszem.',
      ],
      'more.2': [
        b('Rozmiary folderów'),
        ' klawiszem ',
        kbd('Space'),
        ' na folderze – można przerwać, dowiązania symboliczne nie są podążane.',
      ],
      'more.3': [
        b('Historia na kartę'),
        ': wstecz i dalej z pozycją kursora i przewijania, również przyciskami myszy.',
      ],
      'more.4': [
        b('Zaznaczanie wzorcem'),
        ' ze znakami wieloznacznymi lub regexem i gotowymi filtrami dla obrazów, filmów, dokumentów …',
      ],
      'more.5': [b('Nazwy i ścieżki do schowka'), ', także jako JSON.'],
      'more.6': [
        b('Przeciągnij i upuść'),
        ' między panelami oraz do i z Findera, Eksploratora czy innego menedżera plików – z klawiszem modyfikującym jako dowiązania symboliczne.',
      ],
      'more.7': [
        b('Automatyczne odświeżanie'),
        ': zmiany wprowadzone przez inne programy pojawiają się w mniej niż sekundę.',
      ],
      'more.8': [
        b('Właściwości'),
        ' z czasami, uprawnieniami i właścicielem; ',
        b('zmiana atrybutów'),
        ' – uprawnienia, atrybuty Windows, ',
        i('ukryty'),
        ' w macOS, czasy – dla wielu pozycji jednocześnie.',
      ],
      'more.9': [
        b('Sumy kontrolne'),
        ': tworzenie i weryfikacja list SHA-256, SHA-512, SHA-1 i MD5, zgodnych z ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('Narzędzia zewnętrzne'),
        ', ',
        i('Otwórz terminal tutaj'),
        ' i ',
        i('Pokaż w Finderze/Eksploratorze'),
        ' – uruchamiane bez powłoki.',
      ],
      'more.11': [
        b('Twój pasek przycisków'),
        ': zmienia się z ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' i ',
        kbd('Ctrl'),
        ', a zawartość wybierasz sam; typy plików z własnymi ikonami i kolorami.',
      ],
      'more.12': [
        b('Ustawienia'),
        ' z wyszukiwarką; wyeksportuj wszystko do jednego pliku i zaimportuj na kolejnym komputerze.',
      ],
      'more.13': [
        b('Menu kontekstowe'),
        ' dopasowane do zaznaczenia oraz pasek menu z każdą akcją – natywny w macOS.',
      ],
      'more.14': [
        b('Nowe pliki i zagnieżdżone foldery'),
        ': ',
        kbd('F7'),
        ' przyjmuje ',
        code('a/b/c'),
        ', a po S01 i S02 podpowiada S03.',
      ],
      'more.15': [
        b('Schemat kolorów podąża za systemem'),
        ': wybrany jasny i ciemny motyw przełączane razem z wyglądem macOS, Windows lub Linux.',
      ],
      'more.16': [
        b('Tylko klawiatura'),
        ': każde okno dialogowe, menu i lista działa bez myszy. Etykiety ARIA dla czytników ekranu są gotowe, ale jeszcze z nimi nie testowane.',
      ],
      'more.17': [
        b('Metadane'),
        ': z zainstalowanym ExifTool zmieniaj nazwy zdjęć według dnia wykonania, a muzyki według wykonawcy i tytułu, albo grupuj i szukaj według nich.',
      ],
      'more.18': [
        b('Przegląd obrazów'),
        ': jeden klawisz zamienia okno w siatkę miniatur z drzewem folderów; podwójne kliknięcie pokazuje obraz w dużym rozmiarze.',
      ],
      'more.19': [
        b('Pobieranie z adresów URL'),
        ': wklej adresy, wybierz folder – resztę robi yt-dlp (instalowany osobno), z postępem na liście zadań.',
      ],
      'more.20': [
        b('Czyszczenie Maca'),
        ' z Mole (instalowanym osobno): zobacz w tabeli, co zostałoby usunięte, zanim cokolwiek zniknie.',
      ],
      'more.21': [
        b('Agenci AI (MCP)'),
        ': klient taki jak Claude Desktop może widzieć panele i proponować zmiany – nic się nie dzieje, dopóki tego nie potwierdzisz. Domyślnie wyłączone.',
      ],

      'keys.title': 'Ręce na klawiaturze',
      'keys.body':
        'Każda akcja ma nazwę i może mieć kilka skrótów osobno dla każdego systemu. Zmieniaj je w aplikacji; menu Akcje pokazuje wszystkie naraz.',
      'keys.view': 'Podgląd',
      'keys.copyMove': 'Kopiuj, przenieś',
      'keys.newFolder': 'Nowy folder',
      'keys.deleteTrash': 'Usuń do kosza',
      'keys.renameInline': 'Zmień nazwę na liście',
      'keys.mark': 'Zaznacz',
      'keys.otherSide': 'Druga strona',
      'keys.swapPanels': 'Zamień panele',
      'keys.goToPath': 'Przejdź do ścieżki',
      'keys.findFolder': 'Znajdź folder',
      'keys.packUnpack': 'Spakuj, rozpakuj',
      'keys.palette': 'Paleta poleceń',
      'keys.alt': 'Menu Akcje: wszystkie akcje pogrupowane w czterech kolumnach wraz ze skrótami',

      'colours.title': 'Niebieski Norton, biały papier albo Twój własny',
      'colours.body':
        'Aplikacja zawiera dwadzieścia pięć schematów kolorów: osiem klasycznych z wcześniejszych wersji – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat i Norton – oraz nowoczesne jasne i ciemne motywy, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 i pięć motywów Rainglow (Bold, Earthsong, Legacy, Heroku, Piggy). Edytor na żywo sprawdza kontrast WCAG każdej pary kolorów; schematy można eksportować i udostępniać.',
      'colours.altOverview': 'Główne okno w jedenastu schematach kolorów przedstawione jako kafelki',
      'colours.altDialog':
        'Edytor schematów kolorów z wybranym motywem Norton i zaliczoną kontrolą kontrastu',

      'platforms.title': 'macOS, Windows i Linux',
      'platforms.body':
        'Jedna aplikacja zbudowana w Tauri i Ruście, z natywnym menu w macOS i osobną mapą skrótów dla każdego systemu. Automatyczne testy działają na wszystkich trzech systemach; kilka szczegółów platformowych wymaga jeszcze więcej testów na prawdziwych Macach i PC z Windows – daj znać, jeśli coś nie działa.',
      'platforms.colSystem': 'System',
      'platforms.colNeeds': 'Wymagania',
      'platforms.colPackage': 'Pakiet',
      'platforms.macNeeds': '12 Monterey lub nowszy, Apple Silicon i Intel',
      'platforms.winNeeds': '10 lub 11, x64',
      'platforms.winPkg': 'Instalator bez uprawnień administratora lub .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 lub nowszy',

      'faq.title': 'Pytania',
      'faq.q1': 'Czy to jest darmowe?',
      'faq.a1':
        'Tak. Files and Folders to oprogramowanie open source na licencji MIT – używaj go w domu i w pracy, czytaj kod, modyfikuj.',
      'faq.q2': 'Skąd mogę to pobrać?',
      'faq.a2': [
        'Wersja 1.21.0 jest na ',
        link('releases', 'stronie wydań na GitHubie'),
        ': .dmg dla macOS, instalator lub .msi dla Windows oraz .deb, .rpm lub AppImage dla Linuxa. Możesz też zbudować aplikację ze źródeł za pomocą Node.js, pnpm i Rusta – instrukcja jest w ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': 'Czy pakiety są podpisane?',
      'faq.a3':
        'Częściowo. Aplikacja dla macOS jest podpisana certyfikatem Apple Developer ID i notaryzowana przez Apple. Instalatory dla Windows nie są jeszcze podpisane: kliknij Więcej informacji, a potem Uruchom mimo to w SmartScreen.',
      'faq.q4': 'Co się dzieje z moimi danymi?',
      'faq.a4':
        'Zostają na Twoim komputerze. Aplikacja nie wymaga konta, nie zbiera telemetrii i nigdzie nie dzwoni. Hasła serwerów trafiają do systemowego pęku kluczy, a hasła archiwów pozostają wyłącznie w pamięci.',
      'faq.q5': 'Używałem wcześniejszych wersji w przeglądarce. Czy mogę zachować ustawienia?',
      'faq.a5':
        'Tak. Aplikacja importuje skróty, przyciski, typy plików, wzorce wyszukiwania, narzędzia i schematy kolorów z files-and-folders-mr, najpierw pokazuje podgląd i zachowuje kopię zapasową każdego zmienianego pliku.',
      'faq.q6': 'Jakie języki są dostępne?',
      'faq.a6': '41 języków europejskich, od polskiego i angielskiego po grecki i ukraiński – przełączane w trakcie działania aplikacji.',
      'faq.q7': 'Czy działa na serwerze NAS?',
      'faq.a7': [
        'Tak. Ten sam menedżer plików jest dostępny jako obraz Dockera dla Unraid i innych serwerów, a obsługuje się go w przeglądarce: hasło jest wymagane, a usunięte pliki trafiają do kosza w swoim udziale. Kroki opisuje ',
        link('server', 'przewodnik'),
        ' (po angielsku).',
      ],

      'footer.source': 'Kod na GitHubie',
      'footer.issues': 'Zgłoś problem',
      'footer.license': 'Licencja MIT',
      'footer.imprint': 'Nota prawna i prywatność (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander i Total Commander są znakami towarowymi ich właścicieli; ten projekt nie jest z nimi powiązany.',
    },

    ru: {
      'meta.title': 'Files and Folders (FnF) – двухпанельный файловый менеджер для macOS, Windows и Linux',
      'meta.description':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux в духе Norton Commander и Total Commander. Бесплатный и с открытым исходным кодом (MIT).',
      'meta.ogDescription':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux. Бесплатный и с открытым кодом.',
      skip: 'Перейти к возможностям',
      'lang.label': 'Язык',

      'hero.pitch':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux – в духе Norton Commander и Total Commander.',
      'hero.ctaReleases': 'Релизы на GitHub',
      'hero.ctaSource': 'Исходный код на GitHub',
      'hero.note': [
        'Бесплатно и с открытым исходным кодом (MIT). Доступна версия 1.21.0 – ',
        link('releases', 'скачайте её на GitHub'),
        ' для macOS, Windows и Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders в классической цветовой схеме Norton: слева папка проекта, справа фотографии из отпуска с четырьмя отмеченными файлами, внизу панель функциональных клавиш',

      'nav.ariaLabel': 'Разделы',
      'nav.features': 'Функции',
      'nav.keys': 'Клавиши',
      'nav.colours': 'Цвета',
      'nav.platforms': 'Системы',
      'nav.faq': 'FAQ',

      'intro.title': 'Станьте мастером управления файлами',
      'intro.body':
        'Я делаю файловые менеджеры для себя с 2016 года – сначала версию в браузере, теперь полноценное настольное приложение. FnF ставит две папки рядом, позволяет выполнять всё с клавиатуры и переносит долгие операции в фон, пока вы продолжаете работу.',

      'f.panels.title': 'Две панели и вкладки везде',
      'f.panels.lead': 'Источник слева, цель справа – самый быстрый способ перемещать файлы.',
      'f.panels.body':
        'На каждой стороне есть кликабельный путь, избранное и сколько угодно вкладок. Перетаскивайте вкладки, чтобы менять порядок или переносить на другую сторону, меняйте панели местами или открывайте в целевой ту же папку. Меню папок объединяет диски со свободным местом, серверы, избранное и недавние папки. Вкладки, курсор, отметки и сортировка переживают перезапуск – каждая вкладка помнит до 50 последних папок.',
      'f.panels.alt':
        'Две панели с вкладками; меню папок правой панели показывает Домашнюю папку, три диска со свободным местом, серверы, избранное и недавние папки',

      'f.keyboard.title': 'Клавиатура на первом месте',
      'f.keyboard.lead':
        'Каждая функция – это действие с названием и сочетанием клавиш: введите пару букв и нажмите Enter.',
      'f.keyboard.body':
        'Палитра команд находит любое действие и сразу показывает его клавишу, так что горячие клавиши запоминаются сами. Классические клавиши на привычных местах: F3 просмотр, F5 копирование, F6 перемещение, F7 новая папка, F8 удаление.',
      'f.keyboard.alt':
        'Палитра команд: ввод «co» показывает Копировать, Подключиться к серверу, Цветовые схемы и другие действия с их горячими клавишами',

      'f.palette.title': 'Находите всё из палитры команд',
      'f.palette.lead':
        'Введите invoice 2025 – файлы из всех папок, действия и каталоги в одном списке.',
      'f.palette.body':
        'Индекс имён, собираемый в фоне (только имена, размеры и даты, только в памяти), отвечает за считанные миллисекунды, а открытые вкладки и недавние папки ищутся напрямую. Уточняйте поиск через ext:pdf, in:Projects, size>10m или modified:2025. На найденном работают привычные клавиши: Enter открывает, F3 показывает предпросмотр, F5 и F6 копируют или перемещают на другую сторону, Tab открывает больше действий – перейти к папке, найти похожие файлы, проанализировать каталог.',
      'f.palette.alt':
        'Палитра команд по запросу «invoice 2025»: пять файлов из Downloads, Documents и Projects с подсветкой совпадений',

      'f.jobs.title': 'Задачи в фоне',
      'f.jobs.lead': 'Запустите большое копирование и работайте дальше – окно никогда не подвисает.',
      'f.jobs.body':
        'Копирование, перемещение, удаление, упаковка и поиск работают как задачи с прогрессом, скоростью и оставшимся временем. Ставьте их на паузу, возобновляйте или отменяйте; медленные сетевые диски и серверы обрабатываются точно так же.',
      'f.jobs.alt':
        'Список задач: копирование на 62 процента со скоростью и кнопкой паузы, ожидающее перемещение и завершённое удаление',

      'f.safe.title': 'Безопасность по умолчанию',
      'f.safe.lead': 'Удалённое отправляется в корзину, ничего не перезаписывается без вопроса.',
      'f.safe.body':
        'Если файл уже существует, вы видите обе версии с размером и датой и решаете один раз – или для всех последующих конфликтов. Копии сначала записываются под временным именем, поэтому под настоящим именем никогда не окажется недописанный файл.',
      'f.safe.keysWin': [kbd('F8'), ' в корзину, ', kbd('Shift+F8'), ' навсегда'],
      'f.safe.keysMac': [kbd('F8'), ' в корзину, ', kbd('⇧F8'), ' навсегда'],
      'f.safe.alt':
        'Диалог при совпадении имён: новое и существующее фото с размером и датой, кнопки Перезаписать, Пропустить, Переименовать и Перезаписать, если новее',

      'f.multirename.title': 'Групповое переименование с предпросмотром и отменой',
      'f.multirename.lead':
        'Переименуйте сотни файлов за раз – и заранее посмотрите каждое новое имя.',
      'f.multirename.body':
        'Макросы имени, расширения, счётчика и даты, правила регистра, поиск и замена с регулярными выражениями, пресеты. Конфликты видны уже в предпросмотре, а завершённое переименование можно отменить.',
      'f.multirename.alt':
        'Групповое переименование: шаблон Italy 2026 - [C].[E] превращает четыре фотографии в Italy 2026 - 0001.jpg и далее',

      'f.search.title': 'Поиск во вкладку',
      'f.search.lead': 'Результаты попадают во вкладку, с которой можно работать как с обычной папкой.',
      'f.search.body':
        'Ищите по имени, содержимому, размеру, дате и глубине; совпадения появляются прямо во время поиска. Копируйте, перемещайте, переименовывайте или просматривайте их на месте и сохраняйте частые поиски как шаблоны.',
      'f.search.alt': 'Поиск *.jpg: 22 совпадения в отдельной вкладке со столбцом папки',

      'f.flat.title': 'Плоский вид',
      'f.flat.lead': 'Все файлы внутри папки и её подпапок в одном списке.',
      'f.flat.body':
        'Все файлы всех подпапок в той же вкладке, со столбцом Путь. Сортируйте, отмечайте, копируйте, удаляйте или переименовывайте сразу по всем – та же клавиша возвращает обычный вид.',
      'f.flat.alt':
        'Плоский вид папки с фотографиями: 36 элементов из самой папки и подпапок Edited, Panorama и Videos',

      'f.duplicates.title': 'Дубликаты и похожие изображения',
      'f.duplicates.lead': 'Освобождайте место без страха: правила решают, какая копия останется.',
      'f.duplicates.body':
        'Находите идентичные файлы, похожие фотографии другого размера или качества и похожие комиксы. Правила вроде «оставить самый старый» или «оставить выше разрешение» отмечают остальные; вы проверяете каждую группу по миниатюрам до отправки в корзину.',
      'f.duplicates.alt':
        'Похожие изображения: оригинал фото и его отредактированная копия рядом в виде миниатюр, в списке меньшая копия отмечена на удаление',

      'f.disk.title': 'Использование диска',
      'f.disk.lead': 'Сразу видно, что занимает место на диске.',
      'f.disk.body':
        'Размеры с полосами доли рядом с кольцевой или плиточной диаграммой, самые крупные файлы папки и корзина отбора для ненужного – удаляется по F8.',
      'f.disk.alt':
        'Использование диска домашней папки: список по размеру с полосами доли и кольцевой диаграммой, две папки отмечены для удаления',

      'f.archives.title': 'Архивы как папки',
      'f.archives.lead': 'Открывайте ZIP, TAR, 7z и RAR как любую обычную папку.',
      'f.archives.body1':
        'Просматривайте и открывайте файлы внутри, упаковывайте и распаковывайте с паролями, которые хранятся только в памяти. Внешние архивы считаются недоверенными – никакой уязвимости zip-slip и никаких zip-бомб.',
      'f.archives.body2':
        'ZIP, TAR и TAR.GZ можно также изменять: копировать и перемещать файлы внутрь, удалять записи, создавать папки. Архив пересобирается рядом с оригиналом и заменяет его только после полного завершения – отмена оставляет всё как было.',
      'f.archives.alt': 'Внутри архива Italy 2026 best of.zip: папки и фотографии',

      'f.remote.title': 'Серверы FTP, FTPS и SFTP',
      'f.remote.lead': 'Ваш веб-сервер как папка прямо в панели.',
      'f.remote.body':
        'Просматривайте, копируйте в обе стороны, переименовывайте и удаляйте как на локальном диске. Пароли хранятся только в системной связке ключей; ключи хостов и сертификаты проверяются, а обычный FTP помечен как незашифрованный.',
      'f.remote.alt': 'Правая панель показывает папку example.org на сервере SFTP',

      'f.viewer.title': 'Просмотрщик и быстрый просмотр',
      'f.viewer.lead': 'Заглядывайте в файлы, не открывая другую программу.',
      'f.viewer.body':
        'Текст с поиском, шестнадцатеричный режим и изображения в просмотрщике; быстрый просмотр показывает файл под курсором в соседней панели по мере движения по списку.',
      'f.viewer.alt': 'Быстрый просмотр: левая панель показывает фотографию под курсором правой панели',

      'f.editor.title': 'Встроенный редактор',
      'f.editor.lead': 'Измените текстовый файл прямо там, где вы находитесь.',
      'f.editor.body':
        'Каждый файл открывается в отдельном окне в цветах вашей схемы: подсветка синтаксиса, поиск и замена, несколько курсоров, отмена. Кодировка и концы строк сохраняются, а если файл тем временем изменит другая программа, ничего не будет перезаписано без вопроса. F4 по-прежнему открывает ваш собственный редактор.',
      'f.editor.alt':
        'Встроенный редактор перед главным окном в синих цветах Norton: docker-compose.yml с подсветкой синтаксиса',

      'f.compare.title': 'Сравнение файлов',
      'f.compare.lead': 'Два файла рядом, различия выделены цветом.',
      'f.compare.body':
        'Игнорируйте пробелы или регистр, показывайте файл целиком или только изменения, переходите от одного отличия к следующему. Бинарные файлы сравниваются побайтово.',
      'f.compare.keysLabel': 'Меню',
      'f.compare.keysValue': 'Файл, Сравнить файлы…',
      'f.compare.alt': 'Два конфигурационных файла в сравнении рядом с тремя выделенными цветом отличиями',

      'f.sync.title': 'Сравнение и синхронизация папок',
      'f.sync.lead': 'Узнайте, какие файлы отличаются – и сделайте обе стороны одинаковыми.',
      'f.sync.body':
        'Сравнивайте две папки со всеми подпапками по размеру и дате (с допуском для FAT и сетевых дисков) или побайтово. Каждая строка получает предложенное действие – копировать влево или вправо, удалить, пропустить – которое можно изменить до запуска. Копии пишутся через временные файлы, удаления идут в корзину, и ничего из изменившегося после сравнения не перезаписывается.',
      'f.sync.alt':
        'Синхронизация папок: папка фотографий и её резервная копия, одиннадцать файлов для копирования вправо и один влево',

      'f.group.title': 'Группировка файлов и очистка папок',
      'f.group.lead': 'Наведите порядок в захламлённой папке за один шаг.',
      'f.group.body':
        'Раскладывайте файлы по папкам, созданным из их имён, удаляйте пустые папки и мусор после загрузок (файлы .nfo, сэмплы, .DS_Store) – с проверкой папка за папкой –, создавайте множество папок по шаблону – всегда с предварительным просмотром.',
      'f.group.alt': 'Группировка файлов: четыре фотографии переносятся в папку IMG, показано в предпросмотре',

      'f.shell.title': 'Командная строка',
      'f.shell.lead': 'Строка команд под панелями, прямо в открытой папке.',
      'f.shell.body':
        'Введите команду, нажмите Enter и читайте вывод здесь же. Отмеченные имена вставляются в строку одной клавишей с правильным экранированием для вашей оболочки.',
      'f.shell.alt': 'Командная строка с выводом git status',

      'f.terminal.title': 'Терминал',
      'f.terminal.lead': 'Настоящий терминал под панелями – для всего, чего не может командная строка.',
      'f.terminal.body':
        'vim, htop, ssh с запросом пароля: терминал запускает вашу оболочку в папке активной панели. Несколько терминалов во вкладках, два рядом, поиск по выводу. Пока вы печатаете в нём, каждая клавиша уходит в оболочку.',
      'f.terminal.alt':
        'Два терминала рядом под панелями, поиск нашёл README дважды',

      'f.starter.title': 'Меню запуска',
      'f.starter.lead': 'Ваш собственный лаунчер программ, скриптов и папок.',
      'f.starter.body':
        'Подменю, собственные горячие клавиши и параметры Total Commander вроде %P%N для файла под курсором. Программы запускаются напрямую, минуя оболочку.',
      'f.starter.alt':
        'Меню запуска с VS Code, GIMP, Терминал здесь, двумя папками и подменю Scripts',

      'more.title': 'И множество приятных мелочей',
      'more.lead': 'Детали, которые замечаешь на второй день – и которых не хватает в других программах.',
      'more.1': [
        b('Быстрый фильтр'),
        ' для каждой вкладки: ',
        code('*.jpg -thumb'),
        ' оставляет только подходящее; скрытые файлы включаются и отключаются одной клавишей.',
      ],
      'more.2': [
        b('Размер папок'),
        ' клавишей ',
        kbd('Space'),
        ' на папке – операцию можно отменить, символические ссылки не обходятся.',
      ],
      'more.3': [
        b('История вкладок'),
        ': назад и вперёд с сохранением курсора и прокрутки, в том числе кнопками мыши.',
      ],
      'more.4': [
        b('Отметка по шаблону'),
        ' с масками или регулярными выражениями и готовыми наборами для изображений, видео, документов …',
      ],
      'more.5': [b('Имена и пути в буфер обмена'), ', в том числе в формате JSON.'],
      'more.6': [
        b('Перетаскивание (Drag & drop)'),
        ' между панелями, а также из и в Finder, Проводник или ваш файловый менеджер – с модификатором как символические ссылки.',
      ],
      'more.7': [
        b('Автообновление'),
        ': изменения, сделанные другими программами, появляются менее чем за секунду.',
      ],
      'more.8': [
        b('Свойства'),
        ' с датами, правами и владельцем; ',
        b('изменение атрибутов'),
        ' – права, атрибуты Windows, ',
        i('скрытый'),
        ' в macOS, даты – сразу для многих элементов.',
      ],
      'more.9': [
        b('Контрольные суммы'),
        ': создание и проверка списков SHA-256, SHA-512, SHA-1 и MD5, совместимых с ',
        code('sha256sum'),
        '.',
      ],
      'more.10': [
        b('Внешние инструменты'),
        ', ',
        i('Открыть терминал здесь'),
        ' и ',
        i('Показать в Finder/Проводнике'),
        ' – запускаются без оболочки.',
      ],
      'more.11': [
        b('Ваша панель кнопок'),
        ': она меняется при удержании ',
        kbd('Shift'),
        ', ',
        kbd('Alt'),
        ' и ',
        kbd('Ctrl'),
        ', а состав задаёте вы; типы файлов со своими значками и цветами.',
      ],
      'more.12': [
        b('Настройки'),
        ' с полем поиска; экспортируйте всё в один файл и импортируйте на другом компьютере.',
      ],
      'more.13': [
        b('Контекстное меню'),
        ' под текущее выделение и строка меню со всеми действиями – нативная в macOS.',
      ],
      'more.14': [
        b('Новые файлы и вложенные папки'),
        ': ',
        kbd('F7'),
        ' понимает ',
        code('a/b/c'),
        ', а после S01 и S02 предлагает S03.',
      ],
      'more.15': [
        b('Цветовая схема следует за системой'),
        ': светлая и тёмная на ваш выбор, переключаются вместе с темой macOS, Windows или Linux.',
      ],
      'more.16': [
        b('Только клавиатура'),
        ': каждый диалог, меню и список работает без мыши. Метки ARIA для скринридеров добавлены, но пока с ними не проверялись.',
      ],
      'more.17': [
        b('Метаданные'),
        ': с установленным ExifTool переименовывайте фото по дате съёмки, а музыку по исполнителю и названию, группируйте и ищите по ним.',
      ],
      'more.18': [
        b('Обзор изображений'),
        ': одна клавиша превращает окно в сетку миниатюр с деревом папок; двойной щелчок показывает изображение крупно.',
      ],
      'more.19': [
        b('Загрузка по URL'),
        ': вставьте адреса, выберите папку – остальное сделает yt-dlp (устанавливается отдельно), ход загрузки виден в списке задач.',
      ],
      'more.20': [
        b('Очистка Mac'),
        ' с помощью Mole (устанавливается отдельно): посмотрите в таблице, что будет удалено, прежде чем что-либо удалять.',
      ],
      'more.21': [
        b('ИИ-агенты (MCP)'),
        ': клиент вроде Claude Desktop может видеть панели и предлагать изменения – ничего не произойдёт, пока вы не подтвердите. По умолчанию выключено.',
      ],

      'keys.title': 'Руки на клавиатуре',
      'keys.body':
        'У каждого действия есть имя и может быть несколько сочетаний клавиш для каждой ОС. Настраивайте их прямо в приложении; меню «Действия» показывает все сразу.',
      'keys.view': 'Просмотр',
      'keys.copyMove': 'Копировать, переместить',
      'keys.newFolder': 'Новая папка',
      'keys.deleteTrash': 'Удалить в корзину',
      'keys.renameInline': 'Переименовать в списке',
      'keys.mark': 'Отметить',
      'keys.otherSide': 'Другая панель',
      'keys.swapPanels': 'Поменять панели местами',
      'keys.goToPath': 'Перейти к пути',
      'keys.findFolder': 'Найти папку',
      'keys.packUnpack': 'Упаковать, распаковать',
      'keys.palette': 'Палитра команд',
      'keys.alt': 'Меню «Действия»: все действия сгруппированы в четыре столбца с их сочетаниями клавиш',

      'colours.title': 'Синий Norton, бумажный белый или ваша собственная схема',
      'colours.body':
        'В приложение встроено двадцать пять цветовых схем: восемь классических из ранних версий – Light, Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat и Norton – плюс современные светлая и тёмная, Crimson, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 и пять тем Rainglow (Bold, Earthsong, Legacy, Heroku, Piggy). Живой редактор проверяет каждую пару цветов на контрастность WCAG; схемы можно экспортировать и делиться ими.',
      'colours.altOverview': 'Главное окно в одиннадцати цветовых схемах в виде плиток',
      'colours.altDialog':
        'Редактор цветовых схем с выбранной схемой Norton и пройденной проверкой контрастности',

      'platforms.title': 'macOS, Windows и Linux',
      'platforms.body':
        'Одно приложение на Tauri и Rust, с нативным меню в macOS и отдельной раскладкой клавиш для каждой системы. Автотесты проходят на всех трёх платформах; отдельные системные нюансы ещё ждут дополнительной проверки на реальных Mac и ПК с Windows – сообщите, если что-то сломается.',
      'platforms.colSystem': 'Система',
      'platforms.colNeeds': 'Требования',
      'platforms.colPackage': 'Пакет',
      'platforms.macNeeds': '12 Monterey или новее, Apple Silicon и Intel',
      'platforms.winNeeds': '10 или 11, x64',
      'platforms.winPkg': 'Установщик без прав администратора или .msi',
      'platforms.linuxNeeds': 'WebKitGTK 4.1 – Ubuntu 22.04, Debian 12, Fedora 36 или новее',

      'faq.title': 'Вопросы',
      'faq.q1': 'Это бесплатно?',
      'faq.a1':
        'Да. Files and Folders распространяется с открытым исходным кодом под лицензией MIT – пользуйтесь дома и на работе, читайте код, изменяйте его.',
      'faq.q2': 'Где скачать?',
      'faq.a2': [
        'Версия 1.21.0 выложена на ',
        link('releases', 'странице релизов GitHub'),
        ': .dmg для macOS, установщик или .msi для Windows и .deb, .rpm или AppImage для Linux. Приложение также можно собрать из исходников с помощью Node.js, pnpm и Rust – шаги описаны в ',
        link('readme', 'README'),
        '.',
      ],
      'faq.q3': 'Подписаны ли пакеты?',
      'faq.a3':
        'Частично. Приложение для macOS подписано сертификатом Apple Developer ID и нотаризовано Apple. Установщики для Windows пока не подписаны: выберите «Подробнее» и «Выполнить в любом случае» в SmartScreen.',
      'faq.q4': 'Что происходит с моими данными?',
      'faq.a4':
        'Они остаются на вашем компьютере. В приложении нет учётной записи, нет телеметрии и оно никуда не отправляет данные. Пароли серверов хранятся в системной связке ключей, пароли архивов – только в памяти.',
      'faq.q5': 'Я пользовался ранними браузерными версиями. Можно сохранить настройки?',
      'faq.a5':
        'Да. Приложение импортирует горячие клавиши, кнопки, типы файлов, шаблоны поиска, инструменты и цветовые схемы из files-and-folders-mr, сначала показывает предпросмотр и сохраняет резервную копию каждого изменяемого файла.',
      'faq.q6': 'Какие языки поддерживаются?',
      'faq.a6': '41 европейский язык, от русского и английского до греческого и украинского, – переключаются прямо во время работы.',
      'faq.q7': 'Работает ли он на NAS?',
      'faq.a7': [
        'Да. Тот же файловый менеджер доступен как образ Docker для Unraid и других серверов и работает в браузере: пароль обязателен, а удалённые файлы попадают в корзину своего общего ресурса. Шаги описаны в ',
        link('server', 'руководстве'),
        ' (на английском).',
      ],

      'footer.source': 'Исходный код на GitHub',
      'footer.issues': 'Сообщить о проблеме',
      'footer.license': 'Лицензия MIT',
      'footer.imprint': 'Выходные данные и конфиденциальность (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander и Total Commander являются товарными знаками их правообладателей; этот проект с ними не связан.',
    },
  };

  function normalizeExact(value) {
    if (typeof value !== 'string') return null;
    const codeStr = value.trim().toLowerCase();
    return SUPPORTED.includes(codeStr) ? codeStr : null;
  }

  function matchPrefix(tag) {
    if (typeof tag !== 'string') return null;
    const base = tag.trim().toLowerCase().split(/[-_]/)[0];
    return SUPPORTED.includes(base) ? base : null;
  }

  function readQueryLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      return normalizeExact(params.get('lang'));
    } catch {
      return null;
    }
  }

  function readStoredLang() {
    try {
      return normalizeExact(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return null;
    }
  }

  function writeStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore when storage is unavailable or blocked.
    }
  }

  function readNavigatorLang() {
    try {
      const list =
        Array.isArray(navigator.languages) && navigator.languages.length > 0
          ? navigator.languages
          : navigator.language
            ? [navigator.language]
            : [];
      for (const entry of list) {
        const matched = matchPrefix(entry);
        if (matched) return matched;
      }
    } catch {
      // Ignore if navigator is unavailable.
    }
    return null;
  }

  function resolveInitialLanguage() {
    return readQueryLang() || readStoredLang() || readNavigatorLang() || 'en';
  }

  function updateUrlLang(lang) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch {
      // Ignore on opaque origins or restricted file contexts.
    }
  }

  function renderContent(el, value) {
    if (typeof value === 'string') {
      el.textContent = value;
      return;
    }
    if (!Array.isArray(value)) return;
    const nodes = [];
    for (const part of value) {
      if (typeof part === 'string') {
        nodes.push(document.createTextNode(part));
      } else if (part && typeof part === 'object' && ALLOWED_TAGS.has(part.tag)) {
        const node = document.createElement(part.tag);
        node.textContent = typeof part.text === 'string' ? part.text : '';
        if (part.tag === 'a') {
          const href = Object.prototype.hasOwnProperty.call(LINKS, part.link) ? LINKS[part.link] : null;
          if (href) node.setAttribute('href', href);
        }
        nodes.push(node);
      }
    }
    el.replaceChildren(...nodes);
  }

  function applyLanguage(lang) {
    const chosen = normalizeExact(lang) || 'en';
    const dict = TRANSLATIONS[chosen] || TRANSLATIONS.en;
    const fallback = TRANSLATIONS.en;

    document.documentElement.lang = chosen;
    document.title = dict['meta.title'] || fallback['meta.title'];

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict['meta.description'] || fallback['meta.description']);
    }

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', dict['meta.ogDescription'] || fallback['meta.ogDescription']);
    }

    for (const el of document.querySelectorAll('[data-i18n]')) {
      const key = el.getAttribute('data-i18n');
      if (!key) continue;
      const value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
      if (value !== undefined) renderContent(el, value);
    }

    for (const el of document.querySelectorAll('[data-i18n-aria]')) {
      const key = el.getAttribute('data-i18n-aria');
      if (!key) continue;
      const value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
      if (typeof value === 'string') el.setAttribute('aria-label', value);
    }

    for (const el of document.querySelectorAll('[data-i18n-alt]')) {
      const key = el.getAttribute('data-i18n-alt');
      if (!key) continue;
      const value = Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : fallback[key];
      if (typeof value === 'string') el.setAttribute('alt', value);
    }

    const select = document.getElementById('site-lang-select');
    if (select && select.value !== chosen) {
      select.value = chosen;
    }
  }

  function init() {
    const initial = resolveInitialLanguage();
    applyLanguage(initial);

    const select = document.getElementById('site-lang-select');
    if (select) {
      select.value = initial;
      select.addEventListener('change', () => {
        const next = normalizeExact(select.value) || 'en';
        writeStoredLang(next);
        updateUrlLang(next);
        applyLanguage(next);
      });
    }
  }

  if (document.readyState === 'loading' && !document.querySelector('footer')) {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
