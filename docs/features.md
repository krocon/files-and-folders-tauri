**English** · [Deutsch](de/features.md) · [Français](fr/features.md) · [Español](es/features.md) · [Polski](pl/features.md) · [Русский](ru/features.md)

# Files and Folders – Features in Detail

> Detailed reference (English) covering all features, keyboard shortcuts, and development. Overview: [README](../README.md).

Cross-platform file manager for macOS, Windows, and Linux in the spirit of Total Commander –
built with **Tauri 2**, **Angular 22** (Signals, zoneless), **TypeScript**, **CSS**, and a
**Rust** backend.

> **Status:** in development, no official release yet. Progress: [roadmap.md](roadmap.md), [prompts/README.md](../prompts/README.md),
> parity with the legacy version: [feature-parity.md](feature-parity.md).

## What works

- **Window layout** per [docs/ui-layout.md](ui-layout.md): left and right panels each with a path header (clickable
  breadcrumb, right-aligned for long paths; favourite star), tab bar, file list, and status bar
  (`marked / total in files / folders`); a single splitter spanning all rows; below them the button bar (missing
  features still dimmed, "coming in Prompt …").
- **Active side** = source, other = target; clicking a side or pressing `Tab` switches panels, announced for screen readers.
- **Panel actions** (Prompt 040, like Total Commander): _Swap panels_ (`Ctrl+U` / `⌘U`; the active tab moves along with
  history, cursor, and filter), _with all tabs_ (`Ctrl+Shift+U` / `⌘⇧U`), _Target = source_ (`Ctrl+Alt+O` / `⌘⌥O`),
  and _Open in the left / right panel_ (`Ctrl+←/→` / `⌘⌥←/→`): opens the folder, ".." or archive under the cursor on
  that side, or the current folder for a file; focus remains on the active side.
- **Tabs per side**: clone (`+`), close (`−`, the last tab stays), context menu (Reload, Close, move/clone to other
  panel, move left/right), double-click reloads, middle-click closes; every tab keeps its path, sorting, column widths,
  cursor, and scroll position.
- **Session**: tabs of both sides, active side, splitter, favourites, and window size/position are saved in
  `session.json` in the app config directory and restored on startup; deleted folders → nearest existing parent folder
  with notice; corrupt file → defaults + warning (old file kept as `.bad`).
- **Folder memory** (Prompt 027): each tab remembers cursor, marks, and scroll position of its last 50 folders across
  restarts (`folder-memory.json`; only still-existing entries are re-marked; never for archives, servers, or result tabs).
  Setting _Remember cursor and marks per folder_ (off = forget). _Group files_, _Clean folders_, _Create several folders_,
  and _Select if_ open with the values from their last run (Clean folders still always starts with Trash).
- **Conditional marking ("Select if…")** (`Ctrl+Alt+S`, macOS `⌘⌥S`, Prompt 046): marks entries based on relationships
  and properties – such as all movies together with their cover image when a matching image exists in the same folder,
  movies without covers, orphaned images without a movie, RAW photos without JPEG, entries without a counterpart in the
  other panel, or by size, age/date, and name pattern (1–8 conditions with AND/OR, Replace/Add/Remove/Narrow, live
  preview, 7 quick presets, and custom presets saved in `settings.json`). Works in local folders, archives, on servers,
  in Flat View (per subfolder), and in result tabs. Entries currently being removed by a running job (struck through)
  count as gone: they are neither marked nor counted as counterparts.
- Without a saved session: both sides start in the current user's Home folder.
- **Navigation** (Prompt 003): ".." row, Back/Forward per tab (including mouse buttons 4/5) with cursor and scroll
  position, cursor and marks remembered per folder, folder menu ▾ with Home, favourites, and recently visited folders
  (`Alt+F1`/`Alt+F2`), path bar (`Ctrl/⌘+L`, `~` supported, file → opens folder with cursor on it).
- **Hidden files** (👁, `Ctrl+H` / `⌘⇧.`) and **quick filter** (⏷, `Ctrl/⌘+Alt+F`, e.g. `*.jpg -thumb`) per tab;
  **Type-ahead**: typing letters jumps to the matching name.
- **Folder size**: Space on a folder marks it and calculates its size (cancellable, does not follow symlinks);
  `Alt+Shift+Enter` for all marked folders.
- **Opening files** with the default app (Enter/double-click); executables only after confirmation.
- **Copy and Move** (`F5`/`F6`, Prompt 005/006): dialog with live counting (files, folders, size), target folder
  (text field + suggestions: other side, tabs, favourites, recently visited), new name for a single source (copy in
  the same folder), default action for existing files, and "in background". Runs as a job with progress, transfer rate,
  and remaining time (Tasks button, task list `Ctrl+F11` / `⌃K F6`), pause, resume, cancel; never a partial file under
  the real name. When a file already exists: Overwrite, Skip (default), Rename, If newer, Cancel – also "for all".
  Moving on the same drive renames directly; across drives each file is copied first and deleted afterward.
- **Retry failed tasks** (Prompt 048): in the task list, failed tasks and tasks finished with errors have a _Retry_
  button (also next to the error list). A completely failed task runs again in full; for _Done with errors_, only the
  failed items run – for copy/move, each file goes into its exact target subfolder, and emptied source folders are then
  removed; intentionally skipped and meanwhile-replaced entries remain untouched. Timeouts (SMB, `os error 60`) are now
  reported as timeouts.
- **Delete**: `F8`/`Delete` (macOS `⌘⌫`) moves to Trash, `Shift+F8`/`Shift+Delete` (macOS `⌘⌥⌫`) deletes permanently
  with a red dialog (Enter = Cancel); read-only entries prompt. Root, drives, Home, and system folders require a second
  confirmation.
- **Create folder** (`F7`, including `a/b/c`; suggests `S03` after `S01`, `S02`), **Create file** (`Shift+F4`),
  **Rename** (`Shift+F6` as dialog, `F2` inline in the list; the extension is not selected). Afterward the cursor lands
  on the result. All operations act on the marked entries, or else the entry under the cursor.
