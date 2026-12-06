# Design 080: Terminal (PTY) als Feld unten

> **Status:** freigegeben (Marc, 06.12.2026: „passt so“), wartet auf den fertigen Stand in dev-commander · **Datum:** 06.12.2026 · Auftrag: `prompts/080-terminal.md`
> Quelle geprüft am Stand `krocon/dev-commander@1e4e57e` – dort wird das Terminal noch fertiggestellt; vor Phase 2
> neu holen (Abschnitt „Fortschritt“).

## Kurzfassung der Entscheidungen

| Nr. | Frage | Entscheidung | Stand |
| --- | --- | --- | --- |
| E1 | Code teilen | kopieren mit Herkunftsvermerk | ✅ Marc 06.12. |
| E2 | Platz | Feld unten über die ganze Breite, einklappbar | ✅ Marc 06.12. |
| E3 | Umfang | Tabs, Split, Suche, Profile; keine AI-Teile; Shell-Zeile bleibt | ✅ Marc 06.12. |
| E4 | Zeitpunkt | nach Fertigstellung in Dev Commander | ✅ Marc 06.12. |
| E5 | Sicherheitsmodell | zweite, eng geschnittene Ausnahme neben der Shell-Zeile | ✅ Marc 06.12. |
| E6 | Was per IPC ankommt | nur Profil-Id, Ordner, Größe – nie Programm/Argumente/Umgebung | ✅ Marc 06.12. |
| E7 | Eigene Profile | erste Version: keine | ✅ Marc 06.12. |
| E8 | Kein Job | Terminal-Sitzungen sind keine Jobs (eigener Hub + Channel) | ✅ Marc 06.12. |
| E9 | Links in der Ausgabe | Dateipfad = nur hin navigieren; URLs aus | ✅ Marc 06.12. |
| E10 | Feindliche Escape-Sequenzen | OSC 52 aus, Titel nur als Text, begrenzt | ✅ Marc 06.12. |
| E11 | Tastatur und Fokus | Terminal ist ein Widget mit eigenem Tastenfeld; feste Ausstiegs-Kürzel | ✅ Marc 06.12. |
| E12 | Kürzel | `TOGGLE_TERMINAL` = `Mod+J` | ✅ Marc 06.12. |
| E13 | Verhältnis zum Panel | Terminal folgt dem Panel nicht; `cd` nur auf Wunsch | ✅ Marc 06.12. |
| E14 | Sitzung | Sichtbarkeit und Höhe bleiben, laufende Shells nicht | ✅ Marc 06.12. |
| E15 | Farben | ANSI-Palette als Tokens | ✅ Marc 06.12. |

## 1. Bestand

| Baustein | Wofür | Passt / fehlt |
| --- | --- | --- |
| `dc-shell/pty.rs` (`PtyManager`) | Sitzungen, Reader-Thread, Resize, Signal, Aufräumen | passt; `DcError` → `FsError`, `SpawnShellRequest` schrumpft (E6) |
| `dc-shell/profiles.rs` | Shells erkennen, Startkommando | passt ohne `AiAgent` und ohne `CustomProfileSpec` |
| `dc-shell/ansi.rs` | Spans, Links, OSC (cwd, Titel) | Rendern macht xterm.js; gebraucht werden nur `detectedCwd`/Titel – in Phase 2 prüfen, ob der Rest entfällt |
| `shell-console` (Angular) | Tabs, Split, Suche, Viewport | passt nach Umbau: Icons, Texte, Tokens, Store, Api; AI-Dateien raus |
| `platform/process.rs` (hier) | Prozessgruppen beenden | passt für das Aufräumen; PTY-Kind kommt aus `portable-pty` |
| `shell/env.rs` (hier, 061) | Login-`PATH` für GUI-Apps auf dem Mac | wiederverwenden: eine Login-Shell im PTY liest ihr Profil selbst – in Phase 2 messen, ob `-l` genügt |
| `shell/mod.rs` (`ShellKind`) | Shell-Wahl der Shell-Zeile | bleibt für die Zeile; Terminal nutzt die Profile aus dc-shell |
| CSP (`style-src 'unsafe-inline'`) | xterm setzt Inline-Styles | passt; DOM-Renderer, kein WebGL/Canvas-Addon, kein Worker |
| `Workspace` (Grid, Splitter) | Zeile für das Feld | neue Zeile zwischen Statuszeilen und Shell-Zeile, Splitter nach dem vorhandenen Muster |

