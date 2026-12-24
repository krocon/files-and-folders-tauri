# Live-Farbeditor („Theme-Studio“) – Umsetzungsplan für die Prompts 084–087

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (eine Sitzung, Aufgabe für Aufgabe) to
> implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Reviews laufen über frische
> Subagenten (superpowers:requesting-code-review), UI-Aufgaben mit dem Skill `frontend-design`.

**Goal:** Ein zweiter Farbschema-Editor in einem eigenen Fenster: die App bleibt sichtbar und bedienbar, ein Zeiger
zeigt für jede angeklickte Fläche ihre Farben, und jede Änderung (Text, Regler, Pipette, benutzte Farben) ist sofort im
Hauptfenster zu sehen. Gespeichert wird als Kopie bzw. in das eigene Schema.

**Architecture:** Rust erzeugt ein Zweitfenster (`theme-studio`) und vermittelt typisierte, geprüfte Nachrichten
zwischen beiden Fenstern (Hub mit `Channel`s); eine zentrale Positivliste lässt das Zweitfenster nur die
`theme_studio_*`-Commands rufen. Der Entwurf lebt im Studio-Fenster; ein Host im Hauptfenster wendet ihn über
`ThemeService.preview` an, speichert über `ThemeService.saveTheme` und führt den Zeiger aus (Overlay + Sonde mit
Markerfarben).

**Tech Stack:** Rust (std, serde; kein neues Crate – nur Features von `objc2-app-kit`), Tauri 2, Angular 22 (Signals,
zoneless, OnPush), Vitest, Playwright (vorhanden) für das Zwei-Seiten-E2E.

**Spec:** [084-theme-studio.design.md](084-theme-studio.design.md) (Entscheidungen E1–E20, Verträge §3, Oberfläche §4).
Aufträge: [084](084-theme-studio-fenster.md) (Aufgaben 0–11), [085](085-theme-studio-zeiger.md) (12–16),
[086](086-theme-studio-farbeditor.md) (17–21), [087](087-theme-studio-pipette-abschluss.md) (22–26).
Regeln: `CLAUDE.md`, `prompts/000-arbeitsweise.md`.

## Start-Kommando (Marc)

```text
Lies prompts/000-arbeitsweise.md und prompts/done/084-theme-studio.plan.md und setze den Plan ab der ersten offenen Aufgabe vollständig und selbständig um (Prompts 084 → 085 → 086 → 087, Branch feat/theme-studio). Design und Plan sind freigegeben: kein Haltepunkt, keine Rückfragen. Höre erst auf, wenn alle Aufgaben abgehakt sind und der Abschlussbericht steht.
```

Dasselbe Kommando setzt eine unterbrochene Sitzung fort (Haken und Protokoll unten zeigen den Stand).

## Arbeitsweise für diesen Lauf (ergänzt `000-arbeitsweise.md`)

- **Kein Haltepunkt nach Phase 1.** Phase 1 ist erledigt (Design liegt vor); zu Beginn jedes Prompts das Design
  gegen den Code lesen und Abweichungen unter „Entscheidungen bei der Umsetzung“ im Design festhalten.
- **Nicht fragen, entscheiden.** Trägt eine Annahme des Designs nicht: den dort genannten Rückfall nehmen, sonst die
  einfachste Lösung, die die Akzeptanzkriterien hält; Entscheidung mit Grund ins Design, weiter. Angehalten wird nur
  für etwas, das außerhalb dieses Auftrags Daten zerstört oder Zugriff braucht, den es nicht gibt.
- **Zeitkasten:** Für die Aufgaben 11 (Rauchtest der echten App) und 23 (Bildschirm-Pipette) je höchstens ein
  ernsthafter Anlauf mit einer Nachbesserung; trägt es dann nicht, den beschriebenen Rückfall nehmen und als „offen“
  dokumentieren.
- **Ein Branch** `feat/theme-studio` für alle vier Prompts (Abweichung von „ein Branch je Prompt“: die Teile sind nur
  zusammen sinnvoll). Commit nach jeder grünen Aufgabe; nach jeder Aufgabe den Haken hier setzen und im Protokoll eine
  Zeile ergänzen (im selben Commit).
- **Push:** nach dem letzten Commit jedes Prompts `git push -u origin feat/theme-studio`; nach 084 einen **Draft-PR**
  gegen `main` öffnen (wie bei 083), damit die CI Windows und Linux baut. Zwischen den Pushes nicht nachschieben
  (jeder Push bricht den laufenden CI-Lauf ab). Roter macOS-Job mit „not acquired“ → `gh run rerun <id> --failed`.
  **Kein Merge, kein Release, kein Force-Push.**

## Global Constraints

- Kein neues Crate, kein neues npm-Paket. Erlaubt: Features `NSColorSampler`, `NSColor`, `NSColorSpace`, `block2` von
  `objc2-app-kit` (macOS, Aufgabe 23) – in `docs/architecture.md` begründen.
- Fenster-Label `theme-studio`; Fenstergröße 380 × 680, Minimum 340 × 520; Kind des Hauptfensters; **nicht**
  `always_on_top`; `acceptFirstMouse` des Hauptfensters bleibt unverändert.
- Das Zweitfenster ruft **nur** Commands aus `window_gate::STUDIO_COMMANDS`; es bekommt kein Capability und stellt
  keine der bestehenden `*Api`-Fassaden bereit. `capabilities/default.json` bleibt, wie es ist.
- Das Fenster wird nur im asynchronen Command gebaut, nie in einem synchronen Command oder Event-Handler.
- Hat das Studio den Fokus, löst kein Menüeintrag und kein Kürzel eine Aktion im Hauptfenster aus (E21): Rust
  verwirft Menü-Ereignisse an der Quelle, der `MenuService` behandelt es wie einen offenen Dialog.
- Hell/dunkel der Studio-Oberfläche kommt vom Schalter „dunkel“ des Entwurfs; `prefers-color-scheme` wird im Studio
  nicht gelesen (E8).
- Der Host speichert nur über `ThemeService.saveThemeChecked`; `saveTheme` und seine Rufer bleiben unverändert (E22).
- Über das Relay gehen nur die Tokens des Katalogs; was die Basis darüber hinaus trägt, behält der Host (E4).
- Grenzen der Nachrichten: Name ≤ 100 Zeichen · ≤ 300 Tokens, je `themes::token_name_ok` + `themes::token_ok` ·
  `taken_names` ≤ 200 · Zeiger-Zeilen ≤ 16, Wert = Farbe · `message` ≤ 300 · `delay_ms` ≤ 10 000 · Titel ≤ 80 ·
  `pick_shortcut` ≤ 40 · Sprache ∈ `en de fr es pl ru` · Plattform ∈ `macos windows linux`. Verstoß →
  `invalid_message`.
- Nachrichten, Farbwerte und Zeiger-Ergebnisse nie loggen; im Kärtchen und im Studio nur `textContent`.
- Farbwerte, die das Studio erzeugt: deckend `#rrggbb`, sonst `rgb(r g b / a)` mit a auf drei Stellen; jede Ausgabe
  besteht `tokenValueOk`.
- Hauptbündel: `pnpm build` ohne Budget-Warnung (`initial` < 4,5 MB). Host und Studio sind je ein Lazy-Chunk.
- Commands `async` bzw. `#[tauri::command(async)]`; neue Command-Dateien in `commands::command_rules::SOURCES`.
- DTOs Rust ↔ TS von Hand synchron; die gemeinsame Beispieldatei `src-tauri/src/theme_studio/testdata/messages.json`
  wird von einem Rust-Test und einer TS-Spec gelesen.
- Texte in sechs Sprachen (`studio-texts.ts` + `.de/.es/.fr/.pl/.ru.ts`, Aktions-Labels in den sechs
  `action-catalog*.ts`); Katalog in `core/i18n/catalogs.spec.ts` importieren; keine Texte in Modul-Konstanten kopieren.
- Marcs Dialogregeln: Hauptknopf rechts und Standard · „Abbrechen“ statt „Schließen“, wenn etwas verworfen wird · eine
  Fenstergröße · Verwerfen ist nie der Standardknopf.
- Nicht anfassen: Dialog „Colour schemes…“ und Picker (außer Sperre E6 und dem Link im Picker), `themes.json`-Format,
  die Schemata selbst.
- Prüfen je Aufgabe – Rust: `cd src-tauri && cargo fmt && cargo clippy --all-targets -- -D warnings && cargo test
  --lib <filter>`; Frontend: `pnpm format:check && pnpm lint && pnpm test && pnpm build`; E2E:
  `node scripts/theme-studio-e2e.mjs --chrome`. `pnpm check` scheitert lokal bekanntlich an `notices:check`
  (pnpm-Store) – in Aufgabe 0 feststellen, ob das noch so ist; dann kein Befund.
