# Files and Folders auf Unraid – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Files and Folders läuft als Docker-Container auf Unraid; im Browser bedient man dieselbe Oberfläche, gefährliche Ordner sind gesperrt.

**Architecture:** Der Rust-Kern `fnf_lib` baut ohne Tauri (Feature `desktop` aus). Eine neue Crate `src-tauri/server/` stellt ihn über HTTP bereit (axum, ein SSE-Strom je Tab). Die Angular-Oberfläche wird ein zweites Mal gebaut (`--configuration web`), dort zeigt `@tauri-apps/api` auf HTTP-Varianten. Alle Sperren liegen im Kern (`access.rs`); ohne installierte `Policy` (Desktop) ist jede Prüfung ein Durchreichen.

**Tech Stack:** Rust (axum 0.8, hyper 1, tokio), Angular 22, Docker (debian:trixie-slim), Unraid-Vorlage (XML).

**Spec:** [089-unraid-server.design.md](089-unraid-server.design.md)

## Global Constraints

- Die Desktop-App bleibt gleich: Commands, Fehlercodes, Menüs, Tasten; Desktop-Bundle ohne Web-Code (Prüfsumme).
- App-Pfade im Server sind Unraid-Pfade (`/mnt/…`); im Image ist `/mnt` ein Link auf `/data/mnt`.
- Gesperrt = Fehler `path_excluded`; Platte und User-Share gemischt = `mixed_disk_and_share`.
- Commands und Job-Arten nur aus Positivlisten (Anhang A des Designs); Shell, Terminal, Tools, Download, MCP nie.
- Kein `chown` unter `/data`; der Papierkorb benennt nur um, kopiert nie, überschreibt nie.
- Dateinamen, Pfade und Passwort nie loggen. Ohne `FNF_PASSWORD` kein Start.
- Neue Abhängigkeiten nur in der Server-Crate, dokumentiert in `docs/architecture.md`.
- Container-Port 8080, Host-Vorgabe 8090; `PUID=99`, `PGID=100`, `UMASK=000`, `FNF_ROOT=yes`.
- Texte in allen sechs Katalogen (en, de, fr, es, pl, ru).

## Review Focus

1. Ein **Link** in einem Share zeigt auf `/etc`, auf `/mnt/disk1/…` oder auf einen gesperrten Ordner → Öffnen, Lesen, Ziel eines Jobs: `path_excluded`; den Link selbst löschen geht (Task 3).
2. **Vorfahr** eines gesperrten Ordners wird gelöscht, verschoben, umbenannt → abgelehnt, auch mit `allowDangerous` (Task 3).
3. **Papierkorb**: Name schon belegt, `.Recycle.Bin` ist ein Link, Share selbst, Datei liegt schon darin (Task 4).
4. **Browser weg** mitten in der Kopie, Verbindung reißt ab, zwei Browser beantworten denselben Konflikt (Task 6/8).
5. **Fremde Webseite** schickt einen Befehl oder bindet ein Bild ein; falsches Passwort in Serie (Task 5).

---

### Task 1: Kern ohne Tauri (Etappe 1)

**Files:** Modify `src-tauri/Cargo.toml`, `build.rs`, `src/lib.rs`, `src/main.rs`, `src/listing_gate.rs`, `src/debug_driver.rs` (Gate), `src/platform/{os_drag,clipboard}.rs`, `src/opener.rs`, `src/jobs/delete.rs`, `src/remote/credentials.rs`, `scripts/version.mjs`, `scripts/notices.mjs`, `.github/workflows/ci.yml`. Create `src/app.rs`.

**Produces:** Feature `desktop` (default) mit `tauri`, `tauri-build`, `open`, `trash`, `drag`, `gtk`, Schlüsselbund-Crates; `fnf_lib::app::{Location, location_of, listed_path, PathCheck, CleanScanState, list_dir, classify, set_undecorated…}` – aus `commands.rs` umgezogen, dort re-exportiert.

