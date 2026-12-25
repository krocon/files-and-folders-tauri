# Bild aus dem Browser in ein Panel ziehen – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ein aus dem Browser gezogenes Bild wird von seiner Adresse geladen und als Datei im Ordner des Panels gespeichert; die Liste frischt auf, der Cursor steht auf der Datei.

**Architecture:** Tauri meldet bei so einem Drag nur eine leere Pfadliste. Rust liest deshalb die Zieh-Ablage von macOS (`dragged_image`) und liefert die Bild-Adresse; das Frontend startet damit den neuen Job `fetchImage`, der mit `reqwest` lädt, den Inhalt als Bild prüft und unter einem freien Namen ablegt.

**Tech Stack:** Rust (Tauri 2, `reqwest` 0.13 + rustls/ring, `url`, `tokio`, objc2/AppKit), Angular 22 (Signals, Vitest).

**Spec:** [088-bild-aus-browser.design.md](088-bild-aus-browser.design.md)

## Global Constraints

- Keine neue Abhängigkeit (npm oder crate).
- Nur `http`/`https`; höchstens 5 Weiterleitungen; Verbindungsaufbau ≤ 10 s; Stille ≤ 30 s; höchstens 256 MiB.
- Gespeichert wird nur, was `preview::detect::sniff` als `Family::Image` erkennt, oder SVG (`is_svg`).
- Nie überschreiben: `.fnf-<job>-0.part` → `platform::rename_noreplace`, freier Name `name (1).ext`.
- Adresse, Antwort und Dateiinhalt nie loggen; kein Cookie, kein Referer.
- Commands `async`; AppKit auf dem Main-Thread; Frontend nur über die Fassade `DragImageApi`.
- Texte in allen sechs Katalogen (en, de, fr, es, pl, ru); DTOs Rust ↔ TS von Hand synchron.
- `fetchImage` nicht in `mcp::jobs::READ_KINDS`, kein Retry, keine Pause.

## Review Focus

1. Adresse ohne brauchbaren Namen (`/`, nur Query, `..`, 300 Zeichen) → Datei `image.<ext>` bzw. gekürzter Name – Test in Task 1.
2. Server ohne `Content-Length`, der endlos sendet → Abbruch bei 256 MiB, keine Teil-Datei – Test in Task 3 (mit kleiner Testgrenze).
3. Zweimal dasselbe Bild → zwei Dateien `a.jpg`, `a (1).jpg`, keine überschrieben – Test in Task 3.
4. Antwort ist eine HTML-Seite mit Status 200 (Login, Hotlink-Schutz) → `fetch_not_image`, nichts im Ordner – Test in Task 3.
5. Drop, während ein Dialog offen ist, ohne Ziel oder auf einen Server-/Archiv-Tab → nichts startet bzw. Meldung – Test in Task 4.

---

### Task 1: `web_image/` – reine Logik

**Files:** Create `src-tauri/src/web_image/{mod.rs,html.rs,url.rs,name.rs}`; Modify `src-tauri/src/lib.rs` (`pub mod web_image;`).

**Interfaces (Produces):**
- `html::first_img_src(html: &str) -> Option<String>` – erstes `<img … src=…>`, Entities `&amp; &lt; &gt; &quot; &#39; &#NN; &#xNN;` dekodiert; liest höchstens `MAX_HTML = 256 * 1024` Bytes.
- `url::check(raw: &str) -> Result<::url::Url, FsError>` – `DownloadInvalidUrl` bei: nicht http/https, kein Host, Nutzer/Passwort, > `MAX_URL = 2048` Zeichen.
- `url::origin(u: &Url) -> String` – `scheme://host/` für die Herkunftsmarke.
- `name::file_name(u: &Url, ext: &str) -> String` – letztes Pfadsegment, prozent-dekodiert, alte Endung weg, `paths::validate_name`-fest (keine Separatoren/Steuerzeichen, kein führender Punkt), Stamm ≤ 120 Zeichen, leer → `image`; dann `.` + `ext`.
- `ext_for(head: &[u8]) -> Option<&'static str>` – `jpg png gif webp bmp ico avif heic tiff svg`, sonst `None`.
- `has_image_ext(u: &Url) -> bool`
- `pick(html: &[String], url: Option<&str>, has_image_data: bool) -> Option<String>` – E3 des Designs.

