# Metadaten lesen mit ExifTool – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or
> superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Metadaten über das externe Programm ExifTool nur lesend holen und im Multi-Rename (`[=Tag]`), im
Betrachter/den Eigenschaften und – Stufe 2 – beim Gruppieren, in „Select if…“ und in der Suche nutzen.

**Architecture:** Ein reines Rust-Modul `metadata/` baut den Prozess (eine Funktion, feste Argumente, saubere
Umgebung), parst die feindliche JSON-Ausgabe, säubert und vergleicht Werte und hält einen Cache. Listen laufen als
Job `metadata` mit Ereignis `metadataRows`, eine einzelne Datei über den Command `read_metadata`. Die Engines im
Frontend bleiben rein: Metadaten kommen als Daten herein.

**Tech Stack:** Rust (std, serde, `regex` – kein neues Crate), Tauri 2, Angular 22 (Signals, zoneless), Vitest.

**Spec:** [083-metadaten-exiftool.design.md](083-metadaten-exiftool.design.md) (Verträge in §3, Entscheidungen in §2),
Auftrag [083-metadaten-exiftool.md](083-metadaten-exiftool.md). Regeln: `CLAUDE.md`, `prompts/000-arbeitsweise.md`.

## Global Constraints

- Branch `feat/metadaten-exiftool` (von `feat/mole-aufraeumen`, weil 082 nicht in `main` ist und sein Brew-Teil gebraucht wird). Commit nach jeder grünen Aufgabe, Conventional Commits, englische Commit-Texte, Abschlusszeile `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.
- Kein neues Crate, kein neues npm-Paket.
- In `src-tauri/src/metadata/` ruft **genau eine** Funktion `Command::new` (`run::command`); ihre ersten Argumente sind immer `-config`, `""`.
- Argumente an ExifTool sind `&'static str`-Konstanten; eingesetzt wird nur der Pfad der Argumentdatei. Kein Tag-Name, kein Nutzertext.
- Kindprozess: `env_clear()`, dann nur `PATH` (absolute Ordner), `LANG`/`LC_*`, `TMPDIR`, `EXIFTOOL_HOME` = `HOME` = Arbeitsordner = leerer Ordner der App; unter Windows zusätzlich `SystemRoot`, `SystemDrive`, `TEMP`, `TMP`.
- Mindestversion `12.38` (sperrt; darunter führt ein Dateiname, der auf `|` endet, einen Befehl aus – CVE-2022-23935; 12.24 behob nur die DjVu-Lücke), Hinweis unter `13.68`. Zusätzlich wird ein Pfad, der auf `|` endet, nie an ExifTool gegeben (`Skipped`).
- Grenzen: Portion 40 Dateien · Zeitlimit 20 s + 1 s je Datei · Ausgabe ≤ 32 MiB je Portion · Einzellauf 10 s / 4 MiB · ≤ 2 000 Tags je Datei · Wert ≤ 4 096 Zeichen · Tag-/Gruppenname ≤ 64 · Job ≤ 20 000 Pfade, ≤ 32 Schlüssel, ≤ 16 Tests · Cache 48 MiB · gesäuberter Namensteil ≤ 120 Zeichen.
- Metadaten und ExifTools Ausgabe nie loggen, nie in Job-Berichte; im UI nur `textContent`.
- `metadata` und `metadataInstall` stehen nicht in `mcp::jobs::READ_KINDS`; `metadata.exiftoolPath` steht in `settings::LOCAL_ONLY_KEYS`.
- Commands `async`, nur Hauptfenster; neue Command-Datei in `commands::command_rules::SOURCES` eintragen.
- Texte in sechs Sprachen (`-texts.ts` + `.de/.es/.fr/.pl/.ru.ts`), Katalog in `core/i18n/catalogs.spec.ts` importieren. Keine Texte in Modul-Konstanten kopieren.
- Dialoge (Marc): Hauptaktion rechts und vorgewählt, „Abbrechen“ statt „Schließen“, eine Fenstergröße.
- Prüfen je Aufgabe – Rust: `cd src-tauri && cargo fmt && cargo clippy --all-targets -- -D warnings && cargo test --lib <filter>`; Frontend: `pnpm format:check && pnpm lint && pnpm test && pnpm build`. `pnpm check` scheitert lokal an `notices:check` (pnpm-Store) – das ist bekannt und kein Befund.

## Am echten ExifTool 13.68 geprüft (22.12.2026) – gilt für `args.rs` und `parse.rs`