- Commit-Texte englisch, Conventional Commits, Abschlusszeile `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.

## Review Focus

1. **Studio verschwindet mitten im Ziehen / eine Seite lädt neu** – nach `peerClosed` bleibt keine Vorschau stehen;
   nach erneutem Verbinden (`init` → `draft`) liegt der Entwurf wieder an (Tests in Aufgabe 3, 6, 8).
2. **Beenden mit ungespeichertem Entwurf, „Weiter bearbeiten“, später erneut schließen** – es wird wieder gefragt;
   ein zweiter Versuch *während* der Frage geht durch; niemand bleibt gefangen (Aufgabe 3, 4, 8).
3. **Schema aus `var()`-Ketten** (gewählter Tab folgt der Liste): Ändern löst nur diese Farbe, Rückgängig stellt die
   Verknüpfung wieder her, gespeichert wird die Differenz, der Kontrast rechnet auf aufgelösten Werten (Aufgabe 7, 19).
4. **Zeiger auf Flächen ohne Schemafarbe** (feste Farbe, Verlauf, Bild, Element ohne Größe, das Overlay selbst): Zeile
   „keine Schemafarbe“, kein Fehler, `html.fnf-probing` bleibt nie stehen (Aufgabe 12, 13).
5. **60 Reglerschritte je Sekunde bei beschäftigtem Hauptfenster** – die Vorschau zeigt je Bild den letzten Stand,
   keine wachsende Schlange, nach dem Loslassen gilt der zuletzt gesendete Wert (Aufgabe 6, 18).
6. **Tasten, während das Studio den Fokus hat** (`⌘R`, `⌘F`, F8, `⌘V` und `⌘Z` in einem Feld, `⌘W`): nichts davon
   wirkt im Hauptfenster; Einfügen und Rückgängig arbeiten im Feld, `⌘W` fragt wie der Schließknopf (Aufgabe 3, 4,
   6, 8 – am echten Fenster nur über die Abnahmeliste in 087 zu sehen).

---

## Prompt 084 – Fenster, Relay, Sitzung

### Task 0: Start

- [x] Stand prüfen: gibt es `feat/theme-studio` oder Haken in diesem Plan? Dann dort weitermachen.
- [x] `git switch -c feat/theme-studio main`; die sechs Dateien `prompts/084-*.md`, `085-*`, `086-*`, `087-*` und
  `prompts/README.md` einchecken: `docs(prompts): 084–087 live colour editor – design, plan, prompts`.
- [x] `node -v` (≥ 22.22.3), `pnpm -v`, `cargo -V`; `pnpm install --frozen-lockfile` nur, wenn `node_modules` fehlt.
- [x] `pnpm check` einmal laufen lassen, Ergebnis ins Protokoll (rote Schritte vor dem Start sind ein eigener Befund).
- [x] `CLAUDE.md` und das Design vollständig lesen; dazu `core/theme/theme.service.ts`, `theme-logic.ts`, `tokens.ts`,
  `features/themes/theme-dialog.ts`, `src-tauri/src/lib.rs`, `commands.rs` (`subscribe_jobs`, `set_window_chrome`,
  `command_rules`), `scripts/screenshots/mock-backend.js` (Ende: `__TAURI_INTERNALS__`), `scripts/mcp-e2e.mjs`.

### Task 1: Fenster-Schranke und Fehlercodes

**Files:** Create `src-tauri/src/window_gate.rs` · Modify `src-tauri/src/lib.rs`, `src-tauri/src/error.rs`,
`src/app/core/fs/fs.models.ts`, `src/app/core/fs/fs-error.ts`, `fs-error-texts*.ts`, `fs-error.spec.ts`

**Interfaces – Produces:** `window_gate::{STUDIO_WINDOW, STUDIO_COMMANDS, allowed(window: &str, command: &str) -> bool}`;
`FsErrorCode::{WindowNotAllowed, InvalidMessage}` = `window_not_allowed`, `invalid_message` (Rust + TS + Text).

- [x] Tests zuerst (`window_gate`): `main_may_call_everything` (`allowed("main", "start_job")`);
  `studio_may_call_only_its_list` (jeder Eintrag `true`; `list_directory`, `start_job`, `run_shell`, `save_themes`,
  `theme_studio_open`, `theme_studio_host_send` → `false`); `unknown_windows_may_call_nothing` (`"other"`, `""`).
  TS: `describeFsError` kennt beide Codes (eigener Text, nicht Rusts `message`).
- [x] Rot sehen, dann implementieren. `STUDIO_COMMANDS` = `theme_studio_subscribe`, `theme_studio_send`,
  `theme_studio_close`, `theme_studio_focus_main`, `theme_studio_pick_screen_color`; im Debug-Build zusätzlich
  `debug_report` (Aufgabe 11, `#[cfg(debug_assertions)]`).
- [x] `lib.rs`: den Handler umschließen –

  ```rust
  fn typed<R: tauri::Runtime, F: Fn(tauri::ipc::Invoke<R>) -> bool + Send + Sync + 'static>(f: F) -> F { f }
  let commands = typed::<tauri::Wry, _>(tauri::generate_handler![ /* wie bisher */ ]);
  // …
  .invoke_handler(move |invoke| {
      let label = invoke.message.webview().label().to_string();
      if !window_gate::allowed(&label, invoke.message.command()) {
          invoke.resolver.reject(FsError::new(FsErrorCode::WindowNotAllowed, "This window may not call that command", None));
          return true;
      }
      commands(invoke)
  })
  ```

  (API am Tauri der `Cargo.lock` prüfen; trägt `typed` nicht, den Typ auf andere Weise festlegen – die Schranke
  bleibt an dieser einen Stelle.)
- [x] Rust- und Frontend-Checks grün; Commit `feat(theme-studio): window gate – a second window may only call its own commands`.

### Task 2: Nachrichten

**Files:** Create `src-tauri/src/theme_studio/mod.rs`, `messages.rs`, `testdata/messages.json` · Modify `lib.rs`
(`pub mod theme_studio;`), `themes.rs` (`pub(crate) fn color_value_ok(v: &str) -> bool`)

**Interfaces – Produces:** Typen und Grenzen aus Design §3 (`PickMode`, `Role`, `PickItem`, `Scheme`, `StudioMsg` inkl.
`KeepOpen`, `HostMsg` mit `Init.pick_shortcut`, `RelayEvent` inkl. `StudioFocus`), `check_studio(&StudioMsg) ->
Result<(), FsError>`, `check_host(&HostMsg) -> Result<(), FsError>`, `MAX_ITEMS = 16`, `MAX_TAKEN_NAMES = 200`,
`MAX_DELAY_MS = 10_000`, `MAX_MESSAGE_LEN = 300`, `MAX_SHORTCUT_LEN = 40`.

- [x] `testdata/messages.json` anlegen: `{ "studio": [ … ], "host": [ … ], "relay": [ … ] }`, je Variante ein
  gültiges Beispiel in der Form des Frontends (`{"type":"patch","tokens":{"--color-list-bg":"#ff0000"},"dirty":true}`).
- [x] Tests zuerst: `fixture_round_trips` (jedes Beispiel deserialisiert, besteht `check_*`, serialisiert wieder
  gleich); `rejects_unknown_fields`; je Grenze ein Fall → `InvalidMessage`: Name 101 Zeichen · 301 Tokens · Wert
  `red; x` · Token-Name `color-bg` · Wert eines Farb-Tokens `12px` · 17 Zeiger-Zeilen · Zeilen-Wert `url(x)` ·
  `delay_ms` 10 001 · Sprache `it` · Plattform `beos` · `id` `Bad Id` · `message` 301 Zeichen · 201 Namen ·
  `pick_shortcut` 41 Zeichen oder mit Steuerzeichen. Ein `Init` mit den 139 Tokens des Katalogs geht durch.
- [x] Implementieren (`#[serde(tag = "type", rename_all = "camelCase", deny_unknown_fields)]`), grün, Commit
  `feat(theme-studio): typed and bounded messages between the two windows`.

### Task 3: Hub

**Files:** Create `src-tauri/src/theme_studio/hub.rs` · Modify `theme_studio/mod.rs`

**Interfaces – Produces:** `trait Sink { fn send(&self, event: &RelayEvent) -> bool }`, `enum Side { Main, Studio }`,
`Hub::{default, subscribe(side, Arc<dyn Sink>) -> bool, from_studio, from_host, studio_closed, must_ask,
request_close(quit: bool) -> bool, take_quit() -> bool, studio_focus(focused: bool), studio_focused() -> bool}`
(Semantik: Design §3 „Der Hub im Einzelnen“, E21).