- **Multi-Rename** (`Ctrl+M`/`Ctrl+F6`, macOS `⌘F6`): patterns with `[N]` `[E]` `[C]` `[P]` `[Q]` `[R]` `[D]` `[T]`,
  ranges (`[N2-5]`), counter, casing (up to Chicago Manual of Style), umlauts/risky characters/spaces, four replacement
  rows with regex and "only if", macros, presets; live preview (GuiExpert Table, 10,000 entries) validated against disk.
  `README`, folders, and `.gitignore` stay intact, `a.tar.gz` keeps `tar.gz`; swaps `a↔b` and chains execute safely and
  never overwrite. **Undo** in the task list or via the command palette ("Undo last multi rename").
- **Group files** (`Alt+G`, `Ctrl+Alt+G`): groups marked entries (or all displayed entries) by running number, hyphen
  separator, first word, first letters, or into a new folder – preview table, minimum group size, ignore brackets;
  destination `<other panel or source folder>/<group>/<name>` via Copy or Move, conflicts handled by the job engine dialog.
- **Group series by season** (`Alt+Shift+G`, macOS `⌥⇧G`, Prompt 045): collects videos in the current folder **and its
  subfolders** (no links, no foreign drives, no hidden files) and detects season/episode from the name (`S01E01`, `s1e1`,
  `S01.E01`, double episodes, `1x01`, "Staffel 1 Folge 2", or fallback from the release folder) – `x264`, `1080p`,
  `1920x1080` never count. Series folder = marked folders, else the displayed folder. Target `S01`, `S02` … (template
  `S{nn}`, `Staffel {n}` …) in the other side's folder (default), inside the series folder itself, or in _other side +
  folder named after the series_; multiple series into one shared target folder are blocked. **Copy** by default
  (`Ctrl/⌘+Enter`), Move as a button; extras (`Sample/`, `*-sample.*`, `*.nfo` …) are ignored, subtitles optionally
  included. Preview with per-file status and warnings about duplicate/missing episodes and multiple series. After moving,
  _Clean folders_ optionally opens pre-loaded with the release folders containing only extras left behind (Trash, with preview).
- **Clean folders** (`Ctrl+Alt+R`, macOS `⌘⌥R`, context menu on folders and marks; 008, 077): takes the marked folders
  (else the folder under the cursor, else **every subfolder** of the panel folder – which itself never goes) and gives
  **a verdict per folder**: _residue_ (only empty folders and extras – goes as a whole, as **one** Trash entry),
  _partial_ (contains real content, genuinely empty subfolders beneath it go), or _keep_ – with reason ("3 files · 1.8 GB
  (.cbr)", "Sample larger than 300 MiB"). Profiles: _Empty folders only_ (default on first run, plus `.DS_Store`,
  `Thumbs.db`, `desktop.ini`), _Release leftovers_ (additionally `*.nfo`, `*.sfv`, `*.srr`, `*.md5`, `*-proof.jpg/jpeg/png`
  up to 1 MiB and samples **of videos only** – `*-sample.mkv`, `sample.mp4` … – up to 300 MiB; limits editable, relaxed
  values expand the rules and are called out), _Custom_ (names/patterns, "delete files by pattern" such as `*.bak`).
  Everything not explicitly listed as extras counts as content; hidden files and folders (`.git` is never entered),
  packages (`.app`, `.photoslibrary` …), links, foreign filesystems, and unreadable folders keep their parent folder
  safe; a folder with content is not gutted (optional). Folders can be deselected with Space; details show what goes and
  what stays. Trash by default, never above a start folder, never Home or a drive as a whole; the job re-evaluates every
  folder right before deletion (if a new file appeared → the folder stays intact).
- **Create several folders** (`Ctrl+F7`, macOS `⌘F7`): template with counter (`S[C]` → `S01` … `S05`), letter `[L]`,
  parent folder `[P]`, casing.
- **Search** (`Alt+F7`, Prompt 009): name as glob (`*.mp3;*.flac`), regex, or literal text, case sensitivity, full/partial
  match; files/folders/links, size, modified date (last N days, from–to), text in file content (with size limit), hidden
  entries, follow links (cycle-safe), max depth, exclusions (`.git; node_modules`), max hits; templates (Videos, Images,
  Audio, Comics …), custom templates, and recent searches (for the session). Hits stream into a **result tab**
  (magnifying glass, spinner, "Folder" column): mark, copy, move, delete just like in a normal folder, "Go to file"
  (`Ctrl+Shift+G` / `⌘⇧G`) opens the folder in a new tab with the cursor on the file, Enter on a folder does the same;
  `Stop`, `Search again` (`Ctrl+Shift+F7`), double-clicking the header modifies the search. Unreadable folders are
  reported; result tabs are not saved in the session.
- **Folder finder** (`Alt+F10`, legacy "Change Dir"): all subfolders up to depth 5 (slider 1–10/∞), fuzzy live filter,
  `↑ ↓ PgUp PgDn`, Enter switches there, Esc cancels.
- **Archives** (Prompt 016): pressing Enter on `.zip`, `.tar`, `.tar.gz`/`.tgz` opens the archive like a folder
  (read-only, notice in header, entries with unsafe names hidden and counted). `F5` inside an archive unpacks marked
  items, `Alt+F9` unpacks marked archives (optionally into a subfolder named after each archive), `Alt+F5` packs marked
  items as ZIP, TAR, or TAR.GZ. Zip Slip (`../`, absolute paths, drive letters), links inside archives, and zip bombs
  are rejected; existing files trigger the conflict prompt.
