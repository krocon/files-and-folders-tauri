# Mac aufräumen mit Mole – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ein Dialog „Mac aufräumen (Mole)…“ zeigt die Vorschau von `mo clean` als Tabelle, schützt Pfade über Moles Schutzliste, räumt nach eigener Bestätigung auf und installiert Mole bei Bedarf über Homebrew.

**Architecture:** Reines Rust-Modul `mole/` (finden, Vorschau lesen, Schutzliste schreiben) + drei parameterlose Job-Arten in der Job-Engine, die `mo`/`brew` ohne Shell mit geschlossener Standard-Eingabe starten. Das Frontend spricht nur über `MoleApi` und `JobsStore`; ein Root-`MoleStore` hält den Zustand des Dialogs.

**Tech Stack:** Rust (Tauri 2, std, serde), Angular 22 (Signals, zoneless), GuiExpert Table, Vitest. Keine neue Abhängigkeit.

**Spec:** [082-mole-aufraeumen.design.md](082-mole-aufraeumen.design.md) (freigegeben 22.12.2026), Auftrag [082-mole-aufraeumen.md](082-mole-aufraeumen.md). Projektregeln: `CLAUDE.md`, `prompts/000-arbeitsweise.md`.

## Global Constraints

- Die drei Jobs haben **keine Parameter**; Programm, Argumente, Umgebung baut nur Rust. Argumente genau: `clean --dry-run`, `clean`, `install mole`.
- `stdin` immer null (`spawn_group` tut das), eigene Prozessgruppe, Arbeitsordner `/`, Umgebung = `tool_env` + `TERM=dumb`. Kein `sudo`, keine `HOMEBREW_*`-Variablen.
- `brew` nur aus `/opt/homebrew/bin/brew` oder `/usr/local/bin/brew`; `mo` aus diesen zwei Ordnern, dann aus absoluten Ordnern des Login-`PATH`.
- Mindestversion Mole **1.53.0**.
- Grenzen der Ausgabe: ≤ 2 MiB je Quelle, ≤ 20 000 Zeilen, Zeile ≤ 4 096 Bytes, `raw` ≤ 2 000 Zeilen. Nichts davon wird geloggt.
- `moleClean` nur, wenn die letzte Vorschau `System::Skipped` gemeldet hat; Zeile „sudo session active“ im echten Lauf → sofort beenden.
- Abbruch: TERM an die Gruppe, nach 5 s KILL. 10 min ohne Ausgabe → `timed_out`.
- Keine der drei Job-Arten in `mcp::jobs::READ_KINDS`. Kein Retry für `moleClean`, keine Pause für alle drei.
- Commands `async`, nur Hauptfenster. Pfade sind opak: kein Split/Join im Frontend.
- Texte nur aus Katalogen: Englisch + **de, fr, es, pl, ru**. Kein Kürzel, keine Einstellung, kein Eintrag in `buttons.json`.
- Prompt-Nummer ist **082** (081 steht im Aktionskatalog schon für den lokalen Webserver).
- Claude löst weder einen echten `mo clean` noch ein echtes `brew install` aus (Abnahme durch Marc).

## Review Focus

1. **Veraltete `clean-list.txt`** (Vorschau bricht ab, bevor Mole sie neu schreibt): darf nie als aktuelle Vorschau erscheinen → Task 1 (`read_list` mit Zeitprüfung) und Task 4 (Job-Test).
2. **Dateiname mit `  # ` oder Zeilenende ohne Größe**: Pfad wird am **letzten** `  # ` getrennt; unlesbare Zeile → `recognised = false` → Task 1.
3. **Schutzliste ohne Zeilenende am Dateiende**: der neue Pfad muss auf einer eigenen Zeile landen → Task 2.
4. **Mole verschwindet oder wird ersetzt zwischen Vorschau und Aufräumen** (`brew uninstall`, Downgrade): sauberer Fehler `mole_missing`/`mole_too_old`, kein Lauf → Task 4.
5. **Dialog während Installation/Aufräumen geschlossen und wieder geöffnet**: Zustand kommt aus dem laufenden Job, kein zweiter Start möglich (`mole_busy`) → Task 7.

---

## Dateien

| Datei | Aufgabe |
|---|---|
| `src-tauri/src/mole/mod.rs` | `MoleEnv`, `MoleOp`, `MoleHub` (Umgebung, letzte Vorschau, „läuft gerade“) |
| `src-tauri/src/mole/preview.rs` | Ausgabe + `clean-list.txt` → `Report`; Größen; `read_list` |
| `src-tauri/src/mole/whitelist.rs` | `protect` |
| `src-tauri/src/mole/locate.rs` | `mo`/`brew` finden, Version |
| `src-tauri/src/mole/testdata/` | `preview-1.53.0.txt`, `clean-list-1.53.0.txt` (Nutzername → `demo`) |
| `src-tauri/src/jobs/mole.rs`, `jobs/tests_mole.rs` | die drei Läufe, Tests mit Fake-Programm |
| `src-tauri/src/commands/mole.rs` | `mole_status`, `mole_protect`, `mole_locate_row`, `mole_open_homepage`, `mole_env` |
| ändern: `jobs/mod.rs`, `jobs/manager.rs`, `jobs/retry.rs`, `error.rs`, `lib.rs`, `mcp/jobs.rs` (Test), `commands/mod.rs` | Verdrahtung |
| `src/app/core/mole/mole.models.ts`, `mole-api.ts` | DTOs, Fassade |
| `src/testing/fake-mole-api.ts` | Fake |
| `src/app/features/mole/` | `mole-logic.ts`, `mole.store.ts`, `mole-rows.ts`, `mole-table.ts`, `mole-dialog.ts/.css`, `mole-confirm-dialog.ts`, `mole-actions.ts`, `mole-texts.ts` + 5 Sprachen, Specs |
| ändern: `core/jobs/jobs.models.ts`, `jobs.store.ts`, `features/jobs/job-format*.ts`, `core/fs/fs.models.ts`, `fs-error.ts`, `fs-error-texts*.ts`, `core/actions/action-catalog.ts` (+ Übersetzungen der Aktionsnamen), `features/menus/menu-model.ts`, `shared/dialog/dialog.service.ts`, `features/workspace/workspace.ts/.html` | Verdrahtung |