- [x] Tests zuerst (Sink = Vektor hinter einem Mutex, wahlweise „tot“): `peer_ready_goes_to_the_other_side` (beide
  Reihenfolgen; Rückgabe `true`, wenn die Gegenseite schon da ist); `forwards_in_order`;
  `drops_messages_without_a_peer` (kein Fehler); `rejects_invalid_messages` (nichts wird weitergeleitet);
  `tracks_dirty_from_draft_and_patch`; `asks_once_then_lets_through` (`must_ask` → `request_close(false)` = `true`,
  Studio bekam `CloseRequested { quit: false }`; danach `must_ask` = `false`); `keep_open_reopens_the_question`
  (nicht weitergeleitet; `must_ask` wieder `true`; `take_quit` = `false`); `quit_is_remembered` (`request_close(true)`
  → `take_quit` einmal `true`); `failed_send_does_not_hold_back` (`request_close` = `false`, wenn der Sink `false`
  liefert – echte Kanäle tun das für eine verschwundene Seite nicht, dafür gibt es die Regel mit dem zweiten Versuch);
  `studio_closed_tells_main` (`PeerClosed`, `dirty` = `false`, Fokus-Merker aus, neues Abonnieren des Hauptfensters
  bekommt kein `PeerReady`); `resubscribing_main_gets_peer_ready_at_the_studio` (Review Focus 1);
  `focus_is_remembered_and_forwarded` (`studio_focus(true)` → `studio_focused()` und `StudioFocus { focused: true }`
  beim Hauptfenster; ohne verbundenes Hauptfenster nur gemerkt – Review Focus 6).
- [x] Implementieren, grün, Commit `feat(theme-studio): relay hub with close and quit questions`.

### Task 4: Commands, Fensterbau, Lebenslauf

**Files:** Create `src-tauri/src/commands/theme_studio.rs` · Modify `src-tauri/src/commands.rs` (`pub mod
theme_studio;`, `command_rules::SOURCES`), `lib.rs` (State, Commands, `on_window_event`, `RunEvent::ExitRequested`),
`window_gate.rs` (Test)

**Interfaces – Produces:** `ThemeStudioState { hub: Arc<Hub> }`; Commands laut Design §3 (`theme_studio_open(title)`,
`theme_studio_subscribe(on_event) -> SubscribeInfo { peer_present }`, `theme_studio_host_send(msg)`,
`theme_studio_send(msg)`, `theme_studio_focus_main()`, `theme_studio_close()`); rein:
`title_ok(&str) -> bool`, `initial_position(main: Rect, monitor: Rect, size: (f64, f64)) -> (f64, f64)`,
`menu_event_passes(studio_focused: bool) -> bool` (E21).

- [x] Tests zuerst: `title_ok` (81 Zeichen, Steuerzeichen, leer → `false`); `initial_position`: Platz rechts →
  `x = main.right + 12`, `y = main.top`; kein Platz → `x = main.right - 380 - 24`, `y = main.top + 64`; Ergebnis liegt
  im Monitor; `menu_event_passes(true)` = `false`, `(false)` = `true`, und `forward_menu_event` fragt es (Quelltext-
  Test: der Aufruf steht vor dem Senden – Review Focus 6);
  `window_gate::every_listed_command_is_registered` (jeder Name außer dem aus Aufgabe 23 steht in
  `include_str!("lib.rs")`; der Test nennt die Ausnahme bis Aufgabe 23 ausdrücklich); `command_rules` grün.
- [x] Implementieren. `theme_studio_open`: nur Hauptfenster; existiert das Fenster → `set_focus`; sonst bauen mit den
  Schaltern aus E1 – **im asynchronen Command**, nie in einem synchronen Command oder Event-Handler (unter Windows
  blockiert `WebviewWindowBuilder` dort). `theme_studio_subscribe`: Label `main` → `Side::Main`, `theme-studio` →
  `Side::Studio`, sonst `WindowNotAllowed`. `ChannelSink(Channel<RelayEvent>)`.
- [x] `lib.rs`: Studio `CloseRequested` → `if hub.must_ask() && hub.request_close(false) { api.prevent_close() }`;
  Studio `Destroyed` → `hub.studio_closed()`; Studio `Focused(f)` → `hub.studio_focus(f)`; Hauptfenster
  `CloseRequested` und `RunEvent::ExitRequested` **vor** der Job-Prüfung → `if hub.must_ask() &&
  hub.request_close(true) { prevent; Studio nach vorn; return }`; schließt das Hauptfenster wirklich, das Studio
  zerstören. `theme_studio_close`: Studio zerstören; `if hub.take_quit()` → `main.close()` (läuft danach durch die
  Job-Prüfung). `commands::forward_menu_event`: `if !menu_event_passes(hub.studio_focused()) { return }`.
- [x] `cargo build`, clippy, Tests grün; Commit `feat(theme-studio): second window, commands and its life cycle`.

### Task 5: Frontend-Kern

**Files:** Create `src/app/core/window/window-kind.ts` (+ `.spec.ts`),
`src/app/core/themestudio/{theme-studio.models.ts, theme-studio-api.ts, studio-focus.ts, contract.spec.ts}`,
`src/testing/fake-theme-studio-api.ts` (+ `.spec.ts`) · Modify `src/main.ts`, `src/app/app.config.ts`

**Interfaces – Produces:** `windowKind(): 'main' | 'theme-studio'`; DTOs wie Rust (`StudioMsg`, `HostMsg`,
`RelayEvent` inkl. `studioFocus`, `PickItem`, `Scheme`, `PickMode`, `Role`) samt `STUDIO_MSG_TYPES`,
`HOST_MSG_TYPES`; `ThemeStudioApi` (Design §3) + `TauriThemeStudioApi`; `StudioFocus` (`providedIn: 'root'`,
`readonly focused = signal(false)`); `FakeStudioRelay { main: ThemeStudioApi; studio: ThemeStudioApi; opened:
string[]; focusMainCalls: number; sent: { toMain: StudioMsg[]; toStudio: HostMsg[] }; destroyStudio(): void;
askClose(quit: boolean): void; focusStudio(focused: boolean): void }`.

- [x] Specs zuerst: `window-kind` (Label `theme-studio` → `'theme-studio'`; kein `__TAURI_INTERNALS__`, Label `main`,
  fremdes Label → `'main'`); `contract.spec` liest `messages.json` (`node:fs`, `// @ts-expect-error` am Import wie
  `builtin-themes.spec.ts`): die Menge der `type`-Werte je Richtung = `STUDIO_MSG_TYPES` / `HOST_MSG_TYPES`, die
  Feldnamen jedes Beispiels sind die des TS-Typs; Fake: `main.hostSend(x)` kommt beim Studio als `{ type: 'host', msg:
  x }` an, zweites `subscribe` löst `peerReady` bei der ersten Seite aus, `studio.close()` → `peerClosed` beim
  Hauptfenster, `askClose(true)` → `closeRequested` beim Studio.
- [x] Implementieren. `main.ts`: `windowKind() === 'theme-studio'` → `import('./app/features/theme-studio/window/
  studio-main').then((m) => m.bootstrapStudio())`, sonst unverändert. Bis Aufgabe 8 existiert `studio-main.ts` als
  Platzhalter, der „Live colour editor“ als Text zeigt.
- [x] Frontend-Checks grün (Budget prüfen); Commit `feat(theme-studio): frontend core – window kind, relay facade, fake`.

### Task 6: ThemeService (Sperre, geprüftes Speichern), Menü-Sperre, Host im Hauptfenster

**Files:** Modify `src/app/core/theme/theme.service.ts` (+ Spec), `src/app/features/menus/menu.service.ts` (+ Spec),
`TODO.md` · Create `src/app/features/theme-studio/host/theme-studio-host.ts` (+ `.spec.ts`)

**Interfaces – Consumes:** `ThemeStudioApi`, `FakeStudioRelay`, `StudioFocus`, `ThemeService.{preview, active, themes}`.
**Produces:** `ThemeService.lock: WritableSignal<(() => string) | null>`; `ThemeService.saveThemeChecked(draft:
ThemeDraft, id?: string, select = true): Promise<string>` und `MAX_USER_THEMES = 50` (E22); `MenuService`: `blocked`
auch bei `StudioFocus.focused()`; `ThemeStudioHost { active, dirty, pick, open(): Promise<void>, togglePick():
Promise<void> }` (`providedIn: 'root'`, nur per `import()` geladen).

- [x] Specs zuerst – ThemeService: mit `lock` ändern `select`, `next`, `followSystem`, `deleteTheme`, `importFile`
  nichts und melden den Text. `saveThemeChecked`: Erfolg wie `saveTheme` (gleiche Id-, Namens- und Differenz-Regeln);
  bei 50 eigenen Schemata lehnt ein **neues** mit `too_many` ab, das Ersetzen eines vorhandenen geht weiter;
  schlägt `api.save` fehl, lehnt es mit diesem Fehler ab und `userThemes()` und `selection()` sind wie vorher; ohne
  Backend (`no_backend`) kein Fehler; `saveTheme` selbst verhält sich wie bisher (bestehende Specs unverändert grün).
- [x] Specs zuerst – MenuService: `StudioFocus.focused` = `true` → der native Spec ist `blocked` (alle Aktionen
  `enabled: false`, System-Einträge bleiben) und `onNativeEvent` führt nichts aus; zurück auf `false` → wie vorher.