- **Compare files** (Prompt 037, _File_ menu, context menu on selection): exactly two marked files or the cursor files
  of both sides; side-by-side with line numbers, added/removed/changed highlighted, matching lines collapsed to 3 lines
  of context (_Whole file_ shows all), _Ignore whitespace_, _Ignore case_, `F7`/`Shift+F7` jump to next/previous
  difference; encoding and line ending shown per side (UTF-8 and Latin-1 with identical content compare equal). Binary
  files: count of differing bytes, ranges, hex around the first difference. _Open in…_ passes both files to the `diff`
  tool (FileMerge, WinMerge, Meld).
- **Checksums** (Prompt 039, _File_ menu): _Create checksums…_ for selection or cursor (folders recursively, symlinks
  never) – SHA-256/SHA-512/SHA-1/MD5 as one list (`CHECKSUMS.sha256`, `sha256sum` format, relative names) or per file
  (`x.iso.sha256`); _Verify checksums_ on a `.md5/.sha1/.sha256/.sha512` or `*SUMS` file (also BSD format) shows
  OK/changed/missing/unreadable, names outside the folder are never read, "Mark changed files"; _Copy SHA-256 to
  clipboard_ for the file under the cursor.
- **Flat view** (Prompt 038, `Ctrl+B` / `⌘B`, _View_ menu): displays all files beneath the folder in the same tab with a
  "Path" column (relative, "." = the folder itself, sorted folder by folder), _Show folders_ includes folders too,
  _Hidden_ also enters hidden folders. Symlinks are shown, never entered (no cycles); cap at 100,000 entries with notice,
  `Esc` stops listing. Marking, copy/move (same filenames from different subfolders prompt on conflict), delete, rename,
  Multi-Rename (within each subfolder), F3, pack, checksums, etc. work just like in a folder; creating folders is
  disabled. After own operations, on changes in the root folder, and with `Ctrl+R`, it re-lists in the background
  (cursor and marks preserved); changes by other apps in subfolders appear after `Ctrl+R`. Pressing `Ctrl+B` again,
  _Normal view_, or `Alt+←` returns (cursor restored); `Enter` on a folder navigates into it, `Backspace` goes to the
  parent folder.
- **Duplicates** (`Alt+Shift+F7`): same content (size → head/tail SHA-256 → full SHA-256) or same size only, optionally
  same name; result tab with "Group" column, "Keep: newest / oldest / first" marks all but one file per group, `F8`
  deletes to Trash (warns if nothing would remain of a group).
- **Disk usage** (Prompt 033, `Ctrl+Shift+D` / `⌘⇧D`; "Disk usage of drive…" from palette and menu): scans marked
  folders, else the folder under the cursor or the whole drive, as a background job (results grow live, Stop keeps
  what was scanned). "Usage" tab using the regular list – sorted by size, _Share_ (bar) and _Items_ columns – alongside
  rings or treemap and the basket in the opposite panel. Enter/click drills into a folder, Backspace/center/breadcrumb
  steps out, _Largest files_ shows the largest files in the subtree. Marks apply across all levels; `F8` or _Remove…_
  deletes them (Trash, danger check as usual, anything changed since the scan is skipped), and totals update without
  rescanning. Allocated size (blocks) by default, hardlinks counted once, links never followed, other mounts only shown.
- **Server connections** (Prompt 034, `Ctrl+K`/`Ctrl+N` / `⌘K`/`⌘N`, "Go" menu, folder menu ▾ "Servers" section,
  `sftp://…`/`ftp://…` in path bar): FTP, FTPS (explicit/implicit), and SFTP as folders in the panel – tabs, history,
  favourites, cache just like network drives. "Connect to server" dialog with profile list and form (type, host, port,
  user, anonymous, key file/SSH agent, start folder, timeout, connections, keepalive), _Test_, _Add as favourite_.
  Passwords/passphrases are prompted on connect and stored **only in the OS keychain** (session-only without keychain);
  `connections.json` never stores secrets. Unknown SSH host keys and untrusted FTPS certificates show their fingerprint
  for confirmation; a changed host key is rejected; plaintext FTP is highlighted in red. `F5`/`F6` in both directions
  and between servers (as job, `.part` file, conflicts), `F7`, `F2`, `F8` (permanent – servers have no trash), `F3` and
  Enter via a copy in the app cache, folder size. Nothing auto-connects after a restart: server tabs show "Connect".
  Disabled on servers: attributes, shell, terminal/file manager, pack/unpack, search, disk usage, Multi-Rename, drag
  out to the OS.
- **Being removed**: while a delete, move, or clean job is running, its entries appear struck through, italic, muted,
  and hatched in the list; a small spinner in the _Size_ column tracks job progress (`…` while planning or trashing a
  single entry). In the disk-usage chart the affected segments and their children pulse, and in the basket they appear
  struck through.
- **Marks after starting a job**: once copy, move, or delete starts as a job, the entries are unmarked – your next
  selection won't sweep in items the queue is already processing. Failed entries are reported and can be retried in the
  task list; they are not re-marked.
- Individual file errors are collected and listed in the task list; quitting with running jobs prompts for confirmation.
- Bottom-right notifications dismiss automatically after a few seconds – 6 to 20 depending on text length (or earlier
  via _Dismiss_).
- **Drives / volumes** (Prompt 011): the folder menu ▾ (`Alt+F1`/`Alt+F2`) lists drives with filesystem type and free
  space – Linux mountpoints (excluding `proc`, `tmpfs`, snaps …), macOS `/Volumes`, Windows drive letters. A dead
  network drive appears after 1.5 s as "not reachable" without blocking the UI.
- **Two-column filterable folder menu ▾**: spans window width, with Home, drives, servers, other side's tabs, and
  favourites on the left, and recently visited folders on the right (single column below 720 px window width). Focus
  starts in the filter field: typing filters all sections (every word, case-insensitive), `↑`/`↓` move through both
  columns, `→`/`←` switch columns, `Enter` opens, `Esc` closes. Long paths are middle-truncated (the end remains
  readable) with full path in tooltip. Code: `features/workspace/folder-menu.ts`, `folder-menu-logic.ts`.