- `exiftool -ver` **lädt** `~/.ExifTool_config` (Testdatei wurde ausgeführt); `exiftool -config "" -ver` nicht. `-config` in einer Argumentdatei wird ignoriert („not first on command line“).
- Argumentdatei: absolute Pfade funktionieren auch für `-overwrite_original.jpg`, `#hash.jpg`, `trail .jpg ` (Leerzeichen am Ende), Umlaute/Emoji; führender Leerraum einer Zeile wird entfernt.
- Ausgabe von `-json -l -G0:1`: ein Array, je Datei ein Objekt; erster Schlüssel `"SourceFile"` (String, der Pfad wie übergeben); danach `"Familie0:Familie1:Tag"` bzw. `"Gruppe:Tag"`, wenn beide Familien gleich heißen (`File:FileType`, `PDF:Title`), bzw. `"File:System:FileName"`. Wert ist ein Objekt `{ "desc": String, "val": String | Zahl | Array, "num"?: String | Zahl | Array }` – `num` nur, wenn der Rohwert abweicht.
- Gleichnamige Tags aus verschiedenen Gruppen kommen alle (`EXIF:ExifIFD:CreateDate`, `XMP:XMP-xmp:CreateDate`).
- Fehlende Datei: **kein Objekt**, eine Zeile auf stderr, Exit-Status 1 – die übrigen Dateien kommen trotzdem. Kaputte Datei: Objekt mit `ExifTool:Warning`. „Nicht lesbar“ heißt also: für den Pfad kam kein Objekt.
- `-api QuickTimeUTC=1` liefert QuickTime-Zeiten als Ortszeit mit Versatz (`2026:12:22 21:37:07+01:00`).
- Zeit: 100 kleine JPEGs in 0,36 s (395 KB Ausgabe), `-ver` in 0,05 s. `-stay_open` und `-fast` sind nicht nötig.

## Review Focus

1. Pfade mit Leerzeichen am Ende, `#`, führendem `-`, Emoji und sehr langen Namen – jede Datei bekommt ihre Zeile, keine wird als Option oder Kommentar gelesen (Aufgabe 2, echter Test).
2. Eine Datei verschwindet oder ändert sich zwischen Auflisten und Lesen – Zeile „nicht lesbar“, kein Abbruch des Stapels, kein veralteter Cache-Treffer (Aufgabe 2).
3. Der Nutzer tippt im Muster weiter, während Metadaten laden – keine veraltete Antwort landet in der Vorschau, „Umbenennen“ bleibt gesperrt, bis jede Zeile ihren Wert hat (Aufgabe 5).
4. Tag-Werte, die nach dem Säubern leer sind oder zwei Dateien denselben Namen geben – Zeile mit Grund statt leerem Namensteil; Kollisionen meldet weiter `plan_rename` (Aufgaben 1 und 5).
5. ExifTool wird während der Sitzung installiert, entfernt oder die Einstellung zeigt auf etwas anderes – der Zustand folgt nach „Erneut suchen“, der Cache wird geleert, nichts startet ein Programm, das nicht frisch geprüft wurde (Aufgaben 2 und 4).

---

## Stufe 1

### Task 1: Rust rein – Schlüssel, Parser, Säubern

**Files:**
- Create: `src-tauri/src/metadata/mod.rs` (nur `pub mod …` und Re-Exports), `keys.rs`, `parse.rs`, `clean.rs`, `testdata/` (aufgezeichnete Ausgaben `*.json`, Kataloge `clean.cases.json`, `keys.cases.json`, Beispieldateien `photo.jpg`, `song.mp3`, `report.pdf`, `doc.docx`, `voice.m4a` aus dem Scratchpad `…/scratchpad/exif/samples/`)
- Modify: `src-tauri/src/lib.rs` (`mod metadata;`)

**Interfaces – Produces:** wie Design §3: `MetaTag`, `MetaState`, `FileMeta`, `MetaKey::parse(&str) -> Result<MetaKey, String>`, `MetaDate`, `MetaValue`, `clean::safe_name(&str) -> String`, `clean::parse_date(&str) -> Option<MetaDate>`, `keys::lookup(&FileMeta, &MetaKey) -> Option<MetaValue>`, `parse::parse_output(bytes: &[u8], requested: &[String]) -> Vec<FileMeta>` (gleiche Länge und Reihenfolge wie `requested`; fehlt ein Objekt → `MetaState::Unreadable`).

