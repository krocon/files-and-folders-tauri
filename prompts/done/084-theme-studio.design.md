# Design 084–087: Live-Farbeditor („Theme-Studio“) – Zweitfenster, Zeiger, Farbeditor, Pipette

> **Status:** Entwurf von Claude (24.12.2026) – **Freigabe = Marcs Start-Kommando** (s. [Plan](084-theme-studio.plan.md)).
> Danach gilt dieses Dokument als freigegeben; der Haltepunkt 🛑 nach Phase 1 entfällt für 084–087.
> Gegengelesen von einem frischen Agenten (24.12.2026): drei Lücken (E8 neu gefasst, E21, E22 neu) und sechs falsche
> Annahmen über den Bestand sind eingearbeitet.
> **Aufträge:** [084](084-theme-studio-fenster.md) · [085](085-theme-studio-zeiger.md) ·
> [086](086-theme-studio-farbeditor.md) · [087](087-theme-studio-pipette-abschluss.md) · **Branch:** `feat/theme-studio`
> (ein Branch für alle vier Teile) · **Grundlage:** Marcs Auftrag vom 24.12.2026 (unten wörtlich), Designs 013, 019, 070.
> Namen: in der Oberfläche **„Live-Farbeditor“** / “Live colour editor”, im Code **`theme-studio`**. In diesem Dokument:
> **Studio** = das Zweitfenster, **Host** = die Gegenstelle im Hauptfenster, **Zeiger** = Fläche anklicken → Farbe des
> Schemas, **Pipette** = einen Farbwert aufnehmen, **Entwurf** = die ungespeicherte Kopie des Schemas.

## Auftrag (Marc, 24.12.2026)

> Ich möchte einen weiteren Color-Scheme Editor haben, der so funktioniert, dass man die Anwendung normal sieht und ein
> mini-Editor in einem Extra-Fenster ist. Dort soll man eine Pipette (oder Zeiger) starten können, mit der man auf
> Bereiche der Anwendung klicken kann. Ist der Zeiger in der Nähe eines Hintergrundes oder Textes, so werden die Werte
> als „klickbar“ angezeigt. Klickt man dort drauf, so soll man die Möglichkeit haben, den entsprechenden Farbwert zu
> ändern: mit Texteingabe, Slider, Pipette, Auswahl der bereits genutzten Werte usw.
> Die Farbwertänderung wird während des Änderns direkt im Hauptfenster synchronisiert.
> Das aktuelle Farbschema wird als Kopie angelegt, d. h. dass man die Pre-Builts nicht verändern kann, sondern nur eine
> Kopie erzeugen kann (unter anderem Namen). Es muss eine gut aussehende UI sein mit einer guten Usability.

**Wozu:** Der Dialog „Colour schemes…“ (013) ist eine Liste von 136 Farben hinter einem modalen Fenster – man muss
wissen, wie eine Farbe heißt, und sieht die App beim Ändern kaum. Der Live-Farbeditor dreht das um: **zeigen statt
suchen** (auf die Fläche klicken), die App bleibt sichtbar und bedienbar, jede Änderung ist sofort zu sehen.

## Kurzfassung der Entscheidungen

| | Entscheidung |
|---|---|
| E1 | Das Extra-Fenster ist ein **echtes Fenster des Betriebssystems** (Tauri `WebviewWindow`, Label `theme-studio`, ~380 × 680, Kind des Hauptfensters: liegt darüber, lässt sich daneben oder auf den zweiten Bildschirm schieben). Rust erzeugt es; es lädt dieselbe `index.html`, startet aber eine eigene kleine Wurzel-Komponente. |
| E2 | **Fenster-Schranke:** eine zentrale Positivliste im `invoke_handler` – das Hauptfenster darf alles wie bisher, `theme-studio` nur die `theme_studio_*`-Commands, jedes andere Fenster nichts. Das Zweitfenster bekommt **kein** Capability. |
| E3 | **Relay über Rust** mit `Channel`s und typisierten, geprüften Nachrichten (`theme_studio/`): keine Tauri-Events aus dem Frontend, kein `BroadcastChannel`. |
| E4 | **Der Entwurf lebt im Studio** (Werte, Verlauf, Auswahl). Der Host im Hauptfenster wendet ihn nur an (`ThemeService.preview`), führt den Zeiger aus und speichert über den `ThemeService` – das Studio schreibt nie selbst. Über das Relay gehen nur die Tokens des Katalogs; was ein Schema darüber hinaus trägt, behält der Host und legt es beim Speichern wieder dazu. |
| E5 | **Kopie-Regel:** Das Studio arbeitet immer auf einem Entwurf; gespeichert wird erst auf Knopfdruck. Eingebautes Schema → nur **„Als Kopie speichern“** (Name vorbelegt `Norton (2)`, änderbar). Eigenes Schema → **„Speichern“** überschreibt es, „Als Kopie“ legt ein weiteres an. |
| E6 | Solange das Studio offen ist, sind der alte Editor und der Picker gesperrt; ein Schemawechsel (Menü, `NEXT_THEME`, System hell/dunkel) geht nur **ohne** ungespeicherte Änderungen – dann lädt das Studio das neue Schema. |
| E7 | Schließen oder Beenden mit ungespeichertem Entwurf fragt **im Studio** nach (Speichern / Verwerfen / Weiter bearbeiten). Nie stiller Verlust, nie gefangen: ein zweiter Schließversuch geht immer durch. |
| E8 | Die Oberfläche des Studios ist **neutral**: die Farben des eingebauten `light` bzw. `dark`, gewählt nach dem **Schalter „dunkel“ des Entwurfs** – nicht nach seinen Farben. Sie bleibt also lesbar, wenn der Entwurf es nicht ist, und kippt nie mitten im Ziehen. (`prefers-color-scheme` taugt dafür nicht: unter macOS/Linux gilt das Erscheinungsbild für die ganze App und folgt der Kopffarbe des Hauptfensters.) |
| E9 | **Zeiger** = Overlay im Hauptfenster + **Sonde mit Markerfarben**: für einen Moment bekommt jedes Farb-Token eine eindeutige Markerfarbe; die berechnete Farbe der Fläche verrät ihr Token. Gemessen am 24.12.2026: trifft alle geprüften Flächen, ~3 ms je Abfrage. Beim Überfahren zeigt ein Kärtchen die Farben dieser Stelle (Text, Hintergrund, Linie) als anklickbare Zeilen; ein Klick hält es fest und öffnet die nächstliegende Farbe im Studio. Der Zeiger bleibt an, bis Esc. |
| E10 | Flüchtige Flächen: **„Zeiger in 3 s“** (erst Menü/Dialog öffnen, dann friert der Zeiger ein) und **Alt/⌥ gedrückt** = Zustand unter der Maus (Hover, Tooltip) statt Ruhezustand. |
| E11 | Was die Sonde nicht sehen kann (Terminal, Diagramm der Speicherbelegung: Farben aus JavaScript; Scrollbars), wird über **`data-theme-tokens`** am Element bzw. eine Scrollbar-Regel gemeldet. Alles Übrige erreicht die **Farbliste mit Suche** im Studio. |
| E12 | Fokus zwischen den Fenstern (macOS): Zeiger-Start gibt dem Hauptfenster den Fokus; das Studio nimmt den ersten Klick an (`accept_first_mouse`); verlässt die Maus bei aktivem Zeiger das Studio, bekommt das Hauptfenster den Fokus. |
| E13 | **Farbeditor:** Fläche Sättigung/Helligkeit, Regler Farbton und Deckkraft, Felder HEX / RGB / HSL (mit Reglern), alt/neu-Vergleich, Palette der **im Schema benutzten Farben**, Anzeige von Verknüpfungen (`var(--…)`: „folgt …“, „Quelle bearbeiten“, „Lösen“), Kontrast gegen die Partnerfarben (WCAG, `CONTRAST_PAIRS`). Ausgabe immer `#rrggbb` bzw. `rgb(r g b / a)`. |
| E14 | **Rückgängig/Wiederholen** über die ganze Sitzung (ein Ziehen = ein Schritt), „Diese Farbe zurücksetzen“, „Alles zurücksetzen“, Filter „Geändert“. |
| E15 | **Pipette für Farbwerte:** aus dem Hauptfenster (über das DOM, alle Systeme, exakte Werte) und vom ganzen Bildschirm, wo das System es anbietet: macOS `NSColorSampler`, Windows `EyeDropper` der WebView (falls vorhanden); Linux nur aus dem Fenster. |
| E16 | Einstieg: Aktion `OPEN_THEME_STUDIO` („Edit colours live…“, Menü *View ▸ Colour scheme* und *Configuration*, Palette, Link im Picker), ohne Kürzel; `THEME_STUDIO_PICK` („Colour pointer“, `Mod+Shift+E`) öffnet bei Bedarf das Studio und schaltet den Zeiger. |
| E17 | Studio-Fenster, Host und Zeiger sind **Lazy-Chunks** (`import()`): das Hauptbündel liegt bei 4,17 MB von 4,5 MB (Warnschwelle). |
| E18 | Prüfen ohne Tauri: **Zwei-Seiten-E2E** in Chrome (Playwright, `mock-backend.js` mit Mock-Relay) + Bilder beider Fenster; das echte Zwei-Fenster-Verhalten (Fokus, Lage) ist Abnahme im echten Fenster. |
| E19 | Das Studio bearbeitet **nur Farben**. Schrift, Schriftgröße und Schatten bleiben im Dialog „Colour schemes…“; unbekannte Tokens eines Schemas bleiben unverändert erhalten. |
| E20 | Lage und Größe des Studio-Fensters werden gemerkt (Sitzungsdatei, von Rust geführt wie die des Hauptfensters; eigene Mindestgröße 340 × 520). |
| E21 | **Hat das Studio den Fokus, wirken Menü und Kürzel nicht auf das Hauptfenster** – wie bei einem offenen Dialog: Rust verwirft Menü-Ereignisse an der Quelle, das native Menü zeigt die Aktionen ausgegraut, die System-Einträge (Beenden, Bearbeiten, Fenster) bleiben. Das Studio hat seine eigenen Tasten (`Mod+Z`, `Mod+S`, `Mod+F`, `Mod+W`, Esc, Kürzel des Zeigers). |
| E22 | **Speichern kann scheitern und sagt es:** neuer Weg `ThemeService.saveThemeChecked` (lehnt ab und nimmt die Änderung im Speicher zurück, wenn das Schreiben fehlschlägt oder schon 50 eigene Schemata existieren). Der alte `saveTheme` bleibt für Dialog und Importe, wie er ist. |

## 1. Bestand

