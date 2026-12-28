# 090 – Interner Editor (editlicious): Design und Plan

> **Status:** von Marc freigegeben und umgesetzt am 28.12.2026. Offen: Abnahme im echten Fenster (Marc), Windows, Linux;
> Stand und Abweichungen unter [Fortschritt](#fortschritt).
> **Branch:** `feat/interner-editor` von `main` · **Grundlage:** Marcs Auftrag vom 28.12.2026, Designs 010 (Ansicht),
> 084 (Zweitfenster), 089 (Server-Version); editlicious 025/026/034 (Web-Component), 033 (Speichern).
> Hebt die Entscheidung zu 023 („eingebauter Editor verworfen“, 20.10.2026) auf. `F4` bleibt am Desktop das Tool `edit`.

## Auftrag (Marc)

> baue bitte einen internen Editor auf Basis von editlicious ein. ctrl-F4 zum öffnen. extra fenster ? soll im Browser
> (unraid) als auch lokal gehen. mache Plan.

## Kurzfassung der Entscheidungen

| # | Entscheidung |
|---|---|
| E1 | Eingebaut wird die **Web-Component `editlicious-editor`** (npm). Die Engine läuft als WebAssembly im Fenster – am Desktop und im Browser derselbe Code. |
| E2 | **Extra Fenster: ja.** Desktop: ein Fenster je Datei (höchstens 8), dieselbe Datei holt ihr Fenster nach vorn. Browser: ein neuer Browser-Tab. |
| E3 | Aktion `OPEN_INTERNAL_EDITOR`. Windows/Linux `Strg+F4`; macOS `⌘F4` und `Ctrl+F4`; im Browser `F4`. |
| E4 | Lesen und Schreiben macht **Rust** (`editor_file/`): Kodierung, BOM, Zeilenenden, Rechte, atomar. Die Component sieht nur Text. |
| E5 | Ein Desktop-Editorfenster nennt **nie einen Pfad**: Rust merkt sich Fenster → Datei. Fenster-Schranke wie 084. |
| E6 | Wurde die Datei inzwischen von jemand anderem geändert, wird **nie still überschrieben**. |
| E7 | Schließen oder Beenden mit ungespeichertem Text fragt nach: Speichern / Verwerfen / Weiter bearbeiten. |
| E8 | Farben kommen aus dem Farbschema der App, Syntaxfarben aus editlicious, bei zu wenig Kontrast korrigiert. |
| E9 | Grenze **32 MiB** je Datei. Größere: Hinweis mit Weg zu F3 und zum externen Tool. |
| E10 | Vorher braucht **editlicious** eine kleine Änderung und eine neue npm-Version (Etappe 0). |

## 1. Bestand

| Baustein | Befund |
|---|---|
| npm `editlicious-editor` | veröffentlicht ist **1.3.0**, das Repo steht auf 1.4.1. MIT, ohne Laufzeit-Abhängigkeiten, ~0,5 MB JS + 2,6 MB WASM |
| Kopieren/Einfügen der Component | `embed/browser-clipboard.ts` braucht `navigator.clipboard`. Das gibt es nur über HTTPS oder auf `localhost`. **Auf Unraid über `http://tower:…` täten `Strg+C/X/V` laut Code nichts** → Etappe 0 |
| Zweitfenster (084) | Muster für Fensterbau, Schranke (`window_gate.rs`), Nachfrage beim Beenden (`hold_back_quit`), „Menü wirkt nicht aufs Hauptfenster“ (`menu_event_passes`) – alles auf genau ein Fenster zugeschnitten → verallgemeinern |
| `preview/encoding.rs` | erkennt und dekodiert UTF-8/16, Windows-1252, Latin-1. **Kodieren fehlt** |
| `fs_atomic::write_atomic` | ersetzt die Datei ohne Rechte, Eigentümer, xattrs → für Nutzerdateien ungeeignet |
| editlicious `document/save.rs`, `meta.rs` | genau das Fehlende: Rechte, Eigentümer, xattrs, ACL, Hardlinks, Symlinks. Schreibt direkt über `fs::*`, umginge also `access.rs` → portieren, nicht einbinden |
| CSP (Tauri und `guard::csp`) | WASM ist gesperrt; am Desktop fehlt außerdem `connect-src 'self'` |
| Server | `web::mime_of` kennt `.wasm` nicht, das Dockerfile packt es nicht als `.gz`; `MAX_BODY` = 64 MiB; Anmeldung per HTTP Basic gilt auch im neuen Tab |
| Tasten | `Strg+F4` ist in allen drei Keymaps frei. **macOS belegt `Ctrl+F4` selbst** („Fokus auf nächstes Fenster“, auf Marcs Mac aktiv). Chrome, Edge und Firefox schließen damit unter Windows/Linux den Tab; eine Seite kann das nicht verhindern. `F4` ist im Browser frei, weil das externe Tool dort nicht existiert |

## 2. Ansätze

| | Vorteil | Nachteil |
|---|---|---|
| **A Web-Component mit WASM (Empfehlung)** | ein Code für beide Welten; Tippen ohne Netzweg; fertige Oberfläche (Suchen/Ersetzen, Mehrfach-Cursor, Syntax) | CSP erlaubt WebAssembly (`'wasm-unsafe-eval'`, kein `eval`); ganze Datei im Speicher |
| B Engine `ed-core` in Rust, nur der Ausschnitt geht ans Fenster | Dateien bis 4 GB | im Browser jede Taste ein Netzweg, Zustand auf dem Server, die Oberfläche müsste aus editlicious herausgelöst werden |
| C installiertes editlicious als Tool starten | geht heute schon über `tools.json` | nicht im Browser |

## 3. Entscheidungen im Einzelnen

### E2 Fenster

- **Desktop:** `WebviewWindow` mit Label `editor-<n>`, 1000 × 720, ohne `parent` (darf hinter das Hauptfenster), in der
  Taskleiste sichtbar. Letzte Größe wird wie beim Farb-Studio gemerkt, weitere Fenster versetzt.
- **Browser:** `window.open('/#editor=<pfad>')` direkt im Tastendruck, sonst greift der Popup-Blocker. Der Teil nach `#`
  geht nicht an den Server und steht in keinem Log. Neu laden behält die Datei.
- **Warum kein Dialog wie F3:** Er sperrt den Dateimanager, solange man schreibt. **Warum keine Tabs im Editorfenster:**
  Das ist eine zweite Tab-Verwaltung; Fenster und Browser-Tabs verwaltet schon das System. Später nachrüstbar.
- `windowKind()` kennt zusätzlich `editor`; das Fenster ist ein Lazy-Chunk mit nur einer Fassade (`EditorApi`).

```
┌ ● config.yml — Files and Folders ──────────────────────────────┐
│ /mnt/user/appdata/…/config.yml                    [ Speichern ] │
│ ⚠ Die Datei wurde außerhalb geändert.  [Neu laden] [Behalten]   │  nur bei Bedarf
├─────────────────────────────────────────────────────────────────┤
│  1  services:                                                   │
│  2    app:                                                      │
├─────────────────────────────────────────────────────────────────┤
│ Z 2, Sp 7 · YAML · UTF-8 ▾ · LF ▾ · Umbruch                     │
└─────────────────────────────────────────────────────────────────┘
```

Tasten: `Mod+S` speichern, `Mod+W` schließen (im Browser nur der Knopf des Tabs), alles Übrige gehört dem Editor. `Esc`
schließt das Fenster **nicht**.

### E3 Welche Datei?

Der Eintrag unter dem Cursor. Kein Editor für Ordner, Archiv-Einträge und Serverdateien (`remote://`): Aktion
ausgegraut. Binärdateien: Hinweis statt Text. Menüs *File* und Kontextmenü, Palette; Desktop-`F4` bleibt unverändert.
`Shift+F4` (Datei anlegen) bleibt unverändert.

### E4 Lesen und Schreiben

- Lesen: BOM → UTF-16-Heuristik → UTF-8 → Windows-1252. Ließen sich Bytes nicht dekodieren, öffnet die Datei
  **schreibgeschützt**, bis man eine passende Kodierung wählt; sonst zerstörte das Speichern Inhalte.
- Zeilenenden: Die Component behält sie. Das Umstellen LF/CRLF ändert den ganzen Text als ein Rückgängig-Schritt.
- Schreiben: Temp-Datei daneben (`create_new`, zufälliger Name) → `fsync` → Rechte, Eigentümer, xattrs, ACL übernehmen →
  Stand prüfen (E6) → `access::replace`. Symlink bleibt Symlink. Hardlinks und nicht übernehmbare Eigentümer: Inhalt in
  die bestehende Datei schreiben; bricht das ab, bleibt die vollständige Temp-Datei liegen und die Meldung nennt sie.
- Zeichen, die die Kodierung nicht kennt (`€` in Latin-1): Fehler mit Zeile/Spalte und Angebot „als UTF-8 speichern“.

### E5 Schranke

`window_gate` erlaubt `editor-<n>` nur `EDITOR_COMMANDS`. `editor_load` und `editor_save` haben am Desktop keinen
Pfad-Parameter, Rust nimmt die Datei des rufenden Fensters. Auf dem Server nennt die Seite den Pfad; dort prüfen
`access::check` (Lesen) und `check_edit`/`check_put` (Schreiben) wie bei jedem Command. Nicht über MCP.

### E6 Fremde Änderungen

`stamp` = Größe, Änderungszeit (ns), Datei-Identität vom Laden. Geprüft beim Speichern unmittelbar vor dem Ersetzen und
wenn das Fenster den Fokus bekommt. Ohne eigene Änderungen genügt „Neu laden“; mit eigenen fragt das Speichern
„Überschreiben / Neu laden / Abbrechen“. Das schließt auch zwei Browser an derselben Datei ein.

### E8 Farben und Sprache

Das Fenster liest `load_settings` und `load_themes` selbst (gibt es auf beiden Seiten) und rechnet mit der vorhandenen
Theme-Logik. Ändert sich etwas, meldet das Rust den Editorfenstern; im Browser ein `BroadcastChannel`. `--ed-*` und
`--color-*` kommen aus unseren Tokens, `--syn-*` aus dem hellen bzw. dunklen Schema von editlicious und laufen durch
`fixContrast` – sonst wäre Syntax auf Norton-Blau nicht lesbar.

## 4. Verträge

```rust
editor_open(path: String, title: String) -> ()              // nur Hauptfenster, nur Desktop
editor_load(path?: String, encoding: Option<String>) -> EditorFile
editor_save(path?: String, req: SaveRequest) -> Stamp
editor_check(path?: String) -> Option<Stamp>                // None = Datei fehlt
editor_state(dirty: bool)   editor_close()   editor_subscribe(on_event)   // nur Desktop

struct EditorFile { path, name, text, encoding, bom: bool, lossy: bool, read_only: bool, stamp: Stamp }
struct SaveRequest { text, encoding, bom: bool, expected: Stamp, overwrite: bool }
struct Stamp { size: u64, modified_ns: String, id: Option<String> }
enum EditorEvent { CloseRequested { quit: bool }, LookChanged }
```

`path?` gibt es nur auf dem Server. Neue Fehlercodes: `file_too_large`, `not_text`, `changed_on_disk`,
`unmappable_char` – in `error.rs`, `fs.models.ts`, `describeFsError()` und allen sechs Sprachen.

## 5. Etappen

Jede Etappe endet mit grünem `pnpm check` und einem Commit; Tests zuerst.

- [x] **0 – editlicious** (eigener Branch dort): `BrowserClipboard` ohne `navigator.clipboard`. Einfügen: `Mod+V` nicht
  abfangen, das `paste`-Ereignis bringt den Text. Kopieren: verstecktes Textfeld + `execCommand('copy')`. E2E über einen
  Nicht-`localhost`-Namen ohne HTTPS in Chrome, Firefox, WebKit. Danach neue npm-Version – **veröffentlicht Marc**.
  Bis dahin lokal `pnpm add file:…/dist/element/editlicious-editor`, vor dem Commit zurück auf npm: CI und Docker sehen
  den Nachbarordner nicht.
- [x] **1 – Durchstich**, bevor etwas darauf aufbaut: Component im echten Tauri-Fenster und im Server-Browser. Assets nach
  `/editlicious-editor/` (`angular.json`), Laden per `import()`, CSP `'wasm-unsafe-eval'` und `connect-src 'self'`,
  `.wasm` in `mime_of` und Dockerfile. Zu messen: Startet der Worker unter `tauri://` in WKWebView? Kommen `⌘S`, `⌘F`,
  `⌘C/V/Z` trotz nativem Menü an? Zeit bis zum ersten Zeichen bei 1 KB und 32 MiB.
- [x] **2 – Rust-Kern** `src-tauri/src/editor_file/` (rein, ohne Tauri): `load.rs`, `encode.rs`, `save.rs`, `meta.rs`,
  `stamp.rs`. Tests: jede Kodierung hin und zurück bytegleich, BOM, gemischte Zeilenenden, Symlink, Hardlink, Rechte
  0600/0755, xattrs, Datei ohne Schreibrecht, Ordner ohne Schreibrecht, Abbruch mitten im Schreiben, Änderung zwischen
  Laden und Speichern, leere Datei, 32 MiB ± 1.
- [x] **3 – Desktop-Fenster**: `commands/editor.rs`, Hub je Fenster, `window_gate` mit `EDITOR_COMMANDS`, Beenden fragt alle
  ungespeicherten Fenster nacheinander, Menü-Regel aus 084 E21 für jedes Zweitfenster, Fensterlage.
- [x] **4 – Editor-Oberfläche** `core/editor/`, `features/editor/`: Fassade, Store, Kopf, Statuszeile, Banner, Nachfrage,
  Farben; Aktion, drei Keymaps, `WEB_KEYS`, Menüs, sechs Sprachen, `FakeEditorApi`.
- [x] **5 – Server und Browser**: Commands in `api.rs` mit Pfadprüfungen, `WebEditorApi`, `#editor=`, `beforeunload`,
  Erweiterung von `server:e2e` (öffnen, ändern, speichern, gesperrter Ordner → `path_excluded`, zwei Tabs an einer Datei,
  Eigentümer bleibt) und `docker/smoke-test.sh`.
- [x] **6 – Abschluss**: `docs/features.md` (sechs Sprachen), `architecture.md` (Abhängigkeit, CSP), `server.md`, README +
  Screenshot, `pnpm notices`, `CLAUDE.md`, frisches Review. Abnahme im echten Fenster: Marc.

## 6. Risiken

| Risiko | Umgang |
|---|---|
| Module-Worker oder WASM streikt in WKWebView, WebView2 oder WebKitGTK | Etappe 1 zuerst; Rückfall der Component auf den Haupt-Thread (dann kleinere Größengrenze) |
| `'wasm-unsafe-eval'` gilt für die ganze App, nicht nur das Editorfenster | erlaubt nur das Übersetzen von WebAssembly aus eigenen Dateien, kein `eval`; in `architecture.md` begründen |
| Speichern beschädigt eine Datei | Etappe 2 vollständig getestet, bevor es eine Oberfläche gibt |
| Verbindung zum Server bricht beim Speichern ab | Text bleibt im Tab und gilt als ungespeichert; der alte Inhalt bleibt, weil erst nach vollständigem Empfang ersetzt wird |

## 7. Nicht in der ersten Version

Dateien in Archiven und auf FTP/SFTP-Servern, „Speichern unter“, mehrere Dateien in einem Fenster, Wiederherstellung nach
Absturz, Mitlesen wachsender Logs, Dateien über 32 MiB. Zum Mitlesen und für große Dateien bleibt die editlicious-App als
externes Tool.

## Fortschritt

Alle Etappen umgesetzt am 28.12.2026, zuerst mit `editlicious-editor` 1.3.0. Damit kopierten `Strg+C` und `Strg+X` ohne
HTTPS (Unraid über `http://tower:8090`) nichts, und `Strg+X` entfernte den Text trotzdem.

**Seit 1.5.0** (Etappe 0) gehen Kopieren, Ausschneiden und Einfügen auch dort; `pnpm server:e2e` prüft es unter einem
Namen, der nicht `localhost` ist, in Chrome und Firefox. Zwischen `Strg+C` und `Strg+V` braucht die Engine bis zu 10 ms –
wer schneller drückt (nur ein Skript), fügt das Vorige ein. Außerdem neu: Die Component spricht alle sechs Sprachen der
App, und wenn ihre Engine nicht startet, sagt sie es sofort (`ed-error`) statt nach 60 Sekunden.

### Abweichungen vom Plan

- **`Stamp` ohne Datei-Id** (E6): Unraids User-Shares (FUSE) behalten die Inode-Nummer nicht. Größe und Änderungszeit in
  Nanosekunden reichen.
- **`editor_open` ohne Titel**: Rust baut ihn selbst. `editor_state(dirty, asking)` nennt auch, ob die Frage schon zu
  sehen ist; sonst fragte ein zweites Beenden erneut oder ginge durch.
- **Zwei Fehlercodes mehr**: `save_interrupted` (Schreiben in die Datei selbst brach ab, der vollständige Text liegt
  daneben) und `too_many_editors` (mehr als 8 Fenster).
- **Statuszeile ohne Sprachname**; die Kodierung ist ein Menü mit zwei Gruppen: „Neu lesen als“ und „Speichern als“. Ein
  Auswahlfeld las schon beim Blättern mit den Pfeiltasten neu.
- **Fenster werden nacheinander gebaut**: zwei gleichzeitig geöffnete lagen genau übereinander, das verdeckte
  brauchte in einzelnen Läufen 5 bis über 15 Sekunden (WebKit bremst unsichtbare Seiten).
- **Grenze beim Speichern im Browser**: Die Anfrage darf 64 MiB groß sein; ein Text nahe 32 MB mit sehr vielen
  Sonderzeichen kann daran scheitern. Der Text bleibt dann im Tab.

### Unterwegs gefunden

- Die Hülle setzte `display: block` auf die Component: der Text wurde **nicht gezeichnet**, und beide Prüfläufe waren
  grün, weil sie nur `getValue()` lasen. Jetzt prüfen sie, was in der Mitte der Fläche liegt. (Die README von editlicious
  nennt `display: block` – dort falsch.)
- Nach dem Laden war kein Cursor im Text: `focus()` lief, solange die Fläche noch `inert` war.
- Auf dem Server galten Dateien fremder Besitzer als schreibgeschützt: `access()` fragt nach dem realen Nutzer.
- `errorText()` verschluckte kurze Meldungen aus Rust.

### Review (zwei frische Prüfer: Oberfläche, Rust und Server)

Alle Befunde sind behoben, jeder zuerst mit einem Test, der scheiterte.

| Befund | Jetzt |
|---|---|
| **Server:** Ein fremder Container tauscht die temporäre Datei gegen einen Link; eine gesperrte Datei bekam die Rechte 666 | nur noch über das offene Handle, `still_ours` vor dem Umbenennen; Angriff gegen das Image nachgespielt |
| Speichern bricht unter Windows zwischen „alte weg“ und „neue da“ ab: der einzige Text wurde gelöscht | die temporäre Datei bleibt, die Meldung nennt sie |
| Ordner nimmt keine neue Datei: erst gekürzt, dann geschrieben | alter Inhalt kommt zurück, sonst `save_incomplete` |
| Geerbte Zugriffslisten öffneten private Dateien | werden vor dem Schreiben entfernt |
| Link in einem Share mit exklusivem Zugriff ließ sich nicht speichern; CIFS/FAT verweigern `chmod` | `access::resolve`; dann in die Datei selbst |
| Editorfenster schob kaputte `settings.json`/`themes.json` beiseite | liest nur (`look`) |
| Ein hängendes Fenster hob das Beenden auf | gewartet wird auf genau ein Fenster |
| Speichern mit offener Suchleiste schickte die nächsten Buchstaben in den Text | der Fokus bleibt, wo er war |
| Taste und `Mod+S` im selben Moment: die Taste fehlte in der Datei | `settle()` vor Speichern und Schließen |
| „Meinen Text behalten“ und gelöschte Dateien galten als gespeichert | gelten als ungespeichert |
| Neu lesen während des Speicherns, Fokus nach Antworten, Zeilenenden nach Rückgängig, Text nach gescheitertem Neu-Lesen | behoben, im Browser geprüft |

### Gemessen

| Was | Wert |
|---|---|
| Component bereit im Tauri-Fenster (WKWebView) | 0,33 s |
| 32 MB Text hinein / heraus | 111 ms / 23 ms |
| Taste bis Text sichtbar (Debug-Build, kleine Datei) | 0,7–0,9 s |
| Start der Engine in WebKit ohne HTTPS | etwa 4 s |

### Nicht geprüft

- echte Tasten im Editorfenster trotz nativem Menü (`⌘S`, `⌘F`, `⌘C/V/Z`) – die Prüfung schickt Ereignisse in die Seite
- 32 MB über die Tauri-Brücke, Windows, Linux im Fenster, WebKit gegen den Server

### Abnahme (Marc)

1. Datei wählen, `⌘F4`: Fenster öffnet sich, Text und Farben stimmen, sofort tippen.
2. `⌘S`, `⌘Z`, `⌘F`, `⌘C`/`⌘V`, `⌘W`; mit ungespeichertem Text schließen und die App beenden.
3. Datei in einem anderen Programm ändern, zurück ins Fenster: Hinweis; Speichern fragt.
4. Unraid: `F4` auf eine Datei in `appdata`, ändern, speichern; Besitzer und Rechte in der Eigenschaftenansicht vergleichen.