---

### Task 1: `mole::preview` – Vorschau lesen

**Files:** Create `src-tauri/src/mole/mod.rs` (nur `pub mod preview;`), `mole/preview.rs`, `mole/testdata/preview-1.53.0.txt`, `mole/testdata/clean-list-1.53.0.txt`; Modify `lib.rs` (`mod mole;`).

**Interfaces – Produces:**

```rust
pub const MAX_SOURCE_BYTES: usize = 2 * 1024 * 1024;
pub const MAX_LINES: usize = 20_000;
pub const MAX_LINE_BYTES: usize = 4096;
pub const MAX_RAW_LINES: usize = 2000;

#[derive(Debug, Clone, PartialEq, Serialize)] #[serde(rename_all = "camelCase")]
pub struct Report { pub id: String, pub recognised: bool, pub rows: Vec<Row>, pub notes: Vec<Note>,
    pub summary: Option<Summary>, pub protected: Vec<String>, pub system: System,
    pub trash_items: Option<u64>, pub trash_protected: bool, pub runs_tools: bool, pub raw: Vec<String> }
pub struct Row { pub section: String, pub path: String, pub size_text: String, pub size_bytes: Option<u64>,
    pub note: Option<String>, pub trash: bool }
pub struct Note { pub section: String, pub text: String }
pub struct Summary { pub space_text: String, pub items: u64, pub categories: u64 }
#[serde(rename_all = "camelCase")] pub enum System { Skipped, Included, Unknown }

pub fn clean_lines(bytes: &[u8]) -> Vec<String>;      // lossy UTF-8, ohne ANSI/Steuerzeichen, Grenzen
pub fn parse_size(text: &str) -> Option<u64>;         // "0B" "18KB" "48.3MB" "27.69GB" "1.2TB"; 1024er
pub fn parse(stdout: &[u8], list: Option<&str>, home: &Path) -> Report;   // id bleibt leer
pub fn read_list(file: &Path, not_before: SystemTime) -> Option<String>;
```

Regeln, die Signatur und Tests nicht festlegen:

- Liste: Kopf muss mit `# Mole Cleanup Preview - ` beginnen. `=== Name ===` setzt den Bereich. Jede andere nicht leere Zeile ohne führendes `#`: am **letzten** `  # ` trennen; links ein absoluter Pfad ohne Steuerzeichen und ohne `..`-Bestandteil, rechts Größe (`size unknown` → `size_bytes = None`), Rest nach der Größe = `note`. Passt eine Zeile nicht → `recognised = false`.
- Papierkorb: alle Zeilen, deren Elternordner genau `home/.Trash` ist, werden **eine** Zeile (`trash = true`, `path = home/.Trash`, `size_bytes` = Summe, `size_text` = leer, Bereich der ersten). `trash_items` = ihre Zahl; ohne solche Zeilen aus `Trash · would empty, N items` der Ausgabe, sonst `None`.
- Ausgabe: `➤ X` setzt den Bereich. Notiz wird jede Zeile mit `→` deren Text **nicht** auf ` dry` endet, und jede mit `⊙` oder `◎`. `runs_tools` = eine Notiz enthält `would clean` oder `would cleanup`. `protected` = Zeilen `↳ …` nach der `Whitelist:`-Zeile. `trash_protected` = `protected` enthält wörtlich `home/.Trash`.
- `system`: genau „System caches need sudo“ → `Skipped`; genau „Admin access available“ → `Included`; beide oder keine → `Unknown`.
- `summary`: Zeile `Potential space: <t> | Items: <n> | Categories: <n>`.
- `recognised` = Liste da, Kopf erkannt, alle Zeilen lesbar, `summary` gefunden, keine Grenze überschritten.
- `read_list`: `symlink_metadata` → normale Datei, ≤ `MAX_SOURCE_BYTES`, Änderungszeit ≥ `not_before − 2 s`, unter Unix Eigentümer = eigener Nutzer; sonst `None`.

- [ ] **Step 1: Fixtures anlegen.** Aus `/private/tmp/claude-501/s/260529845376/scratchpad/clean-dry.txt` und `~/.config/mole/clean-list.txt`, `marckronberg` → `demo`. (Fehlt die Scratch-Datei: aus dem Design §1 „Mole-Fakten“ von Hand nachbauen, mit ANSI-Sequenzen in zwei Zeilen.)
- [ ] **Step 2: Tests schreiben (rot)** in `preview.rs`:

```rust
#[test] fn reads_the_real_preview_of_1_53() {
    let r = parse(FIXTURE_OUT, Some(FIXTURE_LIST), Path::new("/Users/demo"));
    assert!(r.recognised);
    assert_eq!(r.system, System::Skipped);
    assert_eq!(r.summary, Some(Summary { space_text: "27.89GB".into(), items: 44, categories: 4 }));
    assert_eq!(r.protected.len(), 18);
    assert!(r.rows.iter().any(|x| x.path == "/Library/Developer/CoreSimulator/Caches/dyld"
        && x.section == "Developer tools" && x.size_bytes == Some((27.69_f64 * 1024f64.powi(3)) as u64)));
    assert!(r.notes.iter().any(|n| n.text.contains("npm cache · would clean")));
    assert!(!r.notes.iter().any(|n| n.text.ends_with(" dry")));
    assert!(r.runs_tools);
    assert!(r.raw.iter().all(|l| !l.contains('\u{1b}')));
}
#[test] fn sizes() { /* 0B→0, 18KB→18432, 48.3MB, 27.69GB, 1.2TB, "size unknown"/"x"/""/"1e9GB" → None */ }
#[test] fn the_trash_is_one_row() { /* 3 Zeilen /Users/d ä/.Trash/<Name> → 1 Zeile, trash_items Some(3), Summe; /Users/d ä/.Trash/a/b zählt nicht */ }
#[test] fn trash_protected_only_by_the_literal_path() { /* ↳ /Users/demo/.Trash → true; ↳ /Users/demo/.Trash/x und ↳ /Users/demo/.Tr* → false */ }
#[test] fn system_states() { /* need sudo → Skipped; Admin access available → Included; beide → Unknown; keine → Unknown */ }
#[test] fn a_name_with_the_separator_in_it() { /* "/a/b  # c.txt  # 1KB" → path "/a/b  # c.txt" */ }
#[test] fn hostile_input_is_not_recognised() { /* je Fall recognised == false und kein panic: Kopf fehlt, relativer Pfad,
    "/a/../b  # 1KB", Zeile ohne "  # ", Zeile > 4096 Bytes, > 20 000 Zeilen, Schlusszeile fehlt, list = None, Steuerzeichen im Pfad */ }
#[test] fn raw_is_cut_and_clean() { /* 5000 Zeilen → 2000; ESC-Folgen und \r weg; ungültiges UTF-8 kein panic */ }
#[test] fn stale_or_foreign_list_is_not_read() { /* tempfile: alt (mtime −1 h) → None; Symlink → None; Ordner → None; frisch → Some */ }
```

- [ ] **Step 3:** `cargo test --lib mole::preview` → FAIL (nicht definiert).
- [ ] **Step 4:** Implementieren. ANSI über `crate::shell::text::strip_ansi`.
- [ ] **Step 5:** `cargo test --lib mole::preview` → PASS; `cargo clippy --all-targets -- -D warnings`.
- [ ] **Step 6:** Commit `feat(mole): read the preview of mo clean`.

### Task 2: `mole::whitelist` – Schützen

**Files:** Create `src-tauri/src/mole/whitelist.rs`; Modify `mole/mod.rs`.

**Interfaces – Produces:**

```rust
pub const BACKUP_NAME: &str = "whitelist.fnf-backup";
#[derive(Debug, PartialEq)] pub enum ProtectError { NotLiteral, InTrash, Missing, Unsafe, Io(std::io::ErrorKind) }
#[derive(Debug, PartialEq)] pub struct Protected { pub added: bool, pub patterns: usize }
pub fn protect(file: &Path, active: &[String], path: &str, home: &Path) -> Result<Protected, ProtectError>;
```

- `NotLiteral`: nicht absolut, `*` `?` `[` `$`, führendes `~`, Leerraum am Rand, Steuerzeichen, `..`-Bestandteil, `//`.
- `InTrash`: unterhalb von `home/.Trash` (der Ordner selbst ist erlaubt).
- Datei fehlt: `active` leer → `Missing`; sonst Elternordner anlegen (0700), Inhalt = `active` zeilenweise + `path`.
- Datei da: muss normale Datei sein (kein Link, kein Ordner) → sonst `Unsafe`. Beim ersten Schreiben Kopie nach `BACKUP_NAME` daneben, wenn es die noch nicht gibt. Steht `path` schon als ganze Zeile (nach Trimmen) drin → `added = false`, nichts schreiben. Sonst anhängen, vorher `\n` ergänzen, falls die Datei nicht damit endet.
- Schreiben über `crate::fs_atomic` (atomar). `patterns` = Zeilen ohne Leerzeilen und Kommentare danach.

- [ ] **Step 1: Tests (rot):**

```rust
#[test] fn a_new_file_keeps_what_was_active() { /* active [a,b], path /x → Datei "a\nb\n/x\n", patterns 3, kein Backup */ }
#[test] fn without_active_patterns_no_file_is_made() { /* Err(Missing), Datei existiert nicht */ }
#[test] fn an_existing_file_is_only_appended() { /* "# k\n/a" (ohne \n am Ende) → "# k\n/a\n/x\n"; Backup = alter Inhalt */ }
#[test] fn the_backup_is_made_once() { /* zweimal schützen → Backup bleibt der allererste Inhalt */ }
#[test] fn already_there() { /* "  /x  \n" → added false, Datei unverändert, kein Backup */ }
#[test] fn not_literal() { /* "/a/*", "/a?", "/a[b]", "/a/$HOME", "~/a", " /a", "/a ", "/a/../b", "/a//b", "a/b", "/a\nb" */ }
#[test] fn the_trash() { /* home/.Trash → Ok; home/.Trash/x → Err(InTrash) */ }
#[test] fn unsafe_targets() { /* Symlink an der Stelle → Unsafe, Ziel unberührt; Ordner → Unsafe */ }
#[test] fn unicode_and_spaces() { /* "/Users/d ä/Lib 🎬/x y" wird wörtlich geschrieben */ }
```