| Baustein | Wofür | passt / fehlt / erweitern |
|---|---|---|
| `ThemeService` (`core/theme/theme.service.ts`): `preview` (Signal `ThemeDraft \| null`), `applied`, `apply()` setzt geprüfte Tokens inline auf `<html>`, `saveTheme(draft, id?, select)`, `find`, `themes` | Vorschau im Hauptfenster, Speichern | Vorschau **passt**. Neu: Signal `lock` (Grund als Funktion) – `select`, `next`, `followSystem`, `deleteTheme`, `importFile` kehren mit Meldung zurück (E6). **`saveTheme` kann nicht scheitern**: `save()` fängt den Schreibfehler und meldet ihn nur im Hauptfenster, Liste und Auswahl sind dann schon geändert; Rust `themes::bound` verwirft zudem alles über 50 Schemata ohne Fehler → neuer Weg `saveThemeChecked` (E22) |
| `set_window_chrome` → `window.set_theme(…)`: unter macOS/Linux gilt das für die **ganze App** (Tauri-Doku); `applyWindowChrome` schickt es bei jedem angewandten Schema, auch für Vorschauen, mit „dunkel“ aus `--color-header-bg` | hell/dunkel des Studios | `prefers-color-scheme` im Studio folgt damit dem Entwurf → nicht verwenden (E8) |
| Natives Menü (macOS): gilt für die ganze App; `forward_menu_event` schickt jede Auswahl an **einen** Kanal (den des Hauptfensters); `MenuService.onNativeEvent` verwirft sie nur, wenn im Hauptfenster ein Dialog offen ist oder dessen `KeyboardDispatcher` die Taste gerade gesehen hat; `toNativeSpec(…, blocked)` graut bei offenem Dialog alle Aktionen aus und lässt die System-Einträge | Kürzel bei Fokus im Studio | **Lücke**: mit Fokus im Studio liefen `⌘R`, `⌘F`, `⌘V`, F-Tasten im Hauptfenster → E21 nutzt `blocked` |
| `theme-logic.ts`: `completeTokens`, `resolveColor`, `resolveValue`, `tokenValueOk`, `applicableToken`, `uniqueName`, `checkContrast`, `pairRatio`, `CONTRAST_PAIRS`, `diffTokens` | Entwurf, Kopiername, Kontrast, Verknüpfungen | **passt**, wird von beiden Fenstern benutzt (reine Logik) |
| `tokens.ts`: 136 Farb-Tokens in 11 Gruppen, Labels in sechs Sprachen (`themeLabel`) | Farbliste, Kärtchen des Zeigers | **passt** |
| `color.ts`: `parseColor` (Hex, `rgb()`, Namen), `toHex`, `blend`, `luminance`, `contrastRatio`, `pickedColor` | Farbwerte | **erweitern** um HSV/HSL und Formate → `shared/color-math.ts` (kein Umbau von `color.ts`) |
| Dialog „Colour schemes…“ (`features/themes/theme-dialog.ts`), Picker (070) | bestehende Editoren | **bleiben**; nutzen beide `preview` → während einer Studio-Sitzung gesperrt (E6) |
| Rust `themes.rs`: `token_name_ok`, `token_ok`, Grenzen `MAX_TOKENS` 300, `MAX_VALUE_LEN` 200, `MAX_NAME_LEN` 100, `id_ok` | Nachrichten prüfen | **passt**; `color_ok` ist privat → `pub(crate) fn color_value_ok` |
| Fenster: genau eines (`tauri.conf.json`, Label `main`, `commands::MAIN_WINDOW`); `capabilities/default.json` gilt nur für `main` (`core:default`) | Zweitfenster | **fehlt** – E1. Ohne App-ACL-Manifest (`build.rs` ist `tauri_build::build()`) darf jedes lokale Fenster jeden App-Command rufen (nachgelesen in `tauri-2.x/src/webview/mod.rs`, `has_app_acl_manifest`) → E2 |
| Kanäle je Fenster-Label: `subscribe_jobs`, `subscribe_watch` (`HashMap<label, Channel>`; `subscribe_menu` hält dagegen nur einen Kanal). Hinweis dort: `Channel::send` schlägt für eine Seite, die es nicht mehr gibt, **nicht** fehl | Muster für das Relay | **Muster übernehmen** (E3); auf einen Sendefehler ist kein Verlass (E7) |
| `lib.rs`: `on_window_event` (nur `main`: Nachfrage bei laufenden Jobs), `RunEvent::ExitRequested` | Schließen/Beenden | **erweitern** um die Nachfrage des Studios (E7), vor der Job-Prüfung |
| `window_state.rs` (`restore`, `capture`, `is_reachable`), `session.rs` (`window: Option<WindowGeometry>`, von Rust gesetzt) | Fensterlage merken | `capture` und `is_reachable` **passen**; `restore` erzwingt mindestens 640 × 400 und würde das Studio verbreitern → die Mindestgröße wird Parameter (E20) |
| `commands::command_rules` (Quelltext-Test: kein synchroner Command) | neue Command-Datei | in `SOURCES` eintragen |
| `main.ts` (`bootstrapApplication(App, appConfig)`), kein Router, kein Lazy Loading | zweite Wurzel | **erweitern**: Weiche nach Fenster-Label, `import()` (E1, E17) |
| `KeyboardDispatcher` (Capture auf `document`), `DialogService` (ein Dialog), `ActionService.setVeto` | Zeiger, Sperren | **passt**: der Zeiger fängt Tasten auf `window` (Capture, läuft vor `document`); Sperren über `setVeto` + `ThemeService.lock` |
| `TerminalView.readTheme()` (xterm-Farben aus Tokens per JavaScript), `usage-colors.ts` + `disk-usage-chart.ts` (`[attr.fill]` aus JavaScript) | Zeiger | **Sonde sieht sie nicht** → `data-theme-tokens` (E11) |
| Scrollbars (`::-webkit-scrollbar*` in `styles.css`) | Zeiger | über Geometrie erkannt (E11) |
| `scripts/screenshots/` (Playwright, `mock-backend.js` mit `__TAURI_INTERNALS__`, `metadata.currentWindow.label: 'main'`) | Prüfen ohne Tauri | **erweitern**: Fenster-Label aus der Konfiguration, Mock-Relay, zweite Seite (E18). Auf Marcs Mac `--chrome` (Playwrights Chromium fehlt) |
| `objc2-app-kit 0.3.2` + `block2 0.6.2` im Baum (Tauri, Dateien einfügen); Feature `NSColorSampler` vorhanden | Bildschirm-Pipette macOS | **Feature einschalten**, kein neues Crate (E15) |
| Bündelgröße: `main-*.js` 4,17 MB, Budget `initial` 4,5 MB Warnung / 5 MB Fehler | – | **Lazy-Chunks** (E17) |
| Texte in sechs Sprachen (`*-texts.ts` + `.de/.es/.fr/.pl/.ru.ts`), `catalogs.spec.ts` | i18n | neuer Katalog dort importieren; Aktions-Labels in sechs Dateien |

### Vorab gemessen (24.12.2026, Wegwerf-Skript, nicht im Repo)

Gebautes Frontend in Chrome mit `mock-backend.js`, Schema `classic-norton`, 641 Elemente. Ein `<style>` setzt bei
`html.fnf-probing` alle 136 Farb-Tokens mit `!important` auf eindeutige Markerfarben (`rgb(1+i%200 1+i/200 254)`)
und schaltet Übergänge ab; Klasse an → `getComputedStyle` lesen → Klasse aus.

- Treffer an 60 Punkten: Kopfzeile `header-text`/`header-bg`, aktive Seite `active-header-bg`, gewählter Tab
  `tab-selected-*` bzw. `active-panel-tab-*` mit Linie `active-panel-accent`, Spaltenkopf `list-header-text` auf
  `list-header-bg` bzw. `active-list-header-bg`, Zeilen `list-*` bzw. `active-list-*` (durch die GuiExpert-Brücke
  `--ge-table-*` und die Umdeutung in `.fnf-active-panel` hindurch), Statuszeile `footer-*` mit `footer-border`,
  Knöpfe `footer-button-*`, Tastenkappen `shortcut-*`. Kein Fehltreffer.
- Kosten: **2,7 ms je Abfrage** (Klasse an + lesen + Klasse aus, inkl. Hintergrund-Kette). In WKWebView und mit
  längeren Listen in 085 nachmessen (Ziel p95 ≤ 8 ms; die Tabelle ist virtuell, die Zahl der Elemente bleibt klein).
- Die Flächen werden während der Abfrage nicht neu gezeichnet (alles in einem JavaScript-Schritt).

## 2. Entscheidungen im Einzelnen

### E1 Ein echtes Zweitfenster

Optionen: **(A) Fenster des Betriebssystems**, (B) schwebendes Feld im Hauptfenster, (C) angedocktes Seitenfeld.
B und C verdecken oder verkleinern die App – genau das, was der Auftrag vermeiden will („die Anwendung normal sieht“,
„Extra-Fenster“); C verändert zudem die Fläche, deren Farben man beurteilt. **A**: kostet ein zweites Fenster in Rust
und einen Nachrichtenweg, dafür liegt der Editor neben der App oder auf dem zweiten Bildschirm.

- Rust erzeugt das Fenster (`theme_studio_open`, nur Hauptfenster): `WebviewWindowBuilder::new(app, "theme-studio",
  WebviewUrl::App("index.html".into()))`, Titel aus dem Frontend (geprüft: ≤ 80 Zeichen, keine Steuerzeichen),
  `inner_size(380, 680)`, `min_inner_size(340, 520)`, `resizable(true)`, `maximizable(false)`, `minimizable(false)`,
  `skip_taskbar(true)`, `accept_first_mouse(true)`, `parent(&main)` (macOS Kindfenster, Windows „owned“, Linux
  „transient“: liegt über dem Hauptfenster, nicht über anderen Programmen; **nicht** `always_on_top`). Gibt es das
  Fenster schon: `set_focus()`.
- Erste Lage: rechts neben dem Hauptfenster, wenn der Bildschirm Platz hat, sonst innen am rechten Rand (24 px Abstand,
  64 px von oben); ab 087 die gemerkte Lage, sofern erreichbar (`window_state::is_reachable`).
- Das Frontend erkennt sein Fenster am Label (`window.__TAURI_INTERNALS__.metadata.currentWindow.label`, synchron,
  ohne IPC – `core/window/window-kind.ts`). `main.ts`: Label `theme-studio` → `import('./app/features/theme-studio/
  window/studio-main')`, sonst wie heute `App`. Das Studio stellt **keine** der bestehenden `*Api`-Fassaden bereit
  (nur `ThemeStudioApi`) – was dort versehentlich `FsApi` & Co. injiziert, scheitert sofort.

### E2 Fenster-Schranke

Ohne Schranke könnte das Zweitfenster jeden Command rufen (`start_job`, `run_tool` …). Es lädt zwar nur unseren eigenen
Code, aber die Regel des Projekts ist „jede Fähigkeit schmal“ – also eine Positivliste an **einer** Stelle:

```rust
// src-tauri/src/window_gate.rs  (rein, getestet)
pub const STUDIO_WINDOW: &str = "theme-studio";
pub const STUDIO_COMMANDS: &[&str] = &[
    "theme_studio_subscribe", "theme_studio_send", "theme_studio_close", "theme_studio_focus_main",
    "theme_studio_pick_screen_color", // 087
    // nur im Debug-Build (`#[cfg(debug_assertions)]`): "debug_report" des Debug-Treibers, s. E18
];
pub fn allowed(window: &str, command: &str) -> bool {
    match window {
        MAIN_WINDOW => true,
        STUDIO_WINDOW => STUDIO_COMMANDS.contains(&command),
        _ => false,
    }
}
```

`lib.rs` umschließt den erzeugten Handler: `let commands = typed::<tauri::Wry, _>(tauri::generate_handler![…]);
.invoke_handler(move |invoke| { if !window_gate::allowed(invoke.message.webview().label(), invoke.message.command())
{ invoke.resolver.reject(FsError::new(FsErrorCode::WindowNotAllowed, …)); return true; } commands(invoke) })`
(`typed` = kleine Hilfsfunktion, die dem Closure seinen Typ gibt; API `Invoke { message, resolver }`,
`InvokeMessage::command()/webview()`, `InvokeResolver::reject` am installierten Tauri nachgelesen – bei der Umsetzung
gegen die Version im `Cargo.lock` prüfen). Neuer Fehlercode **`window_not_allowed`** (Rust + TS + `describeFsError`).
Die `main_only`-Prüfungen einzelner Commands bleiben (doppelter Boden). Tests: Positivliste; jeder Name der Liste
steht im `generate_handler!` (Quelltext-Test); unbekanntes Label → nichts.

### E3 Relay über Rust

Optionen: (A) **Commands + `Channel` über einen Hub in Rust**, (B) Tauri-Events `emitTo`/`listen` aus dem Frontend,
(C) `BroadcastChannel`. B braucht `core:event:*` im Zweitfenster (ein Capability, breiter als nötig) und lässt
beliebige Nutzlast durch; C ist zwischen WebViews nicht auf allen drei Systemen verlässlich. **A** passt zum Bestand
(`subscribe_*` je Fenster-Label), prüft jede Nachricht und kennt den Lebenslauf des Fensters.

Regeln: jede Richtung hat ihren eigenen Nachrichtentyp (`StudioMsg`, `HostMsg`, `deny_unknown_fields`); wer senden
darf, entscheidet der Command am Fenster-Label; Token-Namen und -Werte gehen durch `themes::token_name_ok` /
`themes::token_ok`, Farben der Zeiger-Ergebnisse durch `color_value_ok`; Längen und Anzahlen sind begrenzt. Rust
deutet die Nachrichten nicht – bis auf `dirty` (für E7). Nichts davon wird geloggt.

### E4 Wer hält den Entwurf?

Optionen: (S) **Studio hält Entwurf und Verlauf**, der Host wendet an; (M) Host hält alles, das Studio ist nur
Anzeige. M braucht Zustand in beide Richtungen und ein Echo für jeden Reglerschritt. **S**: Regler arbeiten auf
lokalen Signals, der Host ist dünn. Folgen:

- Reglerschritte gehen als `patch` (nur geänderte Tokens), sonst `draft` (alles: nach `init`, Rückgängig,
  Zurücksetzen). Der Host bündelt je Bild (`requestAnimationFrame`) und setzt `ThemeService.preview` – solange der
  Entwurf geändert ist; sonst `null` (dann gilt das aktive Schema).
- **Verbinden:** Der Host schickt `init`, sobald beide Seiten verbunden sind (`peerReady` bzw. `peerPresent` beim
  Abonnieren). Das Studio antwortet auf jedes `init` mit `draft`: Ist das Schema schon seine Basis (gleiche Id), bleibt
  der Entwurf, wie er ist; ein anderes Schema ersetzt Basis und Entwurf (kommt nur ohne Änderungen vor, E6).
  Damit trägt derselbe Weg auch, wenn eine Seite neu lädt (Entwicklung): Lädt das Hauptfenster neu, verbindet der
  nächste Aufruf von `OPEN_THEME_STUDIO` wieder (das Fenster gibt es noch, der Host abonniert, `init`, `draft`).
- Verschwindet das Studio (Absturz, Fenster zerstört), meldet Rust dem Host `peerClosed` → Vorschau weg, Zeiger aus.
- Gespeichert wird im Hauptfenster: `save { name, asCopy }` → `ThemeService.saveThemeChecked(entwurf, id?, true)`
  (E22) → `saved { id, name }` + neues `init` (das gespeicherte Schema ist die neue Basis) – oder `saveFailed` mit
  dem Text aus `errorText()`; dann bleibt alles, wie es war: Entwurf, Vorschau, „geändert“.
- **Was über das Relay geht:** nur die Tokens des Katalogs (139, vollständig über `completeTokens`). Trägt die Basis
  weitere (unbekannte, alte `--fnf-*`), behält der Host sie und legt sie beim Speichern unter den Entwurf – so bleibt
  die Grenze von 300 Tokens je Nachricht auch für Schemata, die gespeichert schon nahe an 300 liegen.
- Verschwindet die Basis während der Sitzung (der Einstellungs-Import schreibt `themes.json` ebenfalls und lädt den
  `ThemeService` neu; `lock` greift dort nicht), bleibt der Entwurf als Vorschau stehen; „Speichern“ legt dann ein
  neues Schema an (`saveThemeChecked` findet die Id nicht mehr).

### E5 Kopie-Regel

Wörtlich gelesen („wird als Kopie angelegt“) entstünde bei jedem Öffnen ein neues Schema – nach drei Sitzungen an
„Mein Schema“ lägen „Mein Schema (2)…(4)“ herum. Deshalb: **gearbeitet wird immer auf einem Entwurf, geschrieben erst
beim Speichern.**

- Basis **eingebaut** (auch die alten Designs `classic-*`): Namensfeld vorbelegt mit `uniqueName(basis.name, alle
  Namen)` → `Norton (2)`; darunter „Kopie von ‚Norton‘ – eingebaute Schemata bleiben unverändert“. Hauptknopf
  **„Als Kopie speichern“**. Ein „Speichern“ gibt es nicht.
- Basis **eigenes Schema**: Namensfeld = sein Name; Hauptknopf **„Speichern“** (überschreibt, auch mit neuem Namen),
  daneben **„Als Kopie“** (legt ein weiteres an; ist der Name unverändert, wird er eindeutig gemacht).
- Nach dem Speichern bleibt das Studio offen, das gespeicherte Schema ist gewählt und die neue Basis.
- Den endgültigen Namen bestimmt der Host (`saveTheme` → `uniqueName`) und meldet ihn zurück.

### E6 Sperren während der Sitzung

`preview` gibt es nur einmal. Solange eine Sitzung läuft:

- `OPEN_THEMES_DLG`, `OPEN_THEME_PICKER`: Veto mit Meldung „Close the live colour editor first“ (`ActionService.setVeto`).
- `ThemeService.lock` ist gesetzt, **wenn der Entwurf geändert ist**: Schemawechsel (Menü-Einträge der Schemata,
  `NEXT_THEME`, `THEME_FOLLOW_SYSTEM`), Löschen und Import melden „The live colour editor has unsaved changes“.
- Ohne Änderungen ist der Wechsel erlaubt; der Host bemerkt die neue `active()` und schickt `init` (neue Basis).
  Wechselt das System zwischen hell und dunkel („Follow the system“), gilt dasselbe; mit Änderungen bleibt die Basis.
- Umgekehrt: läuft schon eine Vorschau (Editor oder Picker offen), öffnet `OPEN_THEME_STUDIO` nicht (Meldung).

### E7 Schließen und Beenden

- Schließknopf des Studio-Fensters, „Abbrechen“/„Schließen“ im Studio: ohne Änderungen sofort zu; mit Änderungen
  zeigt das Studio statt der Fußzeile die Nachfrage **„Ungespeicherte Änderungen“ [Verwerfen] [Weiter bearbeiten]
  [Speichern]** (bei eingebauter Basis heißt der rechte Knopf „Als Kopie speichern“). Der Speicherknopf steht rechts
  und ist der Standard; Verwerfen ist nie der Standardknopf (Dialogregel 057); Esc = Weiter bearbeiten. Nach
  erfolgreichem Speichern schließt das Studio; schlägt es fehl, bleibt es offen und zeigt die Meldung.
- Technisch: `CloseRequested` am Studio → `hub.must_ask()` (Studio verbunden und `dirty`) → `prevent_close()` +
  `closeRequested { quit: false }` an das Studio. Das Studio schließt über `theme_studio_close`.
- Hauptfenster schließen / App beenden mit ungespeichertem Entwurf: dieselbe Nachfrage mit `quit: true`, das Studio
  kommt nach vorn; nach „Verwerfen“ oder Speichern läuft das Beenden weiter (danach die bestehende Job-Nachfrage).
- **Nie gefangen:** Läuft schon eine Nachfrage, geht der nächste Schließ-/Beenden-Versuch ohne Frage durch – das ist
  die Regel, die auch ein hängendes oder neu geladenes Studio abdeckt (ob das Senden ankam, erfährt Rust nicht:
  `Channel::send` meldet für eine verschwundene Seite keinen Fehler). Ist das Studio gar nicht verbunden oder schlägt
  das Senden doch fehl, wird nicht aufgehalten.
- Schließt das Hauptfenster wirklich, wird das Studio mitgeschlossen.

### E8 Neutrale Oberfläche des Studios

Folgte das Studio den **Farben** des Entwurfs, wäre es unlesbar, sobald jemand Dialogtext und -hintergrund gleich
färbt. Farbwerkzeuge sind außerdem aus gutem Grund grau: Farben lassen sich neben Buntem schlecht beurteilen. Das
Studio setzt auf seinem `<html>` die Tokens des eingebauten `light` bzw. `dark` und nutzt `controls.css` (`.btn`,
Felder) wie die Dialoge. Kein `ThemeService` im Studio (der lädt `themes.json`, färbt den Fensterrahmen, meldet
Menüeinträge).

**Hell oder dunkel?** Optionen: (A) `prefers-color-scheme`, (B) **der Schalter „dunkel“ des Entwurfs**, (C) beim
Öffnen festlegen. A scheidet aus: `set_window_chrome` ruft `set_theme`, und das gilt unter macOS und Linux für die
ganze App – das Hauptfenster setzt es bei jeder Vorschau aus der Helligkeit seiner Kopffarbe, das Studio kippte also,
während man den Kopf-Regler über die Schwelle zieht. **B**: dunkles Schema → dunkles Werkzeug daneben, kein grelles
Fenster neben einer dunklen App; es wechselt nur, wenn der Nutzer den Schalter umlegt. (C ist B ohne diesen Wechsel.)
Die native Titelleiste des Studios folgt weiter dem Erscheinungsbild der App (je Fenster ließe es sich nur mit eigenem
Plattformcode setzen) und kann bei Schemata, deren Kopf nicht zu ihrem „dunkel“ passt, anders getönt sein als der
Inhalt – hingenommen (R8).

### E9 Zeiger: Overlay + Sonde

**Overlay** (`host/pick/pick-overlay.ts`, im Hauptfenster, an `<body>`, über allem: Dialoge 99999, Tooltips 200000 →
`z-index: 2147483000`): fängt Zeiger-Ereignisse ab, Cursor Fadenkreuz. Ziel ist das oberste Element unter dem Punkt,
das nicht zum Overlay gehört (`document.elementsFromPoint`). Tasten fängt ein Capture-Listener auf `window` (läuft vor
dem `KeyboardDispatcher`): Esc beendet, alles andere wird geschluckt; Alt siehe E10.

**Sonde** (`host/pick/token-probe.ts`, reine Auswertung + DOM-Adapter `probe-dom.ts`):

1. Echte Farben lesen (für die Farbfelder im Kärtchen).
2. `html.fnf-probing` setzen: ein `<style id="fnf-probe">` gibt jedem Farb-Token des Katalogs eine eindeutige
   Markerfarbe mit `!important` und schaltet `transition`/`animation` ab (sonst liest man den Startwert eines
   Übergangs). Kein `adoptedStyleSheets` (fehlt in älteren WKWebViews).
3. Dieselben Eigenschaften noch einmal lesen, Klasse entfernen. Markerfarbe → Token. Ist der Wert keine Markerfarbe,
   aber anders als vorher (`color-mix`, abgeleitete Transparenz): die beteiligten Tokens per Halbierung suchen
   (Teilmengen inline mit `!important` setzen) und als „gemischt“ melden. Unverändert → keine Schemafarbe.
4. Ergebnis je Element in einer `WeakMap` für die Dauer des Zeigers merken (die Zuordnung Element → Token ändert sich
   durch Farbänderungen nicht) – gültig, solange die Klassen des Elements dieselben sind (eine Zeile kann durch ein
   Auffrischen der Liste zur markierten werden). Die **Farbwerte** im festgehaltenen Kärtchen folgen dem Entwurf: nach
   jedem angewandten `patch` liest der Host sie neu (ohne Marker, nur berechnete Stile).

Gelesen wird am Zielelement:

| Rolle | Quelle | Regel |
|---|---|---|
| `text` | `color` | wenn unter dem Punkt Text liegt oder das Element eigenen Text hat |
| `icon` | `color` von `::before`/`::after` mit Inhalt, bzw. des Icon-Elements | Font-Awesome-Icons |
| `background` | `background-color` vom Ziel aufwärts: jedes Element mit Deckkraft > 0, bis zum ersten deckenden | oberste Schicht zuerst (z. B. Markierung über Listenhintergrund) |
| `border` | sichtbare Rahmenseiten des Ziels und der Elemente bis zur deckenden Schicht | nur wenn der Punkt höchstens 6 px von der Kante liegt, sonst der eigene Rahmen des Ziels |
| `outline` | `outline-color`, wenn sichtbar | Fokusring |
| `fill` / `stroke` | SVG-Elemente | statt `background`/`text` |
| `declared` | nächstes `data-theme-tokens="--color-a --color-b"` aufwärts; Scrollbar-Zone | E11 |

**Kärtchen** (Callout am Zeiger, klappt an Rändern um): je Rolle eine Zeile – Farbfeld (Schachbrett unter
Transparenz), Rolle, Name der Farbe aus dem Katalog (Sprache des Hauptfensters), Wert. Reihenfolge = Nähe: liegt der
Punkt auf Text, zuerst Text, sonst der oberste Hintergrund. „Keine Schemafarbe“ steht gedämpft und ist nicht wählbar.
Das Ziel bekommt einen Rahmen, der auf jeder Farbe sichtbar ist (hell + dunkel gestrichelt).

**Ablauf:** Bewegen = Kärtchen folgt (nicht anklickbar). **Klick auf die Fläche** = festhalten: das Kärtchen bleibt
stehen, seine Zeilen werden Knöpfe, die erste wählbare Zeile ist gewählt; der Host schickt `picked` an das Studio, das
die Liste „An dieser Stelle“ zeigt und die gewählte Farbe im Editor öffnet. Klick auf eine andere Zeile (im Kärtchen
oder im Studio) wechselt die Farbe; Klick auf eine andere Fläche hält diese fest. Der Zeiger bleibt an, bis Esc
(in einem der beiden Fenster), dem Zeiger-Knopf im Studio oder `THEME_STUDIO_PICK`. Solange er an ist, reagiert die
App nicht auf Klicks; im Hauptfenster steht ein kleiner Hinweis „Colour pointer – click an area · ⌥ state under
the mouse · Esc to stop“ (`role="status"`) – als Pille am oberen Rand, die an den unteren Rand ausweicht, sobald der
Zeiger in ihre Nähe kommt (sie darf keine Fläche auf Dauer verdecken).

**Freie Sicht beim Ändern:** Verlässt die Maus das Hauptfenster (sie ist dann im Studio), blendet das Overlay
Kärtchen und Rahmen aus – die Fläche, deren Farbe man gerade ändert, ist unverdeckt. Kommt die Maus zurück, sind beide
wieder da.

**„Im Fenster zeigen“** (`flash`): der Host lässt die Farbe eines Tokens dreimal kurz in einer Kontrastfarbe blinken
(Vorschau, nie der Entwurf; jeder neue `patch` bricht es ab) – so findet man, wo eine Farbe der Liste benutzt wird.

### E10 Flüchtige Flächen und Zustände

- **Zeiger in 3 s:** das Studio schickt `pick { delayMs: 3000 }`; im Hauptfenster läuft ein kleiner Countdown, die App
  bleibt bedienbar (Menü, Kontextmenü, Dialog öffnen), dann legt sich das Overlay darüber. Es fällt dabei kein Klick,
  also schließt sich nichts.
- **Alt/⌥ gedrückt:** das Overlay lässt den Zeiger durch (`pointer-events: none`), echte `:hover`-Stile und Tooltips
  wirken; Drücken, Klicken, Doppelklick, Kontextmenü und Ziehen werden auf `window` (Capture) abgefangen. So lassen
  sich „Zeile unter der Maus“ und Tooltip-Farben zeigen. Ohne Alt sieht man den Ruhezustand.
- Rad/Scrollen ist bei aktivem Zeiger aus (Zeiger ausschalten, scrollen, wieder einschalten).

### E11 Was die Sonde nicht sieht

- **Terminal** (xterm, Farben per JavaScript): `data-theme-tokens="--color-terminal-bg --color-terminal-text
  --color-terminal-cursor --color-terminal-selection"` am Bildschirm-Element.