- [x] Specs zuerst – Host (Bild-Takt als injizierbare Funktion): `open()` → `relay.opened` hat den Titel;
  `peerReady` – oder `peerPresent` schon beim Abonnieren – → `init` mit den **Katalog-Tokens** (vollständig, keine
  anderen), `builtIn`, allen Namen, Sprache, Plattform und `pickShortcut` (in 084 immer `null`; ab Aufgabe 15 die
  erste Bindung von `THEME_STUDIO_PICK` aus der Keymap samt Override); zweites `open()` bei laufender Sitzung ruft
  nur `api.open` (Fenster nach vorn); `patch` ×3 in einem Bild → **ein** `preview.set` mit dem letzten Stand (Review
  Focus 5); `draft` mit `dirty: false` → `preview` `null`;
  `save` auf eingebauter Basis → `saveThemeChecked(…, undefined, true)`, auf eigener → mit `base.id`, mit `asCopy` →
  ohne Id; ein Token der Basis außerhalb des Katalogs (`--fnf-table-bg-color`) steht danach im gespeicherten Schema;
  danach `saved` + `init`, `preview` `null`; lehnt `saveThemeChecked` ab → `saveFailed` mit `errorText`, `preview`,
  `dirty` und `lock` bleiben; Basis inzwischen gelöscht → Speichern legt ein neues Schema an; `end` und `peerClosed`
  → `preview` `null`, `lock` `null`, `active` `false`, `StudioFocus.focused` `false` (Review Focus 1); `studioFocus`
  → `StudioFocus.focused`; `dirty` → `lock` gesetzt und Veto für `OPEN_THEMES_DLG`/`OPEN_THEME_PICKER`;
  Schemawechsel ohne Änderungen → neues `init`; `open()` bei laufender Vorschau (`preview() !== null`) → Meldung,
  kein Fenster; Sprachwechsel → `language`.
- [x] Implementieren; `pick`, `flash`, `editing` nimmt der Host in 084 an und ignoriert sie (Aufgabe 13/15).
  Befund in `TODO.md` eintragen: „51. eigenes Farbschema: `themes::bound` verwirft es ohne Fehler; Dialog ‚Colour
  schemes…‘ und Importe melden nichts (Live-Farbeditor prüft selbst, Design 084 E22)“.
- [x] Checks grün; Commit `feat(theme-studio): host in the main window – live preview, checked save, locks`.

### Task 7: Reine Studio-Logik und Texte

**Files:** Create `src/app/features/theme-studio/shared/studio-logic.ts` (+ `.spec.ts`),
`shared/studio-texts.ts` + `.de/.es/.fr/.pl/.ru.ts` · Modify `src/app/core/i18n/catalogs.spec.ts`

**Interfaces – Produces:**

```ts
export interface StudioDraft { readonly name: string; readonly dark: boolean; readonly tokens: Readonly<Record<string, string>> }
export interface Step { readonly tokens: Readonly<Record<string, readonly [string | undefined, string | undefined]>>; readonly dark?: readonly [boolean, boolean] }
export interface History { readonly past: readonly Step[]; readonly future: readonly Step[] }
export const HISTORY_LIMIT = 200;
export function draftOf(scheme: Scheme, takenNames: readonly string[]): StudioDraft;   // eingebaut → uniqueName → "Norton (2)"
export function isDirty(draft: StudioDraft, base: Scheme): boolean;                    // eingebaut: Farben/dark; eigenes: auch Name
export function changedTokens(draft: StudioDraft, base: Scheme): readonly string[];
export function stepBetween(before: StudioDraft, after: StudioDraft): Step | null;      // null = nichts geändert
export function pushStep(h: History, step: Step): History;                             // verwirft future, Grenze 200
export function applyStep(draft: StudioDraft, step: Step, dir: 'undo' | 'redo'): StudioDraft;
export function colourTokens(): readonly TokenDef[];                                    // Katalog, nur kind 'color'
export type ListFilter = 'all' | 'changed' | 'contrast';
export interface TokenRow { readonly def: TokenDef; readonly value: string; readonly hex: string | null; readonly alpha: number; readonly changed: boolean; readonly warn: boolean }
export function tokenRows(draft: StudioDraft, base: Scheme, query: string, filter: ListFilter): readonly { readonly group: TokenGroup; readonly label: string; readonly rows: readonly TokenRow[] }[];
export function usedColours(tokens: Readonly<Record<string, string>>): readonly { readonly value: string; readonly hex: string; readonly alpha: number; readonly tokens: readonly string[] }[];
export function linkOf(token: string, tokens: Readonly<Record<string, string>>): string | null;
export function followers(token: string, tokens: Readonly<Record<string, string>>): readonly string[];
export function pairsOf(token: string, tokens: Readonly<Record<string, string>>): readonly ContrastResult[];
export function problemTokens(tokens: Readonly<Record<string, string>>): ReadonlySet<string>;
```

- [x] Specs zuerst: Kopiername (`Norton` + vorhandenes `Norton (2)` → `Norton (3)`); `isDirty` je Basisart;
  `draftOf` trägt **alle** Tokens weiter, die im `init` kamen – auch Schrift und Schatten, die das Studio nicht
  zeigt (E19; Tokens außerhalb des Katalogs kommen gar nicht an, die behält der Host);
  Verlauf (leerer Schritt wird nicht abgelegt, 201 Schritte → 200, Rückgängig/Wiederholen stellt Werte **und** eine
  gelöste Verknüpfung wieder her – Review Focus 3, `dark` im Schritt); Suche trifft Label der Sprache, englisches
  Label, Token-Name, Wert, Gruppe; Filter `changed`/`contrast`; `usedColours` (`#FFF` und `rgb(255 255 255)` = ein
  Feld, häufigste zuerst, Verweise zählen mit ihrer aufgelösten Farbe); `linkOf`/`followers` (Kette über zwei Stufen,
  Zyklus ohne Endlosschleife); `pairsOf('--color-list-text')` enthält das Paar mit `--color-list-bg`.
- [x] Implementieren; Texte: Fenstertitel, Kopfzeile, Werkzeuge, Zustände, Fußzeile, Nachfrage, Meldungen des Hosts
  (`lockedUnsaved`, `closeStudioFirst`, `previewBusy`), Rollen des Zeigers – alles über `translatable()`.
- [x] Checks grün; Commit `feat(theme-studio): pure studio logic – draft, history, palette, links`.

### Task 8: Studio-Fenster (Gerüst)

**Files:** Create `src/app/features/theme-studio/window/{studio-main.ts, studio-app.ts, studio-app.css,
studio.store.ts, studio.store.spec.ts, studio-chrome.ts, studio-chrome.spec.ts, studio-header.ts, token-list.ts,
token-list.spec.ts, studio-footer.ts, studio-footer.spec.ts, color-editor/color-editor.ts}`

**Interfaces – Consumes:** `ThemeStudioApi`, `studio-logic`. **Produces:** `bootstrapStudio(): Promise<void>`;
`StudioStore` (Design §3); `applyChrome(doc: Document, dark: boolean): void`; Komponenten `app-studio-root`,
`app-studio-header`, `app-token-list`, `app-studio-footer`, `app-color-editor` (in 084: Farbfeld, Name, Textfeld für
den Wert, `<input type="color">` – wird in 086 ersetzt).

- [x] Specs zuerst – Store (mit `FakeStudioRelay`): `init` → Entwurf aus der Basis, Antwort `draft`; `init` für das
  Schema, das schon Basis ist, lässt einen geänderten Entwurf stehen und sendet ihn als `draft` (Review Focus 1);
  `init` für ein anderes Schema ersetzt Basis und Entwurf; `setColor(t, v, 'live')` sendet `patch` ohne Verlauf,
  `'commit'` legt **einen** Schritt ab; ungültiger Wert ändert nichts; `undo()` sendet `draft`;
  `save(false)`/`save(true)` senden `save` mit laufender `requestId`; `saved` → neue Basis, `dirty` `false`,
  Meldung; `saveFailed` → Meldung, Entwurf und „geändert“ bleiben; `closeRequested` mit Änderungen → Zustand
  `confirmClose` („Weiter bearbeiten“ und Esc senden `keepOpen`; „Verwerfen“ sendet `end` und ruft `close()`;
  „Speichern“ sendet `save` und schließt nach `saved`, bleibt bei `saveFailed` offen – Review Focus 2); ohne
  Änderungen sofort `end` + `close()`; `language` → `setLanguage`.
  Tasten des Studios (ein `keydown`-Handler am Dokument, E21): `Mod+Z`/`Shift+Mod+Z` außerhalb von Textfeldern,
  `Mod+S` = Hauptknopf, `Mod+F` = Suche, `Mod+W` = `requestClose()`, Esc = Zeiger aus; das Kürzel aus
  `init.pickShortcut` (Vergleich über `strokeFromEvent`/`strokeToString`) schaltet den Zeiger, `null` = keines
  (Review Focus 6).
  Komponenten: Fußzeile je Basis (eingebaut: kein „Speichern“; eigenes: drei Knöpfe; „Schließen“ ↔ „Abbrechen“;
  „Als Kopie“ auch ohne Änderungen, nie mit leerem Namen), Hauptknopf ganz rechts (`btn primary`), Enter gehört den
  Feldern; Liste: Suche, Filter, Pfeiltasten, Enter wählt; Texte nur als Text (kein `innerHTML`); `applyChrome`
  setzt nur `applicableToken`-Werte, `data-theme`, `color-scheme`; hell/dunkel kommt vom Schalter „dunkel“ des
  Entwurfs (E8) – das Umlegen wechselt die Oberfläche, `prefers-color-scheme` wird nirgends gelesen.