- [ ] Tests (rot): `first_img_src` (doppelte/einfache/keine Anführungszeichen, `IMG SRC`, `&amp;` → `&`, `srcset` ist kein `src`, `data-src` ist kein `src`, kein `img`, abgeschnittenes Tag, 1 MiB Müll); `check` (ftp, `javascript:`, `http://u:p@h/`, 3000 Zeichen, IDN bleibt); `file_name` (`/a/b/660374c2.jpg?width=760` + `jpg` → `660374c2.jpg`; `/Gr%C3%BC%C3%9Fe%20%F0%9F%8E%89.jpeg` + `png` → `Grüße 🎉.png`; `/` → `image.jpg`; `/..` → `image.jpg`; `/.hidden.png` → `hidden.png`; `/a%2Fb.png` → kein `/` im Namen; 300 × `a` → Stamm 120); `ext_for` (PNG-, JPEG-, WebP-Kopf, `<svg`, `<html>` → `None`); `pick` (HTML gewinnt gegen Link; nur Link ohne Bilddaten und ohne Endung → `None`; Link + Bilddaten → Link; `data:`-`src` → weiter zur URL).
- [ ] Implementieren, `cargo test --lib web_image::` grün, Commit `feat(web-image): address and name of a dragged image`.

### Task 2: Zieh-Ablage lesen + Command

**Files:** Create `src-tauri/src/platform/drag_board.rs`, `src-tauri/src/commands/web_image.rs`; Modify `platform.rs`, `commands/mod.rs`, `lib.rs` (Handler).

**Interfaces:**
- `platform::drag_board::read() -> DragBoard { html: Vec<String>, url: Option<String>, has_image_data: bool }` – macOS: `NSPasteboard::pasteboardWithName(NSPasteboardNameDrag)`, Typen `public.html`, `org.chromium.image-html`, `public.url`; Bilddaten = einer der Typen `public.tiff public.png public.jpeg org.webmproject.webp com.compuserve.gif public.heic public.avif` in `types()` (nur die Liste, keine Daten lesen). Texte auf `MAX_HTML`/`MAX_URL` gekürzt. Andere Systeme: leer.
- `#[tauri::command] pub async fn dragged_image(window) -> Result<Option<DraggedImage>, FsError>`; `DraggedImage { url: String }` (camelCase). Liest auf dem Main-Thread (Muster `commands/clipboard.rs`), dann `web_image::pick` + `url::check` (ungültig → `None`).

- [ ] Test macOS (`#[cfg(all(test, target_os = "macos"))]`): `read()` paniert nie, Texte innerhalb der Grenzen. `commands::command_rules` bleibt grün.
- [ ] Implementieren, Commit `feat(web-image): read the drag pasteboard`.

### Task 3: Job `fetchImage`

**Files:** Create `src-tauri/src/jobs/fetch_image.rs`, `src-tauri/src/jobs/tests_fetch_image.rs`; Modify `jobs/mod.rs` (Spec, `kind`, `is_parallel` = true, `target_dirs`, Pfadliste, `Summary.fetched`), `jobs/manager.rs` (run, validate, normalisieren, keine Pause), `jobs/retry.rs` (kein Plan), `error.rs` (+4 Codes), `update_check.rs` (`tls_config` → `pub(crate)`).

**Interfaces:**
- `JobSpec::FetchImage { url: String, target_dir: String }`, `kind() == "fetchImage"`.
- `FsErrorCode::{FetchFailed, FetchHttp, FetchNotImage, FetchTooLarge}`.
- `fetch_image::Limits { max_bytes: u64, connect: Duration, stall: Duration, https_upgrade… }` mit `Limits::default()` = 256 MiB / 10 s / 30 s; `fetch_image::run(id, url, target_dir, &Limits, &Control, &emit) -> (JobState, Summary)`.
- `Summary.fetched: Option<String>` = Pfad der Datei; `Progress.bytes_total` aus `Content-Length`, `items_total = 1`.
- Ablauf: `download::check_target` → `web_image::url::check` → `GET` (Accept `image/jpeg, image/png, image/gif, image/webp;q=0.9, image/*;q=0.8`) → Status 2xx → erste ≥ 512 Bytes sammeln → `ext_for` → Teil-Datei schreiben (Abbruch/Stille alle 250 ms prüfen) → `origin_mark::apply_open` → `rename_noreplace` in Schleife über `suggest_name` → `rep.dir_changed`.
- `validate`: `url::check(url)` muss die Adresse unverändert zurückgeben, `check_target`.