- **Diagramm der Speicherbelegung** (SVG-Füllungen aus `usage-colors.ts`): je Form das Basis-Token
  (`--color-usage-1…8`, `-files`, `-rest`, `-unreadable`), wenn `fillOf` es ohne Umbau hergibt; sonst die Gruppe am
  Diagramm.
- **Scrollbars:** liegt der Punkt in der Scrollbar-Zone eines scrollbaren Vorfahren (zwischen `clientWidth/-Height`
  und Rahmen), meldet die Sonde die vier `--color-scrollbar-*`.
- **Nativ gezeichnet** (Titelleiste, natives Menü unter macOS): nicht zeigbar; die Titelleiste folgt
  `--color-header-bg`, das an der Tab-Zeile zeigbar ist.
- Für alles andere gibt es die **Farbliste** im Studio (Suche über Name, Gruppe, Token, Wert; „Im Fenster zeigen“).

### E12 Fokus zwischen den Fenstern

WKWebView liefert Mausbewegungen bei „Overlay“-Scrollbars nur dem Fenster mit Fokus (`NSTrackingActiveInKeyWindow`),
und der erste Klick auf ein inaktives Fenster aktiviert es nur.

- Zeiger-Start (aus dem Studio oder per Kürzel): das Hauptfenster bekommt den Fokus (`theme_studio_focus_main`, von
  beiden Seiten rufbar – auch der Host ruft es, wenn er den Zeiger einschaltet: ein frisch geöffnetes Studio hat den
  Fokus an sich gezogen).
- Das Studio nimmt den ersten Klick an (`accept_first_mouse(true)`): nach dem Zeigen genügt ein Klick auf den Regler.
- Bei aktivem Zeiger: verlässt die Maus das Studio-Dokument (`mouseleave`), ruft das Studio `theme_studio_focus_main`
  – das Kärtchen folgt dann ohne Extraklick. **Rückfall**, falls das im echten Fenster nicht trägt: ein Klick
  aktiviert das Hauptfenster, der nächste zeigt (in der Statuszeile des Studios steht dann der Hinweis).
- Windows/Linux liefern Bewegungen auch inaktiven Fenstern; dort ist nichts nötig.
- Das Hauptfenster bleibt bei `acceptFirstMouse: false` (kein Verhalten der App ändern).

### E13 Farbeditor

- Modell: **HSV + Alpha** im Editor (Farbton und Sättigung bleiben stehen, wenn die Farbe schwarz, weiß oder grau
  wird); Umrechnung rein in `shared/color-math.ts` (`rgbToHsv`, `hsvToRgb`, `rgbToHsl`, `hslToRgb`, `formatColor`,
  `parseUserColor` – nimmt `#rgb`, `#rrggbb[aa]`, auch ohne `#`, `rgb()/rgba()`, `hsl()/hsla()`, die Namen aus
  `color.ts`). **Ausgabe:** deckend `#rrggbb`, sonst `rgb(r g b / a)` (a auf drei Stellen) – genau die Formen, die
  `tokenValueOk` und Rust annehmen (wie `pickedColor`).
- Bedienteile: Fläche Sättigung × Helligkeit (2D-Regler), Regler **Farbton** und **Deckkraft**, Umschalter
  **HEX | RGB | HSL** mit Feld bzw. drei Reglern + Zahlenfeldern, **alt | neu** (Klick auf „alt“ stellt den Wert vom
  Sitzungsbeginn wieder her), **„Im Schema benutzt“**: die verschiedenen aufgelösten Farben des Entwurfs als Felder,
  häufigste zuerst, Tooltip „benutzt von …“ (bis drei Namen, „+ n“), Klick setzt den Wert.
- **Verknüpfungen:** Ist der Wert `var(--color-x)`, zeigt der Editor „Folgt: ‹Name von x›“ mit **„Quelle bearbeiten“**
  (springt zu x) und **„Lösen“** (eigener Wert = aufgelöste Farbe). Ein Griff zum Regler löst von selbst (ein Schritt
  im Verlauf, Hinweis „Verknüpfung gelöst“). Folgen andere Farben dieser, steht „n Farben folgen dieser“ mit den Namen
  im Tooltip. Neue Verknüpfungen anzulegen ist nicht Teil dieses Epics.
- **Kontrast:** für die bearbeitete Farbe alle Paare aus `CONTRAST_PAIRS`, in denen sie Vorder- oder Hintergrund ist:
  Verhältnis, Mindestwert, ✓/✗ als Text. In der Werkzeugzeile die Summe („2 contrast problems“), ein Klick filtert
  die Liste. Hinweis, kein Speicherverbot (wie 013 E7).