- [ ] **Step 2:** `cargo test --lib mole::whitelist` → FAIL. **Step 3:** implementieren. **Step 4:** → PASS + clippy.
- [ ] **Step 5:** Commit `feat(mole): protect a path in Mole's whitelist`.

### Task 3: `mole::locate`, `MoleEnv`, `MoleHub`

**Files:** Create `src-tauri/src/mole/locate.rs`; Modify `mole/mod.rs`.

**Interfaces – Consumes:** `preview::{Report, System}`, `url_download::tools::{find_in, path_dirs, run_version}`.

**Produces:**

```rust
// locate.rs
pub const KNOWN_DIRS: [&str; 2] = ["/opt/homebrew/bin", "/usr/local/bin"];
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)] pub struct Version(pub u32, pub u32, pub u32);
pub const MIN_VERSION: Version = Version(1, 53, 0);
pub fn find_mole(known: &[PathBuf], path_dirs: &[PathBuf]) -> Option<PathBuf>;   // Datei `mo`; nur absolute Ordner
pub fn find_brew(known: &[PathBuf]) -> Option<PathBuf>;                          // Datei `brew`, nie aus path_dirs
pub fn parse_version(first_line: &str) -> Option<Version>;                       // "Mole version 1.53.0"
pub fn version_of(mole: &Path, env: &[(String, String)]) -> Option<Version>;     // `--version`, 5 s

// mod.rs
#[derive(Debug, Clone)] pub struct MoleEnv { pub supported: bool, pub mole: Option<PathBuf>, pub brew: Option<PathBuf>,
    pub env: Vec<(String, String)>, pub home: PathBuf, pub list_file: PathBuf, pub whitelist_file: PathBuf,
    pub silence_limit: Duration }
pub type EnvProvider = Arc<dyn Fn() -> MoleEnv + Send + Sync>;
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)] #[serde(rename_all = "camelCase")]
pub enum MoleOp { Preview, Clean, Install }
pub struct MoleHub { /* Mutex: provider, last: Option<Report>, running: Option<MoleOp> */ }
pub struct Running { /* Drop gibt `running` frei */ }
impl MoleHub {
    pub fn new() -> Arc<Self>;
    pub fn set_env(&self, provider: EnvProvider);
    pub fn env(&self) -> Option<MoleEnv>;
    pub fn check(&self, op: MoleOp) -> Result<(), FsError>;            // unverbindlich, für JobManager::start
    pub fn begin(self: &Arc<Self>, op: MoleOp) -> Result<Running, FsError>;
    pub fn store(&self, report: Report);
    pub fn last(&self) -> Option<Report>;
    pub fn running(&self) -> Option<MoleOp>;
}
```

`check`/`begin`: läuft schon einer → `MoleBusy`; `Clean` ohne `last` → `MoleNoPreview`; `Clean` mit `last.system != Skipped` → `MoleAdminSession`. (Fehlercodes aus Task 4 Step 1 – dort zuerst anlegen, falls diese Task vorher gebaut wird: die drei Codes in `error.rs` gehören dann hierher.)

- [ ] **Step 1: Tests (rot):** `find_mole` (in bekanntem Ordner; nur im PATH; relativer PATH-Eintrag ignoriert; Ordner namens `mo` zählt nicht), `find_brew` (nicht aus dem PATH), `parse_version` (`"Mole version 1.53.0"` → `Version(1,53,0)`, `"Mole version 1.77.0-beta"` → `Version(1,77,0)`, `"mo 1"`/`""`/`"Mole version 99999999999.1.1"` → `None`), `Version(1,9,0) < MIN_VERSION`, Hub: `begin` zweimal → `MoleBusy`, nach `drop` wieder frei; `Clean` ohne Vorschau → `MoleNoPreview`; mit `Included`/`Unknown` → `MoleAdminSession`; mit `Skipped` → Ok.
- [ ] **Step 2–4:** rot → implementieren → grün + clippy. **Step 5:** Commit `feat(mole): find mo and brew, hub for the last preview`.

### Task 4: Job-Arten `molePreview`, `moleClean`, `moleInstall`

**Files:** Create `src-tauri/src/jobs/mole.rs`, `jobs/tests_mole.rs`; Modify `error.rs`, `jobs/mod.rs`, `jobs/manager.rs`, `jobs/retry.rs`, `mcp/jobs.rs` (Test).

**Interfaces – Produces:**

```rust
// error.rs (snake_case nach außen): MoleMissing, MoleTooOld, MoleBusy, MoleNoPreview, MoleAdminSession,
// MoleFailed, MoleNotProtectable, MoleUnsupported, BrewMissing, BrewFailed
// jobs/mod.rs
JobSpec::MolePreview {}, JobSpec::MoleClean {}, JobSpec::MoleInstall {}     // kind(): "molePreview" | "moleClean" | "moleInstall"
JobEvent::MoleReport { id: String, op: MoleOp, partial: bool, report: Option<Box<Report>>, lines: Vec<String> }
// jobs/manager.rs
pub fn set_mole(&self, hub: Arc<MoleHub>);
// jobs/mole.rs
pub const KILL_GRACE: Duration = Duration::from_secs(5);
pub fn args(op: MoleOp) -> &'static [&'static str];     // ["clean","--dry-run"] | ["clean"] | ["install","mole"]
pub fn run(id: &str, op: MoleOp, hub: &Arc<MoleHub>, control: &Control,
           emit: &(dyn Fn(JobEvent) + Send + Sync)) -> (JobState, Summary);
```