- **Show in file manager** (`Ctrl/⌘+Shift+F`: Finder `open -R`, Explorer `/select`, Linux D-Bus `FileManager1`, else
  the folder) and **Open terminal here** (`Ctrl/⌘+Shift+C`: macOS Terminal, Windows Terminal or `cmd`, Linux `$TERMINAL`
  → `x-terminal-emulator` → konsole/gnome-terminal/… per desktop; custom terminal in `tools.json`, e.g.
  `"terminal": {"program": "open", "args": ["-a", "iTerm", "{dir}"]}`).
- **External tools**: `tools.json` in the app config directory (Tool configuration… → "Open tools.json" creates it with
  defaults). Per tool: `program` + `args` (array, **no shell**), per-argument placeholders `{file}`, `{files}`, `{name}`,
  `{dir}`, `{targetDir}`, `perFile` (at most 50 launches per invocation), `fileLimit`, `shortcut` (keymap notation),
  `workingDir` (absolute after substitution). `program` is a bare name (looked up in `PATH`) or an absolute path.
  **Recommended: `{file}`/`{files}`** (full paths) instead of `{name}` – `{name}` at argument start gets prefixed to
  `./-name` if it begins with `-`. Tools delegating to the default app (`xdg-open`, `open` without `-t`/`-a`, `explorer`, … or
  `"defaultApp": true`) prompt before running executables/scripts just like `Enter`. Legacy entries (`cmd`, `para`,
  `$file`, `$dir`) are migrated on load. Tools appear in the command palette, the Actions menu, under **Open with tool…**
  (`Ctrl/⌘+Shift+X`), and on their shortcut; `F4` launches the `edit` tool (macOS text editor, Windows Notepad, Linux
  default app – for a dedicated editor, set e.g.
  `{"id": "edit", "label": "Edit", "program": "gnome-text-editor", "args": ["{files}"]}`).
- **Clipboard**: copies names (`Ctrl/⌘+Alt+N`) or full paths (`Ctrl/⌘+Alt+C`) of marked entries (else cursor, including
  folders) as lines; as JSON via command palette / Actions menu.
- **Paste files** (`Ctrl/⌘+V`): copies files and folders copied in Finder, Explorer, or a file manager into the active
  panel's folder – opens the normal Copy dialog (target pre-filled), Enter starts. Also in the "Edit" menu and empty-area
  context menu. Always Copy, never Move; inside text inputs `Ctrl/⌘+V` continues pasting text.
- **Shell bar** (Prompt 021, `Shift+F11`): command line above the button bar in the active panel's folder (in the search
  folder for result tabs, disabled in archives). Streamed output (colored stderr, exit code), Esc or `Ctrl+C` kills
  along with child processes; `cd`, `cd ..`, `cd ~`, `cd -` navigate the panel, `clear`/`cls` clears. ↑/↓ browse history
  (100 commands, `shell-history.json`), history suggestions, `Ctrl/⌘+Shift+Enter` and `Ctrl/⌘+Alt+Enter` insert marked
  names/paths quoted. Pipes rather than a terminal: interactive programs (vim, ssh, top) belong in **Open terminal here**.
  macOS/Linux read the login shell's `PATH` once (Homebrew, cargo; zsh reads `.zprofile`, not `.zshrc`), Windows offers
  `cmd.exe` or PowerShell; toggleable under Settings › Shell.
- **View** (`F3`): text with line numbers, search (`Ctrl/⌘+F`, Enter/`F3` = next hit), word wrap, encoding (Auto, UTF-8,
  UTF-16 LE/BE, Windows-1252, Latin-1), hex view for binary files, images with fit/zoom; `←`/`→` steps through the
  panel's files (cursor follows), `Esc` closes. Type is detected by **content** (`bild.txt` that is actually a PNG is
  shown as an image, with a notice); large files load only the start (1 MiB text, 4 KiB hex) – even a 2 GB file opens
  instantly.
- **Quick view** (`Ctrl+Q`, macOS `⌃Q`): the opposite panel previews the file under the cursor.
- **Properties** (`Alt+Enter`, macOS also `⌘I`): type, size (folders via button as a job), timestamps, permissions
  `rwxr-xr-x` and owner or Windows attributes, symlink target; **Change…** button. **Change attributes** (024,
  `Ctrl+Shift+F2`, macOS `⌘⇧F2`): rwx permissions for owner/group/others, set-ID/sticky (with warning), octal; Windows
  Read-only/Hidden/System/Archive, macOS "hidden"; modified/accessed time (created time on Windows/macOS) to a specific
  date or "now" – tri-state checkboxes for multiple items (only touched fields change), optionally recursive on folder
  contents (files only / folders only / both). Symlinks are never followed. Runs as a job.
  **Edit** (`F4`) runs the `edit` tool (default: system default app, see External tools).
- **Built-in editor** (090, `Ctrl+F4`, macOS `⌘F4`): the text file under the cursor in a window of its own (up to 8; the
  same file brings its window to the front) – syntax colours, find and replace, several carets, undo. The scheme's
  colours apply. Reads and writes UTF-8, UTF-16 LE/BE, Windows-1252, Latin-1; byte order mark, line ends, permissions,
  attributes and links stay, saving replaces the file in one step (`Ctrl/⌘+S`). At the bottom: read again or save in
  another encoding, change line ends, wrap lines. If the file changed meanwhile, the editor asks before it overwrites;
  closing or quitting with unsaved text asks, too. Up to 32 MB, no files in archives or on servers. In the browser
  version (`F4`) each file has a browser tab. The find bar speaks English and German only.
- **Auto-refresh** (012): visible folders of both panels are watched (`notify`, non-recursive); files created, modified,
  renamed, or deleted by other apps appear in < 1 s – cursor, marks, and scroll position stay intact, and a deleted
  cursor entry hands focus to the next row. Bulk changes (e.g. 50,000 extracted files) reload at most every 1.5 s; a
  deleted folder steps up to the nearest existing parent. Network drives are not watched (notice in status bar, `Ctrl/⌘+R`).