- [x] Implementieren nach Design §4 (Aufbau, Tastatur, Zustände „Verbinde …“, leerer Editor). Provider des Studios:
  nur `ThemeStudioApi`. Skill `frontend-design` laden; die Gestaltung hier schon ernst nehmen (Raster, Schrift,
  Farbfelder mit Innenlinie und Schachbrett) – der Farbeditor selbst kommt in 086.
- [x] Checks grün; Commit `feat(theme-studio): the studio window – scheme, colour list, save as copy`.

### Task 9: Aktion, Menüs, Picker-Link

**Files:** Create `src/app/features/theme-studio/theme-studio-actions.ts` (+ `.spec.ts`) · Modify
`src/app/core/actions/action-catalog.ts` + `.de/.es/.fr/.pl/.ru.ts`, `features/menus/menu-model.ts` (+ Spec),
`features/actions/actions-menu-def.ts` (+ Spec, `OPENS_DIALOG`), `features/workspace/workspace.ts`,
`features/themes/theme-picker.ts` (+ Texte, Spec)

**Interfaces – Produces:** `OPEN_THEME_STUDIO: m('Edit colours live…', 'config', '084')`;
`registerThemeStudioActions(actions: ActionService, injector: Injector, load?: () => Promise<{ ThemeStudioHost: Type<ThemeStudioHost> }>): () => void`.

- [x] Specs zuerst: Handler lädt den Host (Loader im Test ersetzt) und ruft `open()`; ohne Backend die übliche
  Meldung; Menü *View ▸ Colour scheme* und Spalte *Configuration* enthalten den Eintrag nach `OPEN_THEMES_DLG`;
  Spiegel-Test Actions-Menü ↔ Menüleiste grün; Label endet auf „…“ und steht in `OPENS_DIALOG`, wenn es im
  Actions-Menü steht; Picker: Link „Edit live…“ schließt den Picker (gewähltes Schema bleibt) und startet die Aktion.
- [x] Implementieren, Checks grün (Budget!); Commit `feat(theme-studio): action, menus and the link in the picker`.

### Task 10: Zwei-Seiten-E2E

**Files:** Create `scripts/screenshots/harness.mjs`, `scripts/theme-studio-e2e.mjs` · Modify
`scripts/screenshots/run.mjs` (nutzt `harness.mjs`), `scripts/screenshots/mock-backend.js`, `package.json`
(`"studio:e2e"`), `docs/screenshots.md`

**Interfaces – Produces:** `harness.mjs`: `startServer(dist) -> { baseUrl, close() }`, `demoConfig({ theme, lang,
platform, windowLabel, settings, mock }) -> cfg`, `mockScript`; Mock: `cfg.windowLabel` → `metadata.currentWindow.
label`; Handler `theme_studio_open` (ruft `window.__fnfOpenStudio?.(title)`), `theme_studio_subscribe`,
`theme_studio_send`, `theme_studio_host_send`, `theme_studio_close`, `theme_studio_focus_main` über
`BroadcastChannel('fnf-theme-studio')`; `save_themes` merkt die Datei in `window.__fnfSavedThemes` und lehnt einmal
mit einem `io`-Fehler ab, wenn `window.__fnfFailNextSave` gesetzt ist.

- [x] `run.mjs` auf `harness.mjs` umstellen; `pnpm scripts:test` und `pnpm screenshots --theme light --scene main
  --chrome --no-build` laufen wie vorher.
- [x] `theme-studio-e2e.mjs` (Optionen `--chrome`, `--headed`, `--out`, `--no-build`): Hauptseite (Schema
  `classic-norton`), Aktion über die Palette, zweite Seite mit `windowLabel: 'theme-studio'`. Prüfungen (Exit-Code
  ≠ 0 bei Fehlschlag, jede mit Klartext-Meldung): (1) Studio zeigt `Norton (2)` und mindestens 100 Farbzeilen;
  (2) Wert `#ff0000` für „Background“ der Dateiliste → im Hauptfenster `--color-list-bg` = `#ff0000` binnen 500 ms;
  (3) „Als Kopie speichern“ → `__fnfSavedThemes` enthält ein Schema `Norton (2)` mit `--color-list-bg: #ff0000`,
  das Studio meldet „Saved“; (4) weitere Änderung, „Abbrechen“ → Nachfrage → „Verwerfen“ → Seite zu, Hauptfenster
  zeigt wieder die gespeicherte Farbe; (5) `save_themes` des Mocks lehnt einmal ab → das Studio meldet den Fehler
  und bleibt „geändert“; (6) keine Konsolenfehler. Bilder nach `screenshots/theme-studio/`: `studio-light-en`
  (Basis `light`), `studio-dark-de` (Basis `dark` – die Oberfläche folgt dem Schalter des Schemas), `main-norton`.
- [x] Bilder ansehen (Read auf die PNG), Mängelliste, nachbessern, erneut – bis das Gerüst sauber aussieht.
- [x] Commit `test(theme-studio): two-page end-to-end run with a mock relay`.

### Task 11: Echte App, Review, Doku 084

**Files:** Create `src-tauri/src/debug_driver.rs` (ganz `#[cfg(debug_assertions)]`), `scripts/theme-studio-app-check.mjs`,
`scripts/theme-studio-app/{main.js, studio.js}` · Modify `lib.rs`, `window_gate.rs`, `docs/architecture.md`,
`CLAUDE.md` (§3, §4), `prompts/README.md`, Design („Fortschritt“)

**Interfaces – Produces:** Debug-Command `debug_report(line: String)` (≤ 2000 Zeichen, schreibt `FNF-REPORT <line>`
nach stdout); Umgebungsvariablen `FNF_DEBUG_DRIVE_MAIN`, `FNF_DEBUG_DRIVE_STUDIO` (Pfad einer Skriptdatei, die der
Treiber per `eval` im jeweiligen Fenster ausführt, sobald dessen Seite geladen ist – `Builder::on_page_load`,
Ereignis `Finished`; die Skripte warten selbst, bis die Oberfläche steht).

- [x] `pnpm tauri build --debug --no-bundle`. `theme-studio-app-check.mjs` nach dem Muster von `mcp-e2e.mjs` (eigenes
  HOME, Prozess am Ende per PID beenden): das Hauptskript löst `OPEN_THEME_STUDIO` über die Palette aus
  (synthetische Tastatur-Ereignisse), das Studio-Skript meldet Label und Schemanamen, setzt eine Farbe über das Feld,
  ruft `list_directory` (erwartet `window_not_allowed`), speichert als Kopie; das Hauptskript meldet die berechnete
  Farbe. Das Node-Skript prüft die Meldungen und dass `themes.json` im Test-HOME die Kopie enthält.
  Rückfall (Zeitkasten): Treiber weglassen, „echte App nicht automatisch geprüft“ dokumentieren.
- [x] Review durch einen frischen Agenten, Schwerpunkte: Fenster-Schranke (Umgehung? Commands ohne Label-Prüfung, die
  das Studio nie rufen dürfte), Hub (Zustände, Sperren, hängendes Beenden), Nachrichten-Grenzen, dass nichts geloggt
  wird, Debug-Treiber nur im Debug-Build. Befunde beheben (roter Test zuerst).
- [x] Doku: `docs/architecture.md` (Entscheidungen Zweitfenster/Schranke/Relay), `CLAUDE.md` §3 (neue Ordner) und §4
  (Absatz „Zweitfenster `theme-studio`“ aus Design §5), Index-Status; Design „Fortschritt“ 084 abhaken.
- [x] `pnpm check`, E2E, App-Check grün; Commit; **Push + Draft-PR**.

**Definition of Done 084** – Akzeptanzkriterien des Prompts erfüllt · Rust- und Frontend-Specs grün · E2E grün,
Bilder angesehen · Debug-Build gebaut, App-Check gelaufen oder begründet offen · Review eingearbeitet · Doku aktuell.

---

## Prompt 085 – Zeiger

### Task 12: Sonde (rein)

**Files:** Create `src/app/features/theme-studio/host/pick/token-probe.ts` (+ `.spec.ts`)

**Interfaces – Produces:**

