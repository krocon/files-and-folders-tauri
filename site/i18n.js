(() => {
  'use strict';

  const STORAGE_KEY = 'fnf-site-lang';
  const SUPPORTED = ['en', 'de', 'fr', 'es', 'pl', 'ru'];

  const LINKS = Object.freeze({
    releases: 'https://github.com/krocon/files-and-folders-tauri/releases',
    readme: 'https://github.com/krocon/files-and-folders-tauri#development',
    guide: 'https://github.com/krocon/files-and-folders-tauri/blob/main/docs/unraid.md',
    guideDe: 'https://github.com/krocon/files-and-folders-tauri/blob/main/docs/de/unraid.md',
    serverSettings: 'https://github.com/krocon/files-and-folders-tauri/blob/main/docs/server.md',
    serverSection: '#server',
  });

  const ALLOWED_TAGS = new Set(['b', 'i', 'code', 'kbd', 'a']);

  const b = (text) => ({ tag: 'b', text });
  const i = (text) => ({ tag: 'i', text });
  const code = (text) => ({ tag: 'code', text });
  const kbd = (text) => ({ tag: 'kbd', text });
  const link = (linkKey, text) => ({ tag: 'a', link: linkKey, text });

  const TRANSLATIONS = {
    en: {
      'meta.title':
        'Files and Folders (FnF) – a two-panel file manager for macOS, Windows, Linux and your NAS',
      'meta.description':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux in the spirit of Norton Commander and Total Commander – and as a Docker container for Unraid and other servers. Free and open source (MIT).',
      'meta.ogDescription':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux – and as a Docker container for Unraid. Free and open source.',
      skip: 'Skip to the features',
      'lang.label': 'Language',

      'hero.pitch':
        'A fast, keyboard-first two-panel file manager for macOS, Windows and Linux – and, as a Docker container, for Unraid and other servers. In the spirit of Norton Commander and Total Commander.',
      'hero.ctaReleases': 'Download for macOS, Windows, Linux',
      'hero.ctaServer': 'Docker for Unraid and NAS',
      'hero.note': [
        'Free and open source (MIT). Version 1.22.0 is available – ',
        link('releases', 'download it from GitHub'),
        ' for macOS, Windows and Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders in the classic Norton colour scheme: the project folder on the left, holiday photos on the right with four of them marked, the function-key bar at the bottom',

      'demo.aria': 'File manager to try out: two panels with demo files',
      'demo.hint': [
        'Your turn: ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' move, ',
        kbd('Space'),
        ' marks, ',
        kbd('F5'),
        ' copies, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' change the panel, ',
        kbd('Enter'),
        ' opens a folder.',
      ],
      'demo.again': 'Play it again',
      'demo.stop': 'Stop',
      'rename.pattern': 'Pattern – type your own',
      'rename.old': 'Old name',
      'rename.new': 'New name',
      'palette.field': 'Search a few demo files – type your own words',
      'code.copy': 'Copy',
      'code.copied': 'Copied',
      'colours.pick': 'Pick a scheme to preview it live in the file manager.',
      'theme.toDark': 'Switch to dark theme',
      'theme.toLight': 'Switch to light theme',
      'lightbox.close': 'Close preview',

      'nav.ariaLabel': 'Sections',
      'nav.features': 'Features',
      'nav.keys': 'Keys',
      'nav.colours': 'Colours',
      'nav.platforms': 'Platforms',
      'nav.faq': 'FAQ',

      'intro.title': 'Become a master of file management',
      'intro.body':
        'I have been building file managers for myself since 2016 – first one that ran in the browser, now a real desktop app. FnF puts two folders side by side, lets you do everything with the keyboard and runs the slow work in the background while you go on.',

      'news.title': 'New in the app',
      'news.shortcuts': 'Shortcuts on a drawn keyboard',
      'news.languages': '41 languages',
      'news.editor': 'Built-in text editor',
      'news.server': 'Docker version for Unraid and NAS',
      'news.colours': 'Edit colours live',
      'news.metadata': 'File names from metadata',
      'news.mole': 'Clean up the Mac with Mole',
      'news.terminal': 'Terminal below the panels',

      'get.source': 'Source code',
      'get.notes': 'All versions',

      'ch.around': 'Get around',
      'ch.copy': 'Copy and move without worry',
      'ch.find': 'Find and tidy up',
      'ch.change': 'Look inside and change',
      'ch.connect': 'Servers, web and command line',

      'f.panels.title': 'Two panels, tabs everywhere',
      'f.panels.lead': 'Source on the left, target on the right – the fastest way to move files around.',
      'f.panels.body':
        'Each side has a clickable path, favourites and as many tabs as you like. Drag tabs to reorder them or onto the other side, swap the panels, or make the target show the same folder as the source. The folder menu brings drives with their free space, servers, favourites and recent folders together. Tabs, cursor, marks and sort order survive a restart – every tab even remembers its last 50 folders.',
      'f.panels.alt':
        'Two panels with tabs; the folder menu of the right panel lists Home, three drives with free space, servers, favourites and recent folders',

      'f.keyboard.body':
        'The Command Palette finds any action and shows its key, so you learn the shortcuts on the way. The classic keys are where you expect them: F3 view, F5 copy, F6 move, F7 new folder, F8 delete.',

      'f.palette.title': 'Find anything from the Command Palette',
      'f.palette.lead': 'Type invoice 2025 – files from all your folders, actions and folders in one list.',
      'f.palette.body':
        'A name index built in the background (names, sizes and dates only, in memory only) answers in a few milliseconds, your tabs and recent folders are searched directly. Narrow it down with ext:pdf, in:Projects, size>10m or modified:2025. On a hit the keys you know work: Enter opens, F3 previews, F5 and F6 copy or move it to the other side, Tab shows more – go to its location, find similar files, analyse the folder.',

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

      'f.metadata.title': 'File names from metadata',
      'f.metadata.lead': 'Photos by the day they were taken, music by artist and title.',
      'f.metadata.body': [
        'With ExifTool (a free program of its own), patterns such as ',
        code('[=@taken]'),
        ' or ',
        code('[=Artist] - [=Title]'),
        ' take values from inside the files. The same values group files into folders, find them and fill a table. FnF only reads metadata, it never changes it.',
      ],

      'f.images.title': 'Image overview',
      'f.images.lead': 'Find a picture by looking at it.',
      'f.images.body':
        'One key turns the two panels into a grid of thumbnails with a folder tree, with all subfolders if you like. A double click shows a picture large, camera raw files too. Mark, copy, move or delete right there – the same key brings the panels back as they were.',
      'f.images.alt': 'Image overview: 18 pictures from two folders as tiles, the folder tree on the left',

      'f.download.title': 'Download from URLs',
      'f.download.lead': 'Paste addresses, pick a panel, press Download.',
      'f.download.body':
        'yt-dlp (installed separately) fetches the files as a task with progress, cancel and retry. Presets cover best video, 1080p and audio only, and while a file arrives the list already shows its future name. You need the right to download the content.',
      'f.download.alt':
        'Download from URLs: target folder, three addresses of which one is refused, the preset Best video and the file name template',

      'f.mole.title': 'Clean up the Mac',
      'f.mole.lead': 'See what a clean-up would remove – before anything is removed.',
      'f.mole.body':
        'FnF shows the preview of Mole, the open-source cleaner, as a table with area, path and size. Protect what should stay, then confirm once more: Mole deletes for good and empties the Trash. FnF never uses sudo and never asks for a password.',
      'f.mole.keysValue': 'Commands, Clean up Mac (Mole)…',
      'f.mole.alt':
        'Clean up Mac: the preview as a table with area, path and size, the largest entries first',

      'f.mcp.title': 'AI agents (MCP)',
      'f.mcp.lead': 'Your agent proposes, you decide.',
      'f.mcp.body':
        'A client such as Claude Desktop or Claude Code can see the panels, search, measure and compare – and propose to copy, move, rename or delete. The normal dialog opens with the full list, and nothing happens until you confirm it. For macOS and Linux, off by default.',
      'f.mcp.alt': 'Multi rename with three new names proposed by Claude Code, waiting for a confirmation',

      'server.title': 'The same file manager on your NAS',
      'server.lead':
        'Files and Folders also runs as a Docker container on Unraid and other servers. It works directly on the shares and you use it in the browser: two panels, the same keys, the same dialogs.',
      'server.alt':
        'Files and Folders in the browser: the share Downloads on the left with two films marked, the share Movies on the right',
      'server.unraid.title': 'On Unraid',
      'server.unraid.1': 'Fetch the template, in the Unraid terminal:',
      'server.unraid.2': [
        'Open the ',
        b('Docker'),
        ' tab, click ',
        b('Add Container'),
        ' and choose the template ',
        b('files-and-folders'),
        '.',
      ],
      'server.unraid.3': 'Enter a long password. It is the only field you have to fill in.',
      'server.unraid.4': ['Click ', b('Apply'), ', then the icon and ', b('WebUI'), '.'],
      'server.docker.title': 'On any other server',
      'server.docker.1': 'Run Docker:',
      'server.docker.body': [
        'Replace ',
        code('/path/to/shares'),
        ' with the folder that holds your shares, then open ',
        code('http://server:8090'),
        '. The browser asks for the password, the user name does not matter.',
      ],
      'server.safe.title': 'Careful with your shares',
      'server.safe.1': [
        b('Locked folders'),
        ': the system share with the Docker and VM images is out of reach, and you can lock more folders yourself.',
      ],
      'server.safe.2': [
        b('Disks stay hidden'),
        '. If you show them, FnF still refuses to copy between a disk and a user share – on Unraid that can destroy files.',
      ],
      'server.safe.3': [
        b('A trash in every share'),
        ': deleted files go to ',
        code('.Recycle.Bin'),
        ', the folder of the Unraid plug-in “Recycle Bin”.',
      ],
      'server.safe.4': [
        b('Jobs go on'),
        ' when you close the browser, and every open browser shows the same tasks.',
      ],
      'server.safe.5': [
        b('The right owner'),
        ': new files belong to ',
        code('nobody:users'),
        ', so you can change them over the network as usual.',
      ],
      'server.safe.6': [
        b('No start without a password'),
        '. Keep the port in your own network; from outside use a VPN or a proxy with HTTPS.',
      ],
      'server.not': [
        b('Only in the desktop app'),
        ': shell line and terminal, external programs, FTP and SFTP, downloads from URLs, ExifTool, Mole and AI agents. The browser version cannot upload files from your computer and has no layout for phones.',
      ],
      'server.new': 'The server version is new. Try it with a test share first, and keep a backup.',
      'server.links': [link('guide', 'Guide for Unraid'), ' ', link('serverSettings', 'All settings')],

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
        b('Views per tab'),
        ': full list, names side by side or thumbnails; you choose the columns and their order.',
      ],
      'more.18': [
        b('Select if…'),
        ' marks by condition: films without a cover, RAW files without a JPEG, whatever is missing or newer on the other side.',
      ],
      'more.19': [
        b('Your own double click'),
        ': a command per file pattern, for example ',
        code('node %N'),
        ' for ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Pictures from the browser'),
        ' (macOS): drag one out of a web page into a panel and it is saved there.',
      ],
      'more.21': [
        b('41 languages'),
        ', from English and German to Greek and Ukrainian, switched while the app runs.',
      ],
      'more.22': [b('Updates on request'), ': FnF asks GitHub for a new version only when you want it to.'],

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

      'colours.title': 'Norton blue, paper white or your own',
      'colours.body':
        'Twenty-seven colour schemes come with the app: the eight classic designs of the earlier versions, modern light and dark ones, Matrix green, amber, Solarized, the C64 and five Rainglow themes. Schemes can be exported and shared.',
      'colours.altOverview': 'The main window in all 27 colour schemes, as tiles with their names',
      'colours.live.title': 'Edit colours live',
      'colours.live.lead': 'Point at it, change it, see it at once.',
      'colours.live.body':
        'A small editor opens beside the app. Click any area to learn which colours paint it, then change them with sliders, HEX values or the eyedropper. The app follows every move, and the contrast is checked as you go. The built-in schemes stay as they are, you work on a copy.',
      'colours.live.alt':
        'The live colour editor beside the main window in Norton blue: the pointer names the colours of the file list',

      'platforms.title': 'macOS, Windows, Linux and Docker',
      'platforms.dockerNeeds': 'x64 or ARM64, and a current browser on your computer',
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
        'Version 1.22.0 is on the ',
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
        'Yes. The same file manager comes as a Docker image for Unraid and other servers and is used in the browser: ',
        link('serverSection', 'how it works'),
        '.',
      ],
      'faq.q8': 'Do I need ExifTool, yt-dlp or Mole?',
      'faq.a8':
        'No. They are free programs of their own and only needed for metadata, downloads from URLs and the Mac clean-up. FnF says when one is missing; on macOS it can install ExifTool and Mole through Homebrew after a click.',

      'footer.source': 'Source on GitHub',
      'footer.issues': 'Report a problem',
      'footer.license': 'MIT license',
      'footer.privacy': 'Privacy policy',
      'footer.imprint': 'Imprint (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander and Total Commander are trademarks of their owners; this project is not affiliated with them.',
    },

    de: {
      'meta.title':
        'Files and Folders (FnF) – ein Zweifenster-Dateimanager für macOS, Windows, Linux und dein NAS',
      'meta.description':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux im Geist von Norton Commander und Total Commander – und als Docker-Container für Unraid und andere Server. Kostenlos und Open Source (MIT).',
      'meta.ogDescription':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux – und als Docker-Container für Unraid. Kostenlos und Open Source.',
      skip: 'Zu den Funktionen springen',
      'lang.label': 'Sprache',

      'hero.pitch':
        'Ein schneller, tastaturorientierter Zweifenster-Dateimanager für macOS, Windows und Linux – und als Docker-Container für Unraid und andere Server. Im Geist von Norton Commander und Total Commander.',
      'hero.ctaReleases': 'Download für macOS, Windows, Linux',
      'hero.ctaServer': 'Docker für Unraid und NAS',
      'hero.note': [
        'Kostenlos und Open Source (MIT). Version 1.22.0 ist verfügbar – ',
        link('releases', 'auf GitHub herunterladen'),
        ' für macOS, Windows und Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders im klassischen Norton-Farbschema: links der Projektordner, rechts Urlaubsfotos mit vier markierten Einträgen, unten die Funktionstastenleiste',

      'demo.aria': 'Dateimanager zum Ausprobieren: zwei Fenster mit Beispieldateien',
      'demo.hint': [
        'Jetzt du: ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' bewegen, ',
        kbd('Space'),
        ' markiert, ',
        kbd('F5'),
        ' kopiert, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' wechseln das Fenster, ',
        kbd('Enter'),
        ' öffnet einen Ordner.',
      ],
      'demo.again': 'Noch einmal zeigen',
      'demo.stop': 'Anhalten',
      'rename.pattern': 'Muster – tipp dein eigenes',
      'rename.old': 'Alter Name',
      'rename.new': 'Neuer Name',
      'palette.field': 'Durchsuche ein paar Beispieldateien – tipp eigene Wörter',
      'code.copy': 'Kopieren',
      'code.copied': 'Kopiert',
      'colours.pick': 'Wähle ein Schema für die Live-Vorschau im Dateimanager.',
      'theme.toDark': 'Zum dunklen Design wechseln',
      'theme.toLight': 'Zum hellen Design wechseln',
      'lightbox.close': 'Vorschau schließen',

      'nav.ariaLabel': 'Abschnitte',
      'nav.features': 'Funktionen',
      'nav.keys': 'Tasten',
      'nav.colours': 'Farben',
      'nav.platforms': 'Plattformen',
      'nav.faq': 'FAQ',

      'intro.title': 'Meistere deine Dateien',
      'intro.body':
        'Seit 2016 baue ich Dateimanager für mich selbst – zuerst im Browser, jetzt als echte Desktop-App. FnF stellt zwei Ordner nebeneinander, lässt sich komplett mit der Tastatur bedienen und erledigt langwierige Aufgaben im Hintergrund, während du weiterarbeitest.',

      'news.title': 'Neu in der App',
      'news.shortcuts': 'Kürzel auf gezeichneter Tastatur',
      'news.languages': '41 Sprachen',
      'news.editor': 'Eingebauter Texteditor',
      'news.server': 'Docker-Version für Unraid und NAS',
      'news.colours': 'Farben live bearbeiten',
      'news.metadata': 'Dateinamen aus Metadaten',
      'news.mole': 'Mac aufräumen mit Mole',
      'news.terminal': 'Terminal unter den Fenstern',

      'get.source': 'Quellcode',
      'get.notes': 'Alle Versionen',

      'ch.around': 'Schnell ans Ziel',
      'ch.copy': 'Sorglos kopieren und verschieben',
      'ch.find': 'Finden und aufräumen',
      'ch.change': 'Hineinsehen und ändern',
      'ch.connect': 'Server, Web und Kommandozeile',

      'f.panels.title': 'Zwei Fenster, Tabs überall',
      'f.panels.lead': 'Quelle links, Ziel rechts – der schnellste Weg, Dateien zu bewegen.',
      'f.panels.body':
        'Jede Seite bietet einen klickbaren Pfad, Favoriten und beliebig viele Tabs. Ziehe Tabs zum Umsortieren oder auf die andere Seite, tausche beide Seiten oder öffne auf der Zielseite denselben Ordner wie in der Quelle. Das Ordnermenü vereint Laufwerke mit freiem Speicher, Server, Favoriten und letzte Ordner. Tabs, Cursor, Markierungen und Sortierung überleben jeden Neustart – jeder Tab merkt sich sogar seine letzten 50 Ordner.',
      'f.panels.alt':
        'Zwei Fenster mit Tabs; das Ordnermenü rechts zeigt Home, drei Laufwerke mit freiem Speicherplatz, Server, Favoriten und zuletzt besuchte Ordner',

      'f.keyboard.body':
        'Die Befehlspalette findet jede Aktion und zeigt ihr Kürzel an, sodass du die Tasten nebenbei lernst. Die Klassiker liegen dort, wo du sie erwartest: F3 ansehen, F5 kopieren, F6 verschieben, F7 neuer Ordner, F8 löschen.',

      'f.palette.title': 'Alles aus der Befehlspalette finden',
      'f.palette.lead':
        'Tippe invoice 2025 – Dateien aus all deinen Ordnern, Aktionen und Ordner in einer Liste.',
      'f.palette.body':
        'Ein im Hintergrund aufgebauter Namensindex (nur Namen, Größen und Daten, nur im Arbeitsspeicher) antwortet in wenigen Millisekunden; offene Tabs und letzte Ordner werden direkt durchsucht. Grenze die Treffer mit ext:pdf, in:Projects, size>10m oder modified:2025 ein. Auf jedem Treffer funktionieren die gewohnten Tasten: Enter öffnet, F3 zeigt die Vorschau, F5 und F6 kopieren oder verschieben auf die andere Seite, Tab zeigt mehr – zum Speicherort springen, ähnliche Dateien finden, Ordner analysieren.',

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

      'f.metadata.title': 'Dateinamen aus Metadaten',
      'f.metadata.lead': 'Fotos nach Aufnahmetag, Musik nach Interpret und Titel.',
      'f.metadata.body': [
        'Mit ExifTool (einem eigenen, kostenlosen Programm) holen Muster wie ',
        code('[=@taken]'),
        ' oder ',
        code('[=Artist] - [=Title]'),
        ' Werte aus den Dateien selbst. Dieselben Werte gruppieren Dateien in Ordner, finden sie und füllen eine Tabelle. FnF liest Metadaten nur, geändert werden sie nie.',
      ],

      'f.images.title': 'Bilder-Übersicht',
      'f.images.lead': 'Ein Bild finden, indem man es sieht.',
      'f.images.body':
        'Eine Taste macht aus den zwei Fenstern ein Raster aus Miniaturen mit Ordnerbaum, auf Wunsch mit allen Unterordnern. Ein Doppelklick zeigt ein Bild groß, auch RAW-Dateien der Kamera. Markieren, kopieren, verschieben oder löschen geht direkt dort – dieselbe Taste bringt die Fenster zurück, wie sie waren.',
      'f.images.alt': 'Bilder-Übersicht: 18 Bilder aus zwei Ordnern als Kacheln, links der Ordnerbaum',

      'f.download.title': 'Von URLs laden',
      'f.download.lead': 'Adressen einfügen, Seite wählen, Download drücken.',
      'f.download.body':
        'yt-dlp (separat zu installieren) lädt die Dateien als Task mit Fortschritt, Abbruch und Wiederholung. Vorlagen gibt es für das beste Video, 1080p und nur Ton; während eine Datei ankommt, zeigt die Liste schon ihren späteren Namen. Du brauchst das Recht, die Inhalte zu laden.',
      'f.download.alt':
        'Von URLs laden: Zielordner, drei Adressen, von denen eine abgelehnt wird, die Vorlage für das beste Video und das Muster für den Dateinamen',

      'f.mole.title': 'Mac aufräumen',
      'f.mole.lead': 'Sehen, was ein Aufräumen entfernen würde – bevor etwas entfernt wird.',
      'f.mole.body':
        'FnF zeigt die Vorschau von Mole, dem Open-Source-Aufräumer, als Tabelle mit Bereich, Pfad und Größe. Schütze, was bleiben soll, und bestätige dann noch einmal: Mole löscht endgültig und leert den Papierkorb. FnF nutzt nie sudo und fragt nie nach einem Passwort.',
      'f.mole.keysValue': 'Befehle, Mac aufräumen (Mole)…',
      'f.mole.alt':
        'Mac aufräumen: die Vorschau als Tabelle mit Bereich, Pfad und Größe, die größten Einträge zuerst',

      'f.mcp.title': 'KI-Agenten (MCP)',
      'f.mcp.lead': 'Dein Agent schlägt vor, du entscheidest.',
      'f.mcp.body':
        'Ein Client wie Claude Desktop oder Claude Code kann die Fenster sehen, suchen, messen und vergleichen – und vorschlagen, etwas zu kopieren, zu verschieben, umzubenennen oder zu löschen. Dann öffnet sich der normale Dialog mit der ganzen Liste, und nichts geschieht, bevor du bestätigst. Für macOS und Linux, standardmäßig aus.',
      'f.mcp.alt':
        'Mehrfach-Umbenennen mit drei neuen Namen, die Claude Code vorschlägt und die auf eine Bestätigung warten',

      'server.title': 'Derselbe Dateimanager auf deinem NAS',
      'server.lead':
        'Files and Folders läuft auch als Docker-Container auf Unraid und anderen Servern. Es arbeitet direkt auf den Freigaben, bedient wird es im Browser: zwei Fenster, dieselben Tasten, dieselben Dialoge.',
      'server.alt':
        'Files and Folders im Browser: links die Freigabe Downloads mit zwei markierten Filmen, rechts die Freigabe Movies',
      'server.unraid.title': 'Auf Unraid',
      'server.unraid.1': 'Die Vorlage holen, im Unraid-Terminal:',
      'server.unraid.2': [
        'Den Tab ',
        b('Docker'),
        ' öffnen, auf ',
        b('Add Container'),
        ' klicken und die Vorlage ',
        b('files-and-folders'),
        ' wählen.',
      ],
      'server.unraid.3': 'Ein langes Passwort eintragen. Mehr musst du nicht ausfüllen.',
      'server.unraid.4': ['Auf ', b('Apply'), ' klicken, dann auf das Icon und ', b('WebUI'), '.'],
      'server.docker.title': 'Auf jedem anderen Server',
      'server.docker.1': 'Docker starten:',
      'server.docker.body': [
        'Ersetze ',
        code('/path/to/shares'),
        ' durch den Ordner mit deinen Freigaben und öffne dann ',
        code('http://server:8090'),
        '. Der Browser fragt nach dem Passwort, der Benutzername ist egal.',
      ],
      'server.safe.title': 'Vorsichtig mit deinen Freigaben',
      'server.safe.1': [
        b('Gesperrte Ordner'),
        ': Die System-Freigabe mit den Docker- und VM-Images ist unerreichbar, weitere Ordner sperrst du selbst.',
      ],
      'server.safe.2': [
        b('Platten bleiben ausgeblendet'),
        '. Blendest du sie ein, lehnt FnF Kopien zwischen Platte und User-Share trotzdem ab – auf Unraid kann das Dateien zerstören.',
      ],
      'server.safe.3': [
        b('Ein Papierkorb je Freigabe'),
        ': Gelöschtes landet in ',
        code('.Recycle.Bin'),
        ', dem Ordner des Unraid-Plug-ins „Recycle Bin“.',
      ],
      'server.safe.4': [
        b('Aufgaben laufen weiter'),
        ', wenn du den Browser schließt, und jeder offene Browser zeigt dieselben.',
      ],
      'server.safe.5': [
        b('Der richtige Besitzer'),
        ': Neue Dateien gehören ',
        code('nobody:users'),
        ' und lassen sich wie gewohnt übers Netzwerk ändern.',
      ],
      'server.safe.6': [
        b('Kein Start ohne Passwort'),
        '. Lass den Port im eigenen Netz; von außen nimm ein VPN oder einen Proxy mit HTTPS.',
      ],
      'server.not': [
        b('Nur in der Desktop-App'),
        ': Shell-Zeile und Terminal, externe Programme, FTP und SFTP, Laden von URLs, ExifTool, Mole und KI-Agenten. Die Browser-Version kann keine Dateien von deinem Rechner hochladen und hat keine Ansicht fürs Handy.',
      ],
      'server.new':
        'Die Server-Version ist neu. Probier sie zuerst mit einer Test-Freigabe aus und halte ein Backup bereit.',
      'server.links': [
        link('guideDe', 'Anleitung für Unraid'),
        ' ',
        link('serverSettings', 'Alle Einstellungen (englisch)'),
      ],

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
        b('Ansichten je Tab'),
        ': volle Liste, Namen nebeneinander oder Miniaturen; Spalten und Reihenfolge wählst du.',
      ],
      'more.18': [
        b('Bedingt markieren'),
        ': Filme ohne Cover, RAW-Dateien ohne JPEG oder was auf der anderen Seite fehlt oder neuer ist.',
      ],
      'more.19': [
        b('Eigener Doppelklick'),
        ': ein Kommando je Dateimuster, zum Beispiel ',
        code('node %N'),
        ' für ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Bilder aus dem Browser'),
        ' (macOS): aus einer Webseite in ein Fenster ziehen, und das Bild wird dort gespeichert.',
      ],
      'more.21': [
        b('41 Sprachen'),
        ', von Deutsch und Englisch bis Griechisch und Ukrainisch, umschaltbar im laufenden Betrieb.',
      ],
      'more.22': [
        b('Updates auf Wunsch'),
        ': FnF fragt GitHub nur dann nach einer neuen Version, wenn du das willst.',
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

      'colours.title': 'Norton-Blau, Papierweiß oder dein eigenes Schema',
      'colours.body':
        'Siebenundzwanzig Farbschemata bringt die App mit: die acht klassischen Designs der früheren Versionen, moderne helle und dunkle, Matrix-Grün, Bernstein, Solarized, den C64 und fünf Rainglow-Themes. Schemata lassen sich exportieren und teilen.',
      'colours.altOverview': 'Das Hauptfenster in allen 27 Farbschemata, als Kacheln mit Namen',
      'colours.live.title': 'Farben live bearbeiten',
      'colours.live.lead': 'Draufzeigen, ändern, sofort sehen.',
      'colours.live.body':
        'Ein kleiner Editor öffnet sich neben der App. Klick auf eine beliebige Fläche, und er nennt ihre Farben; ändern kannst du sie mit Reglern, HEX-Werten oder der Pipette. Die App folgt jeder Bewegung, der Kontrast wird dabei geprüft. Die eingebauten Schemata bleiben, wie sie sind, du arbeitest an einer Kopie.',
      'colours.live.alt':
        'Der Live-Farbeditor neben dem Hauptfenster in Norton-Blau: Der Zeiger nennt die Farben der Dateiliste',

      'platforms.title': 'macOS, Windows, Linux und Docker',
      'platforms.dockerNeeds': 'x64 oder ARM64, dazu ein aktueller Browser auf deinem Rechner',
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
        'Version 1.22.0 gibt es auf der ',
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
        'Ja. Denselben Dateimanager gibt es als Docker-Image für Unraid und andere Server, bedient im Browser: ',
        link('serverSection', 'so geht es'),
        '.',
      ],
      'faq.q8': 'Brauche ich ExifTool, yt-dlp oder Mole?',
      'faq.a8':
        'Nein. Das sind eigene, kostenlose Programme, die du nur für Metadaten, das Laden von URLs und das Aufräumen des Macs brauchst. FnF sagt, wenn eines fehlt; unter macOS installiert es ExifTool und Mole nach einem Klick über Homebrew.',

      'footer.source': 'Quellcode auf GitHub',
      'footer.issues': 'Problem melden',
      'footer.license': 'MIT-Lizenz',
      'footer.privacy': 'Datenschutz (Englisch)',
      'footer.imprint': 'Impressum (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander und Total Commander sind Marken ihrer jeweiligen Eigentümer; dieses Projekt steht in keiner Verbindung zu ihnen.',
    },

    fr: {
      'meta.title':
        'Files and Folders (FnF) – un gestionnaire de fichiers à deux panneaux pour macOS, Windows, Linux et votre NAS',
      'meta.description':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux, dans l’esprit de Norton Commander et Total Commander – et en conteneur Docker pour Unraid et d’autres serveurs. Gratuit et open source (MIT).',
      'meta.ogDescription':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux – et en conteneur Docker pour Unraid. Gratuit et open source.',
      skip: 'Aller aux fonctionnalités',
      'lang.label': 'Langue',

      'hero.pitch':
        'Un gestionnaire de fichiers rapide à deux panneaux, pensé pour le clavier, pour macOS, Windows et Linux – et, en conteneur Docker, pour Unraid et d’autres serveurs. Dans l’esprit de Norton Commander et Total Commander.',
      'hero.ctaReleases': 'Télécharger pour macOS, Windows, Linux',
      'hero.ctaServer': 'Docker pour Unraid et NAS',
      'hero.note': [
        'Gratuit et open source (MIT). La version 1.22.0 est disponible – ',
        link('releases', 'téléchargez-la sur GitHub'),
        ' pour macOS, Windows et Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders dans le thème classique Norton : le dossier de projet à gauche, des photos de vacances à droite dont quatre sélectionnées, la barre des touches de fonction en bas',

      'demo.aria': 'Gestionnaire de fichiers à essayer : deux panneaux avec des fichiers d’exemple',
      'demo.hint': [
        'À vous : ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' déplacent, ',
        kbd('Space'),
        ' marque, ',
        kbd('F5'),
        ' copie, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' changent de panneau, ',
        kbd('Enter'),
        ' ouvre un dossier.',
      ],
      'demo.again': 'Revoir',
      'demo.stop': 'Arrêter',
      'rename.pattern': 'Motif – saisissez le vôtre',
      'rename.old': 'Ancien nom',
      'rename.new': 'Nouveau nom',
      'palette.field': 'Cherchez parmi quelques fichiers d’exemple – saisissez vos mots',
      'code.copy': 'Copier',
      'code.copied': 'Copié',
      'colours.pick': 'Choisissez un thème pour l’aperçu en direct dans le gestionnaire.',
      'theme.toDark': 'Passer au thème sombre',
      'theme.toLight': 'Passer au thème clair',
      'lightbox.close': 'Fermer l’aperçu',

      'nav.ariaLabel': 'Sections',
      'nav.features': 'Fonctions',
      'nav.keys': 'Touches',
      'nav.colours': 'Couleurs',
      'nav.platforms': 'Systèmes',
      'nav.faq': 'FAQ',

      'intro.title': 'Maîtrisez la gestion de vos fichiers',
      'intro.body':
        'Je développe des gestionnaires de fichiers pour mon propre usage depuis 2016 – d’abord dans le navigateur, aujourd’hui comme une vraie application de bureau. FnF place deux dossiers côte à côte, permet de tout faire au clavier et exécute les tâches longues en arrière-plan pendant que vous continuez.',

      'news.title': 'Nouveautés',
      'news.shortcuts': 'Raccourcis sur un clavier dessiné',
      'news.languages': '41 langues',
      'news.editor': 'Éditeur de texte intégré',
      'news.server': 'Version Docker pour Unraid et NAS',
      'news.colours': 'Modifier les couleurs en direct',
      'news.metadata': 'Noms tirés des métadonnées',
      'news.mole': 'Nettoyer le Mac avec Mole',
      'news.terminal': 'Terminal sous les panneaux',

      'get.source': 'Code source',
      'get.notes': 'Toutes les versions',

      'ch.around': 'S’orienter vite',
      'ch.copy': 'Copier et déplacer sans souci',
      'ch.find': 'Trouver et ranger',
      'ch.change': 'Voir et modifier le contenu',
      'ch.connect': 'Serveurs, web et ligne de commande',

      'f.panels.title': 'Deux panneaux, des onglets partout',
      'f.panels.lead': 'Source à gauche, cible à droite – la façon la plus rapide de déplacer des fichiers.',
      'f.panels.body':
        'Chaque côté dispose d’un chemin cliquable, de favoris et d’autant d’onglets que souhaité. Glissez les onglets pour les réordonner ou les déplacer de l’autre côté, inversez les panneaux ou affichez le même dossier des deux côtés. Le menu des dossiers réunit lecteurs avec espace libre, serveurs, favoris et dossiers récents. Onglets, curseur, sélections et tri survivent au redémarrage – chaque onglet retient même ses 50 derniers dossiers.',
      'f.panels.alt':
        'Deux panneaux avec onglets ; le menu des dossiers du panneau droit liste Accueil, trois lecteurs avec leur espace libre, serveurs, favoris et dossiers récents',

      'f.keyboard.body':
        'La palette de commandes trouve n’importe quelle action et affiche sa touche, afin d’apprendre les raccourcis en pratiquant. Les touches classiques sont là où vous les attendez : F3 afficher, F5 copier, F6 déplacer, F7 nouveau dossier, F8 supprimer.',

      'f.palette.title': 'Tout trouver depuis la palette de commandes',
      'f.palette.lead':
        'Tapez invoice 2025 – fichiers de tous vos dossiers, actions et dossiers dans une seule liste.',
      'f.palette.body':
        'Un index de noms construit en arrière-plan (noms, tailles et dates uniquement, en mémoire uniquement) répond en quelques millisecondes ; vos onglets et dossiers récents sont parcourus directement. Affinez avec ext:pdf, in:Projects, size>10m ou modified:2025. Sur un résultat, vos touches habituelles fonctionnent : Entrée ouvre, F3 prévisualise, F5 et F6 copient ou déplacent vers l’autre côté, Tab en montre plus – aller à l’emplacement, trouver des fichiers similaires, analyser le dossier.',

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

      'f.metadata.title': 'Des noms tirés des métadonnées',
      'f.metadata.lead': 'Les photos selon le jour de prise de vue, la musique selon l’artiste et le titre.',
      'f.metadata.body': [
        'Avec ExifTool (un programme gratuit à part), des motifs comme ',
        code('[=@taken]'),
        ' ou ',
        code('[=Artist] - [=Title]'),
        ' reprennent des valeurs contenues dans les fichiers. Ces mêmes valeurs groupent les fichiers en dossiers, les retrouvent et remplissent un tableau. FnF se contente de lire les métadonnées, il ne les modifie jamais.',
      ],

      'f.images.title': 'Vue d’ensemble des images',
      'f.images.lead': 'Trouver une image en la voyant.',
      'f.images.body':
        'Une touche transforme les deux panneaux en grille de miniatures avec arborescence, sous-dossiers compris si vous le souhaitez. Un double-clic affiche une image en grand, fichiers RAW compris. Marquez, copiez, déplacez ou supprimez sur place – la même touche ramène les panneaux tels qu’ils étaient.',
      'f.images.alt': 'Vue d’ensemble : 18 images de deux dossiers en vignettes, l’arborescence à gauche',

      'f.download.title': 'Télécharger depuis des URL',
      'f.download.lead': 'Collez des adresses, choisissez un panneau, lancez le téléchargement.',
      'f.download.body':
        'yt-dlp (à installer séparément) récupère les fichiers dans une tâche avec progression, annulation et nouvel essai. Des préréglages couvrent la meilleure vidéo, le 1080p et le son seul ; pendant l’arrivée d’un fichier, la liste montre déjà son futur nom. Vous devez avoir le droit de télécharger ces contenus.',
      'f.download.alt':
        'Téléchargement depuis des URL : dossier cible, trois adresses dont une refusée, le préréglage de la meilleure vidéo et le modèle de nom',

      'f.mole.title': 'Nettoyer le Mac',
      'f.mole.lead': 'Voir ce qu’un nettoyage supprimerait – avant toute suppression.',
      'f.mole.body':
        'FnF affiche l’aperçu de Mole, l’outil de nettoyage open source, dans un tableau avec zone, chemin et taille. Protégez ce qui doit rester, puis confirmez encore une fois : Mole supprime définitivement et vide la corbeille. FnF n’utilise jamais sudo et ne demande jamais de mot de passe.',
      'f.mole.keysValue': 'Commandes, Nettoyer le Mac (Mole)…',
      'f.mole.alt':
        'Nettoyer le Mac : l’aperçu dans un tableau avec zone, chemin et taille, les plus gros éléments d’abord',

      'f.mcp.title': 'Agents IA (MCP)',
      'f.mcp.lead': 'Votre agent propose, vous décidez.',
      'f.mcp.body':
        'Un client comme Claude Desktop ou Claude Code peut voir les panneaux, chercher, mesurer et comparer – et proposer de copier, déplacer, renommer ou supprimer. La boîte de dialogue habituelle s’ouvre avec la liste complète, et rien ne se passe avant votre confirmation. Pour macOS et Linux, désactivé par défaut.',
      'f.mcp.alt':
        'Renommage multiple avec trois nouveaux noms proposés par Claude Code, en attente de confirmation',

      'server.title': 'Le même gestionnaire de fichiers sur votre NAS',
      'server.lead':
        'Files and Folders tourne aussi en conteneur Docker sur Unraid et d’autres serveurs. Il travaille directement sur les partages et s’utilise dans le navigateur : deux panneaux, les mêmes touches, les mêmes boîtes de dialogue.',
      'server.alt':
        'Files and Folders dans le navigateur : à gauche le partage Downloads avec deux films marqués, à droite le partage Movies',
      'server.unraid.title': 'Sur Unraid',
      'server.unraid.1': 'Récupérez le modèle, dans le terminal d’Unraid :',
      'server.unraid.2': [
        'Ouvrez l’onglet ',
        b('Docker'),
        ', cliquez sur ',
        b('Add Container'),
        ' et choisissez le modèle ',
        b('files-and-folders'),
        '.',
      ],
      'server.unraid.3': 'Saisissez un long mot de passe. C’est le seul champ à remplir.',
      'server.unraid.4': ['Cliquez sur ', b('Apply'), ', puis sur l’icône et ', b('WebUI'), '.'],
      'server.docker.title': 'Sur tout autre serveur',
      'server.docker.1': 'Lancer Docker :',
      'server.docker.body': [
        'Remplacez ',
        code('/path/to/shares'),
        ' par le dossier qui contient vos partages, puis ouvrez ',
        code('http://server:8090'),
        '. Le navigateur demande le mot de passe, le nom d’utilisateur est sans importance.',
      ],
      'server.safe.title': 'Prudent avec vos partages',
      'server.safe.1': [
        b('Dossiers verrouillés'),
        ' : le partage système avec les images Docker et VM est hors d’atteinte, et vous pouvez verrouiller d’autres dossiers.',
      ],
      'server.safe.2': [
        b('Les disques restent masqués'),
        '. Si vous les affichez, FnF refuse quand même toute copie entre un disque et un partage utilisateur – sur Unraid, cela peut détruire des fichiers.',
      ],
      'server.safe.3': [
        b('Une corbeille par partage'),
        ' : les fichiers supprimés vont dans ',
        code('.Recycle.Bin'),
        ', le dossier du plug-in Unraid « Recycle Bin ».',
      ],
      'server.safe.4': [
        b('Les tâches continuent'),
        ' quand vous fermez le navigateur, et chaque navigateur ouvert affiche les mêmes.',
      ],
      'server.safe.5': [
        b('Le bon propriétaire'),
        ' : les nouveaux fichiers appartiennent à ',
        code('nobody:users'),
        ' et restent modifiables par le réseau comme d’habitude.',
      ],
      'server.safe.6': [
        b('Pas de démarrage sans mot de passe'),
        '. Gardez le port dans votre réseau ; de l’extérieur, passez par un VPN ou un proxy avec HTTPS.',
      ],
      'server.not': [
        b('Uniquement dans l’application de bureau'),
        ' : ligne de commande et terminal, programmes externes, FTP et SFTP, téléchargement depuis des URL, ExifTool, Mole et agents IA. La version navigateur ne permet pas d’envoyer des fichiers depuis votre ordinateur et n’a pas d’affichage pour téléphone.',
      ],
      'server.new':
        'La version serveur est récente. Essayez-la d’abord avec un partage de test et gardez une sauvegarde.',
      'server.links': [
        link('guide', 'Guide pour Unraid (en anglais)'),
        ' ',
        link('serverSettings', 'Tous les réglages (en anglais)'),
      ],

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
        b('Une vue par onglet'),
        ' : liste complète, noms côte à côte ou miniatures ; vous choisissez les colonnes et leur ordre.',
      ],
      'more.18': [
        b('Sélection conditionnelle'),
        ' : films sans jaquette, fichiers RAW sans JPEG, ou ce qui manque ou est plus récent de l’autre côté.',
      ],
      'more.19': [
        b('Votre propre double-clic'),
        ' : une commande par motif de fichier, par exemple ',
        code('node %N'),
        ' pour ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Images du navigateur'),
        ' (macOS) : faites glisser une image d’une page web vers un panneau, elle y est enregistrée.',
      ],
      'more.21': [
        b('41 langues'),
        ', du français et de l’anglais au grec et à l’ukrainien, commutables pendant l’utilisation.',
      ],
      'more.22': [
        b('Mises à jour à la demande'),
        ' : FnF n’interroge GitHub sur une nouvelle version que si vous le voulez.',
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

      'colours.title': 'Bleu Norton, blanc papier ou vos propres couleurs',
      'colours.body':
        'Vingt-sept thèmes de couleurs sont inclus : les huit styles classiques des versions précédentes, des thèmes modernes clairs et sombres, le vert de Matrix, l’ambre, Solarized, le C64 et cinq thèmes Rainglow. Les thèmes peuvent être exportés et partagés.',
      'colours.altOverview':
        'La fenêtre principale dans les 27 thèmes de couleurs, en vignettes avec leurs noms',
      'colours.live.title': 'Modifier les couleurs en direct',
      'colours.live.lead': 'Pointez, modifiez, voyez aussitôt.',
      'colours.live.body':
        'Un petit éditeur s’ouvre à côté de l’application. Cliquez sur une zone pour savoir quelles couleurs la composent, puis modifiez-les avec les curseurs, des valeurs HEX ou la pipette. L’application suit chaque mouvement et le contraste est vérifié au passage. Les thèmes intégrés restent intacts, vous travaillez sur une copie.',
      'colours.live.alt':
        'L’éditeur de couleurs en direct à côté de la fenêtre principale en bleu Norton : le pointeur nomme les couleurs de la liste de fichiers',

      'platforms.title': 'macOS, Windows, Linux et Docker',
      'platforms.dockerNeeds': 'x64 ou ARM64, et un navigateur récent sur votre ordinateur',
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
        'La version 1.22.0 est sur la ',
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
        'Oui. Le même gestionnaire de fichiers existe en image Docker pour Unraid et d’autres serveurs et s’utilise dans le navigateur : ',
        link('serverSection', 'comment ça marche'),
        '.',
      ],
      'faq.q8': 'Ai-je besoin d’ExifTool, de yt-dlp ou de Mole ?',
      'faq.a8':
        'Non. Ce sont des programmes gratuits à part, utiles seulement pour les métadonnées, le téléchargement depuis des URL et le nettoyage du Mac. FnF signale s’il en manque un ; sur macOS, il peut installer ExifTool et Mole via Homebrew après un clic.',

      'footer.source': 'Code source sur GitHub',
      'footer.issues': 'Signaler un problème',
      'footer.license': 'Licence MIT',
      'footer.privacy': 'Confidentialité (en anglais)',
      'footer.imprint': 'Mentions légales (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander et Total Commander sont des marques de leurs propriétaires respectifs ; ce projet n’y est pas affilié.',
    },

    es: {
      'meta.title':
        'Files and Folders (FnF) – un gestor de archivos de doble panel para macOS, Windows, Linux y tu NAS',
      'meta.description':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux, en el espíritu de Norton Commander y Total Commander – y como contenedor de Docker para Unraid y otros servidores. Gratis y de código abierto (MIT).',
      'meta.ogDescription':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux – y como contenedor de Docker para Unraid. Gratis y de código abierto.',
      skip: 'Saltar a las funciones',
      'lang.label': 'Idioma',

      'hero.pitch':
        'Un gestor de archivos rápido de doble panel, pensado para el teclado, para macOS, Windows y Linux – y, como contenedor de Docker, para Unraid y otros servidores. En el espíritu de Norton Commander y Total Commander.',
      'hero.ctaReleases': 'Descargar para macOS, Windows, Linux',
      'hero.ctaServer': 'Docker para Unraid y NAS',
      'hero.note': [
        'Gratis y de código abierto (MIT). La versión 1.22.0 está disponible – ',
        link('releases', 'descárgala desde GitHub'),
        ' para macOS, Windows y Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders con el esquema clásico Norton: la carpeta del proyecto a la izquierda, fotos de vacaciones a la derecha con cuatro marcadas y la barra de teclas de función abajo',

      'demo.aria': 'Gestor de archivos para probar: dos paneles con archivos de ejemplo',
      'demo.hint': [
        'Te toca: ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' mueven, ',
        kbd('Space'),
        ' marca, ',
        kbd('F5'),
        ' copia, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' cambian de panel, ',
        kbd('Enter'),
        ' abre una carpeta.',
      ],
      'demo.again': 'Ver otra vez',
      'demo.stop': 'Parar',
      'rename.pattern': 'Patrón – escribe el tuyo',
      'rename.old': 'Nombre anterior',
      'rename.new': 'Nombre nuevo',
      'palette.field': 'Busca entre unos archivos de ejemplo – escribe tus palabras',
      'code.copy': 'Copiar',
      'code.copied': 'Copiado',
      'colours.pick': 'Elige un esquema para verlo en directo en el gestor.',
      'theme.toDark': 'Cambiar al tema oscuro',
      'theme.toLight': 'Cambiar al tema claro',
      'lightbox.close': 'Cerrar vista previa',

      'nav.ariaLabel': 'Secciones',
      'nav.features': 'Funciones',
      'nav.keys': 'Teclas',
      'nav.colours': 'Colores',
      'nav.platforms': 'Sistemas',
      'nav.faq': 'FAQ',

      'intro.title': 'Domina la gestión de archivos',
      'intro.body':
        'Llevo creando gestores de archivos para uso propio desde 2016 – primero uno que funcionaba en el navegador, ahora una aplicación de escritorio real. FnF coloca dos carpetas lado a lado, te permite hacerlo todo con el teclado y ejecuta las tareas lentas en segundo plano mientras sigues trabajando.',

      'news.title': 'Novedades',
      'news.shortcuts': 'Atajos en un teclado dibujado',
      'news.languages': '41 idiomas',
      'news.editor': 'Editor de texto integrado',
      'news.server': 'Versión Docker para Unraid y NAS',
      'news.colours': 'Editar colores en vivo',
      'news.metadata': 'Nombres a partir de metadatos',
      'news.mole': 'Limpiar el Mac con Mole',
      'news.terminal': 'Terminal bajo los paneles',

      'get.source': 'Código fuente',
      'get.notes': 'Todas las versiones',

      'ch.around': 'Moverse rápido',
      'ch.copy': 'Copiar y mover sin preocupaciones',
      'ch.find': 'Encontrar y ordenar',
      'ch.change': 'Mirar dentro y cambiar',
      'ch.connect': 'Servidores, web y línea de comandos',

      'f.panels.title': 'Dos paneles, pestañas en todas partes',
      'f.panels.lead': 'Origen a la izquierda, destino a la derecha – la forma más rápida de mover archivos.',
      'f.panels.body':
        'Cada lado tiene una ruta clicable, favoritos y tantas pestañas como quieras. Arrastra pestañas para reordenarlas o pasarlas al otro lado, intercambia los paneles o haz que el destino muestre la misma carpeta que el origen. El menú de carpetas reúne unidades con su espacio libre, servidores, favoritos y carpetas recientes. Pestañas, cursor, marcas y orden sobreviven al reinicio – cada pestaña recuerda incluso sus últimas 50 carpetas.',
      'f.panels.alt':
        'Dos paneles con pestañas; el menú de carpetas del panel derecho muestra Inicio, tres unidades con espacio libre, servidores, favoritos y carpetas recientes',

      'f.keyboard.body':
        'La paleta de comandos encuentra cualquier acción y muestra su tecla, así aprendes los atajos sobre la marcha. Las teclas clásicas están donde esperas: F3 ver, F5 copiar, F6 mover, F7 nueva carpeta, F8 eliminar.',

      'f.palette.title': 'Encuentra cualquier cosa desde la paleta de comandos',
      'f.palette.lead':
        'Escribe invoice 2025 – archivos de todas tus carpetas, acciones y carpetas en una sola lista.',
      'f.palette.body':
        'Un índice de nombres creado en segundo plano (solo nombres, tamaños y fechas, solo en memoria) responde en pocos milisegundos; tus pestañas y carpetas recientes se buscan directamente. Filtra con ext:pdf, in:Projects, size>10m o modified:2025. Sobre un resultado funcionan las teclas habituales: Enter abre, F3 previsualiza, F5 y F6 copian o mueven al otro lado, Tab muestra más opciones – ir a su ubicación, buscar archivos similares, analizar la carpeta.',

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

      'f.metadata.title': 'Nombres a partir de metadatos',
      'f.metadata.lead': 'Fotos por el día en que se tomaron, música por artista y título.',
      'f.metadata.body': [
        'Con ExifTool (un programa gratuito aparte), patrones como ',
        code('[=@taken]'),
        ' o ',
        code('[=Artist] - [=Title]'),
        ' toman valores del interior de los archivos. Esos mismos valores agrupan archivos en carpetas, los encuentran y llenan una tabla. FnF solo lee los metadatos, nunca los cambia.',
      ],

      'f.images.title': 'Vista general de imágenes',
      'f.images.lead': 'Encontrar una imagen viéndola.',
      'f.images.body':
        'Una tecla convierte los dos paneles en una cuadrícula de miniaturas con árbol de carpetas, si quieres con todas las subcarpetas. Un doble clic muestra la imagen en grande, también archivos RAW de la cámara. Marca, copia, mueve o elimina ahí mismo – la misma tecla devuelve los paneles tal como estaban.',
      'f.images.alt':
        'Vista general: 18 imágenes de dos carpetas en mosaico, a la izquierda el árbol de carpetas',

      'f.download.title': 'Descargar desde URL',
      'f.download.lead': 'Pega direcciones, elige un panel y pulsa Descargar.',
      'f.download.body':
        'yt-dlp (se instala aparte) baja los archivos como tarea con progreso, cancelación y reintento. Hay ajustes para el mejor vídeo, 1080p y solo audio; mientras llega un archivo, la lista ya muestra su nombre final. Necesitas tener derecho a descargar el contenido.',
      'f.download.alt':
        'Descargar desde URL: carpeta de destino, tres direcciones de las que una se rechaza, el ajuste de mejor vídeo y la plantilla del nombre',

      'f.mole.title': 'Limpiar el Mac',
      'f.mole.lead': 'Ver qué eliminaría una limpieza – antes de eliminar nada.',
      'f.mole.body':
        'FnF muestra la vista previa de Mole, el limpiador de código abierto, en una tabla con área, ruta y tamaño. Protege lo que deba quedarse y confirma una vez más: Mole elimina definitivamente y vacía la papelera. FnF nunca usa sudo ni pide una contraseña.',
      'f.mole.keysValue': 'Comandos, Limpiar el Mac (Mole)…',
      'f.mole.alt':
        'Limpiar el Mac: la vista previa en una tabla con área, ruta y tamaño, primero lo más grande',

      'f.mcp.title': 'Agentes de IA (MCP)',
      'f.mcp.lead': 'Tu agente propone, tú decides.',
      'f.mcp.body':
        'Un cliente como Claude Desktop o Claude Code puede ver los paneles, buscar, medir y comparar – y proponer copiar, mover, renombrar o eliminar. Se abre el diálogo normal con la lista completa y no ocurre nada hasta que lo confirmas. Para macOS y Linux, desactivado por defecto.',
      'f.mcp.alt':
        'Renombrado múltiple con tres nombres nuevos propuestos por Claude Code, a la espera de confirmación',

      'server.title': 'El mismo gestor de archivos en tu NAS',
      'server.lead':
        'Files and Folders también funciona como contenedor de Docker en Unraid y otros servidores. Trabaja directamente sobre los recursos compartidos y se usa en el navegador: dos paneles, las mismas teclas, los mismos diálogos.',
      'server.alt':
        'Files and Folders en el navegador: a la izquierda el recurso Downloads con dos películas marcadas, a la derecha el recurso Movies',
      'server.unraid.title': 'En Unraid',
      'server.unraid.1': 'Trae la plantilla, en el terminal de Unraid:',
      'server.unraid.2': [
        'Abre la pestaña ',
        b('Docker'),
        ', haz clic en ',
        b('Add Container'),
        ' y elige la plantilla ',
        b('files-and-folders'),
        '.',
      ],
      'server.unraid.3': 'Escribe una contraseña larga. Es el único campo que tienes que rellenar.',
      'server.unraid.4': ['Haz clic en ', b('Apply'), ', luego en el icono y en ', b('WebUI'), '.'],
      'server.docker.title': 'En cualquier otro servidor',
      'server.docker.1': 'Ejecutar Docker:',
      'server.docker.body': [
        'Cambia ',
        code('/path/to/shares'),
        ' por la carpeta que contiene tus recursos compartidos y abre ',
        code('http://server:8090'),
        '. El navegador pide la contraseña; el nombre de usuario da igual.',
      ],
      'server.safe.title': 'Cuidadoso con tus datos compartidos',
      'server.safe.1': [
        b('Carpetas bloqueadas'),
        ': el recurso del sistema con las imágenes de Docker y de máquinas virtuales queda fuera de alcance, y puedes bloquear más carpetas.',
      ],
      'server.safe.2': [
        b('Los discos quedan ocultos'),
        '. Si los muestras, FnF se niega igualmente a copiar entre un disco y un recurso de usuario: en Unraid eso puede destruir archivos.',
      ],
      'server.safe.3': [
        b('Una papelera en cada recurso'),
        ': lo eliminado va a ',
        code('.Recycle.Bin'),
        ', la carpeta del plug-in «Recycle Bin» de Unraid.',
      ],
      'server.safe.4': [
        b('Las tareas continúan'),
        ' cuando cierras el navegador, y todos los navegadores abiertos muestran las mismas.',
      ],
      'server.safe.5': [
        b('El propietario correcto'),
        ': los archivos nuevos pertenecen a ',
        code('nobody:users'),
        ' y se pueden cambiar por la red como siempre.',
      ],
      'server.safe.6': [
        b('No arranca sin contraseña'),
        '. Deja el puerto dentro de tu red; desde fuera usa una VPN o un proxy con HTTPS.',
      ],
      'server.not': [
        b('Solo en la aplicación de escritorio'),
        ': línea de comandos y terminal, programas externos, FTP y SFTP, descargas desde URL, ExifTool, Mole y agentes de IA. La versión del navegador no puede subir archivos desde tu ordenador ni tiene una vista para móviles.',
      ],
      'server.new':
        'La versión para servidores es nueva. Pruébala primero con un recurso de prueba y ten una copia de seguridad.',
      'server.links': [
        link('guide', 'Guía para Unraid (en inglés)'),
        ' ',
        link('serverSettings', 'Todos los ajustes (en inglés)'),
      ],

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
        b('Vistas por pestaña'),
        ': lista completa, nombres lado a lado o miniaturas; tú eliges las columnas y su orden.',
      ],
      'more.18': [
        b('Selección condicional'),
        ': películas sin carátula, archivos RAW sin JPEG o lo que falta o es más nuevo al otro lado.',
      ],
      'more.19': [
        b('Tu propio doble clic'),
        ': un comando por patrón de archivo, por ejemplo ',
        code('node %N'),
        ' para ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Imágenes del navegador'),
        ' (macOS): arrastra una desde una página web a un panel y se guarda ahí.',
      ],
      'more.21': [
        b('41 idiomas'),
        ', del español y el inglés al griego y el ucraniano, que se cambian con la aplicación en marcha.',
      ],
      'more.22': [
        b('Actualizaciones a petición'),
        ': FnF solo pregunta a GitHub por una versión nueva cuando tú quieres.',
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

      'colours.title': 'Azul Norton, blanco papel o tu propio tema',
      'colours.body':
        'La aplicación incluye veintisiete esquemas de color: los ocho diseños clásicos de versiones anteriores, otros modernos claros y oscuros, el verde de Matrix, el ámbar, Solarized, el C64 y cinco temas Rainglow. Los esquemas se pueden exportar y compartir.',
      'colours.altOverview': 'La ventana principal en los 27 esquemas de color, en mosaico con sus nombres',
      'colours.live.title': 'Editar colores en vivo',
      'colours.live.lead': 'Señala, cambia y velo al instante.',
      'colours.live.body':
        'Un pequeño editor se abre junto a la aplicación. Haz clic en cualquier zona para saber qué colores la pintan y cámbialos con reguladores, valores HEX o el cuentagotas. La aplicación sigue cada movimiento y el contraste se comprueba sobre la marcha. Los esquemas incluidos quedan como están, trabajas sobre una copia.',
      'colours.live.alt':
        'El editor de colores en vivo junto a la ventana principal en azul Norton: el puntero nombra los colores de la lista de archivos',

      'platforms.title': 'macOS, Windows, Linux y Docker',
      'platforms.dockerNeeds': 'x64 o ARM64, y un navegador actual en tu ordenador',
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
        'La versión 1.22.0 está en la ',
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
        'Sí. El mismo gestor de archivos existe como imagen de Docker para Unraid y otros servidores y se usa en el navegador: ',
        link('serverSection', 'así funciona'),
        '.',
      ],
      'faq.q8': '¿Necesito ExifTool, yt-dlp o Mole?',
      'faq.a8':
        'No. Son programas gratuitos aparte y solo hacen falta para los metadatos, las descargas desde URL y la limpieza del Mac. FnF avisa si falta alguno; en macOS puede instalar ExifTool y Mole con Homebrew tras un clic.',

      'footer.source': 'Código en GitHub',
      'footer.issues': 'Informar de un problema',
      'footer.license': 'Licencia MIT',
      'footer.privacy': 'Privacidad (en inglés)',
      'footer.imprint': 'Aviso legal (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander y Total Commander son marcas de sus respectivos propietarios; este proyecto no está afiliado a ellos.',
    },

    pl: {
      'meta.title':
        'Files and Folders (FnF) – dwupanelowy menedżer plików dla macOS, Windows, Linux i Twojego NAS-a',
      'meta.description':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux w duchu Norton Commandera i Total Commandera – oraz jako kontener Dockera dla Unraid i innych serwerów. Darmowy i open source (MIT).',
      'meta.ogDescription':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux – oraz jako kontener Dockera dla Unraid. Darmowy i open source.',
      skip: 'Przejdź do funkcji',
      'lang.label': 'Język',

      'hero.pitch':
        'Szybki, klawiaturowy dwupanelowy menedżer plików dla macOS, Windows i Linux – a jako kontener Dockera także dla Unraid i innych serwerów. W duchu Norton Commandera i Total Commandera.',
      'hero.ctaReleases': 'Pobierz dla macOS, Windows, Linux',
      'hero.ctaServer': 'Docker dla Unraid i NAS',
      'hero.note': [
        'Darmowy i open source (MIT). Wersja 1.22.0 jest dostępna – ',
        link('releases', 'pobierz ją z GitHuba'),
        ' dla macOS, Windows i Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders w klasycznym schemacie kolorów Norton: po lewej folder projektu, po prawej zdjęcia z wakacji z czterema zaznaczonymi, na dole pasek klawiszy funkcyjnych',

      'demo.aria': 'Menedżer plików do wypróbowania: dwa panele z przykładowymi plikami',
      'demo.hint': [
        'Twoja kolej: ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' poruszają, ',
        kbd('Space'),
        ' zaznacza, ',
        kbd('F5'),
        ' kopiuje, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' zmieniają panel, ',
        kbd('Enter'),
        ' otwiera folder.',
      ],
      'demo.again': 'Pokaż jeszcze raz',
      'demo.stop': 'Zatrzymaj',
      'rename.pattern': 'Wzorzec – wpisz własny',
      'rename.old': 'Stara nazwa',
      'rename.new': 'Nowa nazwa',
      'palette.field': 'Przeszukaj kilka przykładowych plików – wpisz własne słowa',
      'code.copy': 'Kopiuj',
      'code.copied': 'Skopiowano',
      'colours.pick': 'Wybierz schemat, aby zobaczyć go na żywo w menedżerze.',
      'theme.toDark': 'Przełącz na ciemny motyw',
      'theme.toLight': 'Przełącz na jasny motyw',
      'lightbox.close': 'Zamknij podgląd',

      'nav.ariaLabel': 'Sekcje',
      'nav.features': 'Funkcje',
      'nav.keys': 'Klawisze',
      'nav.colours': 'Kolory',
      'nav.platforms': 'Systemy',
      'nav.faq': 'FAQ',

      'intro.title': 'Zostań mistrzem zarządzania plikami',
      'intro.body':
        'Buduję menedżery plików dla siebie od 2016 roku – najpierw w przeglądarce, dziś jako prawdziwą aplikację desktopową. FnF stawia dwa foldery obok siebie, pozwala zrobić wszystko z klawiatury i wykonuje wolniejsze zadania w tle, podczas gdy pracujesz dalej.',

      'news.title': 'Nowości',
      'news.shortcuts': 'Skróty na rysowanej klawiaturze',
      'news.languages': '41 języków',
      'news.editor': 'Wbudowany edytor tekstu',
      'news.server': 'Wersja Docker dla Unraid i NAS',
      'news.colours': 'Edycja kolorów na żywo',
      'news.metadata': 'Nazwy plików z metadanych',
      'news.mole': 'Czyszczenie Maca z Mole',
      'news.terminal': 'Terminal pod panelami',

      'get.source': 'Kod źródłowy',
      'get.notes': 'Wszystkie wersje',

      'ch.around': 'Szybko do celu',
      'ch.copy': 'Kopiowanie i przenoszenie bez obaw',
      'ch.find': 'Znajdź i uporządkuj',
      'ch.change': 'Zajrzyj do środka i zmieniaj',
      'ch.connect': 'Serwery, sieć i wiersz poleceń',

      'f.panels.title': 'Dwa panele, karty wszędzie',
      'f.panels.lead': 'Źródło po lewej, cel po prawej – najszybszy sposób na porządkowanie plików.',
      'f.panels.body':
        'Każda strona ma klikalną ścieżkę, ulubione i dowolną liczbę kart. Przeciągaj karty, aby zmienić ich kolejność lub przenieść na drugą stronę, zamieniaj panele miejscami albo otwórz po drugiej stronie ten sam folder. Menu folderów łączy dyski z wolnym miejscem, serwery, ulubione i ostatnie katalogi. Karty, kursor, zaznaczenia i sortowanie przetrwają restart – każda karta pamięta nawet 50 ostatnich folderów.',
      'f.panels.alt':
        'Dwa panele z kartami; menu folderów prawego panelu pokazuje Katalog domowy, trzy dyski z wolnym miejscem, serwery, ulubione i ostatnie foldery',

      'f.keyboard.body':
        'Paleta poleceń znajduje dowolną akcję i pokazuje jej skrót, więc uczysz się klawiszy przy okazji. Klasyczne klawisze są tam, gdzie ich oczekujesz: F3 podgląd, F5 kopiowanie, F6 przenoszenie, F7 nowy folder, F8 usuwanie.',

      'f.palette.title': 'Znajdź wszystko z palety poleceń',
      'f.palette.lead':
        'Wpisz invoice 2025 – pliki ze wszystkich folderów, akcje i katalogi na jednej liście.',
      'f.palette.body':
        'Indeks nazw budowany w tle (tylko nazwy, rozmiary i daty, wyłącznie w pamięci) odpowiada w kilka milisekund, a otwarte karty i ostatnie foldery są przeszukiwane bezpośrednio. Zawężaj wyniki przez ext:pdf, in:Projects, size>10m lub modified:2025. Na trafieniu działają znane klawisze: Enter otwiera, F3 pokazuje podgląd, F5 i F6 kopiują lub przenoszą na drugą stronę, Tab daje więcej – przejdź do lokalizacji, znajdź podobne pliki, przeanalizuj folder.',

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

      'f.metadata.title': 'Nazwy plików z metadanych',
      'f.metadata.lead': 'Zdjęcia według dnia wykonania, muzyka według wykonawcy i tytułu.',
      'f.metadata.body': [
        'Z ExifTool (osobnym, darmowym programem) wzorce takie jak ',
        code('[=@taken]'),
        ' lub ',
        code('[=Artist] - [=Title]'),
        ' pobierają wartości z wnętrza plików. Te same wartości grupują pliki w foldery, pomagają je znaleźć i wypełniają tabelę. FnF tylko odczytuje metadane, nigdy ich nie zmienia.',
      ],

      'f.images.title': 'Przegląd obrazów',
      'f.images.lead': 'Znajdź obraz, po prostu na niego patrząc.',
      'f.images.body':
        'Jeden klawisz zamienia oba panele w siatkę miniatur z drzewem folderów, na życzenie ze wszystkimi podfolderami. Podwójne kliknięcie pokazuje obraz w dużym rozmiarze, także pliki RAW z aparatu. Zaznaczaj, kopiuj, przenoś i usuwaj na miejscu – ten sam klawisz przywraca panele w poprzednim stanie.',
      'f.images.alt': 'Przegląd obrazów: 18 obrazów z dwóch folderów jako kafelki, po lewej drzewo folderów',

      'f.download.title': 'Pobieranie z adresów URL',
      'f.download.lead': 'Wklej adresy, wybierz panel, naciśnij Pobierz.',
      'f.download.body':
        'yt-dlp (instalowany osobno) pobiera pliki jako zadanie z postępem, anulowaniem i ponawianiem. Gotowe ustawienia obejmują najlepsze wideo, 1080p i sam dźwięk, a w trakcie pobierania lista pokazuje już przyszłą nazwę pliku. Musisz mieć prawo do pobrania treści.',
      'f.download.alt':
        'Pobieranie z adresów URL: folder docelowy, trzy adresy, z których jeden jest odrzucony, ustawienie najlepszego wideo i szablon nazwy',

      'f.mole.title': 'Czyszczenie Maca',
      'f.mole.lead': 'Zobacz, co usunęłoby czyszczenie – zanim cokolwiek zniknie.',
      'f.mole.body':
        'FnF pokazuje podgląd z Mole, narzędzia open source, jako tabelę z obszarem, ścieżką i rozmiarem. Chroń to, co ma zostać, i potwierdź jeszcze raz: Mole usuwa trwale i opróżnia Kosz. FnF nigdy nie używa sudo i nigdy nie pyta o hasło.',
      'f.mole.keysValue': 'Polecenia, Wyczyść Maca (Mole)…',
      'f.mole.alt':
        'Czyszczenie Maca: podgląd jako tabela z obszarem, ścieżką i rozmiarem, największe pozycje na górze',

      'f.mcp.title': 'Agenci AI (MCP)',
      'f.mcp.lead': 'Twój agent proponuje, Ty decydujesz.',
      'f.mcp.body':
        'Klient taki jak Claude Desktop lub Claude Code może widzieć panele, szukać, mierzyć i porównywać – oraz proponować kopiowanie, przenoszenie, zmianę nazw lub usuwanie. Otwiera się zwykłe okno z pełną listą i nic się nie dzieje, dopóki nie potwierdzisz. Dla macOS i Linux, domyślnie wyłączone.',
      'f.mcp.alt':
        'Zmiana wielu nazw z trzema nowymi nazwami zaproponowanymi przez Claude Code, czeka na potwierdzenie',

      'server.title': 'Ten sam menedżer plików na Twoim NAS-ie',
      'server.lead':
        'Files and Folders działa też jako kontener Dockera na Unraid i innych serwerach. Pracuje bezpośrednio na udziałach, a obsługujesz go w przeglądarce: dwa panele, te same klawisze, te same okna dialogowe.',
      'server.alt':
        'Files and Folders w przeglądarce: po lewej udział Downloads z dwoma zaznaczonymi filmami, po prawej udział Movies',
      'server.unraid.title': 'Na Unraid',
      'server.unraid.1': 'Pobierz szablon w terminalu Unraid:',
      'server.unraid.2': [
        'Otwórz kartę ',
        b('Docker'),
        ', kliknij ',
        b('Add Container'),
        ' i wybierz szablon ',
        b('files-and-folders'),
        '.',
      ],
      'server.unraid.3': 'Wpisz długie hasło. To jedyne pole, które musisz wypełnić.',
      'server.unraid.4': ['Kliknij ', b('Apply'), ', potem ikonę i ', b('WebUI'), '.'],
      'server.docker.title': 'Na każdym innym serwerze',
      'server.docker.1': 'Uruchom Dockera:',
      'server.docker.body': [
        'Zastąp ',
        code('/path/to/shares'),
        ' folderem ze swoimi udziałami i otwórz ',
        code('http://server:8090'),
        '. Przeglądarka zapyta o hasło, nazwa użytkownika jest dowolna.',
      ],
      'server.safe.title': 'Ostrożny wobec Twoich udziałów',
      'server.safe.1': [
        b('Zablokowane foldery'),
        ': udział systemowy z obrazami Dockera i maszyn wirtualnych jest niedostępny, a kolejne foldery możesz zablokować samodzielnie.',
      ],
      'server.safe.2': [
        b('Dyski pozostają ukryte'),
        '. Jeśli je pokażesz, FnF i tak odmówi kopiowania między dyskiem a udziałem użytkownika – na Unraid może to zniszczyć pliki.',
      ],
      'server.safe.3': [
        b('Kosz w każdym udziale'),
        ': usunięte pliki trafiają do ',
        code('.Recycle.Bin'),
        ', folderu wtyczki Unraid „Recycle Bin”.',
      ],
      'server.safe.4': [
        b('Zadania trwają dalej'),
        ', gdy zamkniesz przeglądarkę, a każda otwarta przeglądarka pokazuje te same.',
      ],
      'server.safe.5': [
        b('Właściwy właściciel'),
        ': nowe pliki należą do ',
        code('nobody:users'),
        ' i można je jak zwykle zmieniać przez sieć.',
      ],
      'server.safe.6': [
        b('Bez hasła nie wystartuje'),
        '. Zostaw port we własnej sieci; z zewnątrz użyj VPN lub proxy z HTTPS.',
      ],
      'server.not': [
        b('Tylko w aplikacji desktopowej'),
        ': wiersz poleceń i terminal, programy zewnętrzne, FTP i SFTP, pobieranie z adresów URL, ExifTool, Mole i agenci AI. Wersja w przeglądarce nie pozwala przesyłać plików z Twojego komputera i nie ma widoku dla telefonów.',
      ],
      'server.new':
        'Wersja serwerowa jest nowa. Wypróbuj ją najpierw na udziale testowym i miej kopię zapasową.',
      'server.links': [
        link('guide', 'Przewodnik dla Unraid (po angielsku)'),
        ' ',
        link('serverSettings', 'Wszystkie ustawienia (po angielsku)'),
      ],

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
        b('Widok osobno dla karty'),
        ': pełna lista, nazwy obok siebie lub miniatury; kolumny i ich kolejność wybierasz sam.',
      ],
      'more.18': [
        b('Zaznaczanie warunkowe'),
        ': filmy bez okładki, pliki RAW bez JPEG albo to, czego brakuje lub co jest nowsze po drugiej stronie.',
      ],
      'more.19': [
        b('Własne podwójne kliknięcie'),
        ': polecenie dla wzorca plików, na przykład ',
        code('node %N'),
        ' dla ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Obrazy z przeglądarki'),
        ' (macOS): przeciągnij obraz ze strony internetowej do panelu, a zostanie tam zapisany.',
      ],
      'more.21': [
        b('41 języków'),
        ', od polskiego i angielskiego po grecki i ukraiński, przełączanych w trakcie działania aplikacji.',
      ],
      'more.22': [
        b('Aktualizacje na życzenie'),
        ': FnF pyta GitHuba o nową wersję tylko wtedy, gdy tego chcesz.',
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

      'colours.title': 'Niebieski Norton, biały papier albo Twój własny',
      'colours.body':
        'Aplikacja zawiera dwadzieścia siedem schematów kolorów: osiem klasycznych z wcześniejszych wersji, nowoczesne jasne i ciemne, zieleń Matriksa, bursztyn, Solarized, C64 i pięć motywów Rainglow. Schematy można eksportować i udostępniać.',
      'colours.altOverview': 'Główne okno we wszystkich 27 schematach kolorów, jako kafelki z nazwami',
      'colours.live.title': 'Edycja kolorów na żywo',
      'colours.live.lead': 'Wskaż, zmień i od razu zobacz.',
      'colours.live.body':
        'Mały edytor otwiera się obok aplikacji. Kliknij dowolny obszar, aby poznać jego kolory, i zmieniaj je suwakami, wartościami HEX lub pipetą. Aplikacja podąża za każdym ruchem, a kontrast jest sprawdzany na bieżąco. Wbudowane schematy pozostają bez zmian, pracujesz na kopii.',
      'colours.live.alt':
        'Edytor kolorów na żywo obok głównego okna w błękicie Nortona: wskaźnik podaje kolory listy plików',

      'platforms.title': 'macOS, Windows, Linux i Docker',
      'platforms.dockerNeeds': 'x64 lub ARM64 oraz aktualna przeglądarka na Twoim komputerze',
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
        'Wersja 1.22.0 jest na ',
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
        'Tak. Ten sam menedżer plików jest dostępny jako obraz Dockera dla Unraid i innych serwerów, a obsługuje się go w przeglądarce: ',
        link('serverSection', 'jak to działa'),
        '.',
      ],
      'faq.q8': 'Czy potrzebuję ExifTool, yt-dlp lub Mole?',
      'faq.a8':
        'Nie. To osobne, darmowe programy, potrzebne tylko do metadanych, pobierania z adresów URL i czyszczenia Maca. FnF informuje, gdy któregoś brakuje; w macOS może po kliknięciu zainstalować ExifTool i Mole przez Homebrew.',

      'footer.source': 'Kod na GitHubie',
      'footer.issues': 'Zgłoś problem',
      'footer.license': 'Licencja MIT',
      'footer.privacy': 'Prywatność (po angielsku)',
      'footer.imprint': 'Nota prawna (krocon.de)',
      'footer.copyright':
        '© Marc Kronberg. Norton Commander i Total Commander są znakami towarowymi ich właścicieli; ten projekt nie jest z nimi powiązany.',
    },

    ru: {
      'meta.title':
        'Files and Folders (FnF) – двухпанельный файловый менеджер для macOS, Windows, Linux и вашего NAS',
      'meta.description':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux в духе Norton Commander и Total Commander – а также контейнер Docker для Unraid и других серверов. Бесплатно и с открытым исходным кодом (MIT).',
      'meta.ogDescription':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux – а также контейнер Docker для Unraid. Бесплатно и с открытым исходным кодом.',
      skip: 'Перейти к возможностям',
      'lang.label': 'Язык',

      'hero.pitch':
        'Быстрый двухпанельный файловый менеджер с управлением с клавиатуры для macOS, Windows и Linux – а в виде контейнера Docker и для Unraid и других серверов. В духе Norton Commander и Total Commander.',
      'hero.ctaReleases': 'Скачать для macOS, Windows, Linux',
      'hero.ctaServer': 'Docker для Unraid и NAS',
      'hero.note': [
        'Бесплатно и с открытым исходным кодом (MIT). Доступна версия 1.22.0 – ',
        link('releases', 'скачайте её на GitHub'),
        ' для macOS, Windows и Linux.',
      ],
      'hero.imgAlt':
        'Files and Folders в классической цветовой схеме Norton: слева папка проекта, справа фотографии из отпуска с четырьмя отмеченными файлами, внизу панель функциональных клавиш',

      'demo.aria': 'Файловый менеджер на пробу: две панели с примерами файлов',
      'demo.hint': [
        'Ваш ход: ',
        kbd('↑'),
        ' ',
        kbd('↓'),
        ' перемещают, ',
        kbd('Space'),
        ' отмечает, ',
        kbd('F5'),
        ' копирует, ',
        kbd('←'),
        ' ',
        kbd('→'),
        ' меняют панель, ',
        kbd('Enter'),
        ' открывает папку.',
      ],
      'demo.again': 'Показать ещё раз',
      'demo.stop': 'Остановить',
      'rename.pattern': 'Шаблон – введите свой',
      'rename.old': 'Старое имя',
      'rename.new': 'Новое имя',
      'palette.field': 'Поищите среди нескольких примеров – введите свои слова',
      'code.copy': 'Копировать',
      'code.copied': 'Скопировано',
      'colours.pick': 'Выберите схему для предпросмотра прямо в файловом менеджере.',
      'theme.toDark': 'Переключить на тёмную тему',
      'theme.toLight': 'Переключить на светлую тему',
      'lightbox.close': 'Закрыть просмотр',

      'nav.ariaLabel': 'Разделы',
      'nav.features': 'Функции',
      'nav.keys': 'Клавиши',
      'nav.colours': 'Цвета',
      'nav.platforms': 'Системы',
      'nav.faq': 'FAQ',

      'intro.title': 'Станьте мастером управления файлами',
      'intro.body':
        'Я делаю файловые менеджеры для себя с 2016 года – сначала версию в браузере, теперь полноценное настольное приложение. FnF ставит две папки рядом, позволяет выполнять всё с клавиатуры и переносит долгие операции в фон, пока вы продолжаете работу.',

      'news.title': 'Новое',
      'news.shortcuts': 'Сочетания на нарисованной клавиатуре',
      'news.languages': '41 язык',
      'news.editor': 'Встроенный текстовый редактор',
      'news.server': 'Версия Docker для Unraid и NAS',
      'news.colours': 'Правка цветов вживую',
      'news.metadata': 'Имена файлов из метаданных',
      'news.mole': 'Очистка Mac с помощью Mole',
      'news.terminal': 'Терминал под панелями',

      'get.source': 'Исходный код',
      'get.notes': 'Все версии',

      'ch.around': 'Быстро к цели',
      'ch.copy': 'Копировать и перемещать без тревог',
      'ch.find': 'Найти и навести порядок',
      'ch.change': 'Заглянуть внутрь и изменить',
      'ch.connect': 'Серверы, веб и командная строка',

      'f.panels.title': 'Две панели и вкладки везде',
      'f.panels.lead': 'Источник слева, цель справа – самый быстрый способ перемещать файлы.',
      'f.panels.body':
        'На каждой стороне есть кликабельный путь, избранное и сколько угодно вкладок. Перетаскивайте вкладки, чтобы менять порядок или переносить на другую сторону, меняйте панели местами или открывайте в целевой ту же папку. Меню папок объединяет диски со свободным местом, серверы, избранное и недавние папки. Вкладки, курсор, отметки и сортировка переживают перезапуск – каждая вкладка помнит до 50 последних папок.',
      'f.panels.alt':
        'Две панели с вкладками; меню папок правой панели показывает Домашнюю папку, три диска со свободным местом, серверы, избранное и недавние папки',

      'f.keyboard.body':
        'Палитра команд находит любое действие и сразу показывает его клавишу, так что горячие клавиши запоминаются сами. Классические клавиши на привычных местах: F3 просмотр, F5 копирование, F6 перемещение, F7 новая папка, F8 удаление.',

      'f.palette.title': 'Находите всё из палитры команд',
      'f.palette.lead':
        'Введите invoice 2025 – файлы из всех папок, действия и каталоги в одном списке.',
      'f.palette.body':
        'Индекс имён, собираемый в фоне (только имена, размеры и даты, только в памяти), отвечает за считанные миллисекунды, а открытые вкладки и недавние папки ищутся напрямую. Уточняйте поиск через ext:pdf, in:Projects, size>10m или modified:2025. На найденном работают привычные клавиши: Enter открывает, F3 показывает предпросмотр, F5 и F6 копируют или перемещают на другую сторону, Tab открывает больше действий – перейти к папке, найти похожие файлы, проанализировать каталог.',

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

      'f.metadata.title': 'Имена файлов из метаданных',
      'f.metadata.lead': 'Фото по дню съёмки, музыка по исполнителю и названию.',
      'f.metadata.body': [
        'С ExifTool (отдельной бесплатной программой) шаблоны вроде ',
        code('[=@taken]'),
        ' или ',
        code('[=Artist] - [=Title]'),
        ' берут значения из самих файлов. По этим же значениям файлы группируются в папки, находятся поиском и выводятся таблицей. FnF только читает метаданные и никогда их не меняет.',
      ],

      'f.images.title': 'Обзор изображений',
      'f.images.lead': 'Найти картинку, просто увидев её.',
      'f.images.body':
        'Одна клавиша превращает обе панели в сетку миниатюр с деревом папок, при желании со всеми вложенными папками. Двойной щелчок показывает изображение крупно, в том числе RAW-файлы с камеры. Отмечайте, копируйте, перемещайте и удаляйте прямо там – та же клавиша вернёт панели в прежнем виде.',
      'f.images.alt': 'Обзор изображений: 18 картинок из двух папок плитками, слева дерево папок',

      'f.download.title': 'Загрузка по URL',
      'f.download.lead': 'Вставьте адреса, выберите панель и нажмите «Скачать».',
      'f.download.body':
        'yt-dlp (устанавливается отдельно) загружает файлы как задачу – с ходом выполнения, отменой и повтором. Есть наборы для лучшего видео, 1080p и только звука, а пока файл загружается, в списке уже видно его будущее имя. Вам нужно право на скачивание этих материалов.',
      'f.download.alt':
        'Загрузка по URL: папка назначения, три адреса, один из которых отклонён, набор для лучшего видео и шаблон имени файла',

      'f.mole.title': 'Очистка Mac',
      'f.mole.lead': 'Увидеть, что удалит очистка, – прежде чем что-либо будет удалено.',
      'f.mole.body':
        'FnF показывает предпросмотр Mole, программы очистки с открытым кодом, в виде таблицы с областью, путём и размером. Защитите то, что должно остаться, и подтвердите ещё раз: Mole удаляет безвозвратно и очищает Корзину. FnF никогда не использует sudo и не спрашивает пароль.',
      'f.mole.keysValue': 'Команды, Очистить Mac (Mole)…',
      'f.mole.alt':
        'Очистка Mac: предпросмотр в виде таблицы с областью, путём и размером, сначала самое большое',

      'f.mcp.title': 'ИИ-агенты (MCP)',
      'f.mcp.lead': 'Агент предлагает, вы решаете.',
      'f.mcp.body':
        'Клиент вроде Claude Desktop или Claude Code может видеть панели, искать, измерять и сравнивать – и предлагать скопировать, переместить, переименовать или удалить. Открывается обычный диалог с полным списком, и ничего не происходит, пока вы не подтвердите. Для macOS и Linux, по умолчанию выключено.',
      'f.mcp.alt':
        'Групповое переименование с тремя новыми именами, предложенными Claude Code, ждёт подтверждения',

      'server.title': 'Тот же файловый менеджер на вашем NAS',
      'server.lead':
        'Files and Folders работает и как контейнер Docker на Unraid и других серверах. Он обращается к общим папкам напрямую, а управляете вы им в браузере: две панели, те же клавиши, те же диалоги.',
      'server.alt':
        'Files and Folders в браузере: слева общая папка Downloads с двумя отмеченными фильмами, справа общая папка Movies',
      'server.unraid.title': 'На Unraid',
      'server.unraid.1': 'Загрузите шаблон в терминале Unraid:',
      'server.unraid.2': [
        'Откройте вкладку ',
        b('Docker'),
        ', нажмите ',
        b('Add Container'),
        ' и выберите шаблон ',
        b('files-and-folders'),
        '.',
      ],
      'server.unraid.3': 'Введите длинный пароль. Это единственное обязательное поле.',
      'server.unraid.4': ['Нажмите ', b('Apply'), ', затем значок и ', b('WebUI'), '.'],
      'server.docker.title': 'На любом другом сервере',
      'server.docker.1': 'Запустите Docker:',
      'server.docker.body': [
        'Замените ',
        code('/path/to/shares'),
        ' на папку с вашими общими ресурсами и откройте ',
        code('http://server:8090'),
        '. Браузер спросит пароль, имя пользователя может быть любым.',
      ],
      'server.safe.title': 'Бережно к вашим общим папкам',
      'server.safe.1': [
        b('Закрытые папки'),
        ': системный ресурс с образами Docker и виртуальных машин недоступен, а другие папки вы можете закрыть сами.',
      ],
      'server.safe.2': [
        b('Диски скрыты'),
        '. Даже если их показать, FnF откажется копировать между диском и пользовательским ресурсом – на Unraid это может уничтожить файлы.',
      ],
      'server.safe.3': [
        b('Корзина в каждом ресурсе'),
        ': удалённое попадает в ',
        code('.Recycle.Bin'),
        ' – папку плагина Unraid «Recycle Bin».',
      ],
      'server.safe.4': [
        b('Задачи продолжаются'),
        ', когда вы закрываете браузер, и видны во всех открытых браузерах.',
      ],
      'server.safe.5': [
        b('Правильный владелец'),
        ': новые файлы принадлежат ',
        code('nobody:users'),
        ', и их можно как обычно менять по сети.',
      ],
      'server.safe.6': [
        b('Без пароля не запустится'),
        '. Держите порт в своей сети; снаружи используйте VPN или прокси с HTTPS.',
      ],
      'server.not': [
        b('Только в настольном приложении'),
        ': командная строка и терминал, внешние программы, FTP и SFTP, загрузка по URL, ExifTool, Mole и ИИ-агенты. Браузерная версия не умеет загружать файлы с вашего компьютера и не имеет вида для телефонов.',
      ],
      'server.new':
        'Серверная версия новая. Сначала попробуйте её на тестовом ресурсе и держите резервную копию.',
      'server.links': [
        link('guide', 'Руководство для Unraid (на английском)'),
        ' ',
        link('serverSettings', 'Все настройки (на английском)'),
      ],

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
        b('Свой вид у каждой вкладки'),
        ': полный список, имена рядом или миниатюры; столбцы и их порядок выбираете вы.',
      ],
      'more.18': [
        b('Отметка по условию'),
        ': фильмы без обложки, RAW без JPEG или то, чего нет или что новее на другой стороне.',
      ],
      'more.19': [
        b('Свой двойной щелчок'),
        ': команда для шаблона файлов, например ',
        code('node %N'),
        ' для ',
        code('*.js'),
        '.',
      ],
      'more.20': [
        b('Картинки из браузера'),
        ' (macOS): перетащите изображение с веб-страницы в панель, и оно сохранится там.',
      ],
      'more.21': [
        b('41 язык'),
        ', от русского и английского до греческого и украинского, переключаются прямо во время работы.',
      ],
      'more.22': [
        b('Обновления по запросу'),
        ': FnF спрашивает GitHub о новой версии, только когда вы этого хотите.',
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

      'colours.title': 'Синий Norton, бумажный белый или ваша собственная схема',
      'colours.body':
        'В приложение встроено двадцать семь цветовых схем: восемь классических из ранних версий, современные светлые и тёмные, зелёная «Матрица», янтарная, Solarized, C64 и пять тем Rainglow. Схемы можно экспортировать и делиться ими.',
      'colours.altOverview': 'Главное окно во всех 27 цветовых схемах, плитками с названиями',
      'colours.live.title': 'Правка цветов вживую',
      'colours.live.lead': 'Укажите, измените и сразу увидите.',
      'colours.live.body':
        'Небольшой редактор открывается рядом с приложением. Щёлкните по любой области, чтобы узнать её цвета, и меняйте их ползунками, значениями HEX или пипеткой. Приложение следует за каждым движением, а контраст проверяется по ходу. Встроенные схемы остаются как есть, вы работаете с копией.',
      'colours.live.alt':
        'Редактор цветов рядом с главным окном в синем стиле Norton: указатель называет цвета списка файлов',

      'platforms.title': 'macOS, Windows, Linux и Docker',
      'platforms.dockerNeeds': 'x64 или ARM64 и современный браузер на вашем компьютере',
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
        'Версия 1.22.0 выложена на ',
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
        'Да. Тот же файловый менеджер доступен как образ Docker для Unraid и других серверов и работает в браузере: ',
        link('serverSection', 'как это устроено'),
        '.',
      ],
      'faq.q8': 'Нужны ли мне ExifTool, yt-dlp или Mole?',
      'faq.a8':
        'Нет. Это отдельные бесплатные программы, нужные только для метаданных, загрузки по URL и очистки Mac. FnF сообщит, если какой-то не хватает; на macOS он может по щелчку установить ExifTool и Mole через Homebrew.',

      'footer.source': 'Исходный код на GitHub',
      'footer.issues': 'Сообщить о проблеме',
      'footer.license': 'Лицензия MIT',
      'footer.privacy': 'Конфиденциальность (на английском)',
      'footer.imprint': 'Выходные данные (krocon.de)',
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