Ablauf von `run`: `hub.env()` (fehlt/`!supported` → `MoleUnsupported`) → `hub.begin(op)` → Programm (`Install`: `brew` fehlt → `BrewMissing`; sonst `mo` fehlt → `MoleMissing`, `version_of < MIN_VERSION` oder unlesbar → `MoleTooOld`) → `spawn_group` mit `args(op)`, `current_dir("/")`, `env` + `TERM=dumb` → Zeilen lesen (Reader-Muster aus `jobs/download.rs`), `Progress.current` = Bereich aus `➤`-Zeilen (≤ 80 Zeichen), bei `Clean`/`Install` gebündelt `MoleReport { partial: true, lines }` (≤ 20 Zeilen je 100 ms) → Ende:

- `Preview`, Exit 0: `preview::read_list(env.list_file, start)` + `preview::parse`, `id = shell::env::new_marker()`, `hub.store`, `MoleReport { partial: false, report: Some(..) }`, `Done`.
- `Clean`/`Install`, Exit 0: `MoleReport { partial: false, report: None, lines: alle (≤ MAX_RAW_LINES, die letzten) }`, `Done`.
- Exit ≠ 0: dasselbe Ereignis, dann `Failed` mit `MoleFailed` bzw. `BrewFailed`.
- `Clean`: enthält eine Zeile `sudo session active` → sofort `terminate`, nach `KILL_GRACE` `kill`, `Failed` mit `MoleAdminSession`.
- `control.is_cancelled()` → `terminate`/`kill`, `Cancelled`. `env.silence_limit` ohne Ausgabe → ebenso, `Failed` mit `TimedOut`.
- Nach einem `Clean` (gleich wie er endet): `hub`-Vorschau verwerfen (ein zweiter Lauf braucht eine neue Vorschau).

`manager.rs`: `start` ruft vor dem Einreihen `hub.check(op)`; `is_parallel` = true; keine Pause (wie `Download`); `normalize`/`validate`: nichts zu prüfen; `changed_paths`/`target_dirs`: leer. `retry.rs`: `MolePreview`/`MoleInstall` → `RetryPlan::whole`, `MoleClean` → `None`.

- [ ] **Step 1:** Fehlercodes in `error.rs` + bestehender Test der Code-Liste dort.
- [ ] **Step 2: Tests (rot)** in `tests_mole.rs` mit Fake-Skripten `mo` und `brew` im Temp-Ordner (Muster `tests_download.rs`: `Harness`, `set_mole` mit eigenem `MoleEnv`, `supported: true`, `silence_limit` kurz). Das Fake-`mo` schreibt Argumente, `[ -t 0 ] && echo tty || echo notty`, `$PATH`, `$TERM`, `pwd` in `$FAKE_LOG`, beantwortet `--version` mit `Mole version $FAKE_VERSION` und verhält sich nach `$FAKE_MODE`:

```rust
#[test] fn preview_reports_the_table()            // Argumente ["clean","--dry-run"], notty, cwd "/", TERM dumb; MoleReport mit recognised, hub.last() gesetzt
#[test] fn preview_with_a_stale_list()            // Fake schreibt die Liste nicht neu → recognised false, raw gefüllt   (Review Focus 1)
#[test] fn preview_failure_shows_the_text()       // Exit 1 → Failed/MoleFailed, MoleReport.lines enthält Moles Zeile
#[test] fn clean_needs_a_preview()                // start → Err(MoleNoPreview)
#[test] fn clean_refused_after_admin_preview()    // Vorschau mit "Admin access available" → start Err(MoleAdminSession)
#[test] fn clean_runs_and_streams()               // Argumente ["clean"]; partial-Ereignisse, dann final; hub.last() danach None
#[test] fn clean_stops_at_a_sudo_session()        // Fake: Zeile "sudo session active", sleep 1, touch marker → Failed/MoleAdminSession, marker fehlt
#[test] fn cancel_ends_the_whole_group()          // Fake startet `sleep 300 &`, PID in Datei → nach cancel ist die PID weg
#[test] fn silence_is_a_timeout()                 // Fake schläft stumm, silence_limit 300 ms → Failed/TimedOut
#[test] fn only_one_at_a_time()                   // zweiter start → Err(MoleBusy)
#[test] fn mole_gone_or_too_old()                 // mole None → MoleMissing; FAKE_VERSION 1.52.9 → MoleTooOld; kein Lauf (args-Log leer)  (Review Focus 4)
#[test] fn install_runs_brew()                    // Argumente ["install","mole"], kein HOMEBREW_* in der Umgebung; brew None → BrewMissing; Exit 1 → BrewFailed
#[test] fn the_specs_take_no_parameters()         // {"kind":"moleClean","args":["--x"],"program":"/bin/sh"} → MoleClean {} oder Err
#[test] fn not_supported_here()                   // supported false → MoleUnsupported
#[test] fn no_retry_for_clean()                   // retry-Plan None; für Preview/Install whole
```

und in `mcp/jobs.rs`: `assert!(!READ_KINDS.iter().any(|k| k.starts_with("mole")))`.

- [ ] **Step 3:** `cargo test --lib jobs::tests_mole mcp::` → FAIL.
- [ ] **Step 4:** Implementieren (alle `match`-Stellen über `JobSpec` in `mod.rs`, `manager.rs`, `retry.rs` nachziehen – der Compiler zeigt sie).
- [ ] **Step 5:** `pnpm rust:fmt && pnpm rust:lint && pnpm rust:test` → PASS (ganze Suite: `commands::command_rules`, Serde-Tests der Job-Arten).
- [ ] **Step 6:** Commit `feat(mole): jobs for preview, cleanup and install`.

