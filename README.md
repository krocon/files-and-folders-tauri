**English** · [Deutsch](README-de.md) · [Français](README-fr.md) · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

<p align="center">
  <img src="docs/logo/png/ff-green-128x128.png" width="96" height="96" alt="Files and Folders logo">
</p>

<h1 align="center">Files and Folders (FnF)</h1>

<p align="center">
  <b>A fast, keyboard-first two-panel file manager for macOS, Windows and Linux –<br>
  in the spirit of Norton Commander and Total Commander.</b>
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-green">
  <img alt="Platforms: macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue">
  <a href="https://github.com/krocon/files-and-folders-tauri/releases"><img alt="Release: v1.21.0" src="https://img.shields.io/github/v/release/krocon/files-and-folders-tauri?label=release"></a>
</p>

![Files and Folders in the classic Norton colour scheme: two panels with tabs, four marked photos and the button bar](docs/screenshots/readme/two-panels.png)

**Become a master of file management.** I have been building file managers for myself since 2016 – first one
that ran in the browser, now a real desktop app. FnF puts two folders side by side, lets you do everything with
the keyboard and runs the slow work in the background while you go on. Copy, move, rename hundreds of files at
once, find duplicates, look into archives and servers – without reaching for the mouse.

> [!NOTE]
> **Version 1.21.0 is available** – packages for macOS, Windows and Linux on the [GitHub releases page](https://github.com/krocon/files-and-folders-tauri/releases)
> (see [Installation](#installation)).
> The automated tests run on Linux, macOS and Windows, but some platform specifics (the trash per drive on Windows,
> attributes, links) still need testing on real macOS and Windows machines. Back up what you care about – and tell
> me what breaks.

## Main features

1. [Two panels, tabs everywhere](#two-panels-tabs-everywhere)
2. [Keyboard first – every function is one keystroke away](#keyboard-first)
3. [Find anything from the Command Palette](#find-anything-from-the-command-palette)
4. [Jobs in the background](#jobs-in-the-background)
5. [Safe by default](#safe-by-default)
6. [Multi rename with preview and undo](#multi-rename-with-preview-and-undo)
7. [Metadata with ExifTool](#metadata-with-exiftool)
8. [Search into a tab](#search-into-a-tab)
9. [Flat view](#flat-view)
10. [Duplicates and similar images](#duplicates-and-similar-images)
11. [Disk usage](#disk-usage)
12. [Archives as folders](#archives-as-folders)
13. [FTP, FTPS and SFTP servers](#ftp-ftps-and-sftp-servers)
14. [Viewer and quick view](#viewer-and-quick-view)
15. [Compare files](#compare-files)
16. [Compare and synchronise folders](#compare-and-synchronise-folders)
17. [Group files and clean folders](#group-files-and-clean-folders)
18. [Download from URLs](#download-from-urls)
19. [Clean up the Mac with Mole](#clean-up-the-mac-with-mole)
20. [Shell line](#shell-line)
21. [Terminal](#terminal)
22. [Starter menu](#starter-menu)
23. [Colour schemes](#colour-schemes)
24. [And more](#and-more)

Shortcuts are written _Windows/Linux · macOS_. All of them can be changed.

## Two panels, tabs everywhere

**Source on the left, target on the right – the fastest way to move files around.**
Each side has a clickable path, favourites, a status line and as many tabs as you like. Drag tabs to reorder them
or onto the other side, swap the panels, or make the target show the same folder as the source. Tabs, cursor,
marks, sort order and column widths survive a restart; every tab even remembers its last 50 folders.

Click into the path (or press `Ctrl+L` / `⌘L`) and type or paste where you want to go. A folder is shown; the full
path of a **file** takes the tab to its folder, puts the cursor on the file and opens it exactly like a double click
would – including your double-click actions. `Shift+Enter` only goes there and opens nothing.

`Tab` switch side · `Ctrl+T` / `Ctrl+W` new / close tab · `Ctrl+U` swap panels · `Ctrl+Alt+O` target = source ·
macOS: `Tab` · `⌘⌥T` / `⌘⌥W` · `⌘U` · `⌘⌥O`

## Keyboard first

**Every function is an action with a name and a shortcut – type a few letters, press Enter.**
The _Command Palette_ finds any action by name and shows its shortcut, so you learn the keys on the way. The
_Actions_ menu lists all of them in groups. The classic keys are where you expect them: `F3` view, `F5` copy,
`F6` move, `F7` new folder, `F8` delete. The button bar at the bottom changes with `Shift`, `Alt` and `Ctrl`.

`Ctrl+Shift+P` palette · `Ctrl+F12` actions menu · `Ctrl+Shift+K` shortcuts ·
macOS: `⌘⇧P` · `⌃K ⌃M` · `⌘⇧K`

Every dialog works the same way: `Enter` = the main button (also from a text field or checkbox), `Esc` = cancel,
`Ctrl`/`⌘` + letter = the other buttons (hold the key to see the letters). Irreversible buttons such as _Delete
permanently_ need `Ctrl+Shift`/`⌘⇧` + letter – `Enter` never deletes for good.

![The Command Palette: typing "co" lists Copy, Connect to server … with their shortcuts, then matching folders](docs/screenshots/readme/keyboard.png)

<details>
<summary>The <i>Actions</i> menu – every action in four columns</summary>

![The Actions menu: every action grouped in four columns with its keyboard shortcut](docs/screenshots/readme/actions-menu.png)

</details>

## Find anything from the Command Palette

**Type `invoice 2025` – files from all your folders, actions and folders in one list, and act on a hit at once.**
The palette searches a name index that is built in the background and kept up to date (only names, sizes and dates, only
in memory – about 50 MB per million files), plus your tabs, favourites and recent folders directly. Every word must
appear in the name or a folder above it; case and accents don't matter. Narrow it down with `ext:pdf`, `in:Projects`,
`size>10m`, `modified:2025` or `is:dir`; `>` lists only actions, `~/` completes a path. On a hit, the keys you know
work: `Enter` opens, `F3` shows a preview beside the list, `F5`/`F6` open the copy/move dialog with the other side as
target, `Shift+F6` renames; `Tab` shows everything else – go to its location, find similar files, analyse the parent
folder, show all hits in a result tab.

`Ctrl+Shift+P` palette · `Tab` actions on the hit · `Insert` mark several ·
macOS: `⌘⇧P` · `Tab` · `Insert`

![The Command Palette for "invoice 2025": five files from Downloads, Documents and Projects, the words highlighted](docs/screenshots/readme/palette.png)

## Jobs in the background

**Start a big copy and keep working – the app never freezes.**
Copy, move, delete, pack and search run as jobs with progress, rate and remaining time. Pause them, resume them,
cancel them; several jobs line up in a queue. Slow network drives and servers are handled the same way – the
panels stay usable.

`F5` copy · `F6` move · `Ctrl+F11` tasks · macOS: `F5` · `F6` · `⌃K F6`

![The task list: a copy at 62 percent with rate and pause button, a waiting move and a finished delete](docs/screenshots/readme/jobs.png)

## Safe by default

**Delete goes to the trash, nothing is overwritten without asking.**
When a file already exists you see both versions with size and date and decide once – or for all further
conflicts: overwrite, skip, overwrite if newer, or rename. Copies are written under a temporary name first, so
there is never a half-written file under the real name. Renaming never overwrites, and dangerous targets (root,
home, system folders) need a second confirmation.

`F8` trash · `Shift+F8` delete permanently · macOS: `F8`, `⌘⌫` · `⇧F8`, `⌘⌥⌫`

![The conflict question: the new and the existing IMG_4738.jpg with size and date, buttons Overwrite, Skip, Rename, Overwrite if newer and Cancel copying](docs/screenshots/readme/safety.png)

## Multi rename with preview and undo

**Rename hundreds of files in one go – and see every new name before you press the button.**
Build names from macros like `[N]` name, `[E]` extension, `[C]` counter, `[D]` date, use upper/lower case rules,
search and replace with regular expressions, replace umlauts and risky characters. Errors (duplicate names,
invalid characters) are shown in the preview. Save your patterns as presets – and if it was a mistake: undo.

`Ctrl+M` · macOS: `⌘F6`

![Multi rename: the pattern "Italy 2026 - [C].[E]" turns four photos into "Italy 2026 - 0001.jpg" and so on](docs/screenshots/readme/multi-rename.png)

## Metadata with ExifTool

**Name photos by the day they were taken and music by artist and title.**
With [ExifTool](https://exiftool.org/) installed, FnF reads what is inside your files – it only reads, it never
changes metadata.

- **Multi rename** takes placeholders, from the _Metadata…_ menu or typed: `[=@taken]_[C].[E]` →
  `2026-08-14_17-03-22_0001.jpg`, `[=Artist] - [=Title].[E]`, `[=@track] - [=Title].[E]`. Choose what happens when
  a value is missing (leave the file out, use the file date, use a text) and whether the counter follows the list or
  the capture date. A value can never leave the folder: separators and control characters are cleaned out.
- **A table of all metadata** of a file, with a filter, _Copy value_ and _Copy as placeholder_: `Alt+F3` · `⌥F3`,
  `M` in the viewer (`F3`), a switch in the quick view, a tab in _Properties_.
- **Group files by metadata** (for example `[=@taken;YM]` – one folder per month), **Select if…** with metadata
  conditions (_Photos without a capture date_, _Photos with GPS_) and **search by metadata** (up to three
  conditions, such as `Model` contains `X-T5`).

ExifTool is **not part of Files and Folders**. It must be version 12.38 or newer: on macOS the hint in the dialog
installs it through Homebrew after one click (`brew install exiftool`), or use the package from exiftool.org; on Linux
`sudo apt install libimage-exiftool-perl` or `sudo dnf install perl-Image-ExifTool`; on Windows take the package
from exiftool.org and rename `exiftool(-k).exe` to `exiftool.exe`. Metadata is read from local files only (not from
servers or from inside archives). On KDE, `Alt+F3` opens the window menu of the desktop – give the action another
shortcut there.

![Multi rename with a metadata placeholder: the pattern "[=@taken]_[C].[E]" turns photos into names made of capture date and counter](docs/screenshots/readme/metadata.png)

## Search into a tab

**Search results land in a tab you work with like a folder.**
Search by name (glob or regex), content, size, date and depth; results stream in while the search runs. Copy,
move, delete, rename or view the hits directly, jump to the folder of a hit, run the search again. Keep your
favourite searches as templates.

`Alt+F7` find · `Ctrl+Shift+F7` search again · `Alt+F10` find folder · macOS: `⌥F7` · `⌘⇧F7` · `⌥F10`

![Search for *.jpg: 22 hits in their own tab with a folder column](docs/screenshots/readme/search.png)

## Flat view

**Every file below a folder in one list.**
Like Total Commander's flat view: all files of all subfolders in the same tab, with a _Path_ column. Sort them,
mark them, copy or delete them, rename them – across all subfolders at once. The same key brings the normal view
back.

`Ctrl+B` · macOS: `⌘B`

![Flat view of the photo folder: 36 entries from the folder and its subfolders Edited, Panorama and Videos](docs/screenshots/readme/flat-view.png)

## Image overview

**Find a picture by looking at it.**
One key turns the window from two panels into a grid of thumbnails, like a photo browser: a folder tree on the left,
tiles you make larger or smaller with a slider (or `Ctrl` + mouse wheel), optionally every image of all subfolders.
A double click shows the image large – in the window or on the whole screen (`F` switches), arrows page through.
Mark images and copy, move or delete them as usual; the same key (or `Esc`) brings the panels back exactly as they
were. Thumbnails are made in the background (newest request first) and kept in a cache; camera raw files show their
embedded preview.

`Ctrl+Shift+I` · macOS: `⌘⇧I`

## Duplicates and similar images

**Free space without fear: rules decide which copy stays.**
Find files with the same content (SHA-256, optionally byte by byte), **similar images** (another size, quality or
format) or similar comics. Rules like _keep the oldest_, _the shortest path_, _the higher resolution_ or _not the
one named "copy"_ mark the rest; hard links are recognised as the same file. Check each group with thumbnails, then
delete to the trash, permanently or into a folder – every copy is compared again right before.

`Alt+Shift+F7` · `Alt+↓` / `Alt+↑` next / previous group · macOS: `⌥⇧F7` · `⌥↓` / `⌥↑`

![Similar images: an original and its edited copy side by side as thumbnails, the list marks the smaller copy for deletion](docs/screenshots/readme/duplicates.png)

## Disk usage

**See at a glance what eats your disk.**
Scan the marked folders, the folder under the cursor or the whole drive. The list shows sizes with share bars,
the other panel draws rings or tiles. Go into folders with `Enter`, list the largest files, collect what can go
across all folders and remove it with `F8`.

`Ctrl+Shift+D` · macOS: `⌘⇧D`

![Disk usage of the home folder: list by size with share bars and a ring chart; two folders marked for removal](docs/screenshots/readme/disk-usage.png)

## Archives as folders

**Open ZIP, TAR, 7z and RAR like any other folder.**
Press `Enter` on an archive and browse it; view (`F3`) and open files inside, copy them out. Pack to ZIP, 7z, TAR
or TAR.GZ and unpack, with passwords (ZIP AES/ZipCrypto, 7z, RAR) that are only kept in memory. Archives from
elsewhere are treated as hostile: no zip-slip, no zip-bombs.
ZIP, TAR and TAR.GZ can be changed: copy or move files into them (`F5`/`F6`, drag and drop), delete entries (`F8`)
and create folders (`F7`). The archive is rewritten into a temporary file and replaced only when that is complete –
untouched entries stay bit for bit the same, a cancel leaves the original as it was. 7z and RAR stay read-only.

`Enter` open · `Alt+F5` pack · `Alt+F9` unpack · `F5`/`F6`/`F8`/`F7` into or inside a ZIP/TAR · macOS: `Enter` · `⌥F5` · `⌥F9`

![Inside "Italy 2026 best of.zip": folders and photos of the archive](docs/screenshots/readme/archives.png)

## FTP, FTPS and SFTP servers

**Your web space as a folder in the panel.**
Connect to FTP, FTPS and SFTP servers and work with them like with a local folder: tabs, history, copy and move
in both directions as jobs, delete, rename, view. Passwords and key passphrases are kept **only in your system
keychain** (macOS Keychain, Windows Credential Manager, Secret Service). SSH host keys and FTPS certificates are
checked; plain FTP is marked as unencrypted.

`Ctrl+K` · macOS: `⌘K`

![The right panel shows the folder example.org on the SFTP server "My server"](docs/screenshots/readme/servers.png)

## Viewer and quick view

**Look into files without opening another program.**
`F3` shows text (with search and encoding detection), hex and images. The quick view shows the file under the
cursor in the other panel while you move through the list. _Properties_ show times, permissions and owner.

`F3` view · `Ctrl+Q` quick view · `Alt+Enter` properties · macOS: `F3` · `⌃Q` · `⌘I`

![Quick view: the left panel shows the photo under the cursor of the right panel](docs/screenshots/readme/viewer.png)

### Built-in editor

**Change a text file right where you are.**
Every file opens in a window of its own, in the colours of your scheme: syntax highlighting, find and replace, several
carets, undo. Encoding, line ends, permissions and attributes stay as they are – or choose others at the bottom. If
another program changes the file meanwhile, nothing is overwritten without asking. `F4` still opens your own editor.

`Ctrl+F4` · macOS: `⌘F4` · in the browser version: `F4`, in a browser tab

![The built-in editor in front of the main window in Norton blue: docker-compose.yml with coloured syntax](docs/screenshots/readme/editor.png)

## Compare files

**Two files side by side, differences in colour.**
Line numbers, changed, added and removed lines; ignore white space or case; whole file or only the changes,
`F7` jumps to the next one. Binary files are compared byte by byte – or hand both files to FileMerge, WinMerge or
Meld.

Mark two files – in one panel, or one on each side – then _File ▸ Compare files…_

![Comparing tsconfig.json with tsconfig.spec.json: three differences, coloured](docs/screenshots/readme/compare.png)

## Compare and synchronise folders

**Which files differ – and make both sides equal.**
`Shift+F2` marks what is missing or newer on the other side (top level, like Total Commander). _File ▸ Synchronise
folders…_ (`Ctrl+Shift+S` / `⌘⇧S`) compares both folders with all subfolders – size and date with a tolerance (FAT/SMB:
2 s, optionally ignoring 1-hour offsets), optionally byte by byte – and suggests an action per row: copy →, copy ←,
delete, nothing. Change them with the arrow keys, `Del` and `Space`, check the summary, start. Copies use temporary
files, deletes go to the trash, and nothing that changed since the comparison is overwritten. Names in NFC and NFD
(macOS) and – where the system ignores case – `A.txt` and `a.txt` are recognised as the same file.

![Synchronise folders: the photo folder against its backup, eleven files to copy to the right and one to the left](docs/screenshots/readme/sync.png)

## Group files and clean folders

**Bring order into a messy folder in one step.**
_Group files_ moves or copies files into folders built from their names (the name before a running number, the
first word, the text before a dash, the first letters) – with a preview. _Clean folders_ judges every marked folder – with nothing marked, every folder inside the one the panel shows: a _leftover_ holds nothing but empty folders and
extras and goes as a whole, a folder with content stays – and the dialog says why (“3 files · 1.8 GB (.cbr)”).
The profile _Only empty folders_ is safe anywhere; _Release leftovers_ also treats `.nfo`, `.sfv` and video samples as
extras (a “sample” above 300 MiB is a film and keeps its folder; `sample-contract.docx` is a document and stays;
subtitles go only with such a leftover – on their own or next to a film they are content – and so do the pictures of
a release: those in a folder `Proof` and the one named like its folder; a photo folder stays); _Custom_ takes your own names and patterns such
as `*.bak`. Everything goes to the trash by default, each leftover as one entry. _Create folders_ makes many
folders from a template.
_Group series by season_ collects the episodes of one or more marked series folders – also from release
sub-folders – and copies (or moves) them into `S01`, `S02` … on the other side, in the series folder itself or in a
folder named like the series, recognising `S01E01`, `1x01` and the like; samples and `.nfo` files are left out, and
after a move the emptied release folders can go to the trash.

`Alt+G` group · `Alt+Shift+G` series by season · `Ctrl+Alt+R` clean · `Ctrl+F7` many folders · macOS: `⌥G` · `⌥⇧G` · `⌘⌥R` · `⌘F7`

![Group files: four photos go into the folder IMG, shown in a preview](docs/screenshots/readme/organize.png)

![Clean folders: three release folders with only .nfo files and samples are leftovers, the comics stay](docs/screenshots/readme/clean-folders.png)

## Download from URLs

**Paste addresses, pick the folder of the left or the right panel, press Download.**
Files and Folders hands every address to [yt-dlp](https://github.com/yt-dlp/yt-dlp) and shows the download as a
task: progress per address, cancel (also of the `ffmpeg` it started), _Retry_ for the ones that failed. Presets
cover the usual cases – _Best video_, _Video up to 1080p (mp4)_, _Audio only (mp3)_ – and the file name comes from a
template with a preview. While a file arrives, the list shows it as one row in italics with its future name and a
progress bar – in place of yt-dlp's `.part` and `.ytdl` files (setting _Show downloads as the file they become_).
Only plain `http`/`https` addresses are accepted, and there is no field for free yt-dlp
options: the program is started directly, never through a shell, and writes only into the folder you chose.

yt-dlp is **not part of Files and Folders** – install it yourself (`brew install yt-dlp ffmpeg deno`,
`winget install yt-dlp.yt-dlp`, `pipx install yt-dlp`); `ffmpeg` is needed for audio and merging, a JavaScript
runtime such as `deno` for YouTube. The dialog shows what it found. You are responsible for having the right to
download the content.

`Ctrl+Alt+U` · macOS: `⌘⌥U`

![Download from URLs: target folder, three addresses of which one is refused, the preset Best video and the file name template](docs/screenshots/readme/url-download.png)

## Clean up the Mac with Mole

**See what a cleanup would remove – before anything is removed.** _(macOS)_
Files and Folders drives [Mole](https://github.com/tw93/Mole), the open-source cleaner `mo clean`. Its preview
becomes a table – area, path, size, largest first – with Mole's remarks and Mole's own total below. _Show in panel_
jumps to an entry, _Protect_ adds it to Mole's whitelist. _Clean up…_ asks once more and says what it means: Mole
deletes for good and empties the Trash. The run is a task you can cancel.

Mole is **not part of Files and Folders**. If it is missing, the dialog offers to install it with Homebrew
(`brew install mole`) – one click, and nothing happens without it; updates stay with Homebrew. The app never uses
`sudo` and never asks for a password: system caches stay untouched, and on a Mac where `sudo` works without a
password the dialog sends you to the terminal instead.

Menu _Commands → Clean up Mac (Mole)…_ or the Command Palette.

![Clean up Mac with Mole: the preview as a table with area, path and size, Mole's remarks and total, and the buttons Show in panel, Protect and Clean up](docs/screenshots/readme/mole.png)

## Shell line

**A command line below the panels – in the folder you are looking at.**
Type a command, press `Enter`; the output streams in below, the history remembers your commands. `Ctrl+Shift+Enter`
inserts the marked names, quoted for your shell. For interactive programs, _Open terminal here_ starts your real
terminal.

`Shift+F11` · macOS: `⇧F11`

![The shell line with the output of git status in the photo folder](docs/screenshots/readme/shell.png)

## Terminal

**A real terminal below the panels – for everything the shell line cannot do.**
`vim`, `htop`, `ssh` with its password prompt, a pager, colours: the terminal runs your shell (zsh, bash, fish;
PowerShell or cmd on Windows) in the folder of the active panel. Several terminals in tabs, two side by side, search
in the output, copy and paste. While you type there, every key goes to the shell – `F5` copies nothing. _Go to the
folder of the active panel_ writes the `cd` for you and leaves `Enter` to you; the terminal never changes a panel's
folder on its own. It can be switched off in the settings.

`Ctrl+J` · macOS: `⌘J` shows and hides it, `Ctrl+Shift+J` · `⌘⇧J` switches between the file list and the terminal.

![Two terminals side by side below the panels, the search has found README twice](docs/screenshots/readme/terminal.png)

## Starter menu

**Your own launcher for programs, scripts and folders.**
Build a menu with submenus and give entries their own shortcuts. Parameters work like in Total Commander:
`%P%N` the file under the cursor, `%S` all marked files, `%T` the folder of the other side. Programs are started
directly – never through a shell – or, per entry, in a terminal window that shows the output and stays open.

`Alt+S` · macOS: `⌥S`

![The starter menu: VS Code, GIMP, Terminal here, Projects, Backup drive and a submenu Scripts](docs/screenshots/readme/starter.png)

## Colour schemes

**Norton blue? Paper white? Dark? Your choice – or your own.**
Twenty-seven built-in schemes: the eight classic designs of the earlier versions (Light, Paper, Bitbucket, Cypress,
Blackboard, Coffee, Combat, Norton) plus modern light, dark, Crimson, Combat 2, G-Man, One Dark, One Dark Vivid, True Dark, True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 and five Rainglow themes (Bold, Earthsong, Legacy, Heroku, Piggy). _Follow the system_ switches between a
light and a dark one. The live editor checks every colour pair for WCAG contrast; schemes can be exported and
imported.

_Configuration ▸ Theme Editor…_ · `Ctrl+Alt+Shift+T` next scheme · macOS: `⌘⌃⌥T` · Origin and contrast notes: [docs/themes.md](docs/themes.md)

![The colour scheme editor with the Norton scheme selected and the contrast check passed](docs/screenshots/readme/themes.png)

### Edit colours live

**Point at it, change it, see it at once.**
A small editor in a window of its own – the app beside it stays as it is, and every move of a slider shows there
immediately. The **pointer** names the colours of any area you click: text, background, line. Area, sliders, HEX, RGB
and HSL, the colours the scheme uses already, an **eyedropper** for the app and (macOS, Windows) the whole screen;
contrast is checked as you go. Undo takes back whole drags. Built-in schemes are never changed: you work on a copy.

_View ▸ Colour scheme ▸ Edit colours live…_ · Pointer `Ctrl+Shift+E` · macOS: `⌘⇧E`

![The live colour editor beside the main window in Norton blue: the pointer names the colours of the file list](docs/screenshots/readme/live-colour-editor.png)

All twenty-seven schemes:

![The main window in all twenty-seven colour schemes](docs/screenshots/colour-schemes-overview.png)

## And more

Small things that save time every day:

- **Quick filter per tab** – type `*.jpg -thumb` and the list shows only what matches (`Ctrl+Alt+F` · `⌘⌥F`);
  hidden files on and off (`Ctrl+H` · `⌘⇧.`)
- **Columns and views per tab** – choose the columns of the list and their order (right click on the column
  header, or _View → Columns_): extension, size, modified, created, last access, permissions, type – for both
  panels and all tabs, widths stay per tab. Every tab shows its folder _full_ (`Ctrl+F2` · `⌘1`), _brief_ with
  the names side by side (`Ctrl+F1` · `⌘2`) or as _thumbnails_ (`Ctrl+Shift+F1` · `⌘3`) – same cursor, marks
  and keys in all three
- **Folder sizes** – `Space` on a folder marks it and calculates its size, `Alt+Shift+Enter` does it for all
  marked folders (cancellable, symbolic links are not followed)
- **Folder menu ▾** – drives with file system and free space, servers, favourites (`Ctrl+D` · `⌘D`) and recently
  visited folders in one menu (`Alt+F1` / `Alt+F2`)
- **History per tab** – back and forward with cursor and scroll position (`Alt+←` / `Alt+→` · `⌘[` / `⌘]`, also
  mouse buttons 4/5)
- **Mark by pattern** – _Enhance / Reduce Selection_ with wildcards or regex and one-click presets per file type
  (images, movies, documents …; `Num+` / `Num−`)
- **AI agents (MCP)** – an MCP client on your computer (Claude Desktop, Claude Code) can see the panels and the
  marked files, use search, disk usage, duplicates and folder comparison, and _propose_ copying, moving, renaming
  or deleting: the normal dialog opens with the full list, and nothing changes until you confirm it there. Off by
  default, local only, no tool for the shell or for opening files – see [docs/mcp.md](docs/mcp.md)
- **Select if…** – conditional selection by companion files in the same folder (e.g. _all movies and their cover
  images when a cover exists_, movies without cover, RAW without JPEG), comparison with the other panel, size,
  date/age and name rules, with live preview and saved templates (`Ctrl+Alt+S` · `⌘⌥S`)
- **Clipboard** – names or full paths of the marked entries, also as JSON (`Ctrl+Alt+N` / `Ctrl+Alt+C` ·
  `⌘⌥N` / `⌘⌥C`)
- **Context menu** that fits the selection (`Shift+F10`), a menu bar with every action – native on macOS
- **New files and nested folders** – `Shift+F4` creates a file, `F7` takes `a/b/c`, and after `S01`, `S02` it
  suggests `S03`
- **Private** – no account, no telemetry, nothing phones home; server passwords live in your system keychain,
  archive passwords only in memory
- **Check for updates** – asks GitHub for the latest release only when you choose _Help → Check for updates…_
  (macOS: app menu), or once a day if you switch it on in the settings; you download the new version yourself
- **Built with accessibility in mind** – every dialog, menu and list works with the keyboard alone; ARIA roles and
  announcements are in place, but the app has not been tested with a screen reader yet

And the bigger helpers:

- **Change attributes** – permissions (octal or per bit), Windows attributes, macOS _hidden_, times; for many
  entries at once and optionally for folder contents (`Ctrl+Shift+F2` · `⌘⇧F2`)
- **Checksums** – create and verify SHA-256/SHA-512/SHA-1/MD5 lists (`sha256sum`-compatible)
- **Drag & drop** between panels, from and to Finder/Explorer/your file manager; with `Ctrl+Shift` (`⌘⌥`)
  symbolic links
- **Images from the browser** – drag a picture out of a web page into a panel and it is downloaded and saved
  there (macOS; never replaces a file)
- **Auto refresh** – changes by other programs appear in under a second
- **External tools** and _Open terminal here_ / _Show in Finder/Explorer_ – started without a shell
- **Configurable** button bar, file types, shortcuts per OS; settings dialog with search, export and import
- **Import from the previous version** (_files-and-folders-mr_): shortcuts, buttons, colour schemes, tools …
- **41 languages** – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara, Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti, Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe, Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська. The app follows the language of your system or your choice in the settings and switches instantly. Most of them were translated by machine and not yet checked by native speakers – corrections are welcome
- Responsive with **slow and network drives** (listing cache, nothing blocks the window)

The complete list with all details is in [docs/features.md](docs/features.md).

## Installation

**Version 1.21.0** is available on the [GitHub releases page](https://github.com/krocon/files-and-folders-tauri/releases); you can also build the app
yourself (see [Development](#development)):

| OS      | Minimum                                               | Package                                  |
| ------- | ----------------------------------------------------- | ---------------------------------------- |
| macOS   | 12 Monterey (Apple Silicon and Intel)                 | `.dmg` (universal)                       |
| Windows | 10 / 11 (x64)                                         | `-setup.exe` (no admin needed) or `.msi` |
| Linux   | WebKitGTK 4.1 – Ubuntu 22.04+, Debian 12+, Fedora 36+ | `.deb`, `.rpm`, `.AppImage`              |

The macOS app is signed with an Apple Developer ID and notarized by Apple. The Windows installers are
**not signed yet**: in SmartScreen choose _More info_ → _Run anyway_.

### On a server (Unraid, Docker)

The same file manager for the shares of a NAS, used in the browser: `ghcr.io/krocon/files-and-folders` (amd64, arm64),
published with every release. The system share is locked, single disks are hidden, further folders can be locked,
deleted files go to a `.Recycle.Bin` in their share, and a password is required. Guide: [docs/unraid.md](docs/unraid.md),
all settings: [docs/server.md](docs/server.md).

## Keyboard shortcuts (selection)

All shortcuts can be changed in **Keyboard shortcuts…** (`Ctrl+Shift+K` / `⌘⇧K`): _Add_ gives an action one more
shortcut, _×_ removes a single one. A key that already belongs to another action, a tool or a starter menu entry asks
first; a key that can never work (the macOS menu, the cursor keys of the list …) is refused with the reason. A drawn
keyboard (QWERTZ or QWERTY) shows what every key does: hold `⌘` or `Ctrl` to see that layer, click a key to find its
actions – or to assign it. The command palette (`Ctrl+Shift+P` / `⌘⇧P`) lists every action.

| Action                                       | Windows / Linux                       | macOS                 |
| -------------------------------------------- | ------------------------------------- | --------------------- |
| View                                         | `F3`                                  | `F3`                  |
| Edit (tool `edit`)                           | `F4`                                  | `F4`                  |
| Edit in the built-in editor                  | `Ctrl+F4`                             | `⌘F4`                 |
| Copy / Move                                  | `F5` / `F6`                           | `F5` / `F6`           |
| Create folder                                | `F7`                                  | `F7`                  |
| Delete (trash) / delete permanently          | `F8` / `Shift+F8`                     | `F8`, `⌘⌫` / `⌘⌥⌫`    |
| Rename in list / dialog                      | `F2` / `Shift+F6`                     | `F2` / `⇧F6`          |
| Multi rename                                 | `Ctrl+M`                              | `⌘F6`                 |
| Show metadata                                | `Alt+F3`                              | `⌥F3`                 |
| Command palette – actions, folders and files | `Ctrl+Shift+P`                        | `⌘⇧P`                 |
| Actions menu ▴ / starter menu ▴              | `Alt+A` / `Alt+S`                     | `⌥A` / `⌥S`           |
| Find                                         | `Alt+F7`                              | `⌥F7`                 |
| Find folder (change dir)                     | `Alt+F10`                             | `⌥F10`                |
| Compare folders (mark) / synchronise folders | `Shift+F2` / `Ctrl+Shift+S`           | `⇧F2` / `⌘⇧S`         |
| Flat view (all files below)                  | `Ctrl+B`                              | `⌘B`                  |
| Image overview (tiles, large view)           | `Ctrl+Shift+I`                        | `⌘⇧I`                 |
| Full / brief / thumbnail view of the tab     | `Ctrl+F2`, `Ctrl+F1`, `Ctrl+Shift+F1` | `⌘1`, `⌘2`, `⌘3`      |
| Mark / unmark                                | `Space`, `Insert`                     | `Space`               |
| Select if… (conditional selection)           | `Ctrl+Alt+S`                          | `⌘⌥S`                 |
| Switch panel                                 | `Tab`                                 | `Tab`                 |
| New tab / close tab                          | `Ctrl+T` / `Ctrl+W`                   | `⌘⌥T` / `⌘⌥W`         |
| Swap panels (with all tabs)                  | `Ctrl+U` (`Ctrl+Shift+U`)             | `⌘U` (`⌘⇧U`)          |
| Target = source / open in other panel        | `Ctrl+Alt+O` / `Ctrl+←`, `Ctrl+→`     | `⌘⌥O` / `⌘⌥←`, `⌘⌥→`  |
| Move tab left / right                        | `Ctrl+Shift+PgUp` / `Ctrl+Shift+PgDn` | `⌃⇧PgUp` / `⌃⇧PgDn`   |
| Create link                                  | `Ctrl+Shift+F5`                       | `⌘⇧F5`                |
| Go to path                                   | `Ctrl+L`                              | `⌘L`                  |
| Toggle hidden files                          | `Ctrl+H`                              | `⌘⇧.`                 |
| Quick view                                   | `Ctrl+Q`                              | `⌃Q`                  |
| Pack / unpack                                | `Alt+F5` / `Alt+F9`                   | `⌥F5` / `⌥F9`         |
| Group series by season                       | `Alt+Shift+G`                         | `⌥⇧G`                 |
| Find duplicates / next, previous group       | `Alt+Shift+F7` / `Alt+↓`, `Alt+↑`     | `⌥⇧F7` / `⌥↓`, `⌥↑`   |
| Properties / change attributes               | `Alt+Enter` / `Ctrl+Shift+F2`         | `⌘I` / `⌘⇧F2`         |
| Open terminal here                           | `Ctrl+Shift+C`                        | `⌘⇧C`                 |
| Connect to server                            | `Ctrl+K`, `Ctrl+N`                    | `⌘K`, `⌘N`            |
| Shell line                                   | `Shift+F11`                           | `⇧F11`                |
| Terminal / list ↔ terminal                   | `Ctrl+J` / `Ctrl+Shift+J`             | `⌘J` / `⌘⇧J`          |
| Full screen                                  | `F11`                                 | `⌃⌘F` (menu _Window_) |
| Settings                                     | `Ctrl+,`                              | `⌘,`                  |

The full table is in [docs/features.md](docs/features.md).

## Customization

Everything is stored as JSON in the app's config folder and can be edited from within the app:

- **Colours** – _Colour schemes…_ dialog with live preview; schemes can be exported as `<name>.theme.json` and
  imported again (the old `--fnf-*` format of the previous versions is understood as well).
- **Shortcuts** – per OS (`macos`, `windows`, `linux`), overrides in `keymap.json`. An action can have several
  shortcuts, chords like `⌃K F6` are possible.
- **External tools** – `tools.json`: `program` + `args` array with placeholders such as `{file}`, `{files}`,
  `{dir}`, `{targetDir}`; optional `shortcut`. Example:

  ```json
  { "id": "edit", "label": "Edit", "program": "code", "args": ["{files}"] }
  ```

- **Double-click actions** – menu _Configuration_ or the _Actions_ menu → _Double-click actions…_: rules with a file pattern, an optional yes/no question and a command
  (`*.js` → `node %N`) decide what a double click on a matching file does instead of opening it – with or without keys held, so Shift+double click
  can run `node %N` while a plain double click still opens the file (a rule needs exactly its keys; marks of the first click are put back). The program runs in the file's folder, either in the
  background or in a terminal window that shows its output and stays open; file names never become shell syntax. Every matching rule is also an entry of the file's context menu (_Run: node %N_) and of the command palette. Preinstalled: `node %N` for `*.js *.mjs *.cjs` in a terminal window (⌘/Ctrl+double click). The dialog has its own help. Kept in `file-actions.json`.
- **Starter menu** – menu _Start_, the _Start ▴_ button next to _Actions ▴_ or `Alt+S`: your own quick launch entries (programs, scripts, folders,
  submenus), edited with _Change starter menu…_ and kept in `starter.json`. Parameters as in Total Commander –
  `%P%N` file under the cursor, `%N` name, `%O`/`%E` name without/only the extension, `%P`/`%T` folder of the
  active/other side, `%S` all marked entries; every word is one argument, nothing runs through a shell. Each entry
  can have its own shortcut.
- **Buttons** – _Button configuration…_ (menu _Configuration_): per modifier set (none, `Shift`, `Ctrl`/`⌘`, `Alt`) the
  actions of the bottom bar; changed sets are kept in `buttons.json`.
- **File types** – _File types…_: categories with extensions, icon and colour; they drive the file icons and the
  presets of _Mark by pattern_ (`filetypes.json`, the old `[{label, extensions}]` format is read as well).
- **Settings** – `settings.json` (sizes, date format, row height, trash, start folder, language, own search
  templates …); the whole configuration can be exported and imported as one file.
- **Coming from the previous version** – _Import from Files and Folders (old)…_ (menu _Configuration_, _Settings ▸
  Data_) reads the `assets` folder of _files-and-folders-mr_ (the repository folder is enough), shows per area what
  would be imported, what conflicts and what cannot be transferred, and keeps a `.bak` of every file it changes.

## Development

Requirements: **Node.js** `^22.22.3` / `^24.15.0` / `>=26`, **pnpm** 10 (`corepack enable`), **Rust** stable ≥ 1.90
and the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS
(macOS: Xcode command line tools; Windows: C++ build tools + WebView2; Linux: `libwebkit2gtk-4.1-dev` and friends).

```bash
git clone https://github.com/krocon/files-and-folders-tauri.git
cd files-and-folders-tauri
pnpm install
pnpm tauri dev        # Angular dev server (port 1420) + desktop window
```

| Task                                              | Command                                                         |
| ------------------------------------------------- | --------------------------------------------------------------- |
| All checks (format, lint, tests, build, Rust)     | `pnpm check`                                                    |
| Frontend tests (Vitest)                           | `pnpm test`                                                     |
| Rust tests / clippy                               | `pnpm rust:test` / `pnpm rust:lint`                             |
| Release build (packages per OS)                   | `pnpm tauri build`                                              |
| Screenshots of every colour scheme × every dialog | `pnpm screenshots` ([docs/screenshots.md](docs/screenshots.md)) |
| The pictures of this README                       | `pnpm screenshots:readme`                                       |

Architecture and rules: [docs/architecture.md](docs/architecture.md) and [CLAUDE.md](CLAUDE.md);
release process: [docs/release.md](docs/release.md); what is done and what comes next:
[docs/roadmap.md](docs/roadmap.md) and [docs/feature-parity.md](docs/feature-parity.md).

### Tech stack

- **Tauri 2** – small native shell, narrow validated commands, strict CSP, no broad file-system or shell plugins
- **Rust** – listing, file operations, job engine, search, archives, watcher, platform code
- **Angular 22** – standalone components, signals, zoneless, plain CSS with design tokens
- **[GuiExpert Table](https://github.com/guiexperttable/mono)** – the file list and all preview grids
- **Font Awesome 4.5** – icons

## History

FnF started in 2016 as my playground for web technologies: a file manager that ran in the browser, with a
Node.js server doing the file work. In 2025 I rebuilt it with NestJS and Angular, and in 2026 it became a real
desktop app – one small native program, no local web server, no browser tab.

| Year | Project                                                                | Stack                                               |
| ---- | ---------------------------------------------------------------------- | --------------------------------------------------- |
| 2016 | [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) | Node.js, Socket.IO, AngularJS – runs in the browser |
| 2025 | [files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) | NestJS, Angular 20 – runs in the browser            |
| 2026 | **files-and-folders-tauri** (this repo)                                | Tauri 2, Rust, Angular 22 – native desktop app      |

## Contributing

Issues and ideas are welcome on [GitHub](https://github.com/krocon/files-and-folders-tauri/issues). Since the app
is still moving fast, please open an issue before starting a larger pull request.

## License

[MIT](LICENSE) © Marc Kronberg

Third-party licenses: [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (full texts, shipped with the app), overview in [docs/licenses.md](docs/licenses.md).