```ts
export interface ProbeDom {
  elementsFromPoint(x: number, y: number): readonly Element[];
  parent(el: Element): Element | null;
  style(el: Element, prop: string, pseudo?: string): string;
  rect(el: Element): { left: number; top: number; right: number; bottom: number };
  hasTextAt(el: Element, x: number, y: number): boolean;
  attr(el: Element, name: string): string | null;
  isSvg(el: Element): boolean;
  inScrollbar(el: Element, x: number, y: number): boolean;
  withMarkers<T>(read: () => T): T;                               // html.fnf-probing an/aus, try/finally
  withSubset<T>(tokens: readonly string[], read: () => T): T;     // nur diese Tokens markiert (Halbierung)
}
export const EDGE_PX = 6;
export function markerOf(index: number): string;                  // `rgb(${1 + (index % 200)} ${1 + Math.floor(index / 200)} 254)`
export function tokenOfMarker(css: string, tokens: readonly string[]): { token: string; derived: boolean } | null;
export function markerCss(tokens: readonly string[]): string;     // Text des <style id="fnf-probe">
export interface PickResult { readonly target: Element; readonly items: readonly PickItem[]; readonly selected: number }
export function probeAt(dom: ProbeDom, x: number, y: number, tokens: readonly string[], ignore: (el: Element) => boolean): PickResult | null;
export const SCROLLBAR_TOKENS: readonly string[];
```

- [x] Specs zuerst (Fake-`ProbeDom` aus einer kleinen Baumbeschreibung): Marker hin und zurück für die Indizes 0,
  135, 199, 200, 299, auch in den Schreibweisen `rgb(1, 1, 254)` und `rgba(1, 1, 254, 0.5)` (→ `derived: true`);
  Hintergrund-Kette (Markierung halbtransparent über deckender Liste → zwei Zeilen, oberste zuerst; endet an der
  ersten deckenden Schicht); Text zuerst, wenn `hasTextAt`, sonst Hintergrund zuerst; Rahmen nur ≤ 6 px von der Kante,
  sonst nur der eigene Rahmen des Ziels; SVG → `fill`/`stroke`; `::before` mit Inhalt → `icon`;
  `data-theme-tokens` → `declared`, ohne Doppelte; `inScrollbar` → `SCROLLBAR_TOKENS`; gemischte Farbe → per
  `withSubset` gefunden, `mixed: true`; feste Farbe → Zeile mit `token: null`; `selected` = erste Zeile mit Token;
  alles vom Overlay (`ignore`) wird übersprungen; kein Element → `null`; wirft `read` in `withMarkers`, bleibt nichts
  gesetzt (Review Focus 4).
- [x] Implementieren, grün, Commit `feat(theme-studio): token probe – which scheme colour paints this spot`.

### Task 13: Overlay, Kärtchen, Zeiger-Zustand im Host

**Files:** Create `host/pick/probe-dom.ts` (+ Spec), `host/pick/pick-overlay.ts`, `pick-overlay.css`,
`pick-overlay.spec.ts` · Modify `host/theme-studio-host.ts` (+ Spec)

**Interfaces – Consumes:** `probeAt`, `markerCss`. **Produces:** `realProbeDom(doc: Document): ProbeDom`;
`PickOverlay` (Eingaben `mode: PickMode`, `editing: string | null`; Ausgaben `picked: { items, selected }`,
`stopped`); Host: `pick`-Signal, Ablauf `pick { mode, delayMs }` → Countdown (`pickState` je Sekunde) → Overlay an;
`picked` → `hostSend`; `editing` → Hervorhebung im Kärtchen.

- [x] Specs zuerst: `probe-dom` in jsdom (Klasse wird gesetzt und entfernt, auch bei Ausnahme; `<style id="fnf-probe">`
  genau einmal; `withSubset` räumt seine Inline-Werte wieder ab); Overlay: Bewegung → Zeilen aus einer ersetzten
  Sonde, höchstens eine Abfrage je Bild und Element (Cache); Klick → `picked`, Kärtchen bleibt, Zeilen sind `button`;
  Klick auf eine Zeile → neues `picked` mit anderem `selected`; Zeile ohne Token ist `disabled`; Esc → `stopped`,
  andere Tasten erreichen den `KeyboardDispatcher` nicht; Alt gedrückt → Klasse `pass-through`, Klicks werden auf
  `window` abgefangen; Hinweis-Pille `role="status"`, weicht aus, wenn der Zeiger in ihre Nähe kommt; `mouseleave`
  des Dokuments blendet Kärtchen und Rahmen aus, `mouseenter` wieder ein; Host mit falschen Uhren: Countdown 3 → 0,
  Einschalten ruft `focusMain()`, `off` baut ab, Sitzungsende schaltet aus.
- [x] Implementieren nach Design E9/E10 und §4 (feste neutrale Farben des Kärtchens, Rahmen um das Ziel, Umklappen
  an den Rändern, `z-index: 2147483000`, Diagnose-Attribut `data-probe-ms` am Overlay = Dauer der letzten Abfrage).
- [x] Checks grün; Commit `feat(theme-studio): colour pointer – overlay, callout, countdown`.

### Task 14: Zeiger im Studio, Fokus

**Files:** Create `window/studio-toolbar.ts` (+ Spec), `window/picked-list.ts` (+ Spec) · Modify `studio.store.ts`
(+ Spec), `studio-app.ts`

**Interfaces – Produces:** `StudioStore.{startPick(mode, delayMs?), stopPick(), picked, pick}`; Komponenten
`app-studio-toolbar` (Zeiger-Knopf `aria-pressed`, Menü „in 3 Sekunden“, Rückgängig/Wiederholen), `app-picked-list`.

- [x] Specs zuerst: `startPick('token')` sendet `pick` und ruft `focusMain()`; mit `delayMs: 3000` zeigt die
  Statuszeile den Countdown aus `pickState`; `picked` → Liste „An dieser Stelle“, die gewählte Zeile ist die
  bearbeitete Farbe (`editing` gesendet); Zeile ohne Token ist nicht wählbar; Klick auf eine andere Zeile sendet
  `editing`; `mouseleave` des Dokuments bei aktivem Zeiger → `focusMain()`, sonst nicht; Esc im Studio → `pick off`.
- [x] Implementieren, Checks grün; Commit `feat(theme-studio): pointer controls and "at this spot" in the studio`.

### Task 15: Was die Sonde nicht sieht, Blinken, Kürzel

**Files:** Modify `features/terminal/terminal-view.ts` (bzw. das Element mit `data-terminal-screen`),
`features/diskusage/disk-usage-chart.ts`, `host/pick/probe-dom.ts`, `host/theme-studio-host.ts` (+ Spec),
`theme-studio-actions.ts` (+ Spec), `action-catalog*.ts`, `keymaps/{macos,windows,linux}.json`, `menu-model.ts`

**Interfaces – Produces:** `THEME_STUDIO_PICK: m('Colour pointer', 'config', '085')`, Kürzel `Mod+Shift+E` (prüfen,
dass es in allen drei Keymaps frei ist; sonst das nächste freie nehmen und im Design vermerken);
`ThemeStudioHost.flash(token)`; `flashColour(current: Rgba | null): string` (`#ff00d4`, bei ähnlicher Farbe `#00e5ff`).

- [x] Specs zuerst: Terminal-Bildschirm trägt die vier `--color-terminal-*`; Diagramm trägt seine `--color-usage-*`
  (je Form, wenn ohne Umbau möglich, sonst am Diagramm); Scrollbar-Zone → vier Scrollbar-Tokens; `flash`: dreimal an/aus
  im Abstand von 150 ms über `preview`, der Entwurf bleibt gleich, ein `patch` bricht ab; `THEME_STUDIO_PICK`:
  Studio zu → öffnet und startet den Zeiger nach `peerReady`; Studio offen → schaltet um; Keymaps bleiben eindeutig;
  `init.pickShortcut` trägt jetzt die erste Bindung (auch eine aus dem Override, `null` ohne Bindung), das Studio
  zeigt sie als Tastenkappe am Zeiger-Knopf und schaltet damit den Zeiger (Review Focus 6).
- [x] Implementieren; Knopf „Im Fenster zeigen“ im Studio (sendet `flash`). Checks grün; Commit
  `feat(theme-studio): declared colours, "show in window", pointer shortcut`.

### Task 16: E2E, Messung, Review 085

**Files:** Modify `scripts/theme-studio-e2e.mjs`, `scripts/theme-studio-app/{main.js, studio.js}`, Doku

- [x] E2E erweitern: Zeiger an; Maus über Zeile der inaktiven Liste → Kärtchen nennt `--color-list-text` und
  `--color-list-bg`; aktive Liste → `--color-active-list-*`; Cursorzeile → `--color-cursor-*`; markierte Zeile →
  `--color-marked`/`--color-active-marked`; gewählter Tab der aktiven Seite → `--color-active-panel-tab-*` und Linie
  `--color-active-panel-accent`; Statuszeile, Funktionsknopf, Tastenkappe; **Dialog** (vorher geöffnet) →
  `--color-dialog-*`; **Kontextmenü** über „in 3 s“ → `--color-menu-*`; Klick → Studio zeigt die Zeilen und öffnet
  die Farbe; Wert ändern → Fläche folgt; Esc beendet; Bild `main-pointer`.