Neue Abhängigkeiten (Begründung in `docs/architecture.md`): crate `portable-pty` (PTY/ConPTY, von wezterm, MIT);
npm `@xterm/xterm`, `@xterm/addon-fit`, `@xterm/addon-search` (MIT). `@xterm/addon-web-links` entfällt (E9).

## 2. Entscheidungen im Einzelnen

### E5 – Sicherheitsmodell (Vorschlag)

Ein Terminal ist ein Programm, in dem der Nutzer beliebige Befehle tippt – wie „Terminal hier“ (011), nur im
Fenster. Die Ausnahme wird so eng geschnitten wie die der Shell-Zeile (021 E1):

1. **Nur Tastatur des Nutzers im Terminal.** Bytes gehen nur aus dem xterm-Widget an die Shell (Tippen, Einfügen
   mit dem Einfügen-Kürzel). Kein anderer Code schreibt in eine Sitzung – nicht Konfiguration, Dateinamen, Menüs,
   Palette, Starter, Doppelklick-Aktionen, Drag & Drop, MCP. Einzige Ausnahme: die Aktion „Ordner ins Terminal“
   (E13), und die schreibt nur einen von Rust quotierten `cd`-Befehl **ohne Zeilenende** – ausgeführt wird erst
   nach Enter des Nutzers.
2. **Ein Importeur.** Nur das Terminal-Feature (`features/terminal/terminal-panel.ts`) importiert `TerminalApi`;
   eine Spec prüft das am Quelltext wie bei `ShellApi`.
3. **Kein Job, kein `start_job`.** Es gibt keine `JobSpec::Terminal`.
4. **Rust wählt das Programm** (E6). Arbeitsordner: absolut, existiert, echter lokaler Ordner
   (`validate_input_path`, kein `remote://`, kein Archivpfad), gesetzt als Arbeitsordner – nie Teil eines Befehls.
5. **Nur das Hauptfenster** (`window.label() == "main"`), kein `tauri-plugin-shell`.
6. **Abschaltbar:** `terminal.enabled` (Default an, wie `shell.enabled`: sichtbar erst nach dem Kürzel). Rust liest
   die Einstellung bei jedem `terminal_spawn` selbst. Ein Einstellungs-Import schaltet das Terminal nie **ein**.
7. **Nichts loggen:** keine Eingaben, Ausgaben, Pfade. Kein Verlauf der Ausgabe auf der Platte.
8. **MCP:** kein Tool, keine Sicht auf Terminal-Inhalte; `busy` wie bei offenem Dialog ist nicht nötig, weil ein
   Client das Terminal weder fokussieren noch beschreiben kann.
9. **Grenzen:** höchstens 8 Sitzungen, Eingabe je Aufruf ≤ 64 KiB, Spalten/Zeilen 2–500.

Text für `CLAUDE.md` §4 („Ausnahme Terminal (Design 080 E5)“) kommt in Phase 5.

### E6 – Was per IPC ankommt (Vorschlag)

Drüben trägt `SpawnShellRequest` `command`, `args`, `env` – damit könnte jeder Frontend-Code ein beliebiges
Programm starten. Hier:

```rust
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct TerminalSpawn { profile_id: Option<String>, cwd: String, cols: u16, rows: u16 }
```

`profile_id` wird gegen die von Rust erkannten Profile geprüft (`unknown_profile`), sonst Default-Shell. Die
Umgebung baut Rust: geerbte Umgebung + `TERM=xterm-256color`, `COLORTERM=truecolor`, `TERM_PROGRAM=FilesAndFolders`.
Eine Spec prüft, dass der Vertrag keine Felder `command`/`args`/`env` kennt.

### E7 – Eigene Profile (Vorschlag: nicht in der ersten Version)

Erkannt werden: Unix `$SHELL`, zsh, bash, fish, sh (nur vorhandene, absolute Pfade); Windows PowerShell 7,
Windows PowerShell, cmd. Eigene Profile wären eine Nutzerdatei `terminal-profiles.json`, die Rust liest (wie
`tools.json`) – eigener kleiner Prompt, wenn Bedarf ist.

### E8 – Kein Job (Vorschlag)