- **Drag & Drop** (012): dragging marked items (or a row) into the other panel or onto a folder row opens the Copy
  dialog (hold `Shift`, macOS `⌘`: Move); `Esc` cancels. Dropping files from Finder/Explorer/file manager onto a panel
  or folder row opens the Copy dialog. Dragging out of the app into the OS: not yet.
- **Image from a browser** (088, macOS): drag a picture out of a web page onto a panel or a folder row – it is loaded
  from its address and saved there as a task (progress, cancel, retry), without a dialog. Only what really is a picture
  is kept, the extension follows the content, an existing file is never replaced (`name (1).jpg`). Pictures behind a
  sign-in or with hotlink protection fail with a message.
- **Context menu** (right-click, `Shift+F10`, ContextMenu key): tailored to file, folder, marks, empty area, or result
  tab, with shortcuts and submenus (**Open with tool** listing tools, **Copy to clipboard**); unavailable entries are
  dimmed. Right-click moves the cursor while keeping marks – when items are marked, the menu acts on the marked entries
  (header "N marked entries").
- **Menu bar** File · Edit · View · Go · Tools · Window · Help with all actions and their shortcuts: native on macOS
  (App menu with About, Settings `⌘,`, Services, Hide, Quit; Edit with Copy/Paste for text fields), in-app on
  Windows/Linux (`Alt+M` focuses it). Shortcuts come from the keymap including user overrides.
- Rust command `list_directory(path: Option<String>)` returns name, path, kind (file/directory/symlink incl. target
  kind), size, modified time, and hidden flag (dot-files as well as native hidden flags on Windows/macOS).