- [x] Messen: `data-probe-ms` über 200 Bewegungen, p95 ins Protokoll – in Chrome und (App-Check) in WKWebView.
  Über 8 ms: nur abfragen, wenn die Maus ≥ 40 ms ruht.
- [x] Bilder ansehen und nachbessern (Kärtchen lesbar auf hellem **und** dunklem Schema, an allen vier Rändern).
- [x] Review (frischer Agent): Sonde/Overlay – bleibt je etwas am DOM zurück? erreicht ein Klick die App? Tastatur?
  Befunde beheben. Doku (`CLAUDE.md` §3, README-Kürzel, Design „Fortschritt“). `pnpm check`; Commit; Push.

**Definition of Done 085** – Akzeptanzkriterien erfüllt · Sonde trifft alle Flächen der E2E-Liste · p95 gemessen ·
nichts bleibt nach Esc am DOM · Review eingearbeitet.

---

## Prompt 086 – Farbeditor

### Task 17: Farbrechnung

**Files:** Create `src/app/features/theme-studio/shared/color-math.ts`, `color-math.spec.ts`, `color-math.cases.json`

**Interfaces – Produces:**

```ts
export interface Hsv { readonly h: number; readonly s: number; readonly v: number }   // h 0–360, s und v 0–1
export interface Hsl { readonly h: number; readonly s: number; readonly l: number }
export function rgbToHsv(c: Rgba): Hsv;  export function hsvToRgb(c: Hsv, a?: number): Rgba;
export function rgbToHsl(c: Rgba): Hsl;  export function hslToRgb(c: Hsl, a?: number): Rgba;
export function formatColor(c: Rgba): string;                 // '#rrggbb' | 'rgb(r g b / 0.5)'
export function parseUserColor(text: string): Rgba | null;    // #rgb, #rrggbb[aa], ohne '#', rgb()/rgba(), hsl()/hsla(), Namen
export interface EditorColor { readonly hsv: Hsv; readonly a: number }
export function editorColor(c: Rgba, previous?: EditorColor): EditorColor;   // behält h bei s = 0 oder v = 0, s bei v = 0
export function sameColor(a: Rgba, b: Rgba): boolean;
```

- [x] Katalog und Spec zuerst: hin und zurück für 20 Farben (± 1 je Kanal); Grau `#808080` nach Blau behält `h = 240`;
  Schwarz behält `h` und `s`; `formatColor`: `{0,0,170,1}` → `#0000aa`, `{0,0,170,0.5}` → `rgb(0 0 170 / 0.5)`,
  `a = 0.3333` → `0.333`; `parseUserColor`: `fff`, `#1d2027`, `1D2027`, `rgb(0 0 170 / 50%)`, `rgba(0,0,170,.5)`,
  `hsl(240 100% 33%)`, `red`; abgelehnt: leer, `#12`, `rgb(1,2)`, `url(x)`, `12abc`, `var(--color-bg)`; jede Ausgabe
  von `formatColor` besteht `tokenValueOk('--color-bg', …)`.
- [x] Implementieren, grün, Commit `feat(theme-studio): colour maths – HSV, HSL, formats`.

### Task 18: Fläche, Regler, Felder

**Files:** Create `window/color-editor/{sv-area.ts, strip-slider.ts, color-fields.ts, old-new.ts, color-editor.css}`
+ Specs · Modify `window/color-editor/color-editor.ts` (+ Spec), `studio.store.ts`

**Interfaces – Produces:** `app-sv-area` (Eingaben `hue`, `s`, `v`; Ausgaben `changing: { s, v }`, `changed`),
`app-strip-slider` (Eingaben `value` 0–1, `label`, `valueText`, `track` als sicherer Verlauf; Ausgaben `changing`,
`changed`), `app-color-fields` (Modus `'hex' | 'rgb' | 'hsl'`, im Store gemerkt), `app-old-new`.

- [x] Specs zuerst: Ziehen (Zeiger-Ereignisse, `getBoundingClientRect` ersetzt) sendet `changing` je Bewegung und
  **ein** `changed` beim Loslassen → im Store viele `patch`, ein Schritt (Review Focus 5); Tastatur: Pfeile ± 1,
  Shift ± 10, Pos1/Ende, auf der Fläche links/rechts = Sättigung, hoch/runter = Helligkeit, `aria-valuetext`
  gesetzt; Felder: gültige Eingabe bei Enter/Verlassen, ungültige → `aria-invalid` + Meldung, Entwurf unverändert;
  RGB- und HSL-Modus zeigen je drei Regler mit Zahlenfeld; „alt“ stellt den Wert vom Sitzungsbeginn wieder her;
  transparenter Wert → Deckkraft-Regler steht richtig, Farbton bleibt.
- [x] Implementieren, das Übergangs-`<input type="color">` aus 084 entfernen. Checks grün; Commit
  `feat(theme-studio): colour editor – area, sliders, HEX/RGB/HSL`.

### Task 19: Benutzte Farben, Verknüpfungen, Zurücksetzen

**Files:** Create `window/color-editor/{used-colours.ts, link-row.ts}` + Specs · Modify `color-editor.ts`,
`studio.store.ts` (+ Spec), `token-list.ts`

- [x] Specs zuerst: Palette zeigt `usedColours` (häufigste zuerst, Tooltip über `data-tip` mit bis zu drei Namen und
  „+ n“), Klick setzt den Wert als einen Schritt; Wert `var(--color-list-bg)` → „Folgt: Background“, „Quelle
  bearbeiten“ wählt die Quelle, „Lösen“ setzt die aufgelöste Farbe; Regler auf einer verknüpften Farbe löst mit
  Hinweis, Rückgängig stellt `var(…)` wieder her (Review Focus 3); „n Farben folgen dieser“; „Zurücksetzen“ einer
  Farbe und „Alles zurücksetzen“ (ein Schritt); Filter „Geändert (n)“.
- [x] Implementieren, Checks grün; Commit `feat(theme-studio): used colours, links, reset`.

### Task 20: Kontrast

**Files:** Create `window/color-editor/contrast-rows.ts` (+ Spec) · Modify `studio-toolbar.ts`, `token-list.ts`,
`studio.store.ts`

- [x] Specs zuerst: für `--color-list-text` erscheint das Paar gegen `--color-list-bg` mit Verhältnis (abgerundet,
  wie 013: 4,48 → „4.4“), Mindestwert und ✓/✗ als Text; Summe in der Werkzeugzeile („2 contrast problems“), Klick
  setzt den Filter `contrast`; ⚠ an betroffenen Zeilen; keine Probleme → kein Hinweis; Speichern bleibt möglich.
- [x] Implementieren, Checks grün; Commit `feat(theme-studio): contrast next to the colour`.

### Task 21: Feinschliff der Oberfläche, E2E, Review 086

- [x] Skill `frontend-design` laden; das Studio gegen Design §4 „Gestaltung“ durchgehen: Abstände im 8-px-Raster,
  Schrift und Ziffern, Farbfelder (Innenlinie, Schachbrett), Regler (Griff ≥ 16 px, Spur als Verlauf), Fokusringe,
  Zustände (leer, verbunden, Zeiger aktiv, Nachfrage, Fehler), Verhalten bei 340 × 520 und bei großem Fenster.
- [x] E2E erweitern: Farbton-Regler ziehen → Farbe im Hauptfenster folgt während des Ziehens; Tastatur allein
  (Tab, Pfeile, Enter) ändert eine Farbe; Feld mit ungültigem Wert; Palette; Verknüpfung lösen und rückgängig;
  Bilder `studio-editor-{light,dark}-{en,de}`, `studio-min-size`.
- [x] Mindestens zwei Runden: Bilder ansehen, Mängelliste, nachbessern. Kontraste der Studio-Oberfläche in hell und
  dunkel prüfen (Text 4,5 : 1, Bedienteile 3 : 1).
- [x] Review (frischer Agent): Bedienbarkeit per Tastatur und Screenreader (Rollen, Namen, Live-Regionen),
  Randfälle der Farbrechnung. Befunde beheben. Doku, `pnpm check`; Commit; Push.

**Definition of Done 086** – Akzeptanzkriterien erfüllt · jede Funktion per Tastatur · Bilder in hell/dunkel und
de/en angesehen · Review eingearbeitet.

---

## Prompt 087 – Pipette, Feinschliff, Doku, Abschluss

### Task 22: Pipette aus dem Fenster

**Files:** Modify `host/pick/pick-overlay.ts` (+ Spec), `host/theme-studio-host.ts` (+ Spec), `studio.store.ts`
(+ Spec), `color-editor.ts`, Texte

- [x] Specs zuerst: `startPick('color')` → Overlay im Modus `color`; Klick auf die Fläche → `picked { purpose:
  'color' }`, das Studio setzt den **Wert** der gewählten Zeile in die bearbeitete Farbe (ein Schritt, formatiert
  über `formatColor`), der Zeiger ist danach aus; auch Zeilen ohne Token sind wählbar (feste Farben sind gültige
  Quellen); ohne bearbeitete Farbe ist der Pipetten-Knopf aus; Esc bricht ab, nichts ändert sich.