„Lange Operationen sind Jobs“ meint Arbeit mit Fortschritt, Abbruch und Konflikten. Eine Terminal-Sitzung hat
nichts davon und gehört nicht in die Task-Liste. Eigener `TerminalHub` (State in Tauri) mit einem
`tauri::ipc::Channel` je Sitzung; alle Commands `async` mit `spawn_blocking` (Test `commands::command_rules`).
App-Ende und Fenster-Schließen rufen `TerminalHub::close_all` (Prozessgruppen), zusätzlich `Drop`.

### E9 – Links in der Ausgabe (Vorschlag)

Ausgabe ist feindlich (`cat fremde-datei`, `curl`). Ein erkannter **Dateipfad**: Klick mit `Mod` navigiert die
aktive Seite in den Ordner und setzt den Cursor auf die Datei (wie `GOTO_FILE`) – geöffnet wird nie (079).
**URLs** werden in der ersten Version nicht anklickbar (kopieren geht). Später höchstens über `opener.rs` mit
Schema-Prüfung und Rückfrage.

### E10 – Feindliche Escape-Sequenzen (Vorschlag)

- OSC 52 (Zwischenablage schreiben/lesen): aus. xterm 6 unterstützt es nur per Addon – das Addon wird nicht geladen.
- Fenstertitel (OSC 0/2): nur als Text des Terminal-Tabs (`textContent`, ≤ 80 Zeichen, Steuerzeichen entfernt),
  nie als Fenstertitel der App.
- OSC 7 / erkannter Arbeitsordner: nur als Anzeige und als Vorgabe für „neuer Tab im selben Ordner“ – durch
  `validate_input_path` geprüft, bevor er irgendwo benutzt wird.
- Scrollback begrenzt (Default 5.000 Zeilen, `terminal.scrollback` 500–50.000).
- Einfügen mehrzeiliger Texte: Bracketed Paste von xterm; ohne Unterstützung der Shell eine Rückfrage ab 2 Zeilen.

### E11 – Tastatur und Fokus (Vorschlag)

Das Terminal ist ein Widget wie Dialoge und Menüs (CLAUDE.md §4, Ausnahme der Regel „keine eigenen
keydown-Handler“): Hat es den Fokus, gehen **alle** Tasten an die Shell – auch F5, Tab, Esc, `Ctrl+R`.
Der `KeyboardDispatcher` bekommt eine Abfrage „Fokus im Terminal?“ und lässt dann nur eine feste Positivliste
durch (`TERMINAL_PASS`): `TOGGLE_TERMINAL`, `FOCUS_TERMINAL`/zurück zur Liste, `TERMINAL_NEW_TAB`,
`TERMINAL_CLOSE_TAB`, `TERMINAL_SPLIT`, `TERMINAL_FIND`, Tab-Wechsel, Kopieren/Einfügen, Befehlspalette,
Einstellungen, Beenden. Alle Panel-Aktionen bekommen ein Veto, solange der Fokus im Terminal ist (Muster
`OVERVIEW_ACTIONS` aus 074).

### E12 – Kürzel (Vorschlag)

| Aktion | macOS | Windows/Linux |
| --- | --- | --- |
| `TOGGLE_TERMINAL` (ein/aus, Fokus hinein) | `Mod+J` | `Mod+J` |
| `FOCUS_TERMINAL` (Liste ↔ Terminal, Feld bleibt) | `Mod+Shift+J` | `Mod+Shift+J` |
| `TERMINAL_NEW_TAB` / `TERMINAL_CLOSE_TAB` | `Mod+T` / `Mod+W` im Terminal | `Ctrl+Shift+T` / `Ctrl+Shift+W` |
| `TERMINAL_SPLIT` | `Mod+D` | `Ctrl+Shift+D` |
| `TERMINAL_FIND` | `Mod+F` | `Ctrl+Shift+F` |
| Kopieren / Einfügen | `Mod+C` / `Mod+V` | `Ctrl+Shift+C` / `Ctrl+Shift+V` |
| `TERMINAL_CD_HERE` (Ordner der aktiven Seite eintragen) | – (Menü, Palette) | – |