- Ungültige Eingaben im Textfeld: Feld `aria-invalid`, Meldung darunter, der Entwurf bleibt unverändert.

### E14 Verlauf

Ein Schritt = eine abgeschlossene Änderung (Ziehen vom Drücken bis zum Loslassen, Enter/Verlassen eines Felds, Klick
auf ein Farbfeld, Lösen, Zurücksetzen, hell/dunkel). Grenze 200 Schritte. `Mod+Z` / `Shift+Mod+Z` und Knöpfe.
Rückgängig schickt `draft`. Speichern leert den Verlauf nicht.

### E15 Pipette für Farbwerte (087)

Knopf „Pipette“ im Farbeditor, zwei Quellen:

- **Aus dem Fenster** (alle Systeme): derselbe Zeiger im Modus `color` – das Kärtchen zeigt die Farben der Stelle,
  ein Klick auf die Fläche übernimmt die nächstliegende, ein Klick auf eine Zeile genau diese. Übernommen wird der
  **Wert** (die bearbeitete Farbe bleibt gewählt), exakt aus dem DOM, ohne Kantenglättung. Danach ist der Zeiger aus.
- **Vom Bildschirm:** macOS `NSColorSampler` (Lupe des Systems, braucht keine Bildschirmaufnahme-Erlaubnis) über
  `theme_studio_pick_screen_color` (Main-Thread, Ergebnis in sRGB als `#rrggbb`, Abbruch → `null`); Windows
  `new EyeDropper().open()` im Studio-Fenster, wenn `'EyeDropper' in window`; sonst wird die Quelle nicht angeboten.
  Der Command gibt nur eine Farbe zurück und läuft nur nach einem Klick im Studio.

### E16 Einstieg

- `OPEN_THEME_STUDIO` – „Edit colours live…“ / „Farben live bearbeiten…“ (Gruppe `config`, mit „…“: öffnet ein
  Fenster). Menü *View ▸ Colour scheme* nach `OPEN_THEMES_DLG`, Spalte *Configuration* nach `OPEN_THEMES_DLG`,
  Befehlspalette, im Picker (070) neben „Edit colour schemes…“ ein Link „Edit live…“. Kein Standard-Kürzel.
- `THEME_STUDIO_PICK` – „Colour pointer“ / „Farbzeiger“ (`Mod+Shift+E`, in allen drei Keymaps frei – bei der
  Umsetzung prüfen): schaltet den Zeiger; ist das Studio zu, öffnet es und startet den Zeiger.

### E17 Lazy-Chunks

Im Hauptbündel bleiben nur: `window-kind.ts`, die Weiche in `main.ts`, die Aktions-Registrierung (zwei Handler, die
`import('./host/theme-studio-host')` rufen), `ThemeStudioApi` als Provider, die Aktions-Labels. Alles andere
(Host, Zeiger, Studio-Fenster, `color-math`, Texte des Studios) sind zwei Chunks: **Host** und **Studio**.
`pnpm build` darf die Warnschwelle des Budgets nicht reißen.

### E18 Prüfen

- **Einheiten:** reine Logik (Verlauf, Palette, Verknüpfungen, Farbrechnung mit Fallkatalog, Sonde mit Fake-DOM),
  Host und Store gegen ein verbundenes Paar `FakeStudioRelay`.
- **Zwei-Seiten-E2E** `scripts/theme-studio-e2e.mjs` (`pnpm studio:e2e`, `--chrome` wie die Screenshots): zwei Seiten
  eines Browser-Kontexts, `mock-backend.js` mit `cfg.windowLabel` und einem Mock-Relay über `BroadcastChannel`
  (nur im Mock!). Prüft: Öffnen, Wert ändern → berechnete Farbe im Hauptfenster folgt, Zeiger über bekannten Flächen
  → erwartete Tokens, Klick → Studio wählt, Speichern → `save_themes` bekam das Schema; schreibt Bilder beider Seiten
  (hell/dunkel, en/de) zum Ansehen.
- **Echte App, Rauchtest ohne Maus** (`scripts/theme-studio-app-check.mjs`, Muster `scripts/mcp-e2e.mjs`): startet
  den Debug-Build in einem eigenen HOME; ein **Debug-Treiber** (`src-tauri/src/debug_driver.rs`, nur
  `#[cfg(debug_assertions)]`) führt die in `FNF_DEBUG_DRIVE_MAIN` / `FNF_DEBUG_DRIVE_STUDIO` genannten Skriptdateien
  per `eval` im jeweiligen Fenster aus; die Skripte bedienen die Oberfläche über das DOM und melden über den
  Debug-Command `debug_report` nach stdout. Beweist am echten Fenster: Studio-Fenster entsteht, Relay in beide
  Richtungen, Farbe folgt im Hauptfenster, die Schranke weist `list_directory` aus dem Studio ab, `themes.json`
  im Test-HOME enthält die Kopie; ab 085 Treffer und Dauer der Sonde in WKWebView. Kein Testcode im ausgelieferten
  Frontend, nichts davon im Release-Build.
- **Echte App, mit Maus:** Lage und Kindfenster, Fokus E12, Schließen/Beenden E7, Bildschirm-Pipette – nach der
  Liste in 087. Durch Claude nur, wenn die Bildschirmsteuerung ohne Rückfrage verfügbar ist, sonst Abnahme Marc
  (im Bericht ausdrücklich nennen).

### E19 Nur Farben · E20 Fensterlage

- Tokens der Art `font`, `length`, `shadow` zeigt das Studio nicht; sie wandern unverändert durch den Entwurf.
  Tokens außerhalb des Katalogs erreichen das Studio gar nicht – der Host behält sie und speichert sie mit (E4).
- `Session.studio_window: Option<WindowGeometry>` (serde `default`, vom Frontend nie gesetzt – wie `window`): Rust
  erfasst sie, wenn das Studio schließt, und beim Speichern der Sitzung; `theme_studio_open` stellt sie wieder her.
  `window_state::restore` bekommt die Mindestgröße als Parameter (Hauptfenster weiter 640 × 400, Studio 340 × 520).

### E21 Menü und Kürzel, solange das Studio den Fokus hat

Das native Menü (macOS) gehört der ganzen App, und seine Kürzel wirken, egal welches Fenster vorn ist. Ohne Regel
liefe mit Fokus im Studio `⌘R` (neu laden), `⌘F` (Suchen-Dialog) oder eine F-Taste im Hauptfenster, und `⌘V`/`⌘A` in
einem Feld des Studios teilten sich die Taste mit „Dateien einfügen“/„Alles markieren“. Optionen: (A) **alle Aktionen
aus, solange das Studio den Fokus hat**, (B) Aktionen an das Hauptfenster durchreichen, (C) eine Positivliste.
B überrascht (ein Tastendruck im Editor löscht oder kopiert nebenan), C ist eine Liste, die mit jeder neuen Aktion
gepflegt werden will. **A** ist genau das, was die App bei einem offenen Dialog schon tut – und dafür gibt es den
Mechanismus:

- Rust merkt sich am Hub, ob das Studio-Fenster den Fokus hat (`WindowEvent::Focused`), und **verwirft
  Menü-Ereignisse in `forward_menu_event` an der Quelle**, solange das so ist (kein Wettlauf mit dem Frontend).
- Der Host bekommt `studioFocus { focused }` und setzt das Signal eines kleinen Root-Dienstes (`StudioFocus`); der
  `MenuService` behandelt es wie einen offenen Dialog: `toNativeSpec(…, blocked)` graut alle Aktionen aus, die
  System-Einträge (Beenden, Ausblenden, Bearbeiten, Fenster) bleiben – so arbeiten Ausschneiden/Kopieren/Einfügen in
  den Feldern des Studios wie in jedem Dialog, und `⌘Q` führt in die Nachfrage aus E7.
- Windows/Linux haben kein natives Menü; mit Fokus im Studio erreicht dort ohnehin keine Taste den
  `KeyboardDispatcher` des Hauptfensters.
- **Tasten des Studios** (eigener, kleiner Handler – kein Aktionssystem im Zweitfenster): `Mod+Z` / `Shift+Mod+Z`
  (außerhalb von Textfeldern, dort gehört die Taste dem Feld), `Mod+S` = Hauptknopf, `Mod+F` = Suche, `Mod+W` = wie
  der Schließknopf, Esc = Zeiger aus, und das **Kürzel des Zeigers**, wie es im Hauptfenster gebunden ist: der Host
  schickt es im `init` mit (`pickShortcut`, kanonische Schreibweise aus der Keymap samt Override), das Studio vergleicht
  mit `strokeFromEvent`/`strokeToString` aus `core/actions/shortcut.ts` und zeigt es als Tastenkappe am Zeiger-Knopf.
- Ein Schemawechsel über das Menü (E6) geht damit nur, während das Hauptfenster den Fokus hat – wie jede andere
  Aktion.

### E22 Speichern kann scheitern

`ThemeService.saveTheme` meldet einen Schreibfehler nur als Zeile im Hauptfenster und liefert trotzdem eine Id; ein
51. eigenes Schema verwirft Rust (`themes::bound`) ohne Fehler. Für den alten Dialog ist das ein Schönheitsfehler, für
das Studio wäre es der stille Verlust, den E7 ausschließt („Speichern“ in der Nachfrage würde schließen oder beenden).

- Neu: `ThemeService.saveThemeChecked(draft, id?, select = true): Promise<string>` – lehnt mit einem `FsError` ab,
  wenn (a) ein **neues** Schema angelegt würde und schon `MAX_USER_THEMES = 50` existieren (Code `too_many`, eigener
  Text), oder (b) das Schreiben fehlschlägt; in beiden Fällen sind Liste und Auswahl danach wie vorher. Ohne Backend
  (`no_backend`, Browser) gilt wie bisher: nur im Speicher, kein Fehler.
- `saveTheme` und seine Rufer (Dialog „Colour schemes…“, Importe, mr-Import) bleiben unverändert. Dass dort ein
  51. Schema still verschwindet, ist ein **Befund am Bestand**: in `TODO.md` eintragen, hier nicht beheben.
- Der Host benutzt nur `saveThemeChecked`.

## 3. Verträge

### Rust

```
src-tauri/src/window_gate.rs          Positivliste je Fenster (rein)
src-tauri/src/theme_studio/mod.rs     Re-Exports, Grenzen
src-tauri/src/theme_studio/messages.rs  StudioMsg, HostMsg, RelayEvent, PickItem …, check()
src-tauri/src/theme_studio/hub.rs     Hub (rein, Trait Sink statt Channel), tests
src-tauri/src/commands/theme_studio.rs  dünne Commands, Fensterbau, Fokus
src-tauri/src/platform/color_sampler.rs  087: NSColorSampler (macOS), sonst immer None
src-tauri/src/debug_driver.rs         nur Debug-Build: Skripte per eval ausführen, Command debug_report (E18)
```

