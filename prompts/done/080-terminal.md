# Prompt 080: Terminal – das PTY-Terminal aus Dev Commander als Feld unten

> **Slug:** `terminal` · **Braucht:** 002 (Aktionen), 004 (Fensteraufbau, Sitzung), 013 (Tokens), 015
> (Einstellungen), 021/061 (Shell-Zeile: Sicherheitsmodell E1, Prozessgruppen `platform/process.rs`, Login-`PATH`),
> 071 (MCP-Stufen) · **Umfang:** L
> Lies zuerst `prompts/000-arbeitsweise.md`, dann `prompts/done/021-shell-leiste.design.md` (E1 Sicherheitsmodell,
> E6/E6b Login-`PATH`) und `prompts/done/080-terminal.design.md`.

## Auftrag (Marc, 06.12.2026)

„Kann ich das Terminal von dev-commander auch in files-and-folders-tauri bekommen? Kannst du das dort einbauen?“

Marcs Entscheidungen vom selben Tag (jeweils die Empfehlung):

1. **Code teilen: kopieren** mit Herkunftsvermerk (Repo + Commit). Kein Git-Dependency, kein gemeinsames Paket –
   das Frontend-Paket drüben ist `private` und hängt an Workspace-Paketen.
2. **Platz: einklappbares Feld unten über die ganze Breite**, geht aus der Shell-Zeile heraus auf und startet im
   Ordner der aktiven Seite.
3. **Umfang: Tabs, Split, Suche, Shell-Profile.** Ohne AI-Agenten-Starter und ohne AI-Prompt-Leiste. Die Shell-Zeile
   (021) bleibt daneben bestehen.
4. **Zeitpunkt: warten**, bis das Terminal in Dev Commander fertig ist (Fehleranzeige, Restricted-Mode-Dialog), dann
   den Stand von dessen `main` übernehmen.

## Quelle

Öffentliches Repo <https://github.com/krocon/dev-commander> (MIT, © Marc Kronberg), geprüft am Stand `1e4e57e`:

| Teil | Ort | Umfang | Kopplung |
| --- | --- | --- | --- |
| PTY-Sitzungen | `crates/dc-shell/src/pty.rs` | ~1.000 Zeilen | `dc_core::{DcError, DcErrorCode, DcResult}`, `portable-pty 0.9`, `libc` |
| Shell-Profile | `crates/dc-shell/src/profiles.rs` | ~700 | enthält die AI-Agenten (`ShellKind::AiAgent`) |
| ANSI/Links/OSC | `crates/dc-shell/src/ansi.rs` | ~1.100 | – |
| Commands | `apps/tauri-bridge/src/shell.rs` | ~100 | `detect_shell_profiles`, `shell_spawn_session`, `shell_write_input`, `shell_resize`, `shell_signal`, `shell_close_session` |
| Frontend | `packages/shell-console/src/` | ~4.500 | `DcIconComponent` aus `@dev-commander/ui-kit`; `@xterm/xterm` 6 + Addons fit/search/web-links |

## Was sich gegenüber Dev Commander ändern muss

Dev Commander ist eine IDE, Files and Folders ein Dateimanager mit strengeren Regeln (`CLAUDE.md` §4). Der Code wird
deshalb nicht 1:1 übernommen:

- **Kein Programm aus dem Frontend.** `SpawnShellRequest` trägt drüben `command`, `args` und `env`. Hier schickt das
  Frontend nur eine **Profil-Id**, den Ordner und die Größe; Programm und Argumente löst Rust aus der eigenen
  Profil-Erkennung auf.
- **Eigene Profile** (`CustomProfileSpec`) kommen nicht per IPC, sondern – wenn überhaupt – aus einer Nutzerdatei,
  die Rust liest. Erste Version: nur erkannte Shells.
- **AI-Teile fallen weg:** `shell-ai-agent.ts`, `shell-ai-prompt-bar.component.ts`, `ShellKind::AiAgent` und die
  Agenten in `profiles.rs`.
- **Fehler** als `FsError { code, message, path }`, Texte aus Katalogen (en/de), Icons Font Awesome 4.5, Farben über
  Tokens (`--color-terminal-*`), Zustand in einem Root-Store, Backend nur über `TerminalApi`.
- **Links in der Ausgabe** sind feindlich (ein `cat` einer fremden Datei kann sie erzeugen): ein Klick auf einen
  Dateipfad **navigiert** höchstens, öffnet nie (079); URLs nur über den vorhandenen geprüften Weg oder gar nicht.
- **MCP** bekommt das Terminal nicht (Stufe 3 gibt es nicht).

## Akzeptanzkriterien

1. Eine Aktion `TOGGLE_TERMINAL` blendet unten ein Feld über die ganze Breite ein und aus; die Höhe ist per Splitter
   ziehbar und bleibt über einen Neustart erhalten. Beim ersten Einblenden startet eine Shell im Ordner des aktiven
   Tabs der aktiven Seite (bei Archiv-, Server- und Ergebnis-Tabs: im nächsten echten Ordner bzw. im Home).
2. Interaktive Programme laufen: `vim`, `htop`/`top`, `ssh` mit Passwortfrage, `git log` mit Pager, Farben,
   Größenänderung (`stty size` stimmt nach dem Ziehen).
3. Mehrere Terminal-Tabs, Split nebeneinander, Suche in der Ausgabe, Profilwahl (zsh/bash/fish bzw.
   PowerShell/cmd), Kopieren/Einfügen.
4. Der Fokus ist eindeutig: Im Terminal gehen Tasten an die Shell, nicht an die Dateiliste (kein F5 = Kopieren);
   ein dokumentiertes Kürzel bringt den Fokus zurück in die Liste und wieder ins Terminal.
5. „Ordner der aktiven Seite ins Terminal“ (`cd` dorthin) gibt es als Aktion; das Terminal ändert den Ordner eines
   Panels nie von selbst.
6. Beim Schließen eines Tabs, des Feldes mit „alles beenden“ und der App bleibt kein Prozess übrig (Prozessgruppe).
7. `terminal.enabled` (Einstellung) schaltet alles ab; Rust lehnt dann auch den Command ab.
8. Die Regeln aus dem Design (Sicherheitsmodell) sind durch Specs belegt: ein Importeur der `TerminalApi`, kein
   `command`/`args`/`env` im Vertrag, kein MCP-Tool, nichts geloggt.
9. Alle Farbschemata sehen im Terminal brauchbar aus (ANSI-Palette aus Tokens, Kontrast geprüft).

## Phasen

Nach `000-arbeitsweise.md`. Phase 1 (Design) ist als Entwurf fertig: `prompts/done/080-terminal.design.md` – vor Phase 2
den Stand von dev-commander `main` neu holen und die Tabelle „Quelle“ im Design aktualisieren.

## Review-Schwerpunkte (separater Agent, Phase 6)

Sicherheitsmodell (wer kann einen Prozess starten, was kommt per IPC an), Prozess-Aufräumen (Zombies, Prozessgruppe,
App-Ende), feindliche Ausgabe (Escape-Sequenzen: Titel, OSC 52 Zwischenablage, Links), Fokus/Tastatur-Abgrenzung zum
Aktionssystem, Windows (ConPTY) nur typgeprüft.