- [ ] Fixtures aufzeichnen: mit dem Aufruf aus dem Design (E-c) gegen die Beispieldateien, Pfade in den Aufzeichnungen auf `/samples/<name>` umschreiben.
- [ ] Tests zuerst: `parse` (jede Aufzeichnung; Schlüsselformen mit ein und zwei Gruppen; `val` als Zahl/Array → Text mit `, `; `num` → `raw`; „(Binary data …“ → `binary`; Reihenfolge der Tags = Reihenfolge der Ausgabe; fremdes `SourceFile` fällt weg; abgeschnittenes JSON → alle `Unreadable`; 100 000 Tags → 2 000; Wert 5 MiB → 4 096 Zeichen + `truncated`; geschachteltes Objekt in `val` fällt weg), `MetaKey::parse` (Katalog: `Artist`, `EXIF:Model`, `@taken`, `@track`; abgelehnt `FileName<x`, `a b`, leer, 65 Zeichen, `System:FileName`, `ExifTool:Warning`), `lookup` (erster Eintrag gewinnt; Gruppe passt auf Familie 0 oder 1, ohne Groß/klein; `@taken` = `DateTimeOriginal` → `CreateDate` → `MediaCreateDate`; `@track` „3/12“ → „03“), `clean` (Katalog nach Design E-i; `AC/DC` → `AC-DC`, `..` → kein Wert, Zeilenumbruch, RTL-Zeichen, 400 Zeichen → 120), `parse_date` (`2026:08:14 17:03:22`, mit `.45`, `+02:00`, `Z`, nur Datum, `0000:00:00 00:00:00` → None).
- [ ] Implementieren. Die Reihenfolge der JSON-Schlüssel über einen eigenen `serde`-Visitor (`MapAccess`) in einen `Vec` – nicht `serde_json::Map`.
- [ ] `cargo test --lib metadata::` grün, clippy, Commit `feat(metadata): parse ExifTool's output, keys and safe name parts`.

### Task 2: Rust – Programm finden, starten, Hub mit Cache

**Files:**
- Create: `src-tauri/src/metadata/locate.rs`, `args.rs`, `run.rs`, `cache.rs`, `tests.rs`
- Modify: `src-tauri/src/metadata/mod.rs` (`MetadataHub`), `src-tauri/src/url_download/tools.rs` (`is_program`, `configured`, `search`, `at_least` → `pub(crate)`), `src-tauri/src/error.rs` + `src/app/core/fs/fs.models.ts` + `fs-error.ts` (Codes `metadata_tool_missing`, `metadata_tool_too_old`, `metadata_unsupported`, `metadata_failed`), `src/app/core/settings/settings-schema.json` (`metadata.exiftoolPath`), `src-tauri/src/settings.rs` (`LOCAL_ONLY_KEYS`)

**Interfaces – Produces:** `args::READ: &[&str]` (Design E-c ohne `-config`/`-@`), `run::ToolEnv`, `run::command`, `run::read(env, files, cancel, running) -> Vec<FileMeta>`, `locate::{MIN_VERSION, SECURITY_VERSION, MetaTool, locate, probe}`, `MetadataHub::{new(provider), status, get(files, cancel) -> Vec<Arc<FileMeta>>, clear, shutdown}`.

- [ ] Tests zuerst (`cfg(unix)`, Fake-`exiftool` als Shell-Skript im Tempdir, das Argumente, Umgebung und Arbeitsordner protokolliert und eine Aufzeichnung ausgibt): Argumentliste exakt; `-config ""` zuerst auch bei `-ver`; Umgebung enthält genau die erlaubten Namen (Test setzt vorher `PERL5LIB` und `EXIFTOOL_HOME` im Prozess des Tests); Home-Ordner nicht leer → kein Start; Portionen von 40; Zeitlimit → Einzelläufe; Ausgabe > Grenze → Einzelläufe; Abbruch beendet die Gruppe; Pfad mit Zeilenumbruch / nicht absolut → `Skipped` ohne Start; `shutdown()` beendet ein laufendes Kind; Version `12.23` → `tooOld`, `13.60` → ok + `security_hint`; Name `exiftool(-k).exe` in der Einstellung abgelehnt; Cache: zweiter Aufruf startet nichts, geänderte Größe/Zeit liest neu, Grenze verdrängt den ältesten, `clear`.
- [ ] Quelltext-Test: in `src/metadata/*.rs` (ohne `tests.rs`) kommt `Command::new` genau einmal vor.
- [ ] Echte Tests `#[ignore]`: `real_exiftool_reads_the_samples`, `real_exiftool_ignores_a_config_file` (künstliches Home mit einer Konfigurationsdatei, die eine Datei anlegen würde), `real_exiftool_argfile_edge_names`.
- [ ] Implementieren; `cargo test --lib metadata::` und `cargo test --lib metadata:: -- --ignored` grün; Commit `feat(metadata): find and run ExifTool with a clean environment, cache`.

### Task 3: Rust – Vergleicher, Job `metadata`, Commands

**Files:**
- Create: `src-tauri/src/metadata/matcher.rs` (+ `testdata/match.cases.json`), `src-tauri/src/jobs/metadata.rs`, `src-tauri/src/jobs/tests_metadata.rs`, `src-tauri/src/commands/metadata.rs`
- Modify: `src-tauri/src/jobs/mod.rs` (`JobSpec::Metadata`, `JobEvent::MetadataRows`, `kind`, `is_parallel`, `is_helper`, `touched_paths`), `jobs/manager.rs` (`normalize`, `validate`, `run`, Pause abgelehnt, `set_metadata_hub`), `jobs/retry.rs`, `mcp/jobs.rs` (Test), `commands.rs` (`command_rules::SOURCES`), `lib.rs` (Hub als State, Commands registrieren, `shutdown()` in `RunEvent::Exit`)

**Interfaces – Produces:** `MetaTest`, `MetaOp` (`exists, missing, equals, contains, regex, gt, lt, before, after`), `matcher::compile(&[MetaTest]) -> Result<Vec<CompiledTest>, FsError>`, `matcher::matches`, `MetaRow`, Commands `metadata_status() -> MetaTool`, `read_metadata(path) -> MetaRecord { state, tags }`.

- [ ] Tests zuerst: Katalog `match.cases.json`; Job (Fake-Programm): Zeilen in Bündeln ≤ 50, `values` und `matches` in der Reihenfolge von `keys`/`tests`, `done`/`total`, Abbruch, Serverpfad → `remote_unsupported`, 20 001 Pfade → `too_many`, ungültiger Schlüssel → Fehler vor dem Start, fehlendes Programm → `metadata_tool_missing`; `"metadata"` nicht in `READ_KINDS`; `command_rules` grün.
- [ ] Implementieren; Commit `feat(metadata): job "metadata" and the commands`.

### Task 4: Frontend-Kern

**Files:**
- Create: `src/app/core/metadata/{metadata.models.ts, metadata-api.ts, meta-tokens.ts, meta-tokens.spec.ts, meta-tokens.cases.json}`, `src/testing/fake-metadata-api.ts`, `src/app/features/metadata/{metadata.store.ts, metadata.store.spec.ts, metadata-missing.ts, metadata-texts.ts, metadata-texts.{de,es,fr,pl,ru}.ts}`
- Modify: `src/app/core/jobs/{jobs.models.ts, jobs.store.ts, jobs.store.spec.ts}` (`metadataRows`, `onMetadataRows(id, listener)`, `isHelperJob`), `src/app/core/i18n/catalogs.spec.ts`, Einstellungs-Texte

**Interfaces – Produces:** Typen aus Design §3 „Frontend“; `MetaToken = { key: string; range: { from: number; to: number | null } | null; part: 'D' | 'T' | 'Y' | 'YM' | 'compact' | null }`; `parseMetaToken`, `metaKey`, `resolveMeta`; `MetadataStore.{tool, rescan(), load(paths, keys, tests, onRows): { cancel(): void }, readOne(path)}`; Komponente `app-metadata-missing` (Zustand `missing`/`tooOld`/`failed`, Installationshilfe je OS als Text, Knopf „Erneut suchen“; Eingang `canInstall` und Ausgang `install` schon vorhanden, der Knopf erscheint erst mit Aufgabe 7).

- [ ] Specs zuerst (Katalog für `meta-tokens`: Datum ohne Zusatz `2026-08-14_17-03-22`, `;D`, `;T`, `;Y`, `;YM`, `;compact`, Ausschnitt in Codepoints, Datumsteil an Nicht-Datum → `null`, ungültige Formen → `null`; Store: veraltete Antworten, `cancel`, Zustand des Programms).
- [ ] Implementieren; Frontend-Checks grün; Commit `feat(metadata): frontend core – tokens, store, missing-tool hint`.

### Task 5: Multi-Rename

**Files:**
- Modify: `src/app/features/multirename/{rename-engine.ts, rename-engine.spec.ts, rename-engine.cases.json, multirename-logic.ts, multirename.store.ts, multirename.spec.ts, multirename-dialog.ts, multirename-dialog.html, multirename-dialog.css, multirename-texts*.ts}`

**Interfaces – Produces:** `RenameRules` + `missing: 'skip' | 'fileDate' | 'text'`, `missingText: string`, `counterBy: 'list' | 'taken'`; Token `{ t: 'meta'; token: MetaToken }`; `CompiledRules.metaKeys`; `RenameSource.meta?: ReadonlyMap<string, MetaValue | null>`; `nameResult(c, source, index): { name: string; missing: readonly string[]; pending: boolean }`; `PATTERN_PRESETS`.

- [ ] Specs zuerst: Katalogfälle mit `meta`; alte Vorlagen laden unverändert (`sanitizeRules`); `[=delete_original]`/`[=FileName<x]` → unbekannt bzw. kein Wert; `missing` in allen drei Arten; `counterBy: 'taken'` (Gleichstand, ohne Wert am Ende); Store lädt nur bei `[=…]`, 250 ms Ruhe, `seq`, Abbruch beim Schließen, Zeilen `pending`, ausgelassene Dateien gehen nicht an `plan_rename`, fehlendes Programm sperrt nur Muster mit `[=…]`.
- [ ] Implementieren (Menü „Metadaten ▾“, Zeilen „Fehlt ein Wert“/„Zähler nach“ nur bei `[=…]`, Fortschritt in einer Live-Region); Checks; Commit `feat(multirename): metadata placeholders`.

### Task 6: Betrachter, Schnellvorschau, Eigenschaften, Aktion

**Files:**
- Create: `src/app/features/preview/views/metadata-view.{ts,css,spec.ts}`, `src/app/features/preview/metadata-rows.ts` (rein: Filter, Reihenfolge, Platzhalter je Zeile)
- Modify: `viewer.store.ts`, `viewer-dialog.ts`, `quick-view.store.ts`, `quick-view.ts`, `properties.store.ts`, `properties-dialog.ts`, `preview-actions.ts`, `preview-texts*.ts`, `core/actions/action-catalog.ts`, Keymaps (`Alt+F3`), `features/menus/menu-model.ts`

- [ ] Specs zuerst: `metadata-rows` (Filter über Gruppe/Tag/Wert, A–Z, Platzhalter `[=Tag]` nur für die erste Zeile eines Namens, sonst `[=Gruppe:Tag]`, gesperrte Gruppen ohne Platzhalter); Ansicht (kein `innerHTML`, leer/nicht lesbar/nicht verfügbar, Pfeiltasten); `pane` und Taste `M`; Schnellvorschau liest nur im Zustand `metadata` und verwirft Veraltetes; Reiter nach APG; Spiegel-Test des Menüs.
- [ ] Implementieren; Checks; Commit `feat(preview): metadata view in the viewer, quick view and properties`.

### Task 7: Installation über Homebrew

**Files:**
- Create: `src-tauri/src/jobs/brew.rs`
- Modify: `src-tauri/src/jobs/mole.rs`, `jobs/tests_mole.rs`, `mole/mod.rs` (gemeinsame Sperre), `jobs/mod.rs`/`manager.rs`/`retry.rs` (`JobSpec::MetadataInstall {}`), `metadata/locate.rs` (`can_install`), `error.rs` (`brew_busy`), Frontend: `metadata.store.ts`, `metadata-missing.ts`, Texte, `jobs.models.ts`

- [ ] Tests zuerst: Mole-Tests unverändert grün nach dem Herausziehen; Fake-`brew` bekommt genau `install exiftool`; `brew` nur aus `mole::locate::KNOWN_DIRS`; zweiter Lauf neben einer Mole-Installation → `brew_busy`; nicht macOS → `metadata_unsupported`; nicht in `READ_KINDS`; kein Retry.
- [ ] Implementieren; Commit `feat(metadata): install ExifTool through Homebrew on request`.

### Task 8: Review Stufe 1 (frischer Agent) und Befunde einarbeiten

## Stufe 2 (je Aufgabe ein Commit)

### Task 9: Gruppieren – `GroupMode 'metadata'`, `GroupOptions.metaPattern`, `groupEntries(names, o, metaGroups?)`, Dialog
### Task 10: „Select if…“ – Bedingung `metadata`, `SelectIfContext.metaMatches`, Laden im Store, Schnellvorlagen
### Task 11: Suche – `SearchCriteria.metadata`, Puffer hinter `walk`, `SearchStats.metaChecked/metaLimitHit`, MCP lehnt ab, Formular
### Task 12: Doku (`CLAUDE.md` §3/§4, `docs/architecture.md`, `docs/licenses.md`, README + Screenshot-Szene, `docs/roadmap.md`, `docs/feature-parity.md`, Index), Review Stufe 2, Abschlussbericht