- [x] Implementieren, Checks grün; Commit `feat(theme-studio): eyedropper inside the window`.

### Task 23: Pipette vom Bildschirm

**Files:** Create `src-tauri/src/platform/color_sampler.rs` · Modify `src-tauri/src/platform.rs` (Modul),
`commands/theme_studio.rs`, `lib.rs`, `Cargo.toml` (Features), `window/color-editor/color-editor.ts` (+ Spec),
`theme-studio-api.ts`, `fake-theme-studio-api.ts`, `mock-backend.js`, `docs/architecture.md`

**Interfaces – Produces:** `platform::color_sampler::{pick(app) -> Option<(u8, u8, u8)>, to_hex(r: f64, g: f64, b:
f64) -> String}`; Command `theme_studio_pick_screen_color() -> Option<String>`.

- [x] Tests zuerst: `to_hex(0.0, 0.5, 1.0)` = `#0080ff`, Werte außerhalb 0–1 werden begrenzt, `NaN` → 0; der Test aus
  Aufgabe 4 verliert seine Ausnahme (der Command ist jetzt registriert); Studio: Menü „Pipette“ zeigt „From the
  screen“ nur unter macOS oder wenn `'EyeDropper' in window`; Ergebnis → ein Schritt; Abbruch (`null`) ändert nichts.
- [x] macOS: `NSColorSampler` auf dem Main-Thread (`run_on_main_thread`, Ergebnis über einen Kanal zurück), Farbe
  nach sRGB wandeln; andere Systeme `None`. Windows im Studio: `new EyeDropper().open()` → `sRGBHex`.
  Rückfall (Zeitkasten): nur die Pipette aus dem Fenster ausliefern, Bildschirm-Pipette als Folge-Prompt vermerken.
- [x] Checks grün (auch `pnpm rust:cross`, falls eingerichtet); Commit `feat(theme-studio): eyedropper for the whole screen`.

### Task 24: Fensterlage merken

**Files:** Modify `src-tauri/src/session.rs` (+ Tests), `src-tauri/src/window_state.rs` (+ Tests), `commands.rs`
(`remember`, `init_session`), `commands/theme_studio.rs`, `lib.rs`

**Interfaces – Produces:** `window_state::restore(window, geom, min: (u32, u32))` (Hauptfenster ruft mit
`(640, 400)`, Studio mit `(340, 520)`); rein: `window_state::clamp_size(geom: &WindowGeometry, min: (u32, u32)) ->
(u32, u32)`; `Session.studio_window: Option<WindowGeometry>`.

- [x] Tests zuerst: `clamp_size` – 380 × 680 bleibt mit Minimum 340 × 520 und wird mit 640 × 400 zu 640 × 680;
  alte Sitzungsdatei ohne `studioWindow` lädt; Feld überlebt Speichern/Laden; das Frontend kann es nicht setzen (wird
  wie `window` von Rust überschrieben); nicht erreichbare Lage → `initial_position`.
- [x] Implementieren: erfassen, wenn das Studio schließt und wenn die Sitzung gespeichert wird; wiederherstellen in
  `theme_studio_open` (`window_state::is_reachable`). Checks grün; Commit `feat(theme-studio): remember where the studio window was`.

### Task 25: Doku, Bilder, Seite

- [x] Muster ansehen: die Doku-Commits von 082/083 (`git log --oneline -- README.md docs/features.md | head`), dann
  genauso: README (alle Sprachfassungen) Abschnitt „Live colour editor“ mit Bild und Kürzeln, `docs/features.md` und
  die Sprachordner, `docs/roadmap.md`, `docs/feature-parity.md` (neue Zeile, „neu gegenüber mr“), `docs/themes.md`
  (kurzer Abschnitt „Eigene Schemata live bauen“), `docs/screenshots.md`, `docs/architecture.md` (vollständig),
  `CLAUDE.md` §1 (Stand), §2 (`pnpm studio:e2e`, App-Check), §3, §4.
- [x] README-Bild reproduzierbar: `node scripts/theme-studio-e2e.mjs --readme --chrome` schreibt
  `docs/screenshots/readme/live-colour-editor.png` (Norton; Hauptfenster mit Kärtchen, rechts darüber das Studio mit
  gezeichneter Titelleiste und Schatten; komprimiert wie die übrigen README-Bilder).
- [x] Wird `site/` geändert: `pnpm site` und der Abgleich nach `CLAUDE.md` §10.
- [x] `prompts/README.md`: 084–087 abhaken; Prompts, Design und Plan nach `prompts/done/` (`git mv`, Links anpassen).
- [x] Commit `docs: live colour editor`.

### Task 26: Abschluss

- [x] `pnpm check`, `pnpm tauri build --debug --no-bundle`, `node scripts/theme-studio-e2e.mjs --chrome`,
  `node scripts/theme-studio-app-check.mjs` – Ergebnisse ins Protokoll.
- [x] Review des ganzen Branches durch einen frischen Agenten (Sicherheit: Schranke, Relay, Debug-Treiber; Bedienung:
  die fünf Punkte aus „Review Focus“). Befunde beheben, erneut prüfen.
- [x] Echte App mit Maus nach der Liste in Prompt 087 – nur wenn die Bildschirmsteuerung ohne Rückfrage verfügbar
  ist; sonst die Liste als „Abnahme Marc“ in den Bericht.
- [x] Push; CI-Lauf des Draft-PR abwarten (rot → Ursache, beheben, ein weiterer Push).
- [x] Abschlussbericht nach `000-arbeitsweise.md` Phase 6: was geändert wurde, Dateien, gelaufene Befehle, grüne
  Checks, offene Punkte (nicht geprüfte Plattformen, Abnahmeliste), Commits, nächster Schritt (Merge durch Marc).

**Definition of Done 087 und gesamt** – alle Haken in diesem Plan · vier Akzeptanzlisten erfüllt · Doku und Index
aktuell, Prompts in `done/` · Branch gepusht, Draft-PR grün oder Ursache benannt · Abschlussbericht.

---

## Protokoll

| Datum | Aufgabe | Commit | Notiz |
|---|---|---|---|
| 24.12.2026 | Design, Plan, Prompts | – | Sonde in Chrome gemessen: 136 Tokens, 641 Elemente, 2,7 ms je Abfrage |
| 24.12.2026 | Gegenlesen (frischer Agent) | – | drei Lücken eingearbeitet: Menü/Kürzel bei Fokus im Studio (E21), Speichern meldet Fehler (E22), hell/dunkel des Studios (E8); sechs Annahmen über den Bestand korrigiert |
| 24.12.2026 | 0,1,2,3,4 | Rust | Ausgangsprüfung: alles grün bis auf `notices:check` (pnpm-Store, bekannt). Aufgaben 1–4 in einem Commit (`lib.rs` verbindet sie). 26 neue Rust-Tests, 1371 grün |
| 24.12.2026 | 5,6,7,8,9,10 | Frontend, E2E | Studio-Fenster, Host, geprüftes Speichern, Menüsperre, Zwei-Seiten-E2E. Hauptbündel 4,23 MB initial (Schwelle 4,5), Studio 53 kB als eigener Chunk. E2E fand: `inject(Injector)` außerhalb des Kontexts in `workspace.ts` – behoben |
| 24.12.2026 | 11 | App-Check, Review | `theme-studio-app-check.mjs` grün im echten Debug-Build (2 Fenster, Schranke, Relay, Datei). Review: 14 Befunde behoben. Volle Prüfung parallel in 67 s |
| 24.12.2026 | 12,13,14,15,16 | Zeiger | E2E: 14 Flächen inkl. Dialog, Menü, Terminal treffen. Ein Blick: Chrome 0,3 ms Median / 2,7 ms p95; WKWebView (Debug-Build, Bildschirm gesperrt) 1 / 15 ms → ab drei langsamen Blicken wartet der Zeiger 40 ms Ruhe ab |
| 24.12.2026 | 17,18,19,20 | Farbeditor | Specs 2359 grün, E2E 4 Szenarien grün; zwei Bildrunden (100 % brach um, Werkzeugzeile lief bei 340 px über, Liste lag zu tief). `color-math`: Spec und Code in einem Zug geschrieben, Rot nicht gesehen |
| 24.12.2026 | 21,22,23,24 | Review 086, Pipette, Fensterlage | Review: 11 Befunde (1 kritisch: getippter Wert landete in der falschen Farbe) und die meisten kleinen behoben, je Befund erst rot. 2379 + 1377 Tests grün, E2E grün. NSColorSampler im echten Fenster = Abnahme |
| 24.12.2026 | 25 | 087 Doku | README, features, themes in sechs Sprachen, Architektur, CLAUDE.md, README-Bild aus dem E2E-Skript, Prompts nach done/ |
| 24.12.2026 | 26 | Abschluss | Schluss-Review eingearbeitet; 2393 + 1378 Tests, E2E, App-Check, Suite mit einem Worker grün; CI-Falle in preview.spec (083) behoben |