```rust
// messages.rs – serde: tag = "type", rename_all = "camelCase", deny_unknown_fields
pub enum PickMode { Off, Token, Color }
pub enum Role { Text, Icon, Background, Border, Outline, Fill, Stroke, Declared }
pub struct PickItem { pub role: Role, pub token: Option<String>, pub value: String, pub mixed: bool }
pub struct Scheme { pub id: String, pub name: String, pub dark: bool, pub built_in: bool,
                    pub tokens: BTreeMap<String, String> }

pub enum StudioMsg {                                   // Studio → Hauptfenster
    Draft { name: String, dark: bool, tokens: BTreeMap<String, String>, dirty: bool },
    Patch { tokens: BTreeMap<String, String>, dirty: bool },
    Pick { mode: PickMode, delay_ms: u32 },            // delay_ms ≤ 10_000
    Editing { token: Option<String> },                 // welche Farbe der Editor zeigt
    Flash { token: String },
    Save { request_id: u32, name: String, as_copy: bool },
    KeepOpen,                                          // Antwort auf CloseRequested: weiter bearbeiten (nur für den Hub)
    End,                                               // Entwurf verwerfen, Sitzung beenden
}
pub enum HostMsg {                                     // Hauptfenster → Studio
    Init { scheme: Scheme, taken_names: Vec<String>, language: String, platform: String,
           pick_shortcut: Option<String> },            // Kürzel des Zeigers aus der Keymap des Hauptfensters (E21)
    PickState { mode: PickMode, countdown_ms: u32 },
    Picked { purpose: PickMode, items: Vec<PickItem>, selected: u8 },
    Saved { request_id: u32, id: String, name: String },
    SaveFailed { request_id: u32, message: String },
    Language { language: String },
}
pub enum RelayEvent {                                  // was ein Fenster über seinen Channel bekommt
    PeerReady, PeerClosed, CloseRequested { quit: bool },
    StudioFocus { focused: bool },                     // an das Hauptfenster: das Studio hat den Fokus (E21)
    Studio { msg: StudioMsg }, Host { msg: HostMsg },
}
pub fn check_studio(msg: &StudioMsg) -> Result<(), FsError>;   // Grenzen, token_ok, …
pub fn check_host(msg: &HostMsg) -> Result<(), FsError>;
```

Grenzen: Name ≤ 100 Zeichen · Tokens ≤ 300, je `token_name_ok` + `token_ok` (es sind die 139 des Katalogs, E4) ·
`taken_names` ≤ 200 · `items` ≤ 16, `value` = Farbe (`color_value_ok`) · `message` ≤ 300 · `pick_shortcut` ≤ 40
Zeichen ohne Steuerzeichen · `language` ∈ `en de fr es pl ru` · `platform` ∈ `macos windows linux` · `id` =
`themes::id_ok`. Verstöße: `invalid_settings` wäre falsch benannt → neuer Code **`invalid_message`**.

```rust
// hub.rs
pub trait Sink: Send + Sync { fn send(&self, event: &RelayEvent) -> bool; }
pub enum Side { Main, Studio }
impl Hub {
    pub fn subscribe(&self, side: Side, sink: Arc<dyn Sink>) -> bool;   // true: Gegenseite da; ihr geht PeerReady zu
    pub fn from_studio(&self, msg: StudioMsg) -> Result<(), FsError>;   // prüft, merkt dirty, leitet weiter
    pub fn from_host(&self, msg: HostMsg) -> Result<(), FsError>;
    pub fn studio_closed(&self);                                        // dirty = false, PeerClosed → Hauptfenster
    pub fn must_ask(&self) -> bool;                                     // Studio verbunden && dirty && keine Frage offen
    pub fn request_close(&self, quit: bool) -> bool;                    // CloseRequested → Studio; false = nicht fragbar
    pub fn take_quit(&self) -> bool;                                    // war ein Beenden angehalten?
    pub fn studio_focus(&self, focused: bool);                          // merkt es, StudioFocus → Hauptfenster
    pub fn studio_focused(&self) -> bool;                               // für forward_menu_event (E21)
}
```

Der Hub im Einzelnen: Nachrichten an eine Seite, die (noch) nicht verbunden ist, werden verworfen (kein Fehler, keine
Warteschlange – nach `PeerReady` schickt der Host `init`, das Studio antwortet mit `draft`, s. E4). `KeepOpen` beendet eine offene Nachfrage
(und ein angehaltenes Beenden) und wird nicht weitergeleitet. Ist eine Nachfrage offen, liefert `must_ask()` `false`:
der nächste Schließversuch geht durch.

| Command | Fenster | Wirkung |
|---|---|---|
| `theme_studio_open(title)` | Haupt | Studio-Fenster bauen oder nach vorn holen |
| `theme_studio_subscribe(on_event: Channel<RelayEvent>) -> { peerPresent }` | beide | Kanal unter dem eigenen Label; fremdes Label → Fehler |
| `theme_studio_host_send(msg: HostMsg)` | Haupt | an das Studio |
| `theme_studio_send(msg: StudioMsg)` | Studio | an das Hauptfenster |
| `theme_studio_set_height(height)` | Studio | Griff unten: Innenhöhe, nie unter die Mindesthöhe, nie unter den Bildschirmrand; Oberkante bleibt |
| `theme_studio_focus_main()` | beide | `main.set_focus()` |
| `theme_studio_close()` | Studio | Studio-Fenster zerstören; angehaltenes Beenden fortsetzen (`main.close()`) |
| `theme_studio_pick_screen_color() -> Option<String>` (087) | Studio | macOS: Lupe des Systems, `#rrggbb` oder `None` bei Abbruch; andere Systeme: immer `None` (das Studio bietet die Quelle dort nicht an) |

Alle `async` bzw. `#[tauri::command(async)]`. Das Fenster wird **im asynchronen Command** gebaut, nie in einem
synchronen Command oder Event-Handler (dort blockiert `WebviewWindowBuilder` unter Windows, Tauri-Doku).
`lib.rs`: `on_window_event` für `theme-studio` (`CloseRequested`, `Destroyed`, `Focused` → `hub.studio_focus`) und die
Nachfrage vor der Job-Prüfung bei `main` und `RunEvent::ExitRequested`; schließt `main`, wird das Studio zerstört.
`forward_menu_event` verwirft Menü-Ereignisse, solange `hub.studio_focused()` (E21); `studio_closed()` setzt den
Fokus-Merker zurück und meldet es dem Hauptfenster.

### Frontend

```
src/app/core/window/window-kind.ts            windowKind(): 'main' | 'theme-studio'
src/app/core/themestudio/theme-studio.models.ts   DTOs wie Rust (von Hand synchron)
src/app/core/themestudio/theme-studio-api.ts      ThemeStudioApi + TauriThemeStudioApi
src/app/core/themestudio/studio-focus.ts          StudioFocus (Root): Signal `focused` – vom Host gesetzt, vom MenuService gelesen (E21)
src/testing/fake-theme-studio-api.ts              FakeStudioRelay: verbundenes Paar (main, studio)
src/app/features/theme-studio/
  theme-studio-actions.ts        OPEN_THEME_STUDIO, THEME_STUDIO_PICK (dünn, lädt den Host nach)
  shared/studio-logic.ts         rein: Entwurf, Verlauf, Suche/Gruppen, Palette, Verknüpfungen, Kopiername
  shared/color-math.ts           rein: HSV/HSL, Formate (+ color-math.cases.json)
  shared/studio-texts.ts         + .de/.es/.fr/.pl/.ru.ts (Kärtchen und Studio)
  host/theme-studio-host.ts      Root-Service im Hauptfenster: Sitzung, Vorschau, Speichern, Sperren, Flash
  host/pick/token-probe.ts       Sonde (rein) · probe-dom.ts (DOM-Adapter) · pick-overlay.ts/.css (Overlay, Kärtchen)
  window/studio-main.ts          bootstrapStudio()
  window/studio-app.ts/.css      Wurzel des Studio-Fensters
  window/studio.store.ts         Zustand des Studios
  window/studio-chrome.ts        neutrale Farben (E8)
  window/…                       Kopf, Werkzeugzeile, „An dieser Stelle“, Farbliste, Fußzeile,
                                 color-editor/ (Fläche, Regler, Felder, Palette, Kontrast)
```

```ts
abstract class ThemeStudioApi {
  abstract open(title: string): Promise<void>;                                  // Hauptfenster
  abstract subscribe(onEvent: (e: RelayEvent) => void): Promise<{ peerPresent: boolean }>;
  abstract hostSend(msg: HostMsg): Promise<void>;                               // Hauptfenster
  abstract send(msg: StudioMsg): Promise<void>;                                 // Studio
  abstract focusMain(): Promise<void>;                                          // beide
  abstract close(): Promise<void>;                                              // Studio
  abstract pickScreenColor(): Promise<string | null>;                           // Studio, 087
}

// host/theme-studio-host.ts (Root, nur im Hauptfenster)
class ThemeStudioHost {
  readonly active: Signal<boolean>;          // Sitzung läuft
  readonly dirty: Signal<boolean>;
  readonly pick: Signal<{ mode: PickMode; countdownMs: number }>;
  open(): Promise<void>;                     // prüft E6, ruft api.open, verbindet
  togglePick(): Promise<void>;               // THEME_STUDIO_PICK
}

// window/studio.store.ts (Root, nur im Studio)
class StudioStore {
  readonly base: Signal<Scheme | null>;
  readonly draft: Signal<StudioDraft>;       // { name, dark, tokens }
  readonly dirty, canUndo, canRedo, changed: Signal<…>;
  readonly editing: Signal<string | null>;   // Token im Editor
  readonly picked: Signal<readonly PickItem[]>;
  readonly pick: Signal<{ mode: PickMode; countdownMs: number }>;
  setColor(token: string, value: string, step: 'live' | 'commit'): void;   // live = während des Ziehens
  undo(): void; redo(): void; resetToken(token: string): void; resetAll(): void;
  startPick(mode: PickMode, delayMs?: number): void; stopPick(): void;
  flash(token: string): void;
  save(asCopy: boolean): Promise<void>; requestClose(): void;
}
```

Änderungen am Bestand: `ThemeService.lock` und `ThemeService.saveThemeChecked` (E22, `MAX_USER_THEMES = 50` wie Rust
`MAX_THEMES`); `MenuService` (`blocked` auch bei `StudioFocus.focused()`, `onNativeEvent` verwirft dann) und Rust
`forward_menu_event` (E21); `window_state::restore` mit Mindestgröße als Parameter (E20); `action-catalog.ts` + fünf
Sprachdateien; Keymaps ×3; `menu-model.ts`, `actions-menu-def.ts` (`OPENS_DIALOG`), Picker-Link; `main.ts`;
`app.config.ts` (Provider `ThemeStudioApi`); `fs.models.ts`/`fs-error.ts` + Texte (zwei neue Codes);
`mock-backend.js`; `catalogs.spec.ts`; `data-theme-tokens` an Terminal und Diagramm.

## 4. Oberfläche

### Studio-Fenster (380 × 680, in der Höhe und Breite ziehbar)