- [x] `commands.rs`-Tests für die umziehenden Funktionen laufen vor und nach dem Umzug unverändert grün.
- [x] `cargo check -p files-and-folders-tauri --lib --no-default-features --features rar` und `cargo clippy --all-targets` grün; unter Linux im Container ohne GTK (Task 9 prüft das im Dockerfile).
- [x] Commit `refactor(core): build without tauri behind the feature desktop`.

### Task 2: `access.rs` – Regeln (Etappe 2)

**Files:** Create `src-tauri/src/access.rs`; Modify `src/error.rs`, `src/lib.rs`, `src/app/core/fs/{fs.models,fs-error}.ts` + Kataloge.

**Produces:**
- `Settings { root: PathBuf, view: PathBuf, exclude: Vec<String>, show: Vec<String>, show_disks: bool, own_dir: Option<PathBuf> }`, `Policy::new(Settings) -> Result<Policy, String>`, `install(Policy) -> Arc<Policy>`, `for_path(&Path) -> Option<Arc<Policy>>`.
- `Policy::check(&Path, Follow) -> Result<(), FsError>` (`Follow::Yes` = Ziel eines Links, `Follow::No` = der Eintrag selbst), `check_change(&Path)` (Vorfahr eines gesperrten Ordners), `class_of(&Path) -> Class { User, Disk, Other }`, `danger(&Path) -> Option<Danger>`, `trash_root(&Path) -> Option<PathBuf>`, `places() -> Vec<Volume>`.
- `access::read_dir(&Path) -> io::Result<ReadDir>`; ohne Policy gleich `fs::read_dir`.

- [x] Rote Tests: Katalog mit nachgebautem Unraid-Baum (`user`, `user0`, `disk1`, `cache`, `disks/usb`, exklusiver Share als Link, `system`, `appdata`), Fälle aus Design E4/E5 und Review Focus 1–2.
- [x] Implementieren, grün, Commit `feat(access): folders a server never shows or touches`.

### Task 3: Regeln an allen Stellen

**Files:** Modify die 18 Dateien mit `fs::read_dir`, `platform/attributes.rs`, `paths.rs` (`DangerCheck`), `listing.rs` (Eltern/Segmente bis `/mnt`), `jobs/manager.rs` (`start_with` → `access::check_job`), `jobs/mod.rs` (`JobSpec::paths`), `watch/netfs.rs`.

**Produces:** `access::check_job(&JobSpec) -> Result<(), FsError>` – Positivliste der Arten, jeder Pfad, Vorfahren, Mischverbot.

- [x] Rote Tests: jede Job-Art mit gesperrtem Pfad; Mischverbot je Art; rekursive Kopie, Suche, Speicherbelegung, Prüfsummen, Aufräumen lassen gesperrte Ordner aus; Quelltext-Test „kein direktes `read_dir`“.
- [x] Implementieren, grün, Commit.

### Task 4: Papierkorb je Share, Besitzer

**Files:** Modify `jobs/delete.rs`, `jobs/dedupe.rs`, `jobs/clean.rs`, `jobs/sync.rs` (über den gemeinsamen Papierkorb-Aufruf), `jobs/copy.rs`.

**Produces:** `access::trash(&Path) -> Option<Result<(), FsError>>` (`None` = keine Policy); Kopieren beim Verschieben über Datenträger behält den Besitzer.

- [x] Rote Tests (Review Focus 3), Implementieren, Commit.

### Task 5: Server-Gerüst (Etappe 3)

**Files:** Create `src-tauri/server/Cargo.toml`, `server/src/{main,config,server,guard,web}.rs`.