`Mod+J` und `Mod+Shift+J` sind in allen drei Keymaps frei (geprüft 06.12.2026). `Shift+F11` bleibt die Shell-Zeile.
`Mod+T`/`Mod+W`/`Mod+D`/`Mod+F` sind im Panel schon belegt (Tab klonen/schließen, Favorit, Suche): Sie gelten als
Terminal-Kürzel nur bei Fokus im Terminal und werden dort vom Widget behandelt (E11), nicht über die Keymap-JSONs –
falls das Aktionssystem keinen Fokus-Kontext bekommen soll. Alternative: Kontext `when: terminal` in den Keymaps.

### E13 – Verhältnis zum Panel (Vorschlag)

Das Terminal folgt der Navigation im Panel **nicht** automatisch (ein laufendes `vim` bekäme sonst Text), und ein
`cd` im Terminal navigiert kein Panel. Verbindung nur auf Wunsch: `TERMINAL_CD_HERE` schreibt ` cd <quotiert>`
ohne Enter in die aktive Sitzung (Quotierung `shell_quote` aus 021 E12, passend zum Profil); „Ordner des Terminals
im Panel öffnen“ nutzt den erkannten Arbeitsordner (E10).

### E14 – Sitzung (Vorschlag)

`session.json` bekommt `terminal: { visible, height }`. Laufende Shells überleben einen Neustart nicht; war das
Feld sichtbar, startet nach dem Neustart **keine** Shell von selbst (nichts läuft ohne Zutun) – das Feld zeigt
einen Knopf „Terminal starten“.

### E15 – Farben (Vorschlag)

Neue Tokens `--color-terminal-bg`, `-fg`, `-cursor`, `-selection` und `--color-terminal-ansi-0` … `-15`
(Rezept CLAUDE.md §9: `tokens.ts`, `styles.css`, drei `themes/*.json`, Labels, Kontrastpaar fg/bg). Alte Designs
erben Defaults; Norton bekommt in `legacy-tweaks.ts` eine passende Palette.

## 3. Verträge

### Rust `src-tauri/src/terminal/` (rein bis auf `portable-pty`)

```
mod.rs       TerminalHub (≤ 8 Sitzungen, close_all), TerminalSpawn, TerminalInfo, TerminalChunk
pty.rs       aus dc-shell/pty.rs (Herkunftsvermerk im Kopf)
profiles.rs  aus dc-shell/profiles.rs ohne AiAgent/Custom
osc.rs       cwd/Titel aus der Ausgabe (aus ansi.rs, nur was gebraucht wird)
tests.rs
```

```rust
pub struct TerminalInfo  { session_id: String, profile_id: String, cwd: String, cols: u16, rows: u16 }
pub struct TerminalChunk { seq: u64, data: String,               // UTF-8, an Zeichengrenzen geschnitten
                           cwd: Option<String>, title: Option<String>,
                           exited: bool, exit_code: Option<i32> }
pub struct TerminalProfile { id: String, label: String, available: bool }   // kein Pfad, kein Kommando
```

### Commands `commands/terminal.rs` (alle `async`, Hauptfenster, `terminal.enabled`)

| Command | Parameter | Rückgabe | Fehlercodes |
| --- | --- | --- | --- |
| `terminal_profiles` | – | `Vec<TerminalProfile>` | – |
| `terminal_spawn` | `request: TerminalSpawn`, `on_chunk: Channel<TerminalChunk>` | `TerminalInfo` | `terminal_disabled`, `unknown_profile`, `too_many_sessions`, `not_a_directory`, `not_found`, `spawn_failed` |
| `terminal_write` | `session_id`, `data` (≤ 64 KiB) | – | `unknown_session`, `invalid_input` |
| `terminal_resize` | `session_id`, `cols`, `rows` | – | `unknown_session`, `invalid_input` |
| `terminal_signal` | `session_id`, `signal: interrupt \| terminate` | – | `unknown_session` |
| `terminal_close` | `session_id` | `Option<i32>` | – (unbekannt = schon zu) |
| `terminal_quote_cd` | `session_id`, `path` | `String` (Zeile für E13) | `unknown_session`, Pfadfehler |

Neue Codes in `error.rs`, `fs-error.ts` und `describeFsError()`.

### Frontend