```
┌ Live-Farbeditor ─────────────────────────── ✕ ┐
│ Name [Norton (2)                    ]  ☾ dunkel│  Kopf: Name, hell/dunkel, „Kopie von ‚Norton‘ –
│ Kopie von „Norton“ – eingebaute Schemata       │  eingebaute Schemata bleiben unverändert“
│ bleiben unverändert                            │
├────────────────────────────────────────────────┤
│ [⌖ Zeiger ▾]   [↶] [↷]        ⚠ 2 Kontraste    │  Werkzeugzeile: Zeiger (▾: „in 3 Sekunden“),
├────────────────────────────────────────────────┤  Rückgängig, Wiederholen, Kontrast-Summe
│ AN DIESER STELLE                               │
│ ▣ Text         Text des gewählten Tabs         │  nach einem Klick mit dem Zeiger; die gewählte
│ ▣ Hintergrund  Hintergrund des gewählten Tabs ◂│  Zeile ist hervorgehoben
│ ▣ Linie        Akzentlinie                     │
├────────────────────────────────────────────────┤
│ Hintergrund des gewählten Tabs      ● geändert │  Farbeditor (Karte)
│ Aktives Panel · folgt: Listenhintergrund       │  Gruppe · Verknüpfung [Quelle bearbeiten] [Lösen]
│ ┌──────────────────────────────┐  ┌────┬────┐ │
│ │                              │  │alt │neu │ │  Fläche Sättigung × Helligkeit · alt | neu
│ │              ○               │  └────┴────┘ │
│ └──────────────────────────────┘               │
│ Farbton   ━━━━━━━━━━●━━━━━━━━━━━━━             │
│ Deckkraft ━━━━━━━━━━━━━━━━━━━━━━●  100 %       │
│ [HEX|RGB|HSL]  [#0000AA      ]   [⌖ Pipette ▾] │  Pipette ab 087 (aus dem Fenster / Bildschirm)
│ Im Schema benutzt  ▣▣▣▣▣▣▣▣▣▣▣▣ …              │
│ Kontrast  Text auf Tab 12,4 : 1 ✓ (min. 4,5)   │
│ [Zurücksetzen] [Im Fenster zeigen]             │
├────────────────────────────────────────────────┤
│ 🔎 Farbe suchen…        (Alle)(Geändert 3)(⚠ 2)│  Farbliste: Suche + Filter, Gruppen einklappbar
│ ▾ Allgemein                                    │
│   ▣ Fensterhintergrund             #f4f5f7     │
│   ▣ Text                           #1d2027  ●  │  ● = geändert, ⚠ = Kontrast
│ ▸ Dateiliste                                   │
├────────────────────────────────────────────────┤
│ 3 Änderungen          [Abbrechen] [Als Kopie speichern] │  Fußzeile; Hauptknopf rechts
└────────────────────────────────────────────────┘
```

- **Leerer Editor** (nichts gewählt): ein freundlicher Hinweis mit dem Zeiger-Knopf in groß – „Klicke auf **Zeiger**
  und dann auf eine Stelle im Hauptfenster – oder wähle unten eine Farbe.“
- **Fußzeile:** eingebaute Basis → `[Abbrechen] [Als Kopie speichern]`; eigenes Schema → `[Abbrechen] [Als Kopie]
  [Speichern]`. Ohne Änderungen heißt der linke Knopf „Schließen“ und „Speichern“ ist aus; „Als Kopie (speichern)“
  bleibt möglich (ein Schema nur duplizieren), solange der Name nicht leer ist. Hauptknopf ganz rechts und Standard
  (Marcs Dialogregeln), „Abbrechen“ statt „Schließen“, sobald es etwas zu verwerfen gibt. „Geändert“ heißt bei
  eingebauter Basis: Farben oder hell/dunkel weichen ab (der vorbelegte Kopiername zählt nicht); bei einem eigenen
  Schema zählt auch der Name.
- **Tastatur:** Tab-Reihenfolge Kopf → Werkzeugzeile → An dieser Stelle → Editor → Suche → Liste → Fußzeile.
  `Mod+Z`/`Shift+Mod+Z`, `Mod+S` = Hauptknopf, `Mod+F` = Suche, `Mod+W` = wie der Schließknopf, das Kürzel des
  Zeigers aus dem Hauptfenster (E21), Esc = Zeiger aus (sonst nichts – Esc schließt das Fenster nicht). Regler nach
  APG (`role="slider"`, Pfeile ±1, Shift ±10, Pos1/Ende), die Fläche ist ein Regler mit zwei Achsen (Pfeile
  links/rechts = Sättigung, hoch/runter = Helligkeit, `aria-valuetext`). Liste: Pfeile wandern durch die Zeilen (ein
  Tab-Stopp), Enter öffnet die Farbe, ↓ aus der Suche springt in die Liste.
- **Zustände:** „Verbinde …“ (bis `init`), Zeiger aktiv (Knopf gedrückt, Statuszeile „Zeiger aktiv – im Hauptfenster
  klicken · Esc“), Countdown (3 … 2 … 1), gespeichert („Gespeichert als ‚Norton (2)‘“, `role="status"`),
  Speichern fehlgeschlagen (Meldung, Entwurf bleibt), Hauptfenster weg (schließt sich).
- **Gestaltung:** ruhig und dicht wie ein Inspektor (Figma, Sketch, macOS-Farbwähler als Maßstab, nicht als Kopie):
  13 px Systemschrift, Zahlen und Werte in `--font-mono` mit Tabellenziffern, 8 px-Raster, Farbfelder 20 px mit 1 px
  Innenlinie (damit Weiß auf Weiß sichtbar bleibt) und Schachbrett unter Transparenz, Regler mit großem Griff
  (≥ 16 px) und Verlauf als Spur, sichtbarer Fokusring, keine Schatten-Orgien. Für die UI-Phasen den Skill
  `frontend-design` laden; Bilder aus dem E2E-Lauf ansehen und nachbessern (mindestens zwei Runden je Teil).

### Hauptfenster bei aktivem Zeiger

