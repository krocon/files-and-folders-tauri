# CLAUDE.md – Files and Folders (Tauri)

> Leitfaden für Claude (und Menschen) zur Arbeit an **Files and Folders**: einem plattformübergreifenden
> Dateimanager für macOS, Windows und Linux in Richtung Total Commander.
> Autor: Marc Kronberg · Repo: https://github.com/krocon/files-and-folders-tauri
> MIT
>
> Neuauflage des älteren Projektes , siehe Folder: '/old_project', (https://github.com/krocon/files-and-folders-mr)
> (Node, WebSockets) als **Desktop-App**: Tauri 2 + Angular 22 + Rust. Die Dateiliste ist eine
> **GuiExpert Table** (`@guiexpert/table`, Quellcode im Mono-Repo `guiexperttable/mono`, gleicher Autor).

---

## 1. Stand

- Phase 1 (Walking Skeleton), Prompt 001 (Dateiliste mit der GuiExpert Table), Prompt 004 (Fensteraufbau, Tabs,
  Sitzungszustand), Prompt 002 (Aktionssystem, Keymaps je OS, Befehlspalette, Button-Leiste), Prompt 003
  (Navigation, Verlauf, Filter/Hidden, Ordnergröße, Datei öffnen), Prompt 005 (Job-Engine: Kopieren mit
  Fortschritt, Pause, Abbruch, Konflikten), Prompt 006 (Kopieren/Verschieben/Löschen mit Papierkorb, Ordner/Datei
  anlegen, Umbenennen inkl. F2 in der Liste), Prompt 007 (Multi-Rename mit Vorschau, Vorlagen, Rückgängig),
  Prompt 008 (Dateien gruppieren, Ordner aufräumen, Multi-MkDir), Prompt 009 (Suche mit Ergebnis-Tabs,
  Ordner-Finder), Prompt 010 (Ansicht F3, Schnellvorschau, Eigenschaften), Prompt 011 (Laufwerke im Ordnermenü,
  Finder/Explorer/Terminal, externe Tools ohne Shell, F4 = Tool `edit`, Zwischenablage), Prompt 012
  (Verzeichnis-Überwachung, Drag & Drop; Ziehen ins System → 028), Prompt 013 (Farbschemata: Mechanik,
  Live-Editor, System folgen), Prompt 014 (Kontextmenü, Menüleiste nativ/HTML aus einem Menümodell), Prompt 019
  (die acht alten Designs, `--fnf-*`-Import/Export, WCAG-Korrektur), Prompt 016 (Archive ZIP/TAR als Ordner,
  Packen/Entpacken, Duplikate), Prompt 015 (Einstellungen, Deutsch/Englisch zur Laufzeit), Prompt 017 (Version aus einer Quelle, App-Icon, Pakete je OS, About,
  CI-/Release-Vorlagen in `docs/ci/`, `docs/release.md`), Prompt 018 (Feature-Parität gegen `old_project/`,
  Matrix in `docs/feature-parity.md`), Prompt 020 (Actions-Menü wie mr), Prompt 021 (Shell-Leiste mit Pipes) und Prompt
  029 (bedienbar bei langen Jobs/langsamen Laufwerken, Branch `feat/reaktionsfaehig-bei-jobs`) und Prompt 030 (Ordner-Cache
  für langsame Laufwerke; `getattrlistbulk` gemessen und wieder ausgebaut) und Prompt 028 (Ziehen ins System, nur
  Kopieren) und Prompt 022 (Konfigurations-Editoren: Buttons, Dateitypen, dauerhafte Suchvorlagen, Vollbild F11), Prompt
  024 (Attribute ändern: Rechte/Oktal, R/H/S/A, macOS versteckt, Zeitstempel als Job `attributes`; Eigentümer/Gruppe
  offen), Prompt 025 (Archive: 7z lesen/packen, RAR lesen, Passwörter nur im Speicher, Einträge ansehen/öffnen über
  einen App-Cache; in Archive schreiben seit 035), Prompt 026 (Import alter Konfiguration aus mr: Assistent, Vorschau,
  Sicherungen) und Prompt 031 (Tabs ziehen, Verknüpfungen per Drag/Dialog; Verschieben ins System bewusst nicht) und
  Prompt 032 (Starter-Menü: Menü „Start“, `Alt+S`, Editor, TC-Parameter `%P%N` …, `starter.json`) und Prompt 033
  (Speicherbelegung: Scan als Job `diskUsage`, Tab „Belegung“, Ringe/Kacheln, Sammelkorb, `Mod+Shift+D`) und Prompt 034
  (Server-Verbindungen FTP/FTPS/SFTP: Pfade `remote://<profil>/…`, Passwörter nur im Schlüsselbund, `Mod+K`) und Prompt
  040 (Panel-Aktionen: Seiten tauschen, Ziel = Quelle, Strg+←/→) und Prompt 027 (Ordnergedächtnis je Tab über einen
  Neustart in `folder-memory.json`, letzte Dialogeingaben in `dialogs.recent`) und Prompt 039 (Prüfsummen erzeugen/prüfen, Jobs `checksum`/
  `verifyChecksums`) und Prompt 037 (Dateien vergleichen: Command `diff_files`, Tool `diff`) und Prompt 038 (Flache Ansicht: Strg+B im selben
  Tab, Such-Ergebnis der Art `flat`, `SearchHit.relDir`) und Prompt 042 (Dubletten: Hardlinks als Einheit, Cache,
  Regel-Engine, Job `dedupe`, ähnliche Bilder/Comics per pHash) und Prompt 044 (README je Feature mit Norton-Bild,
  Werbeseite `site/` für krocon.de/products/fnf) und Prompt 036 (Ordner vergleichen Shift+F2 / synchronisieren: Jobs
  `compare`/`sync`) und Prompt 035 (Archive bearbeiten: ZIP/TAR/TAR.GZ hineinkopieren,
  löschen, Ordner anlegen – Jobs `archiveAdd`/`archiveDelete`/`archiveMkdir`, `archive/write.rs`) und Prompt 043 (Command Palette universell: Namensindex im Speicher,
  Live-Suche, Abfragesprache, Aktionen am Treffer, Command `palette_query`) und Prompt 045 (Serien nach Staffeln
  gruppieren: Command `collect_files`, Job `group`, Aufräumen über `CleanFoldersStore.openPrepared`) und Prompt 046
  (Bedingt markieren „Select if…“: reine Engine `select-if-engine.ts` + Fallkatalog, `SelectIfStore`, Dialog,
  `selectIf.templates`, `OPEN_SELECT_IF_DLG` `Mod+Alt+S`) und Prompt 061 (Login-PATH der Shell-Leiste: Marker, stderr null, Grund, `shell.loginPath` als Auswahl, Design 021 E6b) und Prompt 048 (Fehlerhafte Tasks wiederholen: `jobs/retry.rs`,
  Command `retry_job`, Retry-Notizen in `Control.retry`, Fehlercode `timed_out`) und die UI-Prompts 047 (Diagramm der
  Speicherbelegung als eigener Tab `usage-chart:<scanId>`), 049–060 (Header-Höhe `--panel-header-height`, `Alt+A`,
  Menü-Icons `MenuItem.icon`, Pfadleiste, Actions-Menü-Wording/Ellipse `OPENS_DIALOG`, Hauptmenü „Commands“/
  „Configuration“, Dialog-Tasten, Löschdialog-Zähler, Token `--color-dialog-danger-text`, „Open folder in new tab“ in
  Ergebnis-Tabs) und Prompt 072 (Doppelklick-Aktionen: Muster → Kommando, `file-actions.json`) und Prompt 073 (Doppelklick mit gehaltenen Tasten: `modifiers`, Hook `doubleClick(entry, modifiers)` → `'rule'|'handled'|'open'`, Markierung zurück bei Treffer) und Prompt 074 (Bilder-Übersicht: Fenstermodus über beiden Panels, GuiExpert Cover-Grid wie Comic Commander, Schema `fnfthumb`, `image_overview/`, `images/raw.rs`, `Mod+Shift+I`) und Prompt 075 (Nach Updates suchen: feste GitHub-URL in `update_check.rs`, `reqwest` mit eigener rustls-Konfiguration, `update-check.json`, `general.checkForUpdates` Default aus, Aktion `CHECK_FOR_UPDATES`) und Prompt 076 (Dialog-Kürzel dauerhaft als Tastenkappe an jedem Knopf, `data-no-dialog-key`, Rolle `hint:`; Option `view.dialogKeys` = unterstrichener Buchstabe mit Alt, `mnemonic.ts`) und die Farbschemata 062–068 (One Dark, True Dark/Black/Light, Matrix, Solarized Light, Mystico C64,
  Rainglow; `EXTRA_THEMES`, `scripts/rainglow-theme.mjs`, `docs/themes.md`) und Prompt 041 (Spalten wählen/anordnen: `view.columns` global, Breiten je Tab, `column-layout.ts`; neue Listing-Felder `createdMs`/`accessedMs`/`mode`/`winAttrs`; Ansicht je Tab `TabSession.view` = Voll/Kurz/Miniaturen über `file-grid/` = GuiExpert Cover-Grid vor der verdeckten Table, Miniaturen aus der Bilder-Übersicht `fnfthumb`; `OPEN_COLUMNS_DLG`, `VIEW_MODE_*`) und Prompt 071 (MCP-Schnittstelle: Brücke `--mcp` ↔ Unix-Socket nur für den Nutzer, Tools in drei Stufen – lesen, Ansicht steuern, vorschlagen –, Kopplung im Fenster, `mcp.enabled` Default aus, `docs/mcp.md`; offen: Windows-Transport, `propose_pack`/`propose_extract`/`propose_dedupe`) und Prompt 077 (Rückstände aufräumen: „Ordner aufräumen“ mit Urteil je Startordner `CleanScan.roots`, Profile, Größengrenzen, `clean::plan_tree` im Job, `core/folders/release-extras.ts`; externes Review offen) und Prompt 078 (URL-Download: „Von URLs laden…“ `Mod+Alt+U`, yt-dlp als Job `download` ohne Shell, `url_download/`, `url-download.json` mit Erlaubnisliste, Einstellungstyp `string` für `download.*Path`; Abnahme mit echtem yt-dlp und externes Review offen) und Prompt 079 (Dateipfad im Pfadfeld: Enter wechselt in den Ordner und öffnet die Datei wie ein Doppelklick ohne Taste, Shift+Enter springt nur hin; `EntryActivator`, `LoadOptions.fresh`/`onListed`; Klick-Durchlauf im echten Fenster offen) und Prompt 080 (Terminal: PTY-Terminal aus Dev Commander als Feld unten, `Mod+J`, Tabs/Split/Suche/Shell-Profile, `terminal/` in Rust mit `portable-pty`, xterm im Frontend, nur Profil-Id per IPC; Klick-Durchlauf im echten Fenster und Windows offen) und Prompt 082 (Mac aufräumen mit Mole, nur macOS: Vorschau von `mo clean` als Tabelle, Schützen über Moles Schutzliste, Aufräumen nach eigener Bestätigung, Installation per Klick über Homebrew; Jobs `molePreview`/`moleClean`/`moleInstall` ohne Parameter, `mole/` in Rust, `features/mole/`; offen: echter Aufräumlauf und echte Installation – Abnahme Marc) und Prompt 083 (Metadaten lesen mit ExifTool, nur lesend: `[=Tag]`-Platzhalter im Multi-Rename, Tabelle in F3/Schnellvorschau/Eigenschaften (`Alt+F3`), Gruppieren, „Select if…“ und Suche nach Metadaten; Job `metadata`, `read_metadata`, `src-tauri/src/metadata/`, `features/metadata/`; Programm des Nutzers, unter macOS Installation per Klick über Homebrew (`jobs/brew.rs`); offen: keine der neuen Flächen im echten Fenster gesehen, Windows nur von der CI kompiliert, echtes `brew install exiftool` = Abnahme Marc, kein Tastaturweg zum Metadaten-Umschalter der Schnellvorschau) und die Prompts 084–087 (Live-Farbeditor: Zweitfenster `theme-studio` neben der App, Farbzeiger `Mod+Shift+E` auf jede Fläche, Farbeditor mit Fläche/Reglern/HEX/RGB/HSL, Verknüpfungen, Kontrast, Pipette aus Fenster und Bildschirm, Speichern als Kopie; Fenster-Schranke `window_gate.rs`; offen: Abnahme im echten Fenster – Liste in `prompts/done/087-theme-studio-pipette-abschluss.md` –, Windows, Linux) und Prompt 088 (Bild aus dem Browser in ein Panel ziehen: Rust liest die Zieh-Ablage – `dragged_image`, `platform/drag_board.rs` –, der Job `fetchImage` lädt die Bild-Adresse, prüft am Inhalt und legt unter einem freien Namen ab, `web_image/`; nur macOS; offen: Abnahme im echten Fenster mit Chrome/Safari/Firefox, Windows, Linux) und Prompt 089 (Version für Unraid: derselbe Kern ohne Tauri als HTTP-Server `src-tauri/server/` im Container, dieselbe Oberfläche im Browser über `src/web/`; gesperrte Ordner `access.rs`, Papierkorb je Share, Image und `docker/smoke-test.sh`, Vorlage in `../unraid-templates`, `docs/server.md`; offen: Abnahme auf Marcs Unraid, erstes Image kommt mit dem nächsten Release, Hochladen vom PC) und Prompt 090 (Eingebauter Editor auf Basis von editlicious: `Mod+F4` öffnet ein Fenster je Datei, im Browser `F4` einen Tab; `editor_file/` liest und schreibt, `editor_window/` merkt sich Fenster → Datei, `features/editor/`; offen: Abnahme im echten Fenster, Windows, Linux) und Prompt 091 (41 Sprachen: `core/i18n/languages.ts`, je Sprache ein Paket unter `src/app/i18n/`, geladen bei der Wahl, Lücken auf Englisch, `pnpm i18n:missing`; offen: Prüfung durch Muttersprachler) sind fertig, Prompt 092 (Kürzel-Editor: `shortcut-check.ts`, `shortcut-edit.ts`, neuer Dialog, gezeichnete Tastatur QWERTZ/QWERTY mit Ebenen, Filter und Aufnahme per Klick, `keyboard.layout`/`keyboard.showMap`; offen: Abnahme Marc mit echter Tastatur, Windows, Linux) ist fertig, 022–031, 042 und 080 mit externem Review, 082–087, 089, 090 und 092 mit Review durch einen frischen Reviewer. **023 (eingebauter Editor) war verworfen und kam als 090.** Als Nächstes: die offenen Prompts
  (Reihenfolge `prompts/README.md` „Nächste Prompts“), vor allem aber die CI für macOS/Windows (`TODO.md` §3).
  Details: `docs/roadmap.md`, `prompts/README.md`.
- **Vorlage/SOLL** ist die alte Version `files-and-folders-mr`, Quellcode lokal unter **`old_project/`** (gitignored;
  in Remote-Sitzungen per `device_bash` als `tar` ohne Bilder/Fonts holen). Nur lesen, Lizenz §8.
- Weiterentwicklung über **Feature-Prompts** in `prompts/` (erledigte 001–092 ohne 023 und 081 samt Design-Dokumenten unter `prompts/done/`; Kürzel wie „029 E11“ im Code verweisen dorthin) (Index und Reihenfolge: `prompts/README.md`, gemeinsame
  Regeln: `prompts/000-arbeitsweise.md`). Fachliche Grundlage: `docs/legacy-analysis.md` (AngularJS/Node 2016),
  `docs/legacy-analysis-mr.md` (Angular 20/NestJS 2025, maßgeblich bei Abweichungen), **`docs/ui-layout.md`**
  (verbindlicher Fensteraufbau: zwei Seiten mit Header, Tabs, Liste, Statuszeile; Button-Leiste) und
  `docs/legacy-themes/` (die acht Default-Designs).

## 2. Befehle (Root, pnpm 10 via `packageManager`, Node ≥ 22.22.3, Rust stable ≥ 1.93 – `sevenz-rust2`, Design 025)

| Zweck | Befehl |
|---|---|
| Install | `pnpm install` |
| App starten (Dev) | `pnpm tauri dev` (Angular-Dev-Server auf Port 1420 + Fenster) |
| Nur Frontend im Browser | `pnpm start` (kein Backend → Hinweis „desktop backend is not available“) |
| Frontend-Tests | `pnpm test` (Vitest + jsdom, über `ng test`), `pnpm test:watch` |
| Lint / Format | `pnpm lint`, `pnpm format`, `pnpm format:check` |
| Frontend-Build | `pnpm build` |
| Rust | `pnpm rust:fmt`, `pnpm rust:lint` (clippy `-D warnings`), `pnpm rust:test`; `pnpm rust:cross` = clippy für Windows/macOS vom Linux-Container aus (nur Typprüfung, `scripts/cross-check.sh`, ~4 min je Ziel beim ersten Mal) |
| Alles prüfen | `pnpm check` |
| Screenshots | `pnpm screenshots` (alle Farbschemata × Szenen → `screenshots/`, s. `docs/screenshots.md`), `pnpm screenshots:docs` (Doku-Bilder in `docs/screenshots/`), `pnpm screenshots:readme` (je README-Feature ein Norton-Bild in `docs/screenshots/readme/`), einmalig `pnpm screenshots:install` |
| Werbeseite | `pnpm site` → `site/dist/` (Seite + `img/` + Favicon) zum Hochladen nach krocon.de/products/fnf (`site/README.md`) |
| Mole prüfen | `cargo test --lib mole:: jobs::tests_mole` (Fake-`mo`/-`brew`), `cargo test real_mole_preview -- --ignored --nocapture` (Vorschau mit dem installierten Mole – löscht nichts; Mole schreibt dabei seine Liste neu) |
| ExifTool prüfen | `cargo test --lib metadata:: jobs::tests_metadata` (Fake-`exiftool`/-`brew`, Unix), `cargo test --lib metadata:: -- --ignored` gegen das installierte ExifTool (liest nur, eigene Testdateien) |
| Live-Farbeditor prüfen | `pnpm studio:e2e --chrome` (zwei Browser-Seiten mit Mock-Relay, Bilder in `screenshots/theme-studio/`), `node scripts/theme-studio-app-check.mjs` (echter Debug-Build in eigenem HOME, zwei Fenster für einige Sekunden; bei gesperrtem Bildschirm ohne Zeitmessung), `pnpm studio:e2e --readme --chrome` = nur das README-Bild |
| Bild-Drop prüfen | `cargo test --lib -- web_image:: jobs::tests_fetch_image` (lokaler Testserver); mit einem echten Drag (vorher ein Bild aus einem Browser ziehen, nur macOS): `cargo test --lib real_dragged_image -- --ignored --nocapture` (lädt in einen Temp-Ordner) und `node scripts/image-drop-app-check.mjs` (echter Debug-Build in eigenem HOME: Hinweis, Job, aufgefrischte Liste; Fenster für einige Sekunden) |
| Eingebauten Editor prüfen | `cargo test --lib editor`, `node scripts/editor-app-check.mjs` (echter Debug-Build in eigenem HOME, Fenster für wenige Sekunden: öffnen, speichern, Konflikt, Beenden), `node scripts/server-e2e.mjs --chrome --only edit` (Browser-Tab am echten Server), `node scripts/editor-picture.mjs --chrome` = nur das README-Bild (nach `pnpm build`) |
| MCP prüfen | `cargo test --lib mcp::` (E2E im Prozess), `node scripts/mcp-bridge-check.mjs` (Brücke der Debug-Binary ohne App), `node scripts/mcp-e2e.mjs` (startet die Debug-App in einem eigenen HOME, Fenster für einige Sekunden) |
| Server-Version (089) | `pnpm build:web` → `dist/web/browser`; `cargo build --manifest-path src-tauri/Cargo.toml -p files-and-folders-server`; `pnpm rust:server` = clippy ohne Tauri (die Tests laufen in `pnpm rust:test` mit); `pnpm server:e2e --chrome` (echter Server, nachgebauter Unraid-Baum, zwei Browser, ~15 s; `--firefox --executable <pfad>`); Image: `docker build -t files-and-folders:dev .`, `docker/smoke-test.sh files-and-folders:dev` (Rechte, Sperren, Papierkorb, Neustart; ~5 s) |
| Sprachen (091) | `pnpm i18n:missing [sprache …] [--keys]` (Lücken und geänderte englische Texte), nach dem Übersetzen `pnpm i18n:sr-latn` (Srpski aus Српски) und `pnpm i18n:done`; `pnpm i18n:prune` entfernt Texte, die es im Englischen nicht mehr gibt, `pnpm i18n:drop <katalog.schlüssel …>` veraltete |
| Lizenzen | `pnpm notices` schreibt `THIRD-PARTY-NOTICES.txt` (nach jeder Abhängigkeitsänderung; `pnpm check` prüft per `notices:check`), `pnpm licenses:report` = Übersicht `docs/licenses.md` |
| Version | `pnpm version:check`, `pnpm version:set X.Y.Z` (Quelle `package.json`), `pnpm release:notes` |
| Release-Build | `pnpm tauri build` (Signierung/Notarisierung vorbereitet, nicht eingerichtet – `docs/release.md`) |

Nicht ausführbare Checks im Abschlussbericht mit Grund nennen. Langsames Laufwerk im Debug-Build simulieren:
`FNF_TEST_SLOW=<pfad-präfix>:<listing-ms>:<block-ms>` (029 E13). `pnpm tauri dev` braucht ein Fenster – in einer
Container-Sitzung ohne Display: `pnpm tauri build --debug --no-bundle` und die Binary unter `Xvfb` starten
(Screenshot mit `import -window root`, Tasten mit `xdotool`). So wurde Phase 1 verifiziert.

## 3. Layout

```
src/                         Angular 22 (zoneless, Signals, OnPush, Standalone)
  web/                       nur die Browser-Version (089): tauri-core.ts/tauri-webview.ts an der Stelle von `@tauri-apps/api`
                             (`tsconfig.web.json`), transport.ts (POST + ein Ereignisstrom), web-apis.ts, web-storage.ts
                             (Sitzung im Browser), web-host.ts (was es dort nicht gibt: `WEB_OFF`, `WEB_KEYS`), main.web.ts
  app/core/host/             Token `HOST` (089): was der Wirt der App nicht kann; Desktop = Default, stellt nichts bereit
  app/core/fs/               DTOs (fs.models.ts), Fehler-Mapping (fs-error.ts), FsApi (invoke list_directory),
                             ListingCache (Root: Listings langsamer Ordner, 030)
  app/core/session/          Sitzungs-DTOs, SessionApi (invoke load_session/save_session)
  app/core/memory/           FolderMemoryApi + DTOs (`folder-memory.json`, 027); Logik in browser/folder-memory-logic.ts,
                             Dialogeingaben: shared/dialog-memory.ts + shared/restore-fields.ts
  app/core/jobs/             Job-DTOs, JobsApi (ein Ereigniskanal), JobsStore (Root: alle Jobs, Konflikte, Waiter)
  app/core/rename/           Multi-Rename-DTOs, RenameApi (plan_rename, undo_rename, Vorlagen)
  app/features/jobs/         Task-Liste (GuiExpert Table `job-table.ts`, Zeilen rein in `job-rows.ts`, Details darunter;
                             Tooltip der Task-Spalte = Titel + Pfade, `jobTooltip` in `job-format.ts`),
                             Konfliktdialog (auch „schreibgeschützt“), Aktion Tasks
  app/features/ops/          Dateioperationen: OpsStore (Auswahl, Ziele, Ausführung), Dialoge Kopieren/Verschieben,
                             Löschen, Name (Ordner/Datei anlegen, Umbenennen), Aktionen F2/F5–F8
  app/features/multirename/  rename-engine.ts (reine Regel-Engine + Testkatalog .cases.json), MultiRenameStore,
                             Dialog mit Vorschau-Table, Aktionen OPEN_MULTIRENAME_DLG/UNDO_RENAME; 083: Token `[=…]`,
                             `missing`/`counterBy`, Menü „Metadata…“, `PATTERN_PRESETS`; die Engine bekommt Werte als Daten
  app/core/metadata/         Metadaten (083): MetadataApi + DTOs, meta-tokens.ts (rein: `[=…]`-Platzhalter, Muster,
                             Katalog .cases.json), meta-test.ts (rein: Prüfung einer Bedingung Tag/Operator/Wert für
                             „Select if…“ und Suche – verglichen wird nur in Rust)
  app/features/metadata/     MetadataStore (Root: Zustand des Programms, `load` = Job `metadata`, `readOne`, `install`),
                             MetadataLoader (ein Ladeweg für Multi-Rename, Gruppieren, „Select if…“: entprellt,
                             veraltete Antworten, Abbruch, „Try again“), `<app-metadata-missing>` (Hinweis + Knöpfe,
                             immer gerendert, nie unter `@if` auf den Zustand), Texte
  app/core/folders/          FoldersApi (find_empty_dirs, collect_files, create_folders), DTOs der Ordner-Werkzeuge,
                             release-extras.ts (Beiwerk-Listen `RELEASE_EXTRAS`/`RELEASE_SAMPLES` für 045 und 077)
  app/features/groupfiles/   group-engine.ts (rein, Testkatalog .cases.json), GroupFilesStore + Dialog (Job `group`); Art
                             `metadata` (083): Ordnername aus einem Muster, Default `[=@taken;YM]`
  app/features/cleanfolders/ Ordner aufräumen (008, 077): clean-logic.ts (rein: Profile → Optionen, Eingabe wie F8, Zeilen,
                             Gründe, Summen), CleanFoldersStore (Root: Suche in Rust mit Urteil je Startordner, Abwählen,
                             Job `clean`, Papierkorb als Default, MCP-Schutz) + Dialog
  app/features/multimkdir/   mkdir-engine.ts (rein), MultiMkdirStore + Dialog (create_folders)
  app/features/seriesgroup/  Serien nach Staffeln (045): series-engine.ts (rein: Erkennung SxxEyy/1x01, Filter, Vorlage,
                             Katalog .cases.json), SeriesGroupStore (Root: collect_files → Plan → Job `group` →
                             ggf. Clean-Dialog vorbelegt), Dialog, Aktion OPEN_SERIES_GROUP_DLG (Alt+Shift+G)
  app/core/imageoverview/, features/imageoverview/  Bilder-Übersicht (074): ImageOverviewApi (`image_overview_open/close`,
                             `thumbUrl` → Schema `fnfthumb`), ImageOverviewStore (Root: Ordner, Liste, Cursor/Markierung,
                             Großansicht; `SelectionSource` für den OpsStore), overview-logic.ts + grid-math.ts (rein, aus
                             Comic Commander), OverviewGrid (GuiExpert Cover-Grid), TileRenderer, FolderTree (APG),
                             LargeView, Aktion TOGGLE_IMAGE_OVERVIEW (Veto für Panel-Aktionen, `OVERVIEW_ACTIONS`)
  app/features/selectif/     Bedingt markieren „Select if…“ (046): select-if-engine.ts (rein: Begleitdatei exact/prefix,
                             anderes Panel, Größe/Alter/Name, Katalog .cases.json), SelectIfStore (Root: Live-Auswertung,
                             Vorlagen in `selectIf.templates`, letzte Regel in `dialogs.recent`), Dialog, Aktion
                             OPEN_SELECT_IF_DLG (Mod+Alt+S); Bedingung `metadata` (083): Ergebnisse kommen als
                             `ctx.metaMatches`, „Apply“ gesperrt, solange nicht alles gelesen ist
  app/core/os/               OsApi (Laufwerke, Dateimanager, Terminal, Tools), ClipboardApi + clipboardText,
                             FileClipboardApi (`clipboard_files`: Dateien aus der System-Zwischenablage, `PASTE_FILES`)
  app/core/file-icon/        FileIconService (Icon-Zuordnung nach Dateiendung/Kategorie zu Font Awesome)
  app/features/osintegration/ OsStore (Tools als Extra-Aktionen, Zwischenablage, Terminal), VolumesStore (Laufwerke
                             im Ordnermenü), Tool-Konfigurationsdialog
  app/core/search/           Such-DTOs (Kriterien, Treffer, Statistik) – Treffer kommen als Job-Ereignis `searchHits`
  app/features/search/       SearchStore (Root: Ergebnisse je Ergebnis-Tab, Drosselung), FindStore + Suchdialog
                             (find-form.ts rein, search-presets.json), Ordner-Finder (Store, Logik, Dialog), Aktionen;
                             Suchdialog-Abschnitt „Metadata“ (083, bis 3 Bedingungen)
  app/core/preview/          PreviewApi (read_preview, get_properties, Bild-URL über Schema `fnfpreview`), DTOs
  app/features/preview/      Ansicht (ViewerStore + Dialog), Schnellvorschau (QuickViewStore, im Ziel-Panel),
                             Eigenschaften, Provider-Liste (views/: Text per textContent, Bild, Hex, Info), reine
                             Helfer (text-search, hex, permissions); 083: views/metadata-view.ts + metadata-rows.ts
                             (rein) als Ansicht in F3 (`M`), Schnellvorschau und Reiter der Eigenschaften
  app/core/theme/            Farbschemata: Token-Katalog (tokens.ts), eingebaute Schemata (themes/*.json = styles.css),
                             Kontrast/Farben (color.ts, theme-logic.ts), ThemeService (Root), ThemeApi; alte Designs:
                             legacy/*.json (= docs/legacy-themes), legacy-theme-map.ts (76 `--fnf-*` → Tokens),
                             legacy-theme.ts (Umrechnung, alter Export), contrast-fix.ts (minimale WCAG-Korrektur)
  app/features/themes/       Dialog „Colour schemes…“ (Live-Editor, Import/Export), Aktionen, Texte
  app/core/archive/          archive-names.ts (Endungen wie Rust, Default-Archivname) – Archive kommen über
                             `list_directory` (virtuelle Pfade, `DirectoryListing.archive`)
  app/features/archive/      ArchiveStore (Pack/Unpack/Extract als Jobs), Dialoge, Aktionen + Veto im Archiv
  app/core/archive/ (025)    archive-api.ts (`set_archive_password`), archive-password-prompt.ts; features/archive/
                             password-dialog.ts (Passwort nur im Speicher von Rust)
  app/core/attributes/       DTOs des Jobs `attributes` (`AttrChange`, `TimeValue`, `ApplyTo`)
  app/features/attributes/   attributes-logic.ts (rein: Dreifach-Zustand, Oktal, Änderung bauen), AttributesStore (Root) +
                             Dialog, Aktion OPEN_CHANGE_ATTRIBUTES_DLG (024)
  app/core/config/           ConfigApi + DTOs (buttons.json, filetypes.json, toggle_fullscreen); core/file-icon/
                             file-types.json + file-types-logic.ts (`FILE_TYPES`-Signal, 022)
  app/features/config/       ButtonConfigStore, FileTypesStore, Dialoge Buttons/Dateitypen, button-config-logic.ts (022)
  app/core/mrimport/, features/mrimport/  Import alter mr-Konfiguration: MrImportApi, mr-import-logic.ts (rein), Root-Store,
                             Assistent (026)
  app/core/starter/          StarterApi (load/save/run_starter), DTOs des Startermenüs (032)
  app/features/starter/      StarterStore (Root: Einträge → Extra-Aktionen `starter:<id>` + `ActionService.starterTree`),
                             starter-logic.ts (rein: Baum, Einfügen/Anordnen), Editor „Startermenü ändern“, Aktionen
                             OPEN_STARTER_MENU (Alt+S, Popup über `MenuService.openStarter`)/OPEN_STARTER_CONFIG_DLG
  app/features/flat/         Flache Ansicht (038): flat-logic.ts (rein: Kriterien, `shouldRefresh`), Aktionen
                             TOGGLE_FLAT_VIEW(_DIRS); Umschalten im FilePanel, Auffrischen im SearchStore (`refresh`)
  app/core/duplicates/       DuplicatesApi (classify_paths, duplicate_thumbnails, Regelsätze `duplicate-rules.json`)
  app/features/duplicates/   DuplicatesStore (Root: Dialog, Regelsätze, Anwenden, Enter = behalten, Alt+↓/↑, Vorschau-
                             bilder, Bestätigung → Job `dedupe`), duplicates-rules.ts (reine Regel-Engine + Katalog
                             `.cases.json`, `dedupePlan`), duplicates-presets.ts, Dialoge (Suche, Regeln, Löschen),
                             DuplicateGroupView (andere Seite), Spalten-Renderer – Ergebnis im SearchStore (042)
  app/core/diskusage/        DiskUsageApi (`disk_usage_*`), DTOs (033)
  app/features/diskusage/    DiskUsageStore (Root: Scans, Ebene/Verlauf/Korb je Scan, Tab `usage:<scanId>`), usage-rows.ts,
                             basket-logic.ts, chart-layout.ts (Ringe/Kacheln, rein), usage-colors.ts, DiskUsageChart
                             (andere Seite), Spalten-Renderer, Aktionen OPEN_DISK_USAGE(_VOLUME) + Veto im Tab
  app/core/fileactions/, features/fileactions/  Doppelklick-Aktionen (072): FileActionsApi, file-actions-logic.ts (rein: Muster,
                             erste Regel), FileActionsStore (Root, `handleDoubleClick` aus `file-list.ts`), Dialog,
                             OPEN_FILE_ACTIONS_DLG
  app/core/mcp/, features/mcp/  MCP-Schnittstelle (071): McpApi + DTOs, McpStatusService, ProposalService (welcher Vorschlag
                             gehört zum offenen Dialog, Sperre bis 0,8 s ohne Taste), McpGuardService (was ein Client an der Ansicht
                             geändert hat: 1,5 s Sperre, `changedBy` für Kopieren/Verschieben/Löschen); McpStore (Root: Spiegel der Panels nur bei
                             `mcp.enabled`, Anfragen aus `subscribe_mcp` → Stores/Dialoge, `busy` bei offenem Dialog),
                             mcp-logic.ts (rein), Kopplungs- und Protokolldialog, ProposalNote, MCP_SHOW_LOG/MCP_DISCONNECT_ALL
  app/core/remote/           Server-Verbindungen (034): RemoteApi, DTOs, remote-path.ts (Präfix-Test, Anzeige),
                             RemoteConnectPrompt (Brücke Panel → Verbinden)
  app/features/remote/       RemoteStore (Root: Profile, Zustände, Ablauf Passwort/Host-Key/Zertifikat), Dialog
                             „Mit Server verbinden“, Prompt-Dialog, remote-logic.ts (rein), Aktionen + OFF_ON_SERVER
  app/core/watch/            WatchApi (subscribe_watch, watch_dirs, describe_paths), WatchService (Root: Ordner beider
                             Panels → Rust, Ereignisse an die Panels); app/core/dnd/ DragDropApi (Tauri-Drop von außen),
                             OsDragApi (`start_os_drag`: aus dem Fenster in andere Programme, 028), DragImageApi
                             (`dragged_image`: das Bild eines Drags aus dem Browser, 088)
  app/features/dnd/          DragStore (Root: Ziehen, Zonen, Übergabe an den Kopieren/Verschieben-Dialog; ein Bild aus
                             dem Browser startet ohne Dialog den Job `fetchImage`, 088), dnd-logic.ts (rein), DragGhost
                             (Hinweis am Zeiger)
  app/core/actions/          Aktionskatalog, Kürzel-Notation, Keymaps je OS (JSON), ActionService, KeyboardDispatcher,
                             KeymapApi (invoke load/save_keymap_override)
                             092: shortcut-check.ts (rein: darf diese Aktion diese Taste haben? eine Reihenfolge der
                             Antworten), shortcut-edit.ts (rein: was wird geschrieben; Ausgangspunkt = wirksame Liste,
                             geschrieben nur über `ActionService.changeOverrides`), `reservedKeys(platform, host)` in
                             keymap.ts = einzige Liste gesperrter Tasten, Probleme der Keymap sind Daten (`KeymapProblem`);
                             keyboard-layouts/*.json (ein Layout = eine Datei + Wert in `settings-schema.json`),
                             keyboard-layout.ts (rein: Taste ↔ Kürzel), keyboard-layout.store.ts (Root: welches Layout)
  app/features/actions/      Befehlspalette, Markier-Dialog, Kürzel-Dialog, Actions-Menü, Workspace-Aktionen;
                             keyboard-map-logic.ts (rein: Zustand jeder Taste einer Ebene, aus `ActionService.editing()`),
                             keyboard-map.ts (zeichnet nur und meldet Klicks; was ein Klick tut, entscheidet der Dialog)
  app/core/palette/          PaletteApi (palette_query mit eigener Channel, configure/status/rebuild/clear), DTOs (043)
  app/features/palette/      PaletteStore (Root: Anfrage je Taste, veraltete verwerfen, Markierte, Vorschau, Treffer-
                             Aktionen über die normalen Dialoge), palette-query.ts (rein, Katalog palette-query.cases.json
                             mit Rust), palette-logic.ts (rein: Gruppen, Fenster der virtuellen Liste), palette-actions.ts
                             (`PALETTE_*`, Tasten = Panel-Aktionen über `HIT_ACTIONS.via`); die Palette selbst bleibt
                             `features/actions/command-palette.ts`
  app/core/about/, features/about/  AboutApi (`get_app_info`, `open_about_link(name)` – nie eine Adresse),
                             About-Dialog (Version, Plattform, Links, Kopieren)
  app/core/update/, features/update/  Nach Updates suchen (075): UpdateApi (`check_for_update`, `load_update_state`,
                             `skip_update_version`, `open_release_page`), UpdateStore (Root: Dialog-Zustand, Hinweis,
                             tägliche Prüfung nur mit `general.checkForUpdates`), Dialog, Aktion CHECK_FOR_UPDATES
  app/core/themestudio/, core/window/  Live-Farbeditor (084): ThemeStudioApi (`theme_studio_*`) + Nachrichten-DTOs (= Rust
                             `messages.rs`, gemeinsame Beispiele `testdata/messages.json`), Outbox (eine Nachricht nach der
                             anderen, Wartendes zusammengelegt), StudioFocus (Fokus im Zweitfenster = Menü gesperrt),
                             `windowKind()` (Weiche in `main.ts`)
  app/core/editor/, features/editor/  Eingebauter Editor (090): EditorApi (`editor_*`; im Web `web/web-editor.ts`) + DTOs;
                             editor-actions.ts (OPEN_INTERNAL_EDITOR, `Mod+F4`, Browser `F4`), Texte; window/ (Lazy-Chunk des
                             Editorfensters): EditorStore (laden, speichern, Konflikt, Nachfragen), EditorArea (einziger
                             Kontakt zur Component `editlicious-editor`), EditorApp, editor-look.ts (Farben), line-ending.ts
  app/features/theme-studio/ Live-Farbeditor (084): shared/ (studio-logic.ts rein: Entwurf, Verlauf, Suche, Palette,
                             Verknüpfungen, gleiche Farben; Texte), host/ (ThemeStudioHost im Hauptfenster: Vorschau je Bild, Speichern,
                             Sperren), pick/ (085: Sonde, Trefferliste, Kärtchen – Farben einer Fläche über Markerfarben),
                             window/ (Zweitfenster: StudioStore hält den Entwurf, Kopf, Farbliste, Fußzeile, Griff für die Höhe,
                             color-editor/ mit `EditorColor {hsv,hsl,a}` aus shared/color-math.ts) – beide Seiten Lazy-Chunks, Aktion OPEN_THEME_STUDIO
  app/core/diskaccess/, features/diskaccess/  Festplattenvollzugriff unter macOS: DiskAccessApi (`disk_access_status`,
                             `open_disk_access_settings`), DiskAccessStore (Root: Zustand, Hinweis nur bei `denied` und
                             `general.diskAccessHint`), Dialog, Aktion OPEN_DISK_ACCESS_DLG (macOS-App-Menü, Palette)
  app/core/urldownload/, features/urldownload/  Von URLs laden (078): UrlDownloadApi (`download_tools`, `download_presets`,
                             `download_check`, `download_command_line`), url-download-logic.ts (rein: Vorlagen → Felder,
                             Ziel links/rechts, Sperren ohne ffmpeg, Zwischenablage), UrlDownloadStore (Root: Ziel-Seite,
                             URL-Text nur im Speicher, Prüfung mit Sequenz, Start des Jobs `download`), Dialog, Aktion
                             OPEN_URL_DOWNLOAD_DLG (Mod+Alt+U); die Datei, die gerade ankommt (`Progress.pending`),
                             zeigt die Liste als eine Zeile statt der Teil-Dateien: features/browser/arriving-logic.ts
                             (rein), `arrivingRow` (virtueller Pfad, kein Eintrag), `view.downloadRows`
  app/core/shell/            ShellApi (nur `run_shell`, einziger Importeur: ShellBar), ShellSupportApi (Quotieren, Verlauf)
  app/features/shell/        ShellStore (Root: Sichtbarkeit, Verlauf, laufender Job, Ausgabepuffer), ShellBar (Zeile 5,
                             Combobox), shell-logic.ts (rein: Verlauf, Vorschläge, Puffer, Kürzung), Aktionen
  app/core/terminal/, features/terminal/  Terminal (080): TerminalApi (`terminal_*`, einziger Importeur: TerminalPanel) + DTOs
                             (Anfrage nur Profil-Id/Ordner/Größe); TerminalStore (Root: Tabs/Panes als reines Modell,
                             Sichtbarkeit/Höhe in der Sitzung, Wünsche an das Feld), terminal-logic.ts (rein: Modell,
                             Tasten, Stückelung, ANSI-Palette), TerminalPanel (Zeile 5: gleicht das Backend mit dem
                             Modell ab – startet, schließt, schreibt), TerminalView (xterm + fit + search, Farben aus
                             Tokens), Aktionen TOGGLE_TERMINAL (`Mod+J`), FOCUS_TERMINAL, TERMINAL_*
  app/core/mole/, features/mole/  Mac aufräumen mit Mole (082, nur macOS): MoleApi (`mole_status`, `mole_protect`,
                             `mole_locate_row`, `mole_open_homepage` – eine Zeile ist (Report-Id, Index), nie ein Pfad) + DTOs;
                             MoleStore (Root: Zustand des Dialogs, startet die drei Jobs ohne Parameter, liest
                             `moleReport` über `JobsStore.onMoleReport`), mole-logic.ts (rein: Zustände, Zeilen „größte
                             zuerst“, was die Bestätigung sagen muss), MoleDialog (Tabelle über `PreviewGrid`, beim Scannen die Bereiche als Liste zum Abhaken),
                             MoleConfirmDialog, Aktion OPEN_MOLE_CLEAN_DLG (Handler nur unter macOS)
  app/core/i18n/             Laufzeit-i18n (015, 091): languages.ts (die 41 Sprachen: Kennung, Eigenname, Locale, `load()`,
                             Aliase), translatable() (Proxy auf das Sprach-Signal), useLanguage() (lädt, schaltet um),
                             Translation<T> (jeder Schlüssel) / PartialTranslation<T>, forms(lang) (Pluralformen),
                             localeFor(); Kataloge je Feature `*-texts.ts` (en) + `*-texts.de.ts`; catalogs.spec.ts prüft
                             jede Sprache mit testing/i18n-compare.ts
  app/i18n/<sprache>/        Texte aller Sprachen außer en/de, je Sprache ein Lazy-Paket (index.ts); sr-Latn/ ist aus sr/
                             erzeugt; source.json = englische Texte beim letzten Übersetzen (`pnpm i18n:done`)
  app/core/settings/         settings-schema.json (gemeinsam mit Rust), SettingsApi, SettingsStore (Root, entprellt),
                             display.ts (Formate für Renderer)
  app/features/settings/     Einstellungsdialog (vertikale Tabs, Suche, Export/Import), settings-logic.ts (rein)
  app/core/menu/             MenuApi (set_app_menu, subscribe_menu, close_main_window), DTOs des nativen Menüs
  app/features/menus/        menu-model.ts (rein: Menüleiste, Kontext-Menüs, nativer Spec), MenuService (Root:
                             Kontextmenü, nativ/HTML, Ereignis-Brücke), MenuBar (HTML, Win/Linux), Menü-Aktionen
  app/features/browser/      FileBrowserStore (Zustand je Panel), file-list/ (GuiExpert Table, Controller, Bridge),
                             entry-activator.ts (Root: die eine Kette Doppelklick-Regel → Ansicht → Öffnen, 079;
                             `decide` für die Liste, `activate` nur für Enter im Pfadfeld)
  app/features/browser/file-grid/, features/columns/  Spalten und Ansichten (041): `file-list/column-layout.ts` (rein:
                             Auswahl `view.columns`, Layout je Art des Tabs, Breiten, Datumsbreite messen), ColumnsStore
                             (Root: Dialog mit Live-Vorschau, Haken-Einträge `column:<property>` der Menüs), Dialog,
                             Aktionen OPEN_COLUMNS_DLG / VIEW_MODE_FULL|BRIEF|THUMBNAILS; FileGrid (Cover-Grid für Kurz-
                             und Miniaturansicht, zeigt `displayedRows()` der verdeckten Table), FileTileRenderer,
                             grid-logic.ts (rein), PanelThumbs (Miniaturen über `ImageOverviewApi`, nichts Eigenes)
  app/features/workspace/    Workspace (Grid, Splitter), WorkspaceStore (Root: Tabs, aktive Seite, Favoriten), TabDragStore
                             (Root: Tabs ziehen) + tab-drag-logic.ts (rein, 031),
                             FilePanel (eine Seite), TabBar, ContextMenu, ButtonBar (+ buttons.json), Texte
  app/shared/                Formatierung (Größe, Datum), dialog/ (DialogService, Modal mit Fokusfalle,
                             tool-dialog.css), preview-grid/ (GuiExpert Table für Vorschauen), tooltip/ (`Tips`:
                             `[appTips]` zeigt `data-tip` der Elemente darin als schwebenden Tooltip – auch für Zellen
                             aus Table-Renderern; kein natives `title` für mehrzeilige/gestaltete Hinweise)
  assets/                    font-awesome-4.5.0/ (Font Awesome 4.5.0 Fonts + CSS)
  testing/                   Fixtures, FakeFsApi, FakeSessionApi, FakeTableBridge, Fake{Config,Archive,MrImport}Api (nie im Produktivcode importieren)
  styles.css                 Design-Tokens, Font-Awesome-Import (@import assets/font-awesome-4.5.0/...)
  styles/ge-table-theme.css  GuiExpert-Brücke: einzige Stelle mit `--ge-table-*`
  styles/tooltip.css         `.fnf-tip` (Tooltip von `Tips`, liegt in `<body>` über Dialogen und Menüs)
  styles/controls.css        `.btn` + Eingabefelder/Selects/Checkboxen in Dialogen (eine Höhe `--control-height`);
                             Dialog-CSS setzt nur Breite/Schrift, nie Rahmen/Padding/Farben von Controls
src-tauri/                   Rust (Tauri 2)
  server/                    Server-Version (089, eigenes Crate, `fnf_lib` ohne Feature `desktop`): config.rs (`FNF_*`), guard.rs
                             (Host, Herkunft, Passwort, Bremse), api.rs (Positivliste der Commands), clients.rs/events.rs
                             (ein fortsetzbarer Strom je Seite), files.rs (Vorschau/Download nur per Token), own.rs (eigener
                             Ordner in den Shares), store.rs, web.rs
  src/access.rs              Gesperrte Ordner (089): `Policy` (nur der Server setzt eine), `read_dir`, `check_job`, `trash`
  src/app.rs                 was Commands und Server teilen, ohne Tauri
  src/commands.rs            dünne Command-Schicht (validieren, Default auflösen, spawn_blocking)
  src/listing.rs, paths.rs   reine std-Logik, unit-getestet, ohne Tauri
  src/listing_gate.rs        ein Listing je hängendem Ordner (029 E6); test_slow.rs: Testschalter FNF_TEST_SLOW (nur Debug,
                             Präfix gilt auch als Netzlaufwerk)
  src/model.rs, error.rs     DTOs (serde camelCase) und FsError { code, message, path }
  src/session.rs             Sitzungsdatei (Schema v1, sanitize, atomar), window_state.rs (Fenstergeometrie)
  src/folder_memory.rs       Ordnergedächtnis je Tab-Id (027, nur Form/Größe geprüft); Commands in commands/config.rs
  src/keymap.rs, fs_atomic.rs  Kürzel-Override-Datei; atomares Schreiben / kaputte Dateien beiseitelegen
  src/settings.rs            settings.json (Schema, sanitize, .bad, neuere Version), Export/Import-Bündel aller Teile
  src/about.rs               Daten für About (Version aus tauri.conf.json → package.json, Plattform)
  src/update_check.rs        Nach Updates suchen (075): feste URL, `reqwest` + rustls/ring, SemVer-Vergleich, Antwort
                             feindlich, `update-check.json`; Commands `commands/update.rs`
  src/disk_access.rs         Festplattenvollzugriff (macOS): Probe an den TCC-Datenbanken (löst nie eine Abfrage aus),
                             feste URL der Systemeinstellungen; Commands `commands/disk_access.rs`
  src/url_download/          Von URLs laden (078, rein): urls.rs (geparst, nur http/https), template.rs (Namensvorlage ohne
                             Ausbruch, Beispielname), args.rs (Argument-Array: `--opt=wert`, URL nach `--`, kein `-P`),
                             presets.rs (`url-download.json`, Erlaubnisliste), progress.rs (Zeilen hinter einer
                             Zufallsmarke, feindliche Ausgabe), tools.rs (yt-dlp/ffmpeg/deno suchen, `--version` mit
                             Zeitlimit); Job `jobs/download.rs` (+ tests_download.rs mit Fake-Programm), Commands
                             `commands/url_download.rs`
  src/app_menu.rs            natives Menü aus dem Spec des Frontends (Validierung, Keymap → Accelerator)
  src/missing.rs             Warum fehlt ein Ordner? `gone`/`volume`/`network` + nächster vorhandener Ordner (Command
                             `diagnose_missing_path`); das Fehlerbanner im Panel bietet danach Favorit entfernen/Retry
  src/dirsize.rs, opener.rs  Ordnergröße (ohne Symlinks, abbrechbar); Datei mit Standard-App öffnen (geprüft)
  src/fileops.rs             Ordner/Datei anlegen, Umbenennen (nie überschreiben); Gefahrenprüfung (`check_danger`)
  src/jobs/                  Job-Engine: manager (Warteschlange, Threads, Zählen), control (Abbruch/Pause/Antwort,
                             Retry-Notizen), retry (048: Retry-Pläne, exakte Copy/Move-Paare, Aufräumen geleerter Ordner),
                             copy (Kopieren + Verschieben: Planung, Temp + Umbenennen, Konflikte), delete
                             (Papierkorb/endgültig), rename (Multi-Rename: Prüfung, Ketten/Zyklen, Undo-Paare),
                             group (Gruppenordner + Copy/Move-Paare), clean (Aufräumen, prüft jeden Eintrag neu),
                             search (Treffer gebündelt streamen),
                             report (Drosselung), attributes (024: Rekursion mit Filter, kein fremdes FS), link (031:
                             symbolische Links, `relative_target`, nie überschreiben), view (025: Archiv-Eintrag für
                             Enter); tests_engine.rs, tests_ops.rs, tests_tools.rs, tests_attributes.rs, tests_link.rs
  src/preview/               read_preview (Kopf 8 KiB, Limits), detect.rs (Magic Bytes, Endung passt nicht),
                             encoding.rs (UTF-8/16, 1252, Latin-1), ImageTokens + serve_image für Schema `fnfpreview`
  src/properties.rs          Eigenschaften (Zeiten, Unix-Modus/Eigentümer, Windows-Attribute, Link-Ziel)
  src/watch/                 Ordner-Überwachung: mod.rs (WatchHub, notify + PollWatcher, Thread), batch.rs (Entprellen,
                             rein), netfs.rs (Netzlaufwerk?); Commands in commands/watch.rs
  src/attributes.rs          Attribute als Differenz, Validierung je OS (024); platform/attributes.rs: `Dir` (Ordner-
                             Deskriptor, *at-Aufrufe ohne Link-Folgen / Windows-Handle + FileBasicInfo)
  src/config_file.rs         gemeinsamer Lader für Nutzerdateien; buttons.rs, filetypes.rs, commands/config.rs (022)
  src/mr_import/             Import der mr-Konfiguration (026): mod.rs Fundort/Scan/apply, keys.rs Id-Tabelle/Notation/†,
                             tests.rs + fixtures/; commands/mr_import.rs
  src/archive/               Archive: Index (ZIP/TAR/TAR.GZ, 7z `sevenz.rs` + fail-closed Vorabprüfung
                             `sevenz_header.rs`, RAR `rar.rs` = einziges FFI/`unsafe`, Feature `rar`), `secrets.rs`
                             (Passwörter), `view.rs` (App-Cache zum Ansehen), testdata/ (+ Generatoren), `sanitize` (Zip-Slip), Bomben-Grenzen, LRU,
                             `list_directory_or_archive` (virtuelle Pfade); Jobs `jobs/extract.rs`, `jobs/pack.rs`,
                             `jobs/ask.rs` (Konfliktfrage), Tests `archive/tests.rs`, `jobs/tests_archive.rs`;
                             Schreiben (035): `write.rs` (`writable`, Umschreiben in Temp-Datei), Jobs `jobs/archive_write.rs`
  src/disk_usage/            Speicherbelegung (033): tree.rs (Arena, Summen, view/largest/locate/remove/graft), walk.rs
                             (Worker, Gerät+Inode, Gerätemenge), mod.rs (Hub ≤ 3 Scans, Plan, DTOs), tests.rs; Job
                             `jobs/disk_usage.rs`, Commands `commands/disk_usage.rs`, `platform/disk_usage.rs` (Blöcke,
                             Volume-Wurzel, macOS-Data-Volume)
  src/remote/                Server-Verbindungen (034): path.rs (RemotePath), profiles.rs (connections.json, URL),
                             credentials.rs (Schlüsselbund über keyring-core, Sitzungs-Geheimnisse), trust.rs
                             (known_hosts, FTPS-Pin), fs.rs (Trait RemoteFs), ftp.rs (suppaftp), sftp.rs (russh,
                             eigene Tokio-Laufzeit), mod.rs (Hub: Pool, Verbinden, Listing), view.rs, danger.rs;
                             testserver.rs (libunftp + russh-Server im Test), testdata/; Jobs `jobs/transfer.rs`,
                             `jobs/remote_delete.rs`; Commands `commands/remote.rs`
  src/mcp/                   MCP-Schnittstelle (071, reines std): mod.rs (McpHub: Einstellungen, Verbindungen, Kopplung,
                             Aufruf), tools.rs (Positivliste + Schemata + deren Prüfung), read.rs/view.rs/propose.rs
                             (Stufe 0/1/2), scope.rs (Wurzeln am physischen Ort, App-Ordner, Geheimnis-Ordner), state.rs
                             (Spiegel), bridge.rs (Anfragen an die UI, ein Vorschlag), jobs.rs (Abgriff der Job-Ereignisse,
                             `READ_KINDS`), server.rs (Unix-Socket 0600, Peer-UID), session.rs (JSON-RPC je Verbindung),
                             stdio.rs (Brücke `--mcp`), protocol.rs, limits.rs, pairing.rs, log.rs, config.rs,
                             tests.rs (E2E im Prozess); Commands `commands/mcp.rs`
  src/secret.rs              `Secret` (Zeroizing, kein Serialize) für Archiv- und Server-Passwörter
  src/diff.rs                Dateien vergleichen (037): Text nebeneinander (`similar`), binär; Command `diff_files`;
                             Frontend core/diff/, features/diff/ (compare-files-logic.ts rein, DiffStore, Dialog)
  src/checksum.rs            Prüfsummen (039): Hashing MD5/SHA-1/SHA-256/SHA-512, GNU/BSD-Zeilen, `resolve` (feindliche
                             Namen); Jobs `jobs/checksum.rs` (+ tests_checksum.rs); Frontend features/checksum/
  src/duplicates/            Duplikate (016/042): mod.rs (Einheiten/Hardlinks, Größe → SHA-256 Kopf/Ende → voll →
                             paranoid, `same_content`), cache.rs (Speicher-Cache), images.rs (Decoder mit Grenzen,
                             Semaphor), phash.rs (pHash, Gruppierung mit Mehrfach-Index), comic.rs, thumbs.rs (Schema
                             `fnfpreview`, Token `t…`), tests.rs; Jobs `jobs/duplicates.rs`, `jobs/dedupe.rs` (Prüfung
                             je Kopie, Papierkorb/endgültig/verschieben); Commands `commands/duplicates.rs`
  src/compare/               Ordner vergleichen (036): Paarung NFC/Groß-klein, Status, Preorder-Durchlauf, `check_physical`;
                             Jobs `jobs/compare.rs` (Zeilen als `compareRows`), `jobs/sync.rs` (Prüfungen je Schritt,
                             `copy::run_targets`); Frontend core/sync/, features/sync/ (quick-compare.ts, sync-logic.ts rein)
  src/palette/               Universelle Palette (043): query.rs (Abfragesprache, Falten, Rang), index.rs (Namensindex im
                             Speicher, parallele Arrays, Grenze in MB, apply_dir), live.rs (bekannte Orte, begrenzt),
                             system.rs (mdfind/plocate optional, feste Argumente), mod.rs (Hub: Worker, Watcher, Anfragen
                             mit Abbruch); Commands `commands/palette.rs`
  src/images/                Bilder (074): `kind_of` (Bild/RAW/nicht unterstützt), `decode_upright` (EXIF), `raw.rs`
                             (eingebettetes JPEG aus TIFF-RAW/RAF, fail-closed); Decoder bleibt `duplicates/images.rs`
  src/image_overview/        Bilder-Übersicht (074): Registry (≤ 2, zufällige Id), Liste über `collect` (`onlyImages`),
                             `thumbs.rs` (Stufen 160/320/640/2048, Platten-Cache ≤ 1 GiB), `pool.rs` (LIFO), Schema
                             `fnfthumb`; Commands `commands/image_overview.rs`
  src/clean.rs               find_empty_dirs/`scan`: leere Ordner, Rückstände und Musterdateien finden (keine Links, kein
                             fremdes FS); Müll-Namen dürfen `*`/`?` enthalten (045); 077: Urteil je Startordner
                             (`RootVerdict`), `Matcher::classify` (Größengrenzen, versteckt), `merge_roots`, `plan_tree`
                             (Neuentscheidung im Job `jobs/clean.rs`: oberster Ordner als Einheit)
  src/collect.rs             collect_files (045): Dateien unterhalb eines Ordners mit Ordnernamen relativ zur Wurzel
                             (keine Links, kein fremdes FS, keine versteckten, Grenzen, Abbruch über CleanScanState)
  src/search.rs              Suche: Kriterien, Glob/Regex/Text (Crate `regex`), zyklensichere Tiefensuche, Inhalt
                             mit Größenlimit; Job `jobs/search.rs` bündelt Treffer (≤ 500 / 50 ms)
  src/shell/                 Shell-Zeile (rein): Shell-Wahl, `cd`/`clear`, Quotieren je Shell, ANSI/Kodierung,
                             Login-Umgebung, `shell-history.json`; Job `jobs/shell.rs`, Prozesse `platform/process.rs`,
                             Commands `commands/shell.rs`
  src/terminal/              Terminal (080): pty.rs (PtyManager über `portable-pty`, Lese-Thread je Sitzung, SIGHUP →
                             SIGKILL an die Prozessgruppe), profiles.rs (Shells erkennen, nur absolute Programme; das
                             Frontend sieht nie ein Programm), osc.rs (Titel/Ordner aus OSC 0/2/7, gekürzt), mod.rs
                             (TerminalHub: Grenzen, Umgebung, `quote_cd`), tests.rs (echtes PTY unter Unix); Commands
                             `commands/terminal.rs` (Hauptfenster + `terminal.enabled`, `shutdown` beim App-Ende)
  src/mole/                  Mac aufräumen mit Mole (082, rein): locate.rs (`mo` finden, `brew` nur an seinen zwei
                             festen Orten, Version ≥ 1.53.0), preview.rs (Moles Text + `clean-list.txt` → `Report`,
                             feindlich und fail-closed, Papierkorb = eine Zeile, `System` für die sudo-Sperre),
                             whitelist.rs (`protect`: Moles Vorgaben nie verlieren), mod.rs (MoleHub: Umgebung, letzte
                             Vorschau, nie zwei Jobs zugleich); Jobs `jobs/mole.rs` (+ tests_mole.rs mit Fake-`mo`
                             und -`brew`), Commands `commands/mole.rs`
  src/metadata/              Metadaten mit ExifTool (083, rein): args.rs (alle Argumente als Konstanten), run.rs
                             (`command` = einziges `Command::new`, Portionen ≤ 40, Argumentdatei, Grenzen, `Running`),
                             locate.rs (Programm suchen, `-ver`, Mindestversion 12.38, `can_install`), parse.rs
                             (feindliche JSON-Ausgabe, begrenzt), keys.rs (`Tag`, `Gruppe:Tag`, `@taken`, `@track`),
                             clean.rs (Namensteil säubern, Datum lesen), matcher.rs (die einzigen Vergleichsregeln),
                             cache.rs (LRU 48 MiB nach Pfad/Größe/Zeit), mod.rs (MetadataHub, `ReadSlot`, `shutdown`),
                             tests.rs (Fake-Programm + `--ignored` echt), testdata/ (aufgezeichnete Ausgaben, Kataloge)
  src/jobs/metadata.rs       Job `metadata` (liest, parallel, Helfer-Job, Zeilen als `metadataRows`, ≤ 20 000 Pfade) und
                             `metadataInstall`; Tests tests_metadata.rs, tests_metadata_install.rs
  src/jobs/brew.rs           `brew install <Formula>` für Mole und ExifTool, eine gemeinsame Sperre (`BrewLock`)
  src/jobs/watched.rs        Kindprozess mit Zeilen überwachen (Stille, Abbruch), genutzt von Mole und Homebrew
  src/commands/metadata.rs   `metadata_status`, `read_metadata(path, slot)`, `metadata_open_homepage`
  src/rename_presets.rs      Multi-Rename-Vorlagen (`rename-presets.json`, nur Form/Größe geprüft)
  src/theme_studio/          Live-Farbeditor (084, rein): messages.rs (typisiert, begrenzt), hub.rs (Relay, ungespeichert?,
                             Nachfrage, Fokus); Commands `commands/theme_studio.rs` (Fensterbau)
  src/platform/color_sampler.rs  Farbe vom Bildschirm (087, macOS: `NSColorSampler`, sonst `None`)
  src/window_gate.rs         Welches Fenster darf welchen Command (084) – die eine Stelle vor `generate_handler!`
  src/editor_file/           Eingebauter Editor (090, rein): Textdatei lesen (`load`, ≤ 32 MiB, `Stamp`), encode.rs, save.rs
                             (Temp daneben → Rechte/Eigentümer/Attribute → Stand prüfen → ersetzen; Hardlinks u. ä. in die
                             Datei selbst), meta.rs (je OS), tests.rs
  src/editor_window/         Welches Fenster zeigt welche Datei, ungespeichert?, Beenden fragt (090); Commands
                             `commands/editor.rs` (kein Command nennt einen Pfad außer `editor_open` im Hauptfenster)
  src/debug_driver.rs        nur Debug-Build: Skripte in den echten Fenstern (`FNF_DEBUG_DRIVE_*`, App-Check 084)
  src/themes.rs              Farbschemata (`themes.json`, harmlose CSS-Werte), Import/Export von `.theme.json`
  src/tools.rs               externe Tools: `tools.json` (Defaults je OS, mr-Import), Platzhalter je Argument, Start ohne Shell
  src/file_actions.rs        Doppelklick-Aktionen (072): `file-actions.json`, Kommandozeile → `Tool`; Commands
                             `commands/file_actions.rs` (Start über `launch_tool_with_env` mit Login-`PATH`)
  src/starter.rs             Startermenü (032): `starter.json`, `sanitize`/`problems`, TC-Platzhalter → Tool-Platzhalter,
                             `to_tool`; Commands `commands/starter.rs` (Start über `commands::launch_tool`)
  src/web_image/             Bild aus dem Browser (088, rein): html.rs (`<img src>` aus dem gezogenen HTML, ohne Regex,
                             begrenzt), name.rs (Dateiname aus der Adresse: nie ein Ordner, nie versteckt), mod.rs
                             (`check` = nur http/https, `ext_for` = Endung nach Inhalt, `pick` = welche Adresse gilt);
                             `platform/drag_board.rs` (Zieh-Ablage lesen, nur macOS), Command `commands/web_image.rs`,
                             Job `jobs/fetch_image.rs` (+ tests_fetch_image.rs mit lokalem Server)
  src/os_drag.rs             Ziehen ins System (028): Pfade prüfen; Command `commands/os_drag.rs` (Main-Thread)
  src/clipboard_files.rs     Dateien einfügen (`Mod+V`): Pfade der System-Zwischenablage prüfen (fremde Daten, ≤ 10 000),
                             URI-Listen lesen; `platform/clipboard.rs` (NSPasteboard / CF_HDROP / GTK), Command
                             `commands/clipboard.rs` (liest nur – kopiert wird über den normalen Kopieren-Dialog)
  src/platform.rs, platform/ Plattformcode je OS: Umbenennen ohne Ersetzen, `volumes.rs` (Laufwerke mit Timeout),
                             `desktop.rs` (Finder/Explorer/FileManager1, Terminal), `terminal_run.rs` (Programm im Terminalfenster über ein quotiertes Skript, 072), `os_drag.rs` (nativer Drag:
                             Crate `drag` auf macOS/Windows, eigenes GTK unter Linux), `origin_mark.rs` (Mark-of-the-Web/
                             Quarantäne aufs Entpackte, 025), `clock.rs`; `make_symlink`, `entry_id` in platform.rs
  capabilities/default.json  nur core:default
  icons/source/app-icon.png  Quelle des App-Icons (= docs/icons/icon-new.png, 1024 px; `pnpm tauri icon …`)
scripts/                     version.mjs (eine Version), release-notes.mjs, licenses.mjs; Tests `*.test.mjs` (node --test);
                             mcp-bridge-check.mjs (Brücke ohne App), mcp-e2e.mjs (echte Debug-App in eigenem HOME, 071);
                             image-drop-app-check.mjs (Bild-Drop in der echten Debug-App, 088);
                             screenshots/ (Playwright + Mock-Backend + Demo-Dateisystem, Szenen in scenes.json);
                             site.mjs + site-lib.mjs (Werbeseite zusammenstellen, Bild-/Ankerprüfung, 044)
site/                        Werbeseite für krocon.de/products/fnf: index.html + i18n.js + page.js (Szenen) + themes.js (erzeugt: scripts/site-themes.mjs), statisch, sechs Sprachen, README.md (Bilder, Release)
Dockerfile, docker/          Image der Server-Version (089): entrypoint.sh, smoke-test.sh, docker-compose.yml
docs/                        architecture.md, roadmap.md, feature-parity.md, ui-layout.md, release.md, licenses.md,
                             server.md, unraid.md (089),
                             ci/ (Workflow-Vorlagen),
                             legacy-analysis(-mr).md, legacy-themes/, legacy-screenshots/
prompts/                     Feature-Prompts (s. o.)
```

## 4. Architekturregeln (verbindlich)

- **Frontend ruft das Backend nur über typisierte Fassaden** (`FsApi` und künftige `*Api`-Klassen in `app/core/`).
  Komponenten rufen nie `invoke()` direkt. Tests ersetzen die Fassade (`FakeFsApi`).
- **DTO-Vertrag**: Rust `model.rs` ↔ TS `fs.models.ts` von Hand synchron; jede Änderung auf beiden Seiten + Test.
  Fehler immer als `FsError { code: snake_case, message, path }`; neue Codes in beiden Dateien und in
  `describeFsError()`.
- **Pfade sind opake Strings** aus dem Backend. Kein Split/Join mit `/` oder `\` im Frontend; Eltern, Segmente,
  Zielpfade rechnet Rust (`std::path`). Kein `canonicalize` für Navigation (Symlinks, `\\?\`-Präfix unter Windows).
- **Tabs und Seiten**: der Root-`WorkspaceStore` hält die Tabs beider Seiten; ein `FilePanel` liest seinen aktiven
  Tab dort und schreibt Pfad, Titel, Cursor und Table-Zustand zurück – Tabs werden **per Id** adressiert, nie per
  Index über Seiten hinweg.
- **Jede Funktion ist eine Aktion**: Id in `core/actions/action-catalog.ts`, Handler per `ActionService.register`,
  Kürzel nur in den Keymap-JSONs. Keine eigenen `keydown`-Handler für Funktionen (Ausnahmen: Dialoge, Menüs,
  Tab-Leiste, Splitter – also Widgets nach APG).
- **Lange oder destruktive Operationen sind Jobs** (`JobSpec` in Rust, `JobsStore.start` im Frontend): Fortschritt,
  Abbruch und Konflikte kommen von der Engine; neue Operationen (006 ff.) werden als Job-Art ergänzt, nicht als
  eigener Command mit eigenem Kanal.
- **Zustand je Panel**: Stores sind `@Injectable()` ohne `providedIn: 'root'` und werden im Komponenten-Provider
  erzeugt – Dual-Pane und Tabs brauchen unabhängige Instanzen. Globales (Einstellungen, Job-Queue, Keymap) in
  Root-Services.
- **Veraltete Antworten verwerfen** (Request-Sequenz wie in `FileBrowserStore.load`), bei Listing, Suche, Vorschau.
- **Commands nie synchron** (029 E11): `async fn` oder `#[tauri::command(async)]` – synchrone Commands laufen in Tauri 2
  auf dem Main-Thread und frieren bei jedem Hänger das Fenster ein. Ausnahme nur Menü/Fenster (`set_app_menu`,
  `set_menu_enabled`, `subscribe_menu`, `close_main_window`); der Test `commands::command_rules` prüft das.
- **Ungeprüfte Listings** (030 E4/E5): Was aus dem `ListingCache` kommt (`cachedAt`), ist bis zur Antwort von Rust
  ungeprüft – Aktionen, die Einträge ändern oder entfernen, kommen in `OFF_WHILE_UNCHECKED`; Delete/Move schicken für
  Netzlaufwerke und ungeprüfte Listings `expected` mit (`expectedFor`).
- **Auffrischen ≠ Navigieren** (029 E1): Reloads durch Watcher/Jobs/Ctrl+R laufen mit `background` (kein Overlay, Liste
  bleibt bedienbar), automatische nur über `requestRefresh` (Drossel nach langsamen Listings).
- **Blockierende I/O nie auf dem Async-Runtime-Thread**: `tauri::async_runtime::spawn_blocking` oder eigene Worker.
  Lange Operationen (Kopieren, Suche) als Job mit Fortschritt über `tauri::ipc::Channel` und Abbruch-Token.
- **Job-Pfade** (Review 024/031): `JobManager::start` normalisiert jeden Pfad jeder Job-Art (`paths::validate_job_path`,
  ohne `.`/abschließenden Separator), `..` wird abgelehnt; der Job arbeitet genau mit dem geprüften Pfad. Die
  Gefahrenprüfung (`paths::DangerCheck`) prüft zusätzlich den physischen Ort (Elternordner kanonisch).
- **Server-Verbindungen** (034): Serverpfade `remote://<profil-id>/<serverpfad>` sind opak wie alle Pfade (Rust
  `remote::RemotePath`); Geheimnisse nur im Schlüsselbund des OS (`remote::credentials`), nie in Dateien, Events,
  Logs oder im Frontend nach dem Senden; nichts verbindet ohne Zutun des Nutzers; neue Commands mit Pfaden prüfen
  `remote::is_remote` zuerst (lokale Commands lehnen Serverpfade über `validate_input_path` ab).
- **MCP-Stufen** (071): Ein MCP-Client kann nichts, was ein Nutzer mit Maus und Tastatur nicht auch könnte, und nichts,
  was Dateien ändert, ohne Bestätigung im Fenster. Tools nur aus der Positivliste `mcp::tools::TOOLS` (Stufe 0 lesen, 1
  Ansicht steuern, 2 vorschlagen; **Stufe 3 gibt es nicht**: Shell, Tools, Starter, Öffnen, Attribute, Passwörter,
  Verbinden, Einstellungen, Konflikt-Antworten – neu nur per Prompt). Jeder Pfad eines Clients geht durch
  `mcp::scope::Scope::check` (wie die Commands, kein `..`, physisch in `mcp.roots`, nie die Ordner der App); Rust startet
  für einen Client nur lesende Jobs (`mcp::jobs::READ_KINDS`, über `JobManager::start`) – alles, was ändert, startet das
  Fenster nach der Bestätigung im **normalen** Dialog (`ProposalService`, Rolle `confirm` = nur `Mod+Enter`). Nichts
  lauscht ohne `mcp.enabled`; Rust liest `mcp.*` selbst aus `settings.json`; nie für einen Client verbinden oder ein
  Passwort erfragen; Protokoll nur im Speicher, ohne Pfade. Was Inhalte ansieht (lesen, hashen, suchen, vergleichen),
  fragt `Scope::content_allowed` – eine Regel, kein zweiter Filter; was eine Engine findet, wird vor der Antwort mit
  `Scope::allows` gefiltert. Stufe 1 meldet jede Ansichtsänderung dem `McpGuardService` (Sperre, „vom Client geändert“)
  und nimmt nie den Fokus. Ein Einstellungs-Import ändert `mcp.*` nie. Details: `docs/mcp.md`.
- **Fremde Archive sind feindlich** (025): Vorabprüfungen fail-closed (was nicht sicher beurteilt wird, wird abgelehnt),
  jede Anzahl/Größe vor der Allokation begrenzen; Passwörter nur im Speicher (`archive::secrets`, `Zeroizing`), nie
  serialisiert, geloggt oder in Events; Entpacktes erbt die Herkunftsmarke des Archivs.
- **Destruktive Operationen** (Löschen, Überschreiben, Verschieben) werden im Rust-Backend validiert und getestet
  (tempfile), nie nur im Frontend. Standard beim Löschen ist der Papierkorb.
- **Sicherheit**: keine Tauri-Plugins mit breitem Dateisystem- oder Shell-Zugriff; jede Fähigkeit als schmaler,
  validierter Command. Kein beliebiges Shell-Kommando aus dem Frontend; externe Tools nur aus der Konfiguration mit
  Argument-Arrays (kein String an eine Shell). CSP strikt (Ausnahme `style-src` wegen Angulars Laufzeit-Styles, s.
  `docs/architecture.md`). Keine Dateiinhalte oder vollständigen Nutzerpfade unnötig loggen.
- **Ausnahme Shell-Zeile (Design 021 E1)**: Ein Befehl entsteht nur aus dem, was der Nutzer ins Shell-Feld tippt, und
  läuft nur nach Enter dort – nie aus Konfiguration, Dateinamen, Menüs, Palette oder anderem Code. Einziger Einstieg
  ist der Command `run_shell` (Hauptfenster, `shell.enabled`); `JobSpec::Shell` bleibt `skip_deserializing`, nur
  `ShellBar` importiert `ShellApi` (Spec prüft das). Arbeitsordner nur per `current_dir`, Befehl als ein Argument an
  die Shell, eingefügte Namen quotiert Rust (`shell_quote`). Befehle und Ausgaben nie loggen.
- **Ausnahme Terminal (Design 080 E5)**: Die zweite Stelle, an der eine Shell läuft – und nur eine Shell: das Frontend
  schickt `TerminalSpawn` mit Profil-Id, Ordner und Größe, **nie** ein Programm, Argumente oder Umgebung
  (`deny_unknown_fields`); Rust löst das Programm aus `terminal::profiles` auf. Commands `terminal_*` nur aus dem
  Hauptfenster und nur mit `terminal.enabled` (Rust liest selbst; der Schlüssel steht in `settings::LOCAL_ONLY_KEYS`).
  Bytes erreichen eine Shell nur von der Tastatur im Terminal-Bildschirm und als quotierte `cd`-Zeile **ohne
  Zeilenende** (`TERMINAL_CD_HERE`) – nie aus Konfiguration, Dateinamen, Menüs, Palette oder MCP. Nur `TerminalPanel`
  importiert `TerminalApi` (Spec prüft das). Ausgabe ist feindlich: nichts darin ist anklickbar, Titel/Ordner nur als
  Text; Ein- und Ausgaben nie loggen. Im Bildschirm gehören alle Tasten der Shell (`TERMINAL_SCREEN_ACTIONS` im
  `KeyboardDispatcher` ist die Positivliste). Kein Job, kein MCP-Tool; beim App-Ende bleibt kein Prozess übrig.
- **URL-Download (Design 078) ist keine zweite Shell-Ausnahme**: yt-dlp läuft ohne Shell als Job `download`. Das
  Frontend schickt nur URLs, den Zielordner und das typisierte `DownloadOptions` – nie ein Programm, einen Pfad zu
  einem Programm oder ein Argument; es gibt kein freies Optionsfeld. Argumente baut ausschließlich
  `url_download::args` (jeder Wert als `--opt=wert`, genau eine geprüfte URL nach `--`, kein `-P`: der Zielordner ist
  der Arbeitsordner), eigene Vorlagen aus `url-download.json` nur über die Erlaubnisliste in `presets.rs` (neue
  Optionen dort mit Werte-Prüfer ergänzen, nie eine Verbotsliste). Ausgabe von yt-dlp ist feindlich und wird nie
  geloggt; URLs werden nicht gespeichert. Nichts lädt, installiert oder aktualisiert yt-dlp/ffmpeg; nicht über MCP.
  yt-dlp darf **keinen Helfer per bloßem Namen suchen**: immer `--ffmpeg-location` und `--no-js-runtimes`, `PATH` des
  Prozesses nur mit absoluten Ordnern (`jobs/download.rs::child_env`), unter Windows ein leerer Arbeitsordner +
  `--paths` (`DownloadEnv.neutral_cwd`). `download.*Path` wird nie importiert (`settings::LOCAL_ONLY_KEYS`).
- **Mole (Design 082) ist keine weitere Shell-Ausnahme, aber eine der zwei Stellen, an denen der Commander ein
  fremdes Programm installiert** (die andere ist ExifTool, 083) – beide nur über `jobs/brew.rs` mit **einer** Sperre
  (`brew_busy`): nie zwei Homebrew-Läufe, und ein Aufräumen (`moleClean`) und eine Installation überschneiden sich nie. Die Jobs `molePreview`, `moleClean`, `moleInstall` haben keine Parameter; Programm
  (absoluter Pfad aus `mole::locate`, `brew` nur aus `/opt/homebrew/bin` oder `/usr/local/bin`, nie aus dem `PATH`),
  Argumente (`jobs::mole::args`) und Umgebung baut nur Rust. Die Standard-Eingabe ist immer geschlossen – Mole fragt
  dann nichts. Der Commander startet nie etwas mit sudo und fragt nie nach einem Passwort; weil Mole selbst
  `sudo -n` versucht, läuft `moleClean` nur, wenn die Vorschau ausdrücklich „System-Caches übersprungen“ gemeldet hat
  (`preview::System::Skipped`, geprüft in `MoleHub`; eine neue Vorschau – auch eine, die scheitert – löscht die alte), und
  wird ohne Schonfrist beendet, wenn Mole vor seinem ersten Bereich nicht „System-level cleanup skipped“ meldet oder
  eine sudo-Sitzung nennt (fail-closed, nicht an einen Wortlaut gebunden).
  Installiert wird nur nach einem Klick im Dialog und nur `brew install mole`, ohne eigene `HOMEBREW_*`-Variablen;
  nichts aktualisiert oder entfernt Mole. Moles Ausgabe und `clean-list.txt` sind feindlich (Grenzen, nur Text, nie
  geloggt, die Liste nur wenn dieser Lauf sie geschrieben hat); was nicht sicher erkannt wird, zeigt der Dialog als
  Text statt als Tabelle. `moleClean` löscht endgültig und leert den Papierkorb: es läuft nur nach dem eigenen
  Bestätigungsdialog, nie über MCP (keine der drei Arten steht in `READ_KINDS`), nie per Retry. In Moles Schutzliste
  schreibt nur `mole::whitelist::protect`, nur einen Pfad aus der aktuellen Vorschau (das Frontend nennt Report-Id und
  Zeile, nie den Pfad), nie einen einzelnen Eintrag des Papierkorbs, und nie so, dass Moles Vorgaben verloren gehen.
- **ExifTool (Design 083) ist keine Shell-Ausnahme und liest nur.** Das Frontend schickt Pfade, Schlüssel und Tests
  als Daten – nie ein Programm, ein Argument oder eine Umgebung. Argumente sind Konstanten in `metadata::args`; ein
  Tag-Name erreicht ExifTool **nie** (`-if`, `-config`, `-o` sehen aus wie Tags). Genau eine Funktion baut jeden
  ExifTool-Prozess (`metadata::run::command`, auch für `-ver`): `-config ""` zuerst (eine `.ExifTool_config` ist
  Perl-Code), `env_clear()` + Positivliste, leerer eigener Ordner als Home und Arbeitsordner, Standard-Eingabe zu.
  Pfade nur absolut, je Zeile einer, in einer Argumentdatei – **nie ein Pfad, der auf `|` endet**, und Mindestversion
  **12.38**: davor führte schon das Lesen einer Datei `x;befehl|` einen Befehl aus (CVE-2022-23935). Ausgabe und
  Metadaten sind feindlich: begrenzt, nur Text, nie geloggt, nicht in Job-Berichten; in einen Dateinamen kommt ein
  Wert nur über `metadata::clean`, verglichen wird nur in `metadata::matcher`. Eine nicht gelesene Datei erfüllt
  **keinen** Test (auch nicht `missing`) und wird nie mit einem Ersatzwert umbenannt. Eine Datei liest
  `read_metadata(path, slot)` – je Slot höchstens ein Lesen, das neue bricht das alte ab. Nicht über MCP: weder die
  Jobs (nicht in `READ_KINDS`) noch eine Suche mit Metadaten-Bedingungen. `metadata.exiftoolPath` wird nie importiert
  (`settings::LOCAL_ONLY_KEYS`). Installiert wird nur unter macOS, nur nach einem Klick im Hinweis, nur
  `brew install exiftool` über `jobs/brew.rs`; nichts aktualisiert oder entfernt ExifTool. Beim App-Ende bleibt kein
  Leseprozess übrig (`MetadataHub::shutdown`).
- **Zweitfenster `theme-studio`** (084): darf nur die Commands aus `window_gate::STUDIO_COMMANDS` (geprüft an einer
  Stelle vor allen Commands), hat kein Capability und stellt nur `ThemeStudioApi` bereit. Ein weiteres Fenster darf ohne
  Eintrag dort nichts. Nachrichten zwischen den Fenstern sind typisiert und begrenzt (`theme_studio::messages`, beide
  Seiten + `testdata/messages.json` ändern), nie geloggt, ohne Pfade oder Texte aus dem DOM. Farben erreichen das DOM nur
  über `ThemeService.apply`; geschrieben wird nur im Hauptfenster über `saveThemeChecked`. Hat das Studio den Fokus,
  wirkt kein Menüeintrag und kein Kürzel im Hauptfenster (Rust verwirft sie in `forward_menu_event`). Nicht über MCP.
  Der **Zeiger** (085) löst nie etwas in der App aus: das Overlay schluckt Maus und Tasten, liest nur berechnete Stile
  und nennt nur Token-Namen. Wer Farben ohne CSS malt (Canvas, SVG, Terminal), nennt sie am Element in
  `data-theme-tokens` – sonst findet der Zeiger sie nicht. Die **Bildschirm-Pipette** (087) läuft nur nach einem Klick im
  Studio und liefert genau eine Farbe, nie ein Bild. Die Fensterlage `studioWindow` schreibt nur Rust, unter macOS in
  Punkten.
- **Bild aus dem Browser (Design 088)**: die eine Ausnahme von „ein Drop öffnet immer den Dialog“ und neben der
  Update-Prüfung die einzige Stelle, an der die App selbst etwas aus dem Netz holt. Die Adresse kommt nur aus der
  Zieh-Ablage (Rust liest sie: `dragged_image`), geladen wird nur nach einem Drop auf ein Panel, als Job `fetchImage`:
  nur `http`/`https` ohne Nutzer/Passwort, ein `GET` ohne Cookie und Referer, höchstens 5 Weiterleitungen, 256 MiB,
  Grenzen für Verbindungsaufbau, Stille und die ganze Ladezeit. Die Antwort ist feindlich: gespeichert wird nur, was am Inhalt als Bild
  erkannt wird (`web_image::ext_for` – nie nach `Content-Type` oder Endung der Adresse), der Name kommt aus
  `web_image::name` (nie ein Ordner, nie versteckt), nie überschreiben (`rename_noreplace`, freier Name wie beim
  Kopieren), Herkunftsmarke auf die Datei, nach Fehler oder Abbruch bleibt nichts liegen. Adresse und Antwort nie
  loggen; nicht über MCP (`READ_KINDS`); Ziel nur ein lokaler Ordner. Der Drop hat keinen Dialog, also gilt die
  MCP-Sperre direkt (`McpGuardService.locked()` → nichts wird gespeichert); eine relative Bild-Adresse wird nie gegen den
  Link des Drags aufgelöst (der ist das `<a>` um das Bild, nicht die Seite). Adressen im eigenen Netz (NAS,
  Intranet, `localhost`) sind erlaubt – Marcs Entscheidung, kein Versehen.
- **Server-Version (089)**: Der Server hat die Datei-Rechte von root – hinter den Prüfungen im Code gibt es keine zweite
  Grenze. Deshalb: Ordner lesen nur über `access::read_dir` (nie `fs::read_dir`, ein Test liest den Quelltext); ein neuer
  Command ist auf dem Server erst da, wenn er mit seinen Pfadprüfungen in `server/src/api.rs` steht; eine neue Job-Art
  erst, wenn `access::check_job` jeden ihrer Pfade nennt. Wer anlegt, ersetzt, umbenennt oder löscht, geht über
  `access::{create_dir,replace,check_put,check_remove}` oder `platform::rename_noreplace`, nie direkt über `fs::*` (Test
  liest den Quelltext); temporäre Dateien heißen nach `jobs::temp_name`/`fs_atomic::random_part` und entstehen mit
  `create_new` – im Share kann ein fremder Container Links unterschieben. Was ein Programm startet oder einen Befehl annimmt (Shell,
  Terminal, Tools, Starter, Doppelklick, yt-dlp, ExifTool, Mole, MCP), kommt nie auf den Server. Eine Aufgabe berührt
  nie Platte/Pool **und** `/mnt/user`. Gelöscht wird nach `<Share>/.Recycle.Bin` durch Umbenennen, nie durch Kopieren.
  Das Log nennt keine Dateinamen. `docker/entrypoint.sh` fasst unter `/data` nichts an. Kern-Code baut ohne Feature
  `desktop` (kein `tauri::` außerhalb von `commands*`, `lib.rs` und Modulen hinter `cfg(feature = "desktop")`). Eine neue
  Aktion oder Einstellung, die im Browser nicht geht, kommt in `src/web/web-host.ts`; neue Fassaden brauchen im Web eine
  eigene Klasse **mit eigenem `@Injectable()`**, wenn sie dort anders arbeiten. Mehrere Seiten sind zugleich offen, auch
  tagelang: Einstellungen gehen als Änderung an den Server (`change_settings`), jede andere Datei unter `/config` nur über
  `Store::save` (prüft, ob die Seite den aktuellen Stand kennt); was die Platten weckt, richtet sich nach `settings.json`,
  nie nach dem, was eine Seite schickt.
- **Eingebauter Editor (090)**: Ein Editorfenster (`editor-<n>`) nennt nie einen Pfad – Rust merkt sich seine Datei, ein
  Test liest die Signaturen; erlaubt sind ihm nur `window_gate::EDITOR_COMMANDS`. Geschrieben wird nur über
  `editor_file::save` (atomar, `access::*`), nie still über eine Datei, die sich seit dem Lesen geändert hat (`Stamp`),
  die temporäre Datei nur über ihr offenes Handle, **nie wieder über ihren Namen** (im Share kann ihn jeder Container
  gegen einen Link in einen gesperrten Ordner tauschen; vor dem Umbenennen `still_ours`),
  und nie, wenn beim Lesen Bytes verloren gingen (dann schreibgeschützt). Ob etwas ungespeichert ist, entscheidet die
  Revision der Component, nicht ein Textvergleich. Fokus erst nach dem Rendern setzen (eine `inert`-Fläche nimmt keinen);
  an der Component nie `display` setzen, sonst wird kein Text gezeichnet – Prüfungen müssen deshalb hinsehen, nicht nur
  `getValue()` lesen. Die Paket-Version steht exakt in `package.json`; die CSP erlaubt nur `'wasm-unsafe-eval'`. Im
  Browser öffnet `window.open` direkt im Tastendruck (kein `await` davor). Nicht über MCP.
- **Ein Pfad öffnet nur nach Enter im Pfadfeld** (079): `EntryActivator.activate` hat genau einen Rufer
  (`FilePanel.submitPath`, Spec prüft das am Quelltext). Navigieren – Verlauf, Favoriten, Restore, `GOTO_FILE`,
  Palette, Drag & Drop, MCP `navigate` – öffnet nie eine Datei; es gibt keinen Command „Pfad öffnen“, `opener.rs`
  bleibt der einzige Weg. Geöffnet wird nur ein Eintrag aus einem frisch von Rust gelesenen Listing
  (`LoadOptions.fresh` + `onListed`), nie aus dem `ListingCache`, und nur solange der Nutzer noch dort ist (kein Esc,
  Fokus nicht woanders, Seite aktiv, kein Dialog, keine MCP-Sperre). Den Namen der Datei, wie ihr Ordner ihn listet,
  liefert Rust (`commands::listed_path`) – kein Case-Folding im Frontend.
- **Plattformcode** hinter `cfg`-Funktionen bzw. einem Modul `platform/` mit gleicher Signatur je OS.
- **Neue Abhängigkeiten** (npm oder crates) nur mit kurzer Begründung in `docs/architecture.md` (Tabelle
  „Abhängigkeiten“). Keine UI-Frameworks (Material o. ä.); Styling mit CSS (natives Nesting) + Tokens – kein SCSS.
- **Texte** nur aus Katalogen (`*-texts.ts` + `*.de.ts`, Englisch = Quelle). Jede Änderung bringt **Englisch und
  Deutsch** mit; die übrigen 39 Sprachen (`src/app/i18n/`) dürfen nachhängen – was fehlt, erscheint auf Englisch,
  `pnpm i18n:missing` vor einem Release (Design 091). Ändert sich die Bedeutung eines Textes (Löschen, Überschreiben),
  die alten Übersetzungen gleich mit `pnpm i18n:drop <katalog.schlüssel>` entfernen: ein falscher Text ist schlimmer
  als ein englischer. Texte nie beim Laden eines Moduls in Konstanten kopieren (Getter/Funktionen nutzen) und keine
  Tabellen/Modelle in einem `computed` bauen, das Texte liest. Fehler im UI über `errorText()`/`describeFsError()`, nicht Rusts `message`.
- **Icons**: In der gesamten UI nutzen wir die **Font Awesome 4.5.0**-Icons (Assets unter `src/assets/font-awesome-4.5.0/`,
  eingebunden in `src/styles.css`). Datei-Icons werden im Dateipanel über den `FileIconService`
  (`app/core/file-icon/file-icon.service.ts`) dynamisch anhand der Dateierweiterung bzw. Kategorie aufgelöst.

## 5. GuiExpert Table als Dateiliste

- Pakete: `@guiexpert/table` (Core, 0 Runtime-Deps) + `@guiexpert/angular-table` mit **gleicher Major wie Angular**
  (Angular 22 → `@guiexpert/angular-table@22.1.119`, Core `1.1.119`, Stand Nov. 2026). Wir nutzen die
  signal-native Komponente **`TableSignalComponent`**, Selektor `guiexpert-table-signal` (erst ab 22.1.100):
  Signal-Inputs `tableModel`, `tableOptions`, `loading`, die API als Signal per **`[(tableApi)]="api"`** mit
  `api = signal<TableApi | undefined>(undefined)` – **kein `tableReady`**, verdrahtet wird in einem `effect()` auf
  `api()` (Listener über `api.subscribe` mit `onCleanup` lösen; neue Tabelle = neue API). Outputs u. a. `mouseClicked`,
  `contextMenu` (nicht `contextmenu`), `selectionChanged`, `focusChanged`. Die klassische `TableComponent`
  (`<guiexpert-table>`, `tableReady`) nicht mehr verwenden. Vorbild: `mono/apps/angular-signal-demo/src/orders.component.ts`.
- **Referenz für jede API-Aussage**: das Mono-Repo. Lokal unter
  `/Users/marckronberg/WebstormProjects/video/2026/guiexpert-table/mono`, sonst
  https://github.com/guiexperttable/mono. Dort: `CLAUDE.md` (§3 Architektur, §3.6 Interaktion, §3.7 Options),
  `instructions.md`, `packages/angular-table/instructions.md`, Quellen `packages/table/src/lib/table/…`.
  Nur APIs verwenden, die dort existieren; Namen nicht raten (z. B. `showCheckboxWihoutExtraColumn` ist absichtlich
  so geschrieben).
- Wichtige Fakten:
  - Host braucht eine **feste Höhe** (Flex-Kind mit `min-height: 0` reicht).
  - Neues `tableModel`/`tableOptions`-Objekt = **Neuaufbau** der Tabelle. Beim Verzeichniswechsel deshalb
    Zeilen tauschen (`tableApi.setRows(rows)` + `repaintHard()`) statt ein neues Modell zu bauen, wenn Spalten und
    Optionen gleich bleiben – so bleiben Spaltenbreiten und Sortierung erhalten.
  - Tastatur: `ShortcutService` verarbeitet nur gemappte Tasten (`shortcutActionIdMapping`, `ActionId`) und stoppt
    dann die Propagation. Nicht gemappte Tasten (z. B. `Insert`, `F5`, `Backspace` ohne Editing-Option) bubbeln zum
    App-Handler. Default-Mapping: `home`/`end` = Zeilenanfang/-ende (Spalten!) – für eine Dateiliste auf
    `NAVIGATE_FIRST_CELL`/`NAVIGATE_LAST_CELL` umbiegen.
  - Cursor (Total Commander) ↔ `FocusModel` (über den Pfad abgeglichen); markierte Dateien = eigenes `Set<path>` im
    Store, **nicht** `SelectionModel` (index-basiert, überlebt kein Sortieren). Umsetzung: `features/browser/file-list/`,
    Begründung und alle Workarounds (G1–G14): `prompts/done/001-guiexpert-dateiliste.design.md`.
  - Sortieren per Spaltenkopf geht nur per **Doppelklick**; der Handler ruft `stopPropagation()` und es gibt kein
    Sortier-Ereignis. `setRows` sortiert nicht neu (`reSort()` danach).
  - Table-API nur über `TableBridge` (`file-list/table-bridge.ts`) ansprechen – dort sind die Workarounds gebündelt.
  - Umbenennen in der Liste (F2): `FileBodyModel.isEditable` nur für die Namenszelle des Eintrags, eigener Editor
    (`rename-editor.ts`, `getEditRenderer`), `tableApi.startEditing`; das Modell schreibt nie (`setValue` → false).
  - Spalten (041): Reihenfolge, Sichtbarkeit und Breiten in **einem** Schritt über `TableBridge.applyColumns` (=
    `applyState({ columns })`), nie einzeln und nie per Index – Spalten können umgeordnet sein (`getColumnIndex`).
    In der Kurz-/Miniaturansicht liegt die Table verdeckt (`.covered`, `inert`) hinter dem `FileGrid` und bleibt die
    Quelle für Reihenfolge, Filter und Cursor; den Fokus hat dann das Grid (`FileList.focus()`).
  - Filter extern: `externalFilterFunction` + `tableApi.externalFilterChanged()`; Sortierung über `ColumnDef.sortable`
    / `sortComparator` bzw. `tableApi.sort(fn)`.
  - Renderer ohne Angular (`CellRendererIf`) sind schneller als Angular-Komponenten; Daten nie unescaped in
    `innerHTML` (Dateinamen sind Nutzerdaten!).
  - Farben über `--ge-table-*`-Variablen; light/dark über `html[data-theme]` – mit unseren Tokens verbinden.
- **Lücken in der Table** (fehlendes API, Bug): nicht hier umgehen, wenn es sauber nur im Core geht. Stattdessen
  im Mono-Repo nach dessen Regeln lösen (`mono/prompts/000-arbeitsweise.md`, Bugfix = zuerst roter Test) oder als
  Eintrag in `mono/TODO.md` vorschlagen und hier mit `// TODO(guiexpert): …` markieren. Ein lokaler Test gegen
  unveröffentlichte Table-Änderungen: `pnpm add @guiexpert/table@link:<mono>/packages/table/dist`
  (+ Angular-Build `angular-builds/ng22/dist`) – vor dem Commit wieder auf die npm-Version zurückstellen.

## 6. Tests & Verifikation

- **Rust**: Unit-Tests neben dem Code (`#[cfg(test)]`), Dateisystem mit `tempfile`; Unicode, Leerzeichen, Symlinks,
  fehlende Rechte (Achtung: als root greifen Rechte nicht), nicht-UTF-8 (Linux). Plattformspezifisches mit `#[cfg]`.
- **Angular**: Vitest (`*.spec.ts` neben dem Code), Store-Tests mit `FakeFsApi`, Komponenten-Tests für Zustände
  (Laden, leer, Fehler, Tastatur). Die GuiExpert Table rendert in jsdom nur eingeschränkt (kein Layout): Logik in
  Stores/Adaptern testen, Tabellen-Verhalten im echten Fenster prüfen.
- **Ende-zu-Ende**: echte App starten (lokal `pnpm tauri dev`, im Container Xvfb, s. §2) und die Akzeptanzkriterien
  des Prompts durchklicken; Screenshots im Bericht beschreiben.
- Jeder Bugfix bekommt zuerst einen roten Test.

## 7. Git & Zusammenarbeit

- Pro Prompt ein Branch `feat/<slug>` von `main`. **Commits zwischendurch sind erwünscht** (nach jeder grünen
  Phase, Conventional Commits: `feat:`, `fix:`, `docs:`, `test:`, `chore:`), immer mit grünem `pnpm check` bzw.
  begründeter Ausnahme.
- ~~**Kein Push, kein Force-Push, kein `git reset --hard`, keine Releases** ohne ausdrückliche Anweisung. Fremde
  Änderungen nie verwerfen.~~ du darfst pushen.
- `.github/workflows/` kann aus der Remote-Sitzung nicht geschrieben werden – Workflow-Dateien Marc übergeben.
- README, `docs/architecture.md`, `docs/roadmap.md`, `docs/feature-parity.md` bei relevanten Änderungen mitpflegen.

## 8. Lizenzen & Referenzen

- Eigene Lizenz: **MIT** (`LICENSE`, `license` in `package.json`, `Cargo.toml`, `bundle.license` in `tauri.conf.json`).
- GuiExpert Table: MIT (aktuelle Releases).
- Alte Projekte: `krocon/node-files-and-folders-client`, `krocon/node-files-and-folders-server`, npm
  `files-and-folders` (MIT laut package.json) – fachliche Vorlage, Code wird nicht übernommen (AngularJS/Node passt
  nicht), Ideen und Formate (Shortcuts, Rename-Makros, Farbschemata) dürfen übernommen werden.
- `krocon/files-and-folders-mr` (lokal im Repo unter `old_project/`, gitignored): Custom Source-Available License,
  Rechteinhaber GUI Expert GmbH (Marc). Als Referenz für Verhalten, Layout und Konfiguration nutzen; Code nur nach
  Marcs ausdrücklicher Freigabe übernehmen. Die acht Default-Designs: `docs/legacy-themes/`.

## 9. Arbeitsumgebung für Claude (Remote-Sitzung) – zuerst lesen, spart Zeit

**Wo was läuft**
- Das Repo liegt auf Marcs Mac (`~/WebstormProjects/files-and-folders-tauri`). Die Geräte-Shell (`device_bash`) ist
  eine **Linux-VM (aarch64) ohne pnpm/cargo** – dort keine Checks, nur `git` (status/log/branch/merge/bundle) und Lesen.
- `git` auf dem Gerät braucht **Löschrechte** (Lock-Dateien): einmal je Sitzung
  `device_request_delete_permission` für den Repo-Ordner. Dort gibt es keine Git-Identität: Commits mit
  `git -c "user.name=Marc Kronberg" -c user.email=krocon@gmail.com …` – oder Marc den Befehl nennen (er führt ihn gern
  selbst aus).
- Gebaut und getestet wird in der **Cloud-Umgebung** (Klon des Repos).

**Ablauf (bewährt)**
1. Gerät: `git switch -c feat/<slug> main && mkdir -p .tmp-bundle && git bundle create .tmp-bundle/repo.bundle --all`
2. `device_stage_files` → Container: `git clone -b feat/<slug> /mnt/user-data/uploads/files-and-folders-tauri/.tmp-bundle/repo.bundle ~/fnf`
3. Container einrichten (einmal je Sitzung, im Hintergrund starten und währenddessen lesen):
   `apt-get install -y libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev librsvg2-dev xdotool imagemagick`
   (Xvfb ist da), `pnpm install --frozen-lockfile` (~10 s), `cd src-tauri && cargo build --tests` (~3,5 min beim
   ersten Mal). Node im Container ist zu alt für die Angular-CLI (22.22.0 < 22.22.3, `ng lint` bricht ab): `npm pack node-linux-x64@22.23.3` (npm-Registry ist erreichbar, nodejs.org nicht), entpacken und `package/bin/node` über `/opt/node22/bin/node` kopieren. `pnpm check` dauert dann ~3 min.
4. Zurück: Container `git bundle create /mnt/user-data/outputs/<slug>.bundle origin/main..feat/<slug>` →
   `device_commit_files` nach `.tmp-bundle/<slug>.bundle` → Marc (oder Gerät):
   `git pull --ff-only .tmp-bundle/<slug>.bundle feat/<slug>`. `.tmp-bundle/` ist in `.gitignore`.

- Seit 2026-10-17 darf gepusht werden (§7): im Container `origin` = GitHub (Zugang über `add_repo` mit `push`),
  dann ist der Bundle-Weg (Schritt 4) unnötig – Marc holt mit `git pull`. Git-Identität im Container:
  `Claude <noreply@anthropic.com>` (Stop-Hook verlangt das).
- Parallel arbeiten mit `git worktree add` (je Worktree eigenes `src-tauri/target`, ~5 GB!). Platte ist knapp:
  `export CARGO_INCREMENTAL=0`, `target/release` nach Messungen löschen, `df -h /` im Blick. Eigene Xvfb-Displays je
  Worktree, Prozesse nur per PID beenden. Offene Punkte für die nächste Sitzung: `TODO.md`.

**Farbschemata ändern (Rezept, `src/app/core/theme/`)**
- Drei Arten: eingebaute `themes/{light,dark,crimson}.json` (light/dark = `src/styles.css`, Test prüft Gleichheit);
  die acht alten Designs `legacy/<name>.json` (= `docs/legacy-themes/`, **nie ändern**) → Ids `classic-<name>`.
- **Ein altes Design anpassen** (z. B. „Norton“ ≠ `crimson`!): nur `legacy-tweaks.ts`, Eintrag `<name>` –
  `--color-*` setzt App-Tokens nach der Umrechnung, `--fnf-*` ersetzt alte Variablen davor; gilt auch für Importe
  gleichen Namens. Test in `legacy-theme.spec.ts` („fill the gaps of the old files“) ergänzen.
- **Neues Token** (eigene Farbe für ein UI-Teil): `tokens.ts` (`t(name, group, label)`), Default in `styles.css`
  (`:root`, meist `var(--color-surface)`/`var(--color-text)`), dieselbe Zeile in allen drei `themes/*.json`,
  deutsches Label in `theme-labels.de.ts`, bei Text/Hintergrund ein Kontrastpaar `p(...)` in `theme-logic.ts`
  (`CONTRAST_PAIRS`). Alte Designs bekommen Defaults automatisch.
- Neues Paar/Token ändert `docs/legacy-themes-contrast.md`: neu schreiben mit
  `UPDATE_LEGACY_REPORT=1 pnpm test`.
- Komponenten-CSS ist gekapselt: geteilte Komponenten (z. B. `context-menu.css`) über lokale Variablen mit
  Fallback öffnen (`var(--context-menu-bg, var(--color-surface))`), gesetzt per Klasse am Host (`tab-bar.css`
  `.folder-dropdown`). Hover/Fokus-Farbe gegen den neuen Hintergrund prüfen (Norton: `--color-selection` ≈ Türkis).
- Werte eines Designs nachsehen: Wegwerf-Spec mit `expect(keys.map(k => theme.tokens[k])).toEqual([])` und
  `pnpm exec ng test --watch=false --include <spec>`. Sichtprüfung ohne Tauri:
  `pnpm screenshots --theme classic-norton,crimson --scene actions-menu,folder-menu,context-menu --out <dir>`
  (~15 s, Szenen in `scripts/screenshots/scenes.json`).

**Referenzquellen (lesbar ohne Marcs Mac)**
- Alte Version (AngularJS): `git clone --depth 1 https://github.com/krocon/node-files-and-folders-client` – z. B.
  `src/fnf/commands/multirename/` (Makros, Umlaut-Tabelle, `titleCaps`).
- mr (Angular 20): `git clone --depth 1 https://github.com/krocon/files-and-folders-mr` (nur lesen, Lizenz §8) – z. B.
  `apps/fnf/src/app/feature/cmd/<feature>/`.
- GuiExpert Table: https://github.com/guiexperttable/mono (oder die API im installierten `node_modules/@guiexpert/table`).

**Sparsam lesen** – statt alles zu öffnen:
- `docs/architecture.md` Tabelle „Entscheidungen“ + das Design-Dokument des Vorgänger-Prompts (Abschnitte
  „Verträge“ und „Fortschritt“) reichen meist als Überblick. Aus `docs/legacy-analysis*.md` nur die im Prompt
  genannten Abschnitte (`grep -n "^### "` zuerst).
- Einstiegspunkte: Rust `jobs/mod.rs` (`JobSpec`, `kind()`, `is_parallel()`), `jobs/manager.rs` (`run`-match,
  `validate`), `fileops.rs` (`rename_entry`, `check_danger`), `platform::rename_noreplace`, `paths::validate_name`,
  `commands.rs` + Registrierung in `lib.rs`. Frontend: `features/ops/ops.store.ts` (Muster für Anfrage → Dialog →
  Ausführung), `ops-logic.ts` (`selectionForAction`), `shared/dialog/dialog.service.ts` (`DialogKind` ergänzen),
  `modal.ts`, `workspace.ts` (bindet die Dialoge ein), `core/actions/action-catalog.ts` (`m(label, group, prompt)` =
  noch ohne Handler), Keymaps `core/actions/keymaps/{linux,macos,windows}.json`, `button-bar/buttons.json`,
  `browser/file-list/file-table-model.ts` (Muster für ein GuiExpert-Modell mit Zeilenklassen).
- E2E unter Xvfb (013): `xdotool click` geht im WebKitGTK-Fenster manchmal verloren – `mousedown`, kurz warten,
  `mouseup`; `xdotool type` kann keine Mehrbyte-Zeichen (Umlaute, Emoji) – solche Namen per Datei anlegen.
  `GTK_THEME=Adwaita:dark` beim Start schaltet `prefers-color-scheme: dark` der WebView. Specs dürfen Dateien mit
  `node:fs` lesen (`// @ts-expect-error` am Import, s. `builtin-themes.spec.ts`).
- WebKit unter macOS gibt einem `<button>` beim Mausklick **keinen Fokus** (er fällt auf `body`); jsdom und Chrome zeigen
  das nicht. Was nach einem Klick auf Tasten wartet, setzt den Fokus selbst und lauscht auf `document` (092).
- Bekannte Fakten: `FileBrowserStore.markedEntries` hat die Reihenfolge des Listings aus Rust, **nicht** die
  aktuelle Sortierung der Table. `DirectoryListing.segments` beginnt mit der Wurzel (Name = Wurzelpfad, z. B. `/`).

## 10. Promo-Webseite (`site/`) synchronisieren

- Die Promo-Webseite liegt in diesem Repo unter `site/` (`pnpm site` baut `site/dist/`) und wird auf `krocon.de` über
  das lokale Astro-CV-Projekt unter `/Users/marckronberg/dev.nosync/astro-krocon-de/public/products/fnf/` ausgeliefert
  (Achtung: Ziel-Slug `fnf`).
- **Pflicht bei jeder Änderung an `site/`:** Nach Änderungen an der Webseite `pnpm site` ausführen und den Inhalt von
  `site/dist/` als Kopie nach `/Users/marckronberg/dev.nosync/astro-krocon-de/public/products/fnf/` synchronisieren
  (sofern der Zielpfad lokal vorhanden ist), z. B. mit
  `rsync -a --delete site/dist/ /Users/marckronberg/dev.nosync/astro-krocon-de/public/products/fnf/`.
