# Design 088: Bild aus dem Browser in ein Panel ziehen

> **Status:** umgesetzt (25.12.2026) nach [Plan](088-bild-aus-browser.plan.md), von Marc unter macOS abgenommen · **Branch:** `feat/bild-aus-browser`
> **Auftrag (Marc, 25.12.2026):** „Ich möchte aus einem Browser ein Bild per Drag-and-Drop in ein Panel schieben. Das
> Bild soll heruntergeladen und dort gespeichert werden. UI muss danach refreshen.“
> Von Marc entschieden: **von der Bild-Adresse laden, ohne Dialog, als Task mit Fortschritt.** Alles andere unten sind
> Entscheidungen von Claude („mein Vorschlag“) – kleines Feature, Phasen 2–5 in einem Zug (000 §2).

## Worum es geht

Ein Bild, das man im Browser sieht, soll mit einer Bewegung als Datei im Ordner eines Panels landen – ohne
„Speichern unter“, ohne Umweg über Downloads.

**Ziele:** Ziehen zeigt „Bild hier speichern → Ordner“; Loslassen startet einen Task; die Datei liegt danach im
Ordner, die Liste ist aufgefrischt, der Cursor steht auf der neuen Datei.

**Nicht-Ziele:** Links, Videos oder Seiten speichern; mehrere Bilder auf einmal; Windows und Linux (dort gibt Tauri
nach dem Drop keinen Zugriff auf die gezogenen Daten – offen); Bilder hinter einem Login (kein Cookie, kein Referer).

**Was ein Fehlschlag wäre, auch wenn es technisch läuft:** eine vorhandene Datei wird überschrieben; statt eines
Bildes liegt eine HTML-Fehlerseite im Ordner; ein hängender Server lässt eine halbe Datei oder einen ewigen Task
zurück; die App lädt etwas, ohne dass der Nutzer etwas losgelassen hat.

## Bestand

| Baustein | wofür | passt / fehlt |
|---|---|---|
| `DragDropApi` / `DragStore.onSystemDrag` (012 E6) | Drags von außen | meldet nur Dateipfade; ein Bild aus Chrome = leere Liste → wird verworfen |
| wry `drag_drop.rs` | liest die Zieh-Ablage | gibt das Ereignis nicht an die WebView weiter (HTML5-`drop` feuert nie) |
| `platform/clipboard.rs` | NSPasteboard lesen (Main-Thread) | Muster für die Zieh-Ablage |
| `update_check.rs` | `reqwest` + rustls/ring, Plattform-Verifier | TLS-Konfiguration wiederverwenden (`pub(crate)`) |
| `preview::detect::sniff` | Format am Inhalt | entscheidet „ist ein Bild“ und die Endung |
| `jobs/copy.rs::suggest_name`, `platform::rename_noreplace` | freier Name, nie überschreiben | passt |
| `platform::origin_mark::downloaded` | Quarantäne / Mark-of-the-Web | passt (034) |
| `OpsStore.refreshFolder(dir, side, cursor)` | Auffrischen + Cursor | passt |

Gemessen an Marcs Drag (Chrome, NZZ): Die Zieh-Ablage (`NSPasteboardNameDrag`) ist nach dem Loslassen noch lesbar.
`public.url` ist der **Artikel-Link** (das Bild steckt in einem `<a>`), die Bild-Adresse steht nur in
`org.chromium.image-html` (`<img src=…>`). Dazu liegen die Bilddaten selbst in der Ablage (`org.webmproject.webp`,
`public.tiff`).

## Wege

| | Weg | Urteil |
|---|---|---|
| A | **Von der Bild-Adresse laden** (Rust, `reqwest`) | **gewählt (Marc)**: browserübergreifend, Server liefert meist JPG/PNG statt WebP; scheitert hinter Login/Hotlink-Schutz |
| B | Bilddaten aus der Zieh-Ablage nehmen | kein Netz, aber je Browser andere Typen, nur für Chrome belegt; möglicher Rückfallweg später |
| C | HTML5-`drop` in der WebView | geht nicht: wry schluckt das Ereignis, sobald Tauris Drop-Handler an ist (den brauchen die Datei-Drops) |
| D | Datei-Zusage des Browsers annehmen (`NSFilePromiseReceiver`) | braucht Eingriff in wry – zu groß |

## Entscheidungen