### Task 5: Commands und Registrierung

**Files:** Create `src-tauri/src/commands/mole.rs`; Modify `commands/mod.rs`, `lib.rs`.

**Interfaces – Produces (IPC, camelCase):**

```rust
pub fn mole_env(config: &Path, home: &Path) -> MoleEnv;   // supported = cfg!(target_os = "macos"); list_file = home/.config/mole/clean-list.txt;
                                                          // whitelist_file = home/.config/mole/whitelist; silence_limit = 600 s
#[derive(Serialize)] pub struct MoleStatus { supported: bool, state: MoleState /* ok|missing|tooOld|broken|unsupported */,
    version: Option<String>, brew: bool, whitelist_path: String, running: Option<MoleOp>, last_report: Option<Report> }
#[tauri::command] pub async fn mole_status(..) -> Result<MoleStatus, FsError>;
#[tauri::command] pub async fn mole_protect(.., report_id: String, row: usize) -> Result<MoleProtected /* { added, protected } */, FsError>;
#[tauri::command] pub async fn mole_locate_row(.., report_id: String, row: usize) -> Result<MoleRowLocation /* { dir, path } */, FsError>;
#[tauri::command] pub async fn mole_open_homepage() -> Result<(), FsError>;      // const HOMEPAGE = "https://github.com/tw93/Mole"
```

- `main_only(&window)` in allen. `report_id` ≠ `hub.last().id` oder `row` außerhalb → vorhandener Code für „veraltet“ (in `error.rs` suchen; gibt es keinen, `MoleNoPreview`).
- `mole_protect`: `whitelist::protect(env.whitelist_file, &report.protected, &row.path, &env.home)`; `NotLiteral`/`InTrash`/`Missing`/`Unsafe` → `MoleNotProtectable` (Grund in `message`), `Io` → `FsError::from_io`.
- `mole_locate_row`: `dir` = Elternordner über `std::path` (Papierkorb-Zeile: `home`), `path` = der Pfad.
- `state`: `broken` = `mo` gefunden, aber `--version` unlesbar.
- `lib.rs`: `MoleHub::new()` als `manage`-State **und** `JobManager::set_mole`; Provider wie `set_download_env`; die vier Commands in `generate_handler!`.

- [ ] **Step 1: Tests (rot)** in `commands/mole.rs` (reine Helfer, ohne Tauri – Muster `commands/url_download.rs::tests`): `status_of(env, hub)` für fehlend/zu alt/ok/unsupported; `protect_row(hub, env, id, row)` mit veralteter Id, mit Zeile außerhalb, mit Papierkorb-Zeile (schreibt `home/.Trash`); `locate_row` für normale Zeile und Papierkorb.
- [ ] **Step 2–3:** rot → implementieren. **Step 4:** `pnpm rust:fmt && pnpm rust:lint && pnpm rust:test` → PASS.
- [ ] **Step 5:** Commit `feat(mole): commands for status, protect and reveal`.

### Task 6: Frontend-Kern – DTOs, Fassade, Ereignis, Texte der Fehler und Jobs

**Files:** Create `src/app/core/mole/mole.models.ts`, `mole-api.ts`, `src/testing/fake-mole-api.ts`; Modify `core/jobs/jobs.models.ts`, `core/jobs/jobs.store.ts` (+ Spec), `features/jobs/job-format.ts` + 5 Sprachen (+ Spec), `core/fs/fs.models.ts`, `fs-error.ts`, `fs-error-texts*.ts`.

**Interfaces – Produces:**

```ts
// mole.models.ts – spiegelt Rust
export type MoleOp = 'preview' | 'clean' | 'install';
export type MoleSystem = 'skipped' | 'included' | 'unknown';
export interface MoleRow { section: string; path: string; sizeText: string; sizeBytes: number | null; note: string | null; trash: boolean }
export interface MoleNote { section: string; text: string }
export interface MoleSummary { spaceText: string; items: number; categories: number }
export interface MoleReport { id: string; recognised: boolean; rows: readonly MoleRow[]; notes: readonly MoleNote[];
  summary: MoleSummary | null; protected: readonly string[]; system: MoleSystem; trashItems: number | null;
  trashProtected: boolean; runsTools: boolean; raw: readonly string[] }
export type MoleState = 'ok' | 'missing' | 'tooOld' | 'broken' | 'unsupported';
export interface MoleStatus { supported: boolean; state: MoleState; version: string | null; brew: boolean;
  whitelistPath: string; running: MoleOp | null; lastReport: MoleReport | null }
export interface MoleProtected { added: boolean; protected: number }
export interface MoleRowLocation { dir: string; path: string }
// mole-api.ts
export abstract class MoleApi { status(): Promise<MoleStatus>; protect(reportId: string, row: number): Promise<MoleProtected>;
  locateRow(reportId: string, row: number): Promise<MoleRowLocation>; openHomepage(): Promise<void> }
// jobs.models.ts
| { readonly kind: 'molePreview' } | { readonly kind: 'moleClean' } | { readonly kind: 'moleInstall' }
| { readonly type: 'moleReport'; readonly id: string; readonly op: MoleOp; readonly partial: boolean;
    readonly report: MoleReport | null; readonly lines: readonly string[] }
// jobs.store.ts
onMoleReport(listener: (event: Extract<JobEvent, { type: 'moleReport' }>) => void): () => void;
```