**Produces:** Env `FNF_CONFIG_DIR`, `FNF_DATA_DIR` (`/data`), `FNF_PASSWORD`, `FNF_EXCLUDE`, `FNF_SHOW`, `FNF_SHOW_DISKS`, `FNF_ALLOWED_HOSTS`, `FNF_BIND`, `FNF_PORT`, `FNF_WEB_DIR`; `--healthcheck`, `--version`; `guard` mit Bremse je Adresse (ab dem fünften Fehlversuch 2, 4, 8 … höchstens 60 s).

- [x] Rote Tests für Konfiguration und Guard (Review Focus 5), Implementieren, Commit.

### Task 6: Commands und Ereignisse

**Files:** Create `server/src/{api,events,files,store}.rs`.

**Produces:** `POST /api/<command>`, Kopfzeile `x-fnf-request: 1`, `x-fnf-client: <id>`; Kanal-Argumente als `"__CHANNEL__:<n>"`; `GET /api/events?client=<id>&after=<seq>` mit `data: {"seq":s,"channel":n,"data":…}`, `event: reset`; `GET /preview/<token>`, `/thumb/<id>`, `/download/<token>`; `issue_download(path) -> token`.

- [x] Rote Tests: Positivliste gegen `generate_handler!` in `lib.rs`; jeder Command mit gesperrtem Pfad; Strom reißt ab und setzt fort; Job läuft nach Abbruch des Stroms weiter; Download-Token.
- [x] Implementieren, Commit.

### Task 7: Oberfläche im Browser

**Files:** Create `src/web/{main.web,transport,tauri-core,tauri-webview,web-host,web-storage,keymap.web}.ts`, `tsconfig.web.json`; Modify `angular.json`, `package.json` (`build:web`), Stellen, an denen Menüs, Palette und Buttons nicht verfügbare Aktionen zeigen.

**Produces:** Token `HOST: InjectionToken<'desktop' | 'web'>`; `WEB_OFF: ReadonlySet<ActionId>`; `invoke`, `Channel`, `convertFileSrc`, `isTauri` mit den Signaturen von `@tauri-apps/api/core`.

- [x] Rote Specs für Transport (Fehler → `FsError`, Kanal, Wiederverbinden, `reset`), Speicher, ausgeblendete Aktionen; Implementieren; Prüfsumme des Desktop-Bundles; Commit.

### Task 8: Ende-zu-Ende auf dem Mac

- [x] Server-Binary gegen einen nachgebauten Unraid-Baum (`pnpm server:e2e`, Chrome und Firefox), Bedienung im Browser: Anmelden, Kopieren, Konflikt mit zwei Browsern, Papierkorb, gesperrte Pfade, Vorschau, Bilder-Übersicht, Suche, Neustart. Befunde mit rotem Test beheben.

### Task 9: Container, Vorlage, Doku (Etappe 4)

**Files:** Create `Dockerfile`, `.dockerignore`, `docker/{entrypoint.sh,smoke-test.sh,docker-compose.yml}`, `.github/workflows/docker.yml`, `docs/server.md`, `docs/unraid.md`, `docs/unraid-de.md`; `../unraid-templates/templates/files-and-folders.xml`, `images/files-and-folders/`, README. Modify `docs/{architecture,roadmap,release}.md`, `README*.md`, `CLAUDE.md`, `prompts/README.md`.

- [x] Smoke-Test im echten Container (`docker/smoke-test.sh`): Rechte (fremde Datei änderbar, neue Datei `99:100`), exklusiver Share, gesperrte Ordner, Papierkorb, Passwort, Neustart, Stopp ≤ 5 s.
- [ ] Commit je Repo; Push im App-Repo, in `unraid-templates` nur Commit.

### Task 10: Review und Abschluss

- [ ] Frischer Reviewer über den ganzen Branch, Schwerpunkt `access`, `guard`, `api`, Papierkorb, `entrypoint.sh`; Befunde beheben.
- [ ] `pnpm check`, Linux-Tests, Desktop-Bundle-Vergleich, Debug-Build startet. Abnahme auf Marcs Unraid bleibt offen.