| | Entscheidung |
|---|---|
| E1 | Neues Modul `web_image/` (rein): `html.rs` (erstes `<img src>` aus einem HTML-Schnipsel, ohne Regex, begrenzt), `mod.rs::check` (nur `http`/`https`, kein Nutzer/Passwort, ≤ 2048 Zeichen), `name.rs` (Dateiname aus der Adresse, gesäubert; Endung nach Inhalt), `pick` (welche Adresse gilt). |
| E2 | `platform/drag_board.rs`: liest unter macOS aus der Zieh-Ablage HTML (`public.html`, `org.chromium.image-html`), `public.url` und ob ein Bild-Typ dabei ist; andere Systeme `None`. Command **`dragged_image`** (Main-Thread, nur lesen) → `{ url } \| null`. |
| E3 | Als Bild-Drag gilt ein Drag, der ein Bild trägt (Bilddaten in der Ablage oder Chromes `org.chromium.image-html`): dann gilt das erste brauchbare `<img src>` (relativ → gegen den Link aufgelöst), sonst der Link. Ohne Bild zählt nur ein Link, dessen Pfad wie ein Bild endet – das HTML eines gezogenen Links oder einer Textauswahl wird nicht angesehen. |
| E4 | Neue Job-Art **`fetchImage { url, targetDir }`**, parallel (hält kein Kopieren auf), keine Pause (wie `download`), Retry als Ganzes (beim Bauen ergänzt: von einem gescheiterten Laden bleibt nichts liegen), nicht in `READ_KINDS` (nie über MCP). |
| E5 | Der Job: ein `GET`, höchstens 5 Weiterleitungen (nur http/https), Verbindungsaufbau ≤ 10 s, Stille ≤ 30 s, höchstens **256 MiB**. Status ≠ 2xx → Fehler. Die ersten Bytes entscheiden: nur was `sniff` als Bild erkennt (oder SVG) wird gespeichert – `Content-Type` und Endung der Adresse zählen nicht. Kein Cookie, kein Referer, nichts wird geloggt. |
| E6 | Geschrieben wird in `.fnf-<job>-p<pid>.part` im Zielordner (nach Review: mit Prozess-Id, Job-Ids zählen in jeder laufenden App von eins), danach `rename_noreplace` auf den freien Namen – wie beim Kopieren **`name (1).jpg`** (nicht `name_1.jpg` wie im Chat skizziert: eine Schreibweise im Programm). Abbruch und Fehler räumen die Teil-Datei weg. |
| E7 | Die Datei bekommt die Herkunftsmarke „aus dem Internet“ (`origin_mark::downloaded`, nur Schema + Host). |
| E8 | Ziel nur ein vorhandener, beschreibbarer lokaler Ordner (`download::check_target`): kein Server, kein Archiv. |
| E9 | Frontend: `DragImageApi` (Fassade), `DragStore` fragt bei `enter` mit leerer Pfadliste nach und zeigt „Bild hier speichern“; bei `drop` liest es frisch, startet den Job und ruft nach dem Ende `OpsStore.refreshFolder(dir, side, datei)`. Fehler als Meldung in der Statuszeile (`jobs.report`) und in der Task-Liste. |
| E10 | Fehlercodes: `fetch_failed` (keine Verbindung/Zeit), `fetch_http` (Status), `fetch_not_image`, `fetch_too_large`; ungültige Adresse = vorhandenes `download_invalid_url`. |

## Verträge

```rust
// commands/web_image.rs
#[tauri::command] async fn dragged_image(window) -> Result<Option<DraggedImage>, FsError>
struct DraggedImage { url: String }                      // camelCase

// jobs/mod.rs
JobSpec::FetchImage { url: String, target_dir: String }  // kind "fetchImage"
Summary.fetched: Option<String>                          // der Pfad der gespeicherten Datei
```

```ts
// core/dnd/drag-image-api.ts
abstract class DragImageApi { abstract dragged(): Promise<DraggedImage | null>; }
// core/jobs/jobs.models.ts
| { kind: 'fetchImage'; url: string; targetDir: string }      Summary.fetched?: string | null
```

## Tests

- **Rust rein:** HTML (Entities, Groß/klein, einfache/doppelte/keine Anführungszeichen, kein `img`, `data:`-Adresse,
  Riesen-Eingabe), Adresse (Schema, Nutzerinfo, Länge), Name (Prozent-Kodierung, Unicode, `..`, leer → `image`,
  Endung nach Inhalt), Auswahl E3.
- **Rust Job** gegen einen lokalen HTTP-Server (`TcpListener`): Normalfall, vorhandene Datei → `(1)`, HTML statt
  Bild, Status 404, zu groß (mit und ohne `Content-Length`), Weiterleitung, Abbruch mitten im Laden (keine
  Teil-Datei bleibt), Ziel = Datei/fehlt/Server.
- **Frontend:** `DragStore` (enter/drop mit und ohne Bild, kein Ziel, Dialog offen, Fehler), Texte in allen Sprachen,
  Task-Titel.
- **Nur im echten Fenster:** der Drag aus Chrome, Safari, Firefox (Abnahme Marc – Browser lassen sich hier nicht
  fernsteuern).