```
┌──────────────────────────────────────────────────────────────────────────────┐
│        ( ⌖ Farbzeiger – Fläche anklicken · ⌥ Zustand unter der Maus · Esc )  │  Hinweis-Pille, weicht
│                                                                              │  dem Zeiger aus
│  … App wie immer …            ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐                              │
│                               ╎ Docs          ╎  ← Ziel mit Rahmen           │
│                               └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘                              │
│                                 ┌──────────────────────────────────────────┐ │
│                                 │ ▣ Text         Text des gewählten Tabs   │ │  Kärtchen am Zeiger;
│                                 │ ▣ Hintergrund  Hintergrund des gew. Tabs │ │  nach dem Klick sind die
│                                 │ ▣ Linie        Akzentlinie               │ │  Zeilen Knöpfe
│                                 └──────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

Das Kärtchen und die Zeile oben benutzen feste, neutrale Farben (dunkles Kärtchen mit heller Schrift und Rand –
unabhängig vom Entwurf, wie E8). Texte im Kärtchen nur über `textContent`.

## 5. Sicherheitsmodell (Kurz; der Absatz kommt in `CLAUDE.md` §4)

- Das Zweitfenster lädt nur die eigene `index.html`, hat kein Capability und darf nur die Commands der Positivliste
  (`window_gate`, an einer Stelle, getestet). Es öffnet sich nur über `theme_studio_open` aus dem Hauptfenster.
- Hat das Zweitfenster den Fokus, löst kein Menüeintrag und kein Kürzel eine Aktion im Hauptfenster aus (E21): Rust
  verwirft die Ereignisse an der Quelle. Niemand kopiert, löscht oder benennt um, während er in einem Farbfeld tippt.
- Nachrichten zwischen den Fenstern sind typisiert, begrenzt und geprüft; sie tragen Farben, Token-Namen, einen
  Schemanamen – keine Pfade, keine Dateinamen, keine Texte aus dem DOM. Nichts wird geloggt.
- Farbwerte erreichen das DOM weiterhin nur über `ThemeService.apply` (`applicableToken`, `setProperty`).
- Geschrieben wird nur `themes.json`, nur über `ThemeService.saveTheme` im Hauptfenster, nur nach einem Klick auf
  einen Speicherknopf.
- Der Zeiger liest berechnete Stile, er ändert nichts dauerhaft; er läuft nur nach Start durch den Nutzer und endet
  mit dem Studio. Nicht über MCP: kein Tool öffnet das Studio, startet den Zeiger oder liest sein Ergebnis.
- Die Bildschirm-Pipette gibt genau eine Farbe zurück und zeigt die Lupe des Systems; kein Bildschirmfoto.
- CSP unverändert. Kein neues Crate, kein neues npm-Paket (nur Feature-Schalter von `objc2-app-kit`).

## 6. Tests

| Wo | Was |
|---|---|
| Rust `window_gate` | Hauptfenster alles; Studio genau die Liste; fremdes Label nichts; jeder Listenname steht im `generate_handler!` |
| Rust `theme_studio::messages` | jede Grenze (Name 101, 301 Tokens, schlechter Wert, schlechter Token-Name, 17 Zeiger-Zeilen, fremde Sprache, unbekanntes Feld) → `invalid_message`; gültige Beispiele gehen durch |
| Rust `theme_studio::hub` | `PeerReady` in beide Richtungen, Weiterleiten, falsche Seite, `dirty` aus `Draft`/`Patch`, `must_ask`, zweite Anfrage geht durch, fehlgeschlagenes Senden → nicht aufhalten, `KeepOpen` stellt die Frage wieder scharf, `studio_closed` → `PeerClosed` und Fokus-Merker aus, `take_quit`, `studio_focus` → `StudioFocus` an das Hauptfenster |
| Rust Menü (E21) | reine Entscheidung „Menü-Ereignis weiterleiten?“: mit Fokus im Studio nein, sonst wie bisher |
| Rust `window_state` | Mindestgröße als Parameter: Hauptfenster bleibt bei 640 × 400, Studio bei 340 × 520 |
| Rust `command_rules` | neue Command-Datei in `SOURCES`, alles `async` |
| TS `studio-logic` | Verlauf (Schritte bündeln, Grenze, Rückgängig über „Lösen“), `dirty`, Suche, Palette (Häufigkeit, gleiche Farbe in zwei Schreibweisen = ein Feld), Verknüpfungen (folgt/Folger, Zyklen), Kopiername |
| TS `color-math` | Fallkatalog (Hin und zurück für 20 Farben, Grau/Schwarz behalten Farbton, Formate, abgelehnte Eingaben, Ausgabe geht durch `tokenValueOk`) |
| TS `token-probe` | Fake-DOM: Marker → Token, Hintergrund-Kette bis zur deckenden Schicht, Rahmen nur in Kantennähe, „gemischt“ per Halbierung, `data-theme-tokens`, Scrollbar-Zone, keine Schemafarbe, Cache |
| TS Host | `peerReady` → `init` (nur Katalog-Tokens, `pickShortcut`); `patch`/`draft` → `preview` (gebündelt); `save` → `saveThemeChecked` (eingebaut: neu; eigenes: ersetzen; `asCopy`; Tokens außerhalb des Katalogs bleiben erhalten) → `saved` + `init`, bei Ablehnung `saveFailed` und alles bleibt; Basis verschwunden → neues Schema; `peerClosed`/`end` → `preview` null; Veto/`lock` (E6); Wechsel ohne Änderungen → `init`; `studioFocus` → `StudioFocus.focused`; Flash ändert den Entwurf nicht |
| TS Store/Komponenten | Zustände (Verbinden, leer, gewählt, Zeiger, Nachfrage, Speichern fehlgeschlagen), Tastatur der Regler und der Liste, Tasten des Studios (E21, auch das Kürzel aus `init`), Fußzeile je Basis, ungültige Eingabe, kein `innerHTML`, hell/dunkel folgt dem Schalter des Entwurfs |
| TS Bestand | `theme.service.spec` (`lock`; `saveThemeChecked`: 51. Schema → `too_many`, Schreibfehler → Liste und Auswahl wie vorher, ohne Backend kein Fehler; `saveTheme` unverändert), `menu.service.spec` (Fokus im Studio = `blocked`, `onNativeEvent` verwirft), `menu-model.spec`/`actions-menu.spec` (neue Einträge, Spiegel), `catalogs.spec` (Katalog vollständig), Keymaps eindeutig |
| E2E zwei Seiten | s. E18; zusätzlich Bilder für die Sichtprüfung |
| Echte App | Liste in 087 |

## 7. Risiken

| | Risiko | Umgang |
|---|---|---|
| R1 | macOS: Bewegungen erreichen das inaktive Hauptfenster nicht | E12 samt Rückfall; im echten Fenster prüfen |
| R2 | Kindfenster unter macOS wandert mit dem Hauptfenster und teilt dessen Vollbild-Space | gewollt; falls störend: ohne `parent`, dafür beim Fokuswechsel nach vorn holen – als Abweichung festhalten |
| R3 | Sonde in WKWebView langsamer als in Chrome | messen; nur abfragen, wenn die Maus ≥ 40 ms ruht; Cache je Element |
| R4 | Budget des Hauptbündels | E17, `pnpm build` prüfen |
| R5 | Windows/Linux nur kompiliert (CI, `pnpm rust:cross`), nicht gesehen | im Bericht nennen; plattformneutral bauen |
| R6 | `EyeDropper` fehlt in WebView2 | nur anbieten, wenn vorhanden |
| R7 | `NSColorSampler` über `objc2` braucht `unsafe` | eng in `platform/color_sampler.rs`, Main-Thread, Test nur `--ignored` von Hand |
| R8 | Titelleiste des Studios folgt dem Erscheinungsbild der App (macOS/Linux app-weit) und kann anders getönt sein als sein Inhalt | hingenommen (E8); stört es, ist ein Erscheinungsbild je Fenster ein eigener Prompt (Plattformcode) |
| R9 | E21 lässt sich nur im echten Fenster sehen: native Kürzel entstehen im Betriebssystem, nicht im DOM – weder das Chrome-E2E noch der Debug-Treiber können sie auslösen | Rust-Entscheidung und `MenuService` einzeln getestet; Punkt in der Abnahmeliste (087) |

## 8. Nicht in diesem Epic

- Schrift, Schriftgröße, Schatten im Studio; neue Verknüpfungen anlegen; automatische Kontrast-Korrektur.
- Änderungen am Dialog „Colour schemes…“ und am Picker (außer Sperre und Link).
- Entwurf über einen Neustart retten; mehrere Studio-Fenster; Studio über MCP.
- Bildschirm-Pipette unter Linux (Portal) – möglicher Folge-Prompt.
- Erscheinungsbild (hell/dunkel) je Fenster in Rust; der stille Verlust des 51. Schemas im alten Dialog und beim
  Import (Befund, `TODO.md`).
- Neue Farb-Tokens oder Schemata.

## Fortschritt

- [x] 084 Fenster, Relay, Sitzung
- [x] 085 Zeiger
- [x] 086 Farbeditor
- [x] 087 Pipette, Feinschliff, Doku, Abschluss (Abnahme im echten Fenster: Liste in 087)

## Entscheidungen bei der Umsetzung

- **Beenden mit `⌘Q` (E7):** Der Beenden-Eintrag des Systems schickt `terminate:`, und tao kennt kein
  `applicationShouldTerminate` – die App endete ohne `CloseRequested`/`ExitRequested`, also ohne jede Nachfrage (auch
  die nach laufenden Jobs kam so nie). „Beenden“ ist jetzt ein eigener Eintrag (`app_menu::QUIT_ID`, `⌘Q`), der das
  Hauptfenster schließt. Offen: „Beenden“ im Dock-Menü geht weiter ohne Nachfrage.
- **Reihenfolge der Nachrichten (E3):** Commands laufen auf mehreren Threads und können sich überholen. Die Fassade
  schickt deshalb eine nach der anderen (`core/themestudio/outbox.ts`) und legt Wartendes zusammen.
- **Marker der Sonde (E9):** mit nichtlinearer Prüfziffer im Blauanteil statt festem `254` – sonst sieht die Mischung
  zweier Marker wie ein dritter aus (vom Test gefunden).
- **Review 084 (frischer Agent):** 14 Befunde, alle behoben (u. a. `⌘Q`, Einstellungen umgingen das Veto,
  hängendes Speichern, Nachfrage überlebte ihren Anlass, verschluckter Fehler beim Speichern einer unveränderten
  Kopie, getippter Wert ohne Enter ging beim Speichern verloren).
- **Sonde ohne Übergänge (E9):** `transition: none` gilt, solange der Zeiger an ist, nicht nur je Abfrage – sonst
  startet jede Abfrage an Knöpfen und Feldern eine Animation von der Markerfarbe zurück (E2E und Review 085).
  Animationen bleiben an; sie begännen sonst nach jeder Abfrage von vorn.
- **Fenstergröße (E1):** 380 × 760 statt 680: darunter begann die Farbliste erst außerhalb des Fensters.
- **„Zeiger in 3 s“ (E10)** ist ein eigener Knopf statt eines Menüs am Zeiger-Knopf (ein Klick weniger).
- **Zeilen im Kärtchen und „An dieser Stelle“** sind zweizeilig: „Hintergrund“ gibt es in elf Gruppen, erst mit der
  Gruppe ist der Name eindeutig.
- **Native Menüleiste (E21)** ist auch bei aktivem Zeiger gesperrt (`StudioFocus.pointing`).
- **Review 085 (frischer Agent):** 12 Befunde, alle behoben (u. a. Übergänge, falsche Farbe im Speicher-Diagramm,
  Meldungen vom Hinweis verdeckt, gehaltenes Kürzel, Farben aus `box-shadow`/Verläufen, Ziehen über den Start hinweg).
- **Farbwert im Editor (E13):** `EditorColor {hsv, hsl, a}` statt HEX – sonst verlieren Regler bei Grau den Farbton und
  runden bei jedem Schritt.
- **Verknüpfungszeile (E14)** bleibt nach dem Lösen stehen („folgte …“, „Wieder verknüpfen“): sonst springt der Editor
  unter dem Regler, an dem gerade gezogen wird.
- **Palette (E13)** behält ihre Reihenfolge, solange dieselbe Farbe bearbeitet wird, und zeigt 25 Farben + „+n“.
- **Gehaltene Pfeiltaste** am Regler = ein Rückgängig-Schritt, wie ein Zug mit der Maus.
- **Review 086 (frischer Agent):** 11 Befunde behoben, je Befund erst ein roter Test (kritisch: ein getippter Wert ohne
  Enter landete beim Wechsel in der falschen Farbe).
- **Pipette (E15)** sind zwei Knöpfe („Aus dem Hauptfenster“, „Vom Bildschirm“) statt eines Menüs. `block2` ist jetzt
  direkte Abhängigkeit (war im Baum).
- **Fensterlage (E20)** unter macOS in Punkten: Pixel zweier Bildschirme mit verschiedener Skalierung überlappen. Bei
  schlafendem Bildschirm meldet macOS keinen Monitor – dann gilt die Standardlage (vom App-Check gefunden; der Check
  weckt den Bildschirm deshalb).
- **Pipette nimmt mit einem Klick die markierte Zeile (E15):** Das Kärtchen folgt der Maus, ein Klick auf eine Zeile wäre
  also nie möglich gewesen. Markiert ist die oberste Farbe (auch eine feste), Mausrad oder `↑` `↓` wählen eine andere.
  Danach hat das Studio wieder die Tastatur; der Rest eines Doppelklicks erreicht die App nicht.
- **Entwurf übersteht ein Neuladen des Studios (E7):** `init` bringt einen ungespeicherten Entwurf mit
  (`init.draft`); das WebView-Menü („Neu laden“), F5 und `Mod+R` sind im Studio gesperrt.
- **Bildschirm-Pipette** behält die Deckkraft der bearbeiteten Farbe.
- **Speichern des aktiven eigenen Schemas** beendet „System folgen“ nicht; eine Kopie wird wie in E5 fest gewählt.
- **Schluss-Review (frischer Agent):** nichts Kritisches, 3 wichtige Befunde und 4 kleine behoben, je Befund erst rot.
  Offen: Nach einem Absturz der Hauptseite verbindet sich das Studio erst über seine Aktion neu; mögliches Aufblitzen
  an der ersten Stelle vor der gemerkten (nicht gesehen, nur vermutet).

## Nach der ersten Abnahme (2026-12-24, Wünsche von Marc)

- **Andere mit dieser Farbe finden:** Verglichen wird das Aussehen (aufgelöste Farbe mit Deckkraft), nicht die
  Schreibweise. Ein Klick wählt alle, einzelne lassen sich abwählen. Die Liste bleibt, wie sie gefunden wurde, auch wenn
  die Farben danach auseinandergehen. Alles, was den Wert setzt (Regler, Felder, benutzte Farben, Pipetten, „vorher“,
  Zurücksetzen), gilt für alle gewählten und ist ein Schritt im Verlauf. Wer einer gewählten Farbe folgt, ändert sich über
  seine Verknüpfung mit und wird nicht überschrieben; „Lösen“ gilt nur für die eine Farbe. Endet mit einer anderen Farbe.
  Der Knopf bleibt auch bei null Treffern stehen – beim Ziehen darf nichts verrutschen.
- **Fenster nach unten vergrößern:** Griff am unteren Rand (ziehen, `↑` `↓`, `Ende`, Doppelklick = bis zum
  Bildschirmrand). Erste Höhe 960 statt 760, höchstens so hoch wie der Bildschirm.
- **Behobener Fehler:** Ohne `title_bar_style` legt Tauri unter macOS die Seite unter die Titelleiste; „Innenhöhe“ war
  dann die Außenhöhe, der Seite fehlten 32 px. Der App-Check misst die Höhe der Seite, sobald der Bildschirm nicht
  gesperrt ist – vorher war er immer gesperrt.