Job-Titel (Englisch; Übersetzungen sinngemäß): `Mole: preview`, `Mole: clean up`, `Install Mole (Homebrew)`. Fehlertexte Englisch:
`mole_missing` „Mole is not installed.“ · `mole_too_old` „This version of Mole is too old (1.53.0 or newer is needed).“ · `mole_busy` „Mole is already running.“ · `mole_no_preview` „Run a preview first.“ · `mole_admin_session` „sudo works without a password on this Mac. Mole would also clean system caches – Files and Folders does not do that.“ · `mole_failed` „Mole reported an error.“ · `mole_not_protectable` „Mole cannot protect this path as a single entry.“ · `mole_unsupported` „Mole is available on macOS only.“ · `brew_missing` „Homebrew was not found.“ · `brew_failed` „Homebrew reported an error.“

- [ ] **Step 1: Tests (rot):** `jobs.store.spec.ts` – ein `moleReport`-Ereignis erreicht den Listener, nach Abmelden nicht mehr; `job-format.spec.ts` – Titel der drei Arten; die bestehenden Katalog-/Fehlercode-Specs werden durch die neuen Codes rot, bis alle sechs Sprachen sie haben.
- [ ] **Step 2–3:** rot → implementieren. **Step 4:** `pnpm test` (betroffene Specs), `pnpm lint`, `pnpm format:check` → PASS.
- [ ] **Step 5:** Commit `feat(mole): models, facade and job event in the frontend`.

### Task 7: `mole-logic.ts` und `MoleStore`

**Files:** Create `src/app/features/mole/mole-logic.ts`, `mole-logic.spec.ts`, `mole.store.ts`, `mole.store.spec.ts`.

**Interfaces – Consumes:** `MoleApi`, `JobsStore.start/cancel/onMoleReport`, `WorkspaceStore.setActive/requestNavigate/requestFocus`, `DialogService.show/close`.

**Produces:**

```ts
// mole-logic.ts (rein)
export type MolePhase = 'checking' | 'missing' | 'missingNoBrew' | 'tooOld' | 'unsupported' | 'installing' | 'scanning'
  | 'preview' | 'previewText' | 'confirm' | 'cleaning' | 'done' | 'error';
export interface MoleView { phase: MolePhase; status: MoleStatus | null; report: MoleReport | null;
  lines: readonly string[]; section: string | null; error: FsError | null; adminSession: boolean }
export function phaseAfterStatus(status: MoleStatus): MolePhase;
export function canClean(report: MoleReport | null): boolean;            // report && system === 'skipped'
export function canProtect(report: MoleReport | null, row: number): boolean;   // recognised, Zeile da, nicht Papierkorb-geschützt
export interface ConfirmFacts { permanent: true; trash: 'count' | 'maybe' | 'protected'; trashItems: number | null;
  decidesAgain: true; runsTools: boolean; spaceText: string | null }
export function confirmFacts(report: MoleReport): ConfirmFacts;
export function tableRows(report: MoleReport): readonly MoleTableRow[];  // { index, section, path, sizeText, sizeBytes, trash, trashItems }
export function tailLines(old: readonly string[], add: readonly string[], max: number): readonly string[];   // max 200 im Dialog

// mole.store.ts (Root)
readonly view: Signal<MoleView>;  readonly cursor: WritableSignal<number>;   // Zeilennummer im Report
open(): void;  close(): void;  refresh(): void;  install(): void;  askClean(): void;  confirmClean(): void;  cancelConfirm(): void;
cancelRun(): void;  protect(): Promise<void>;  reveal(): Promise<void>;  revealWhitelist(): Promise<void>;  openHomepage(): void;
```

Regeln: `open()` holt `status()`; `running` gesetzt → Phase des laufenden Jobs (Review Focus 5); `lastReport` da → gleich `preview`, sonst startet bei `state === 'ok'` die Vorschau. Nach `moleInstall` mit Erfolg: `status()` neu, dann Vorschau. `close()` bricht nur eine laufende Vorschau ab. Jede Antwort trägt eine Sequenznummer; veraltete werden verworfen. `protect()` → `api.protect(report.id, cursor)` → `refresh()`. `reveal()` → `api.locateRow` → Dialog zu, `ws.requestNavigate(aktive Seite, dir, path)`.

- [ ] **Step 1: Tests (rot):** `mole-logic.spec.ts` – `phaseAfterStatus` für jede `state`/`brew`-Kombination; `canClean` (skipped/included/unknown/null); `confirmFacts.trash`: `trashProtected` → `'protected'`, `trashItems` 12 → `'count'`, sonst `'maybe'`; `tableRows` behält `index` bei Sortierung nach Größe absteigend, `sizeBytes null` ans Ende; `tailLines` kürzt vorn. `mole.store.spec.ts` mit `FakeMoleApi` + `FakeJobsApi`: fehlt+brew → `install()` startet `{kind:'moleInstall'}`, nach `finished` Status neu und `{kind:'molePreview'}`; `moleReport` final mit `recognised` → `preview`, ohne → `previewText`; `askClean` bei `included` bleibt in `preview` mit `adminSession`; `confirmClean` startet `{kind:'moleClean'}`; `close()` während `scanning` ruft `cancel`, während `cleaning` nicht; `open()` mit `running: 'clean'` → `cleaning` und kein Start; veraltete Vorschau (zwei `refresh()` hintereinander) → nur die zweite zählt; Fehler beim Start → `error` mit dem `FsError`.
- [ ] **Step 2–4:** rot → implementieren → `pnpm exec ng test --watch=false --include "src/app/features/mole/**"` PASS.
- [ ] **Step 5:** Commit `feat(mole): store and logic of the Mole dialog`.