```
core/terminal/      terminal-api.ts (einziger invoke), terminal.models.ts
features/terminal/  terminal-store.ts   (Root: sichtbar, Höhe, Tabs, Splits, aktive Sitzung, Profile)
                    terminal-panel.ts   (Feld: Tab-Leiste, Splits; einziger Importeur der TerminalApi)
                    terminal-view.ts    (ein xterm, aus terminal-pane-viewport.component.ts)
                    terminal-logic.ts   (rein: Tabs/Splits, Titel säubern, Tasten-Positivliste)
                    terminal-actions.ts, terminal-texts.ts (+ .de.ts)
testing/            fake-terminal-api.ts
```

Aktionen in `action-catalog.ts`: `TOGGLE_TERMINAL`, `FOCUS_TERMINAL`, `TERMINAL_NEW_TAB`, `TERMINAL_CLOSE_TAB`,
`TERMINAL_SPLIT`, `TERMINAL_FIND`, `TERMINAL_CD_HERE`, `TERMINAL_KILL_ALL`. Menü: View → „Terminal“, dazu ein
Knopf an der Shell-Zeile, der das Feld aufklappt. Einstellungen: `terminal.enabled`, `terminal.profile`,
`terminal.fontSize`, `terminal.scrollback`.

### UI-Skizze

```
│ linke Seite                          │ rechte Seite                         │   Zeilen 1–4
├──────────────────────────────────────┴──────────────────────────────────────┤ ═ Splitter (role=separator)
│ [zsh ~/proj ×] [bash /tmp ×] [+ ▾]                         [⌕] [▯▯] [▁] [×] │   Tab-Leiste (role=tablist)
│ ~/proj $ git status                  │ /tmp $ htop                          │   Splits
│ …                                    │ …                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ ~/proj > ▏                                                                  │   Zeile 5 Shell-Zeile (021)
│ F3 View  F4 Edit  F5 Copy …                                                 │   Zeile 6 Button-Leiste
```

Fokus-Reihenfolge: Listen → Terminal (aktive Sitzung) → Shell-Zeile. Tab-Leiste nach APG (Pfeile, Entf schließt).
`docs/ui-layout.md` bekommt die Zeile „4b – Terminal-Feld“.

## 4. Tests

- **Rust:** Profil-Erkennung (nur vorhandene, unbekannte Id abgelehnt); `TerminalSpawn` lehnt zusätzliche Felder ab;
  Spawn in Ordner mit Leerzeichen/Umlauten/Emoji; `echo` rein und raus; Resize (`stty size`); UTF-8 an
  Chunk-Grenzen; Interrupt beendet `sleep`; Close räumt Kind **und Enkel** ab (Prozessgruppe); Grenze 8 Sitzungen;
  `terminal_disabled`; Serverpfad/Archivpfad abgelehnt; `close_all`; `command_rules`. Windows: nur `rust:cross`.
- **Frontend:** Store (Tabs, Splits, Schließen, Exit-Anzeige) mit `FakeTerminalApi`; `terminal-logic` (Titel
  säubern, Positivliste); Spec „ein Importeur“; Spec „kein command/args/env im Modell“; Veto der Panel-Aktionen bei
  Fokus im Terminal; Texte-Vollständigkeit (`catalogs.spec.ts`). xterm selbst rendert in jsdom nicht – nur E2E.
- **E2E (Xvfb + auf Marcs Mac):** Akzeptanzkriterien 1–6 und 9; `ps` nach App-Ende leer.

## 5. Offen (nicht in diesem Prompt)

Eigene Profile (E7), anklickbare URLs (E9), Terminal als Tab in einer Seite, Sitzungen über Neustart, AI-Agenten.

## Fortschritt

- [x] 06.12.2026 Machbarkeit geprüft, E1–E4 von Marc entschieden, Design-Entwurf geschrieben.
- [x] 06.12.2026 Freigabe E5–E15 durch Marc („passt so“).
- [x] 06.12.2026 Dev Commander `main` neu geholt: Stand `f457f7f` (PR 8 gemergt). PR 6 (npm-Skript-Knopf) ist drüben
      noch offen und berührt den Terminal-Kern nicht.