## Fortschritt

- [x] Rust: `web_image/`, `drag_board`, Command, Job + Tests (37 Tests)
- [x] Frontend: Fassade, DragStore, Texte, Task-Liste + Specs
- [x] `pnpm check` grün bis auf `notices:check` (pnpm-Store auf Marcs Mac, nicht der Code); Doku
- [x] Echter Ladeweg: `cargo test real_dragged_image -- --ignored` und `node scripts/image-drop-app-check.mjs` mit
      Marcs Drag (Chrome, NZZ): Hinweis, Job über das echte Netz, aufgefrischte Liste
- [x] Abnahme im echten Fenster: Marc, 25.12.2026 – „funktioniert auf macOS“

**Beim Bauen dazugekommen:** `Accept` nennt WebP/AVIF nicht – ein Bilddienst, der für Browser umwandelt (NZZ:
`auto=webp`), liefert dann das Originalformat (JPEG statt WebP); `image/*` nimmt sie weiterhin.

## Review (frischer Reviewer, 25.12.2026) – eingearbeitet

| # | Befund | Lösung |
|---|---|---|
| 1 | Der Drop umging die MCP-Sperre: ein Client navigiert das Panel, der Nutzer lässt los, das Bild landet im Ordner des Clients – ohne Dialog, der es zeigt. | `DragStore.dropImage` prüft `McpGuardService.locked()` zum Zeitpunkt des Loslassens: Meldung, kein Job (wie 079). |
| 2 | Keine Grenze für die ganze Ladezeit: ein Server, der alle 29 s ein Byte schickt, hält den Task ewig. | `Limits.total` = 15 min. |
| 3 | `<img` in einem Attributwert (`alt`, `title` – oft von Dritten) wurde als Tag gelesen und konnte die Adresse bestimmen. | Jedes Tag wird einmal bis hinter sein `>` gelesen (`scan_tag`); Text in Attributen ist kein Markup. |
| 4 | Quadratischer Scan bei Tags ohne `>` – gemessen: 53 s für 256 KiB. | derselbe Umbau; jetzt < 10 ms. |
| 5 | Abbruch/Zeitgrenzen wirkten nicht bei hängender Namensauflösung (`drop(runtime)` wartet auf `getaddrinfo`). | `Runtime::shutdown_background()`. |
| 6 | Relative `src` wurde gegen den Link des Drags aufgelöst – der ist das `<a>` um das Bild, also ggf. ein fremder Host. | Nur absolute Adressen und `//host/…`; sonst gilt der Link selbst. |
| 7 | Eine Teil-Datei, die der Job nicht angelegt hat, wurde nach Fehler/Abbruch gelöscht; zwei laufende Apps hätten denselben Namen. | `PartFile`-Wächter (löscht nur Eigenes, auch bei Panik), Name mit Prozess-Id. |
| – | Namen: unsichtbare Zeichen und Richtungswechsel (U+202E …) blieben im Dateinamen; 120 Zeichen konnten 480 Bytes sein. | herausgefiltert; Stamm ≤ 200 Bytes. |
| – | Der Cursor sprang nach dem Laden auf die neue Datei, auch wenn der Nutzer inzwischen weitergearbeitet hatte. | nur noch, wenn der Cursor seit dem Drop nicht bewegt wurde. |

**Bewusst nicht geändert:**

- **Adressen im eigenen Netz – von Marc entschieden (25.12.2026): nicht sperren**, NAS, Intranet und `localhost`
  funktionieren weiter. `http://192.168.1.1/…`, `localhost` und Weiterleitungen dorthin werden nicht gesperrt.
  Eine präparierte Seite könnte über die Daten ihres Drags einen `GET` ohne Cookie an ein Gerät im lokalen Netz
  auslösen (die Antwort bleibt nur, wenn sie ein Bild ist). Sperren hieße: keine Bilder mehr von NAS, Intranet oder
  lokalem Entwicklungsserver ziehen – und es bräuchte eine Prüfung der aufgelösten Adresse, nicht nur des Namens.
- **SVG** wird gespeichert (mit Herkunftsmarke). Ein Server kann dieser App ein SVG mit Skript liefern, während der
  Browser ein PNG zeigte; ein Doppelklick öffnet es im Browser.
- `start_job` nimmt die Adresse vom Frontend entgegen (wie beim URL-Download) – Rust erzwingt nicht, dass sie aus der
  Zieh-Ablage stammt.

**Offen:** Safari und Firefox nicht gemessen; Windows und Linux (kein Zugriff auf die Zieh-Daten nach dem Drop);
Rückfallweg „Bilddaten aus der Zieh-Ablage“ für Bilder hinter Login/Hotlink-Schutz.