### Task 8: Oberfläche – Tabelle, Dialoge, Aktion, Menü, Texte

**Files:** Create `features/mole/mole-rows.ts`, `mole-table.ts`, `mole-dialog.ts`, `mole-dialog.css`, `mole-confirm-dialog.ts`, `mole-actions.ts`, `mole-texts.ts`, `mole-texts.{de,fr,es,pl,ru}.ts`, `mole-dialog.spec.ts`; Modify `core/actions/action-catalog.ts` (+ Übersetzungsdateien der Aktionsnamen), `features/menus/menu-model.ts`, `shared/dialog/dialog.service.ts`, `features/workspace/workspace.ts`, `workspace.html`.

**Interfaces – Consumes:** alles aus Task 7. **Produces:** `registerMoleActions(actions: ActionService, store: MoleStore): () => void`; `DialogKind` `'mole-clean' | 'mole-confirm'`; Aktion `OPEN_MOLE_CLEAN_DLG: m('Clean up Mac (Mole)…', 'files', '082')`.

- Aktion: `registerMoleActions` registriert den Handler **nur**, wenn `actions.platform() === 'macos'`. Menü „Commands“ (`id: 'commands'`): `{ when: 'macos', items: ['OPEN_MOLE_CLEAN_DLG'] }` direkt nach `OPEN_DELETE_EMPTY_FOLDERS_DLG`.
- Tabelle `mole-table.ts`: `TableSignalComponent` nach dem Muster `features/jobs/job-table.ts`; Spalten Bereich / Pfad / Größe; Renderer ohne `innerHTML` für Pfade (`textContent`); Cursor ↔ `store.cursor`; Größe rechtsbündig, formatiert über `core/settings/display.ts`; Papierkorb-Zeile: Pfad + „(N Einträge)“, Größe mit „≈“.
- Dialog: ein `@switch` über `view().phase` mit genau den Zuständen und Knöpfen der Tabelle in Design §3; Live-Region für den Phasentext; `raw`/`lines` in `<pre>` per Text-Bindung. Knöpfe mit Dialog-Tasten-Rollen (076); „Aufräumen…“ fehlt bei `adminSession` und zeigt stattdessen den Hinweis + „`mo clean` kopieren“ (über `ClipboardApi`).
- Bestätigung `mole-confirm-dialog.ts`: Sätze aus `confirmFacts`; Warnzeilen mit `--color-dialog-danger-text`; Vorgabe-Knopf „Abbrechen“ (Enter), Aufräumen nur Klick oder `Mod+Enter` (Rolle `confirm`).
- Texte Englisch als Quelle; fünf Übersetzungen vollständig.

- [ ] **Step 1: Tests (rot)** `mole-dialog.spec.ts`: je Phase die erwarteten Knöpfe (per `data-test`-Attribut); `missingNoBrew` hat keinen Installationsknopf; `adminSession` hat keinen „Aufräumen…“-Knopf, aber den Hinweis; Bestätigung: Fokus auf „Abbrechen“, Text nennt Papierkorb je nach `confirmFacts.trash`; Aktion: Handler unter `windows`/`linux` nicht registriert, unter `macos` ruft `store.open()`; Menümodell: Eintrag nur für `macos`. `catalogs.spec.ts` wird durch die neuen Texte rot, bis alle Sprachen stehen.
- [ ] **Step 2–3:** rot → implementieren.
- [ ] **Step 4:** `pnpm format && pnpm lint && pnpm test && pnpm build` → PASS.
- [ ] **Step 5:** Commit `feat(mole): dialog, table and action "Clean up Mac (Mole)…"`.

### Task 9: Ende-zu-Ende, Doku, Abschluss

**Files:** Modify `CLAUDE.md` (§1 Stand, §3 Layout, §4 Regel aus Design §5), `README.md`, `docs/architecture.md`, `docs/roadmap.md`, `docs/feature-parity.md`, `prompts/README.md`, `prompts/082-mole-aufraeumen.design.md` („Fortschritt“, „Stand der Akzeptanzkriterien“), `scripts/screenshots/` (Szene `mole-clean` + Mock), `site/` nur falls README-Featureliste dort gespiegelt wird.

- [ ] **Step 1:** `pnpm check` → PASS (ganze Suite, Lizenzen unverändert: keine neue Abhängigkeit).
- [ ] **Step 2:** `pnpm tauri dev` starten; im echten Fenster: Aktion über Menü „Commands“ und Palette; Vorschau läuft; Pfade/Summe gegen `mo clean --dry-run` im Terminal vergleichen; „Im Panel zeigen“; Vorschau abbrechen und mit `pgrep -fl "mo clean"` prüfen, dass nichts übrig ist; Bestätigungsdialog öffnen und **abbrechen**. „Schützen“ an einer Zeile ausführen, Schutzliste ansehen, danach die Datei auf den Stand der Sicherung zurücksetzen (bzw. löschen, wenn sie vorher fehlte).
- [ ] **Step 3:** Nicht ausgeführt und im Bericht so benannt: echter `moleClean`, echtes `brew install mole` (Abnahme Marc).
- [ ] **Step 4:** Doku schreiben; Screenshot-Szene; `pnpm screenshots --scene mole-clean --theme light,classic-norton --out <tmp>` ansehen.
- [ ] **Step 5:** `pnpm check` → PASS. Commit `docs(mole): describe the Mole cleanup UI`.
- [ ] **Step 6:** Code-Review der ganzen Änderung durch einen frischen Reviewer (Sicherheitsregeln aus Design §5 als Prüfliste), Befunde einarbeiten, Abschlussbericht.