- [x] Phase 2 Rust: `terminal/` (pty, profiles, osc, mod, tests), Commands, Fehlercodes, Sitzung, Einstellungen.
- [x] Phase 3 Frontend: Verträge, Store, Feld, Ansicht (xterm), Aktionen, Kürzel, Menü, Tokens, Texte, Specs.
- [ ] Phase 4 E2E im echten Fenster: **offen**. Geprüft ist: echtes PTY in den Rust-Tests (Unix), das Feld im Browser
      mit der Attrappe des Screenshot-Werkzeugs (Szenen `terminal`, `terminal-split`, vier Farbschemata). Nicht
      geprüft: Durchlauf in der gebauten App (vim, htop, ssh, `stty size` nach dem Ziehen, `ps` nach App-Ende) –
      auf Marcs Mac lief die installierte App mit derselben Bundle-Id, ein zweites Fenster fernzusteuern wäre nicht
      sicher von ihr zu trennen gewesen. Windows (ConPTY) ist weder gebaut noch getestet (`pnpm rust:cross` offen).
- [x] Phase 5 Doku: README (+ Bild), `docs/ui-layout.md`, `docs/architecture.md`, `CLAUDE.md`, Roadmap, Parität.
- [x] Phase 6 Review durch einen separaten Agenten, Befunde eingearbeitet (siehe unten).

## Abweichungen vom freigegebenen Design

- **E9 Links:** In der ersten Version ist **nichts** in der Ausgabe anklickbar – auch kein Dateipfad, der nur
  navigieren würde. OSC-8-Hyperlinks zeichnet xterm, ein Klick tut nichts (`linkHandler` ohne Wirkung).
- **E15 Farben:** nicht 16 ANSI-Tokens je Schema, sondern vier Tokens (`--color-terminal-bg/-text/-cursor/
  -selection`). Die 16 ANSI-Farben wählt die Ansicht aus zwei festen Paletten nach der Helligkeit des Hintergrunds;
  xterm hebt jede Farbe auf Kontrast 4,5 (`minimumContrastRatio`). So brauchen die 17 Schemata und alle Importe
  keine 16 neuen Werte. Eigene ANSI-Farben je Schema bleiben möglich (offen).
- **E7 Profilwahl:** keine Einstellung `terminal.profile`; die Standard-Shell bestimmt Rust (`$SHELL`, sonst die
  erste erkannte), andere wählt man am Feld („Neues Terminal mit…“).
- **Signale:** kein Command `terminal_signal` (im Entwurf vorgesehen, vom Feld nie gebraucht – Strg+C ist ein Byte der
  Tastatur). Weniger IPC-Fläche, kein Signal an eine alte Prozess-Id.
- **Menü Ansicht:** Die Helfer der Shell-Zeile (Namen/Pfade einfügen, Ausgabe leeren, Login-Status) liegen jetzt im
  Untermenü „Shell-Leiste“, die des Terminals im Untermenü „Terminal“ – sonst hätte das Menü die Grenze von 25
  Einträgen (056) überschritten.
- **Fenster-Grid:** Das Terminal ist Zeile 5 des Grids, Shell-Zeile 6, Button-Leiste 7 (im Entwurf „4b“).

## Review (Phase 6) – Befunde und was daraus wurde

1. OSC-8-Links waren anklickbar (xterm fragt und öffnet dann) → `linkHandler` ohne Wirkung, Spec.
2. Schließen wartete auf die Schreibsperre – bei ungelesener Eingabe hing Tab-Schließen und App-Ende → Kind zuerst
   beenden, Sperren nur mit `try_lock`, Lese-Thread höchstens 1 s abwarten, dann die Gruppe töten; Rust-Test.
3. `terminal.enabled` aus ließ Panes ohne Shell zurück und konnte eine startende Shell verwaisen → der Store leert
   das Modell, das Feld schließt eine Sitzung, deren Antwort nach seinem Ende kommt; Spec.
4. Rückfrage beim mehrzeiligen Einfügen (E10) fehlte → jede Art einzufügen läuft über eine Prüfung; ohne Bracketed
   Paste fragt die Ansicht ab zwei Zeilen.
5. `terminal_signal` unbenutzt, mit Risiko einer wiederverwendeten Prozess-Id → entfernt.
6. Shell endet vor der Antwort auf den Start → das Feld merkt es sich, schließt die Sitzung, die Pane bleibt „beendet“;
   Spec.
7. `TERMINAL_CD_HERE` in ein Vollbild-Programm (vim, less) → wird dort nicht gesendet, Hinweis in der Leiste.
8. MCP: `terminal_spawn`, `terminal_write`, `terminal` in der Liste der verbotenen Tool-Namen.