- File list powered by [GuiExpert Table](https://gui.expert) (virtual scrolling, smooth at 100,000 entries): Name,
  Extension, Size (`<DIR>` for folders), Modified columns; resizable column widths preserved across folder changes.
- Sort by **double-clicking** a column header; folders stay on top in both directions, names sorted naturally (`file2`
  before `file10`), empty values at the bottom.
- Row cursor (active/inactive), marked entries highlighted red with checkmark, hidden entries dimmed.
- Loading, empty, and error states (e.g. "Access denied") without crashing; the previous view remains intact on errors.
- Unicode, diacritics, spaces; path logic exclusively via `std::path`.
- **Colour schemes** (Prompt 013, 019): the eight designs from the legacy version (**Light** – default on first start –,
  Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat, Norton) plus "Modern light/dark", Crimson, and schemes inspired
  by editor themes (One Dark, One Dark Vivid, True Dark/Black/Light, Matrix, Amber, Solarized Light, Mystico – C64,
  Rainglow Bold/Earthsong/Legacy/Heroku/Piggy; origins: [themes.md](themes.md)); "Follow the system" (tracks
  `prefers-color-scheme` live, pairing Light/Coffee) or a fixed scheme – via 🎨 in the button bar, the command palette
  ("Colour scheme: …"), or `Ctrl+Alt+Shift+T` / `⌘⌃⌥T` (next scheme). The **Colour schemes…** dialog is a live editor:
  every color (list, active/inactive cursor, marked, hidden, symlink, header, tabs, status bar, buttons, dialogs,
  scrollbar, tooltip) with color picker and text input, instant preview, contrast check (WCAG AA) listing failing pairs;
  "Save as new"/"Save"/"Delete"/"Reset". **Import** reads the file under the cursor (including legacy `{name, colors}`
  files – yielding the exact same look as the built-in one), **Export** writes `<Name>.theme.json` into the active
  panel's folder, **Export (old format)** writes the legacy `--fnf-*` format. All schemes pass WCAG AA; where legacy
  colors fell short, they were minimally adjusted ([contrast report](legacy-themes-contrast.md)).
  Saved in `themes.json` in the app config directory.
- **Live colour editor** (Prompts 084–087, _View ▸ Colour scheme ▸ Edit colours live…_): a second window edits a copy of
  the active scheme while the app beside it shows every change at once. **Colour pointer** (`Ctrl+Shift+E` / `⌘⇧E`, or in
  3 seconds – time to open a menu): click an area, a small card names its colours (text, background layers, line) as
  clickable rows; `Alt`/`⌥` keeps the state under the mouse. Editor with saturation/brightness area, hue and opacity,
  HEX/RGB/HSL, before/now, used colours, links between colours (unlink, link again) and contrast (WCAG). **Find other items with this colour** lists everything that looks the same; ticked ones change together in one step, links stay. **Eyedropper**
  from the main window (wheel or `↑` `↓` choose the layer), on macOS and Windows also from the whole screen. All 136 colours with search and filters, undo/redo
  per drag, _Save as copy_ – built-in schemes are never changed; closing or quitting with unsaved changes asks.
- **Settings** (`Ctrl+,` / `⌘,`, Prompt 015): dialog with search across all sections; every change takes effect
  immediately (or says "takes effect on next restart"). View (binary/decimal/bytes sizes, locale or ISO dates, row
  height, `[folder]`, names without extension, menu bar), Behavior (Trash, confirmations, double-click, Space key,
  startup folder), Keyboard (conflicts, edit/reset shortcuts), Tools, Colours, Data (export/import everything as a
  single file). Saved in `settings.json`; corrupt file → defaults + warning (`.bad`).
- **Actions menu ▴** in the button bar (Prompt 020): four columns as in the legacy version (Navigation/View,
  Selection/Panels/Tabs, File operations, Configuration + Tools) with dividers, compact labels, and dark shortcut badges
  (`^` `⌘` `alt` `⇧`, chords as two badges); arrow keys, `Home`/`End`, `Enter`, `Esc`.
- **41 languages**: UI, menus, error messages, date, plural and number formatting – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara, Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti, Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe, Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська.
  Default: the language of the system; switches without restarting. A language is loaded when it is chosen; texts that
  are not translated yet appear in English (`pnpm i18n:missing` lists them).

### Keyboard shortcuts (as of Prompt 002)

Every feature is an action with a stable ID; shortcuts come from a per-OS keymap
(`src/app/core/actions/keymaps/`) and can be customized in the **Keyboard shortcuts** dialog (⌨ in the button bar,
`Ctrl+Shift+K` / `⌘⇧K`) – saved in `keymap.json` in the app config directory. All actions can be found via the
Command Palette (`Ctrl+Shift+P` / `⌘⇧P`). Actions from upcoming prompts are already listed and dimmed.
Plain keys (Space, Enter, Tab) only act when the file list has focus; list navigation
(`↑ ↓ PgUp PgDn Home End`) stays with the table.

In the dialog (Prompt 092) **+ Add** records one more shortcut (at most 8 per action), **×** removes one, **Reset** brings
the defaults back. Every key is checked before anything is saved: a key that could never work is refused with the reason
(macOS menu, cursor keys of the list, a single character = quick search, first key of a chord, in the browser version the
keys the browser keeps), a key that belongs to somebody else asks (**Use here** takes it away there in the same step). `Esc`
ends the recording first, then the dialog. Shortcuts of tools and the starter menu are listed at the end and changed in
their own dialogs; actions win over them. Everything works with the keyboard and is announced to screen readers. On a German
keyboard `⌘[` `⌘]` are `⌘Ü` `⌘+`, and `⌘;` `⌘'` are `⌘Ö` `⌘Ä`.

Above the list the dialog draws the **keyboard** and what every key does (windows from 1000 × 700, with the number pad
from 1360; `Ctrl/⌘+K` hides it, the setting stays):

- One **layer** at a time: choose the modifiers next to the keyboard, or just hold them down. The number of shortcuts on
  the layer stands beside it.
- A key shows the name of its action, the coloured edge its group. Empty = free, hatched = reserved, a dot = changed, a
  wrench = tool or starter menu. The tooltip has the full name and what the key does on the other layers.
- **Click a key** (or arrows and `Enter`) to list only what is on this key, on all layers; the chip _Key: F5 ×_ takes the
  filter away. The row with the focus lights up its keys.
- **While recording** a click on a key records it, too, with the layer that is shown and the same check as for a pressed
  key. This is the way for a key that the system keeps for itself; it works only once the system lets it go.
- **Layout** is QWERTZ (German) or QWERTY (US). _Automatic_ recognises it by the keys you type. It changes the labels of
  this dialog, not the shortcuts; menus and the palette keep the US notation, which the tooltip names here.
- What is on no key of the drawing (chords like `⌃K F6`, the number pad in a small window) is listed below it.

| Action                                | Windows / Linux                                                | macOS                    |
| ------------------------------------- | -------------------------------------------------------------- | ------------------------ |
| Open                                  | `Enter`                                                        | `Enter`                  |
| Parent folder                         | `Backspace`                                                    | `Backspace`              |
| Open folder in new tab                | `Ctrl+Enter`                                                   | `⌘Enter`                 |
| Reload                                | `Ctrl+R`                                                       | `⌘R`                     |
| History back                          | `Alt+ArrowLeft`                                                | `⌘[`, `⌘;`               |
| History forward                       | `Alt+ArrowRight`                                               | `⌘]`, `⌘'`               |
| Go to path…                           | `Ctrl+L`, `Ctrl+Alt+D`                                         | `⌘L`, `⌃⌥D`              |
| Find folder (change dir)…             | `Alt+F10`                                                      | `⌥F10`                   |
| Go to file (search result)            | `Ctrl+Shift+G`                                                 | `⌘⇧G`                    |
| Flat view (all files below)           | `Ctrl+B`                                                       | `⌘B`                     |
| Folder menu, left panel               | `Alt+F1`                                                       | `⌥F1`                    |
| Folder menu, right panel              | `Alt+F2`                                                       | `⌥F2`                    |
| Calculate folder sizes                | `Alt+Shift+Enter`                                              | `⌥⇧Enter`                |
| Context menu                          | `Shift+F10`, ContextMenu key                                   | `⇧F10`                   |
| Menu bar                              | `Alt+M`                                                        | – (native)               |
| Settings…                             | `Ctrl+,`                                                       | `⌘,`                     |
| Toggle filter                         | `Ctrl+Alt+F`                                                   | `⌘⌥F`                    |
| Toggle hidden files                   | `Ctrl+H`                                                       | `⌘⇧.`                    |
| Toggle shell                          | `Shift+F11`                                                    | `⇧F11`                   |
| Insert names into shell               | `Ctrl+Shift+Enter`                                             | `⌘⇧Enter`                |
| Insert full paths into shell          | `Ctrl+Alt+Enter`                                               | `⌘⌥Enter`                |
| Copy names to clipboard               | `Ctrl+Alt+N`                                                   | `⌘⌥N`                    |
| Copy full paths to clipboard          | `Ctrl+Alt+C`                                                   | `⌘⌥C`                    |
| Paste files from clipboard            | `Ctrl+V`                                                       | `⌘V`                     |
| Show in file manager                  | `Ctrl+Shift+F`                                                 | `⌘⇧F`                    |
| Open terminal here                    | `Ctrl+Shift+C`                                                 | `⌘⇧C`                    |
| Command Palette…                      | `Ctrl+Shift+P`                                                 | `⌘⇧P`, `⌘⌃G`             |
| Go to anything… / Do anything…        | – (Palette with files/folders only, or `>` for actions only)   | –                        |
| Actions menu ▴                        | `Ctrl+F12`                                                     | `⌃K ⌃M`                  |
| Toggle mark and move up / in place    | `Shift+Space` / `Ctrl+Shift+Space`                             | `⇧Space` / `⌘⇧Space`     |
| Call action…                          | `F10`                                                          | `F10`                    |
| Toggle mark and move down             | `Space`, `Insert`                                              | `Space`, `⌃0`            |
| Mark and move down                    | `Shift+ArrowDown`                                              | `⇧ArrowDown`             |
| Mark and move up                      | `Shift+ArrowUp`                                                | `⇧ArrowUp`               |
| Mark to the first entry               | `Shift+Home`                                                   | `⇧Home`                  |
| Mark to the last entry                | `Shift+End`                                                    | `⇧End`                   |
| Mark all                              | `Ctrl+A`, `Ctrl+NumpadAdd`                                     | `⌘A`, `⌘NumpadAdd`       |
| Unmark all                            | `Ctrl+Shift+A`, `Ctrl+NumpadSubtract`                          | `⌘⇧A`, `⌘NumpadSubtract` |
| Invert marks                          | `NumpadMultiply`                                               | `NumpadMultiply`         |
| Mark by pattern…                      | `NumpadAdd`                                                    | `NumpadAdd`              |
| Unmark by pattern…                    | `NumpadSubtract`                                               | `NumpadSubtract`         |
| Switch panel                          | `Tab`                                                          | `Tab`                    |
| Left panel                            | `Alt+1`                                                        | `⌥1`                     |
| Right panel                           | `Alt+2`                                                        | `⌥2`                     |
| Swap panels / with all tabs (040)     | `Ctrl+U` / `Ctrl+Shift+U`                                      | `⌘U` / `⌘⇧U`             |
| Target = source (040)                 | `Ctrl+Alt+O`                                                   | `⌘⌥O`                    |
| Open in the left / right panel (040)  | `Ctrl+←` / `Ctrl+→`                                            | `⌘⌥←` / `⌘⌥→`            |
| Next tab                              | `Ctrl+Tab`                                                     | `⌃Tab`                   |
| Previous tab                          | `Ctrl+Shift+Tab`                                               | `⌃⇧Tab`                  |
| Clone tab                             | `Ctrl+T`                                                       | `⌘⌥T`                    |
| Close tab                             | `Ctrl+W`                                                       | `⌘⌥W`                    |
| Toggle favourite                      | `Ctrl+D`                                                       | `⌘D`                     |
| Find…                                 | `Alt+F7`, `Ctrl+F`                                             | `⌥F7`, `⌘F`              |
| Search again                          | `Ctrl+Shift+F7`                                                | `⌘⇧F7`                   |
| View                                  | `F3`                                                           | `F3`                     |
| Quick view in the other panel         | `Ctrl+Q`                                                       | `⌃Q`                     |
| Edit (default app until 011)          | `F4`                                                           | `F4`                     |
| Edit in the built-in editor (090)     | `Ctrl+F4`                                                      | `⌘F4`, `⌃F4`             |
| Create file…                          | `Shift+F4`                                                     | `⇧F4`                    |
| Copy…                                 | `F5`                                                           | `F5`                     |
| Move…                                 | `F6`                                                           | `F6`                     |
| Rename…                               | `Shift+F6`                                                     | `⇧F6`                    |
| Create folder…                        | `F7`, `Shift+F7`                                               | `F7`, `⇧F7`              |
| Delete…                               | `F8`, `Delete`                                                 | `F8`, `⌘Backspace`       |
| Multi rename…                         | `Ctrl+F6`, `Ctrl+Alt+M`, `Ctrl+M`                              | `⌘F6`                    |
| Create several folders…               | `Ctrl+F7`                                                      | `⌘F7`                    |
| Group files…                          | `Alt+G`, `Ctrl+Alt+G`                                          | `⌥G`, `⌘⌥G`              |
| Clean folders…                        | `Ctrl+Alt+R`, `Ctrl+Alt+Shift+D`                               | `⌘⌥R`, `⌘⌥⇧D`            |
| Properties…                           | `Alt+Enter`                                                    | `⌥Enter`, `⌘I`           |
| Change attributes…                    | `Ctrl+Shift+F2`                                                | `⌘⇧F2`                   |
| Pack…                                 | `Alt+F5`                                                       | `⌥F5`                    |
| Unpack…                               | `Alt+F9`                                                       | `⌥F9`                    |
| Find duplicates…                      | `Alt+Shift+F7`                                                 | `⌥⇧F7`                   |
| Disk usage…                           | `Ctrl+Shift+D`                                                 | `⌘⇧D`                    |
| Keyboard shortcuts…                   | `Ctrl+Shift+K`                                                 | `⌘⇧K`                    |
| Open with tool…                       | `Ctrl+Shift+X`                                                 | `⌘⇧X`                    |
| Tasks…                                | `Ctrl+F11`                                                     | `⌃K F6`                  |
| Next colour scheme                    | `Ctrl+Alt+Shift+T`                                             | `⌘⌃⌥T`                   |
| Colour pointer (live colour editor)   | `Ctrl+Shift+E`                                                 | `⌘⇧E`                    |

Mouse: double-click opens, `Ctrl/⌘+click` toggles mark, `Shift+click` marks a range, double-click on a column header
sorts. Tab bar: `←` `→` `Home` `End`, `Delete`, `Shift+F10`; splitter: drag, `←` `→` `Home` `End`,
double-click/`Enter` = 50 / 50. Holding Shift / Alt / Ctrl (macOS: ⌘ or ⌃) shows the corresponding button set in the
button bar (Total Commander principle); with Ctrl/⌘/⌃, **Edit\*** is the built-in editor.

## Installation for users

There is **no published release** yet. Packages are produced by the release workflow (template
[`docs/ci/release.yml`](ci/release.yml), process: [docs/release.md](release.md)) as a draft GitHub release:

| OS                                  | Package                                                          | Installation                                                                                                         |
| ----------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| macOS 12+ (Apple Silicon and Intel) | `Files and Folders_<v>_universal.dmg`                            | Open DMG, drag app into "Applications"                                                                               |
| Windows 10/11                       | `Files and Folders_<v>_x64-setup.exe` (no admin) or `.msi`       | Run installer; WebView2 is downloaded automatically if needed                                                        |
| Linux (x86_64)                      | `.deb` (Debian/Ubuntu), `.rpm` (Fedora/openSUSE), `.AppImage`    | `sudo apt install ./files-and-folders_<v>_amd64.deb` or `sudo dnf install ./….rpm`; AppImage: `chmod +x` and launch |

**Known platform limitations**

- **Unsigned packages** (until certificates are configured): macOS reports "unidentified developer" → right-click in
  Finder → _Open_ (or System Settings → Privacy & Security → _Open Anyway_); Windows SmartScreen → _More info_ →
  _Run anyway_.
- **macOS:** access to Desktop, Documents, Downloads, and external/network volumes prompts on first access. Trash uses
  Finder (one-time permission to "control Finder"). Only lightly tested in practice so far.
- **Windows:** on drives without a Recycle Bin (network, some USB sticks), "Delete to Trash" may delete permanently
  (custom check still pending, Design 006 E1). Only lightly tested in practice so far (CI compiles and runs tests, see
  `docs/ci/`).
- **Linux:** requires WebKitGTK 4.1 (Ubuntu 22.04+, Debian 12+, Fedora 36+). AppImage requires FUSE (`libfuse2`) or
  `--appimage-extract-and-run`.
- **Check for updates** (075): Help menu or macOS app menu "Check for updates…", button in the About dialog, or Command
  Palette – a single request to GitHub (fixed URL, no personal data), notice with link to the release page, "Skip this
  version". Automatic once a day only if enabled in Settings (General). Downloading and installing is done manually
  (no auto-updater, see `docs/release.md`).

The version is shown in the **About** dialog (Help menu, macOS "About Files and Folders", or Command Palette).

### Server version (Unraid, Docker)

The file manager as a container for the shares of a NAS, used in the browser (089): [unraid.md](unraid.md),
[server.md](server.md). It has everything above except what needs a program on the server or the computer in front of
you: shell line, terminal, tools, starter menu, double-click actions, server connections, downloads from URLs, metadata
with ExifTool, Mole, MCP, the live colour editor.

## Prerequisites (development)

| Tool    | Version                                                                              |
| ------- | ------------------------------------------------------------------------------------ |
| Node.js | `^22.22.3`, `^24.15.0`, or `>=26` (required by Angular 22)                           |
| pnpm    | 10.x (see `packageManager` in `package.json`; e.g. `corepack enable`)                |
| Rust    | stable ≥ 1.90 (`rustup`)                                                             |
| System  | [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/) for your OS         |

- **macOS:** Xcode Command Line Tools (`xcode-select --install`).
- **Windows:** Microsoft C++ Build Tools and WebView2 (usually already present on Windows 10/11).
- **Linux (Debian/Ubuntu):**
  `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`

## Installation and startup

```bash
pnpm install
pnpm tauri dev        # starts Angular dev server (port 1420) + desktop app
```

Running `pnpm start` alone only launches the frontend in the browser; there is no backend there, and the app displays
"The desktop backend is not available".

## Checks

```bash
pnpm format:check     # Prettier
pnpm lint             # ESLint (angular-eslint)
pnpm test             # Angular unit tests (Vitest, jsdom)
pnpm build            # Frontend production build
pnpm rust:fmt         # cargo fmt --check
pnpm rust:lint        # cargo clippy -D warnings
pnpm rust:test        # cargo test
pnpm version:check    # Version identical in package.json, tauri.conf.json, Cargo.toml/.lock
pnpm scripts:test     # Script tests (version, release notes, license report)
pnpm check            # All of the above in sequence
```

Release build: `pnpm tauri build` (bundles in `src-tauri/target/release/bundle/`; Linux: deb, rpm, AppImage).
Set version: `pnpm version:set X.Y.Z`; release notes: `pnpm release:notes`; license report:
`pnpm licenses:report > docs/licenses.md`. Signing and notarization are prepared, not yet configured –
[docs/release.md](release.md), CI templates: [docs/ci/](ci/README.md). App icon: source
`src-tauri/icons/source/app-icon.png` (1024 px, = `docs/icons/icon-new.png`) → `pnpm tauri icon
src-tauri/icons/source/app-icon.png -o src-tauri/icons` (then delete the `android/`, `ios/` folders and `64x64.png`);
About dialog `public/app-icon.png` (192 px), `public/favicon.ico` (16/32/48, borderless), and `site/favicon.png`
(64 px, borderless) are generated from the same file.

## Project structure

```
src/                       Angular frontend
  app/core/fs/             DTO types, error mapping, FsApi (sole place calling invoke())
  app/features/browser/    FileBrowserStore (Signals), FileBrowser
    file-list/             FileList (GuiExpert Table), Controller, Bridge, columns, renderers
  app/shared/              Formatting (size, date)
  styles.css               Design tokens (CSS Custom Properties)
src-tauri/                 Rust backend (Tauri 2)
  src/commands.rs          Tauri commands (thin layer)
  src/listing.rs           Directory listing (pure std, tested)
  src/paths.rs             Path validation, parent/breadcrumb logic
  src/model.rs, error.rs   DTOs and structured errors
docs/                      Architecture, roadmap, feature parity, analysis of legacy code
prompts/                   Feature prompts for upcoming stages (index: prompts/README.md)
CLAUDE.md                  Repository development guide (rules, commands, GuiExpert Table)
```

## References and licenses

Functional references (feature scope only, no code copied):

- npm [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) – MIT (per package.json)
- [krocon/node-files-and-folders](https://github.com/krocon/node-files-and-folders) – MIT (per package.json)
- [krocon/files-and-folders](https://github.com/krocon/files-and-folders) – "ISC" in package.json, no LICENSE file
- [krocon/files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) – Custom Source-Available License (CSAL) v1.0 (copyright holder: GUI Expert GmbH); used as reference, code adoption only with Marc's explicit approval
- [GuiExpert Table](https://github.com/guiexperttable/mono) – MIT (current releases)

This project is licensed under the [MIT License](../LICENSE). Dependency licenses: [licenses.md](licenses.md).