- [ ] Tests (rot) mit lokalem Server (`std::net::TcpListener`, ein Thread, feste Antworten): PNG wird `bild.png` und ist bytegleich, `fetched` gesetzt, Zustand `Done`; Adresse sagt `.jpg`, Inhalt PNG → `.png`; zweimal → `bild (1).png`; HTML mit 200 → `FetchNotImage`, Ordner leer; 404 → `FetchHttp`; `Content-Length` über der Grenze → `FetchTooLarge` ohne Laden; ohne `Content-Length` über die Grenze → `FetchTooLarge`, keine `.part`; 302 → folgt; 6 Weiterleitungen → `FetchFailed`; Server schweigt → `FetchFailed` nach `stall` (Test: 300 ms); Abbruch mitten im Laden → `Cancelled`, keine `.part`; Ziel fehlt / ist Datei / `remote://…` → Fehler vor dem Netz; `ftp://` → `DownloadInvalidUrl` in `validate`; Unicode-Zielordner mit Leerzeichen.
- [ ] Implementieren; `cargo test --lib jobs::tests_fetch_image web_image::` grün; `pnpm rust:lint`; Commit `feat(jobs): fetchImage saves a picture from its address`.

### Task 4: Frontend

**Files:** Create `src/app/core/dnd/drag-image-api.ts`; Modify `core/jobs/jobs.models.ts`, `core/fs/fs.models.ts`, `core/fs/fs-error.ts`, `core/fs/fs-error-texts*.ts` (6), `features/jobs/job-format.ts` (+ Texte), `features/jobs/job-rows.ts` (keine Pause), `features/dnd/dnd-logic.ts` + `dnd-texts.*.ts` (5), `features/dnd/drag.store.ts`, `features/dnd/dnd.spec.ts`, Provider-Stelle von `DragDropApi`.

**Interfaces:**
- `abstract class DragImageApi { abstract dragged(): Promise<DraggedImage | null> }`, `TauriDragImageApi` (`invoke('dragged_image')`), `DraggedImage { readonly url: string }`.
- `JobSpec |= { kind: 'fetchImage'; url: string; targetDir: string }`, `Summary.fetched?: string | null`.
- `DragState.image: boolean` – ein Bild-Drag aus dem Browser.
- Texte `DND_TEXTS.saveImageHere` („Save image here“ / „Bild hier speichern“), `imageNotHere` (Server/Archiv), Task-Titel `fetchImage(target)`.
- `DragStore`: `enter` mit leeren Pfaden → `dragged()`; ist der Drag dann noch derselbe, `image = true`. `drop` mit leeren Pfaden → `dragged()` frisch; ohne Ziel oder ohne Bild nichts; Ziel `isRemotePath` → Meldung; sonst `jobs.start`, danach `whenFinished` → bei `done` `ops.refreshFolder(target.dir, target.side, summary.fetched)`, bei `failed` `jobs.report(errorText(summary.error))`.

- [ ] Specs (rot): Label eines Bild-Drags; Drop startet genau einen Job mit Adresse und Zielordner; nach dem Ende `refreshFolder` mit dem Pfad; kein Bild → kein Job; kein Ziel → kein Job; Dialog offen → kein Job; Server-Ziel → Meldung, kein Job; Job schlägt fehl → Meldung; Datei-Drops unverändert. `catalogs.spec.ts` grün.
- [ ] Implementieren; `pnpm test`, `pnpm lint`, `pnpm format:check` grün; Commit `feat(dnd): drop an image from a browser into a panel`.

### Task 5: Doku und Abschluss

- [ ] `CLAUDE.md` (§1 Stand, §3 Layout, §4 Regel „Bild-Drop“), `docs/architecture.md`, `README.md`, `prompts/README.md`, Design „Fortschritt“; Prompt-Dateien nach `prompts/done/`.
- [ ] `pnpm check`; Debug-Build; Review durch einen frischen Reviewer (Netzzugriff, Schreiben in Nutzerordner); Commit `docs: design 088`.
