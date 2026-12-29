# Fensteraufbau (Ziel)

> Verbindliche Beschreibung des Hauptfensters. Quellen: Marcs Screenshot der alten Version
> (`docs/legacy-screenshots/fnf-node-2016.png`) und das Layout von `files-and-folders-mr` (`docs/legacy-analysis-mr.md`
> §1). Umgesetzt in Prompt 004 (Gerüst), befüllt von 002 (Buttons, Menüs), 003 (Header-Inhalte, Statuszeile),
> 011 (Shell-Zeile), 014 (Menüs), 013/019 (Farben).

## Aufbau

Unter Windows/Linux steht darüber eine **Menüleiste** (Zeile 0: File · Edit · View · Go · Commands · Configuration · Start · Window · Help – seit 056 nach dem Vorbild
von Total Commander: „Commands“ = Datei-Werkzeuge aus Spalte 3 des Actions-Menüs, „Configuration“ = Spalte 4; Einträge
aus dem Actions-Menü tragen in beiden Menüs denselben Namen,
`role="menubar"`, `Alt+M`); macOS nutzt die native Menüleiste (Prompt 014). Das Kontextmenü der Liste (Rechtsklick,
`Shift+F10`) zeigt die Aktionen zum Eintrag bzw. zur Markierung.

Zwei gleichberechtigte Seiten wie im Norton/Total Commander. Jede Seite hat dieselben vier Zeilen, darunter liegen
zwei Zeilen über die volle Breite.

```
┌──────────────────────────────────────┬─┬──────────────────────────────────────┐
│ / Volumes / 2TB / jdownload / deu  ★ │ │ / Volumes                          ☆ │  1 Pfad-Header (Breadcrumb + Favorit)
├──────────────────────────────────────┤ ├──────────────────────────────────────┤
│ [▾] │ deu │ marc │ + −      👁  ⏷ [ ] │ │ [▾] │ new │ ebooks │ Volumes │ + −  │  2 Tab-Reiter
├──────────────────────────────────────┤ ├──────────────────────────────────────┤
│ ↓ Name               Ext  Size  Date │ │ Name               Ext  Size   Date  │
│ 📁 [Al Togo]              <DIR> …    │S│ 📁 [2TB]                <DIR>  …     │  3 Dateiliste (GuiExpert Table)
│ ▓▓ [Astronautenfamilie]  <DIR> … ▓▓ │p│ 📄 .DS_Store              6,148 …     │     Cursor nur im aktiven Panel
│ ✔ [Barbara Wolf]   354 MB …  (rot)  │l│                                      │     markiert = rot mit Häkchen
├──────────────────────────────────────┤i├──────────────────────────────────────┤
│ 7.71 MB / 7.71 MB in 0 / 1 Files, 4 / 49 Folders │ 0 B / 6 B in 0 / 1 Files, 0 / 3 Folders │  4 Statuszeile je Seite
├──────────────────────────────────────┴─┴──────────────────────────────────────┤
│ >_ zsh ✕ │ + ▾                                              🔍 📂 ◫ ⌄ │  4b Terminal (optional, 080)
│ marc@mac ~/Projects % vim notes.txt                                            │
├───────────────────────────────────────────────────────────────────────────────┤
│ path> Shell-Befehl …                                     (nur wenn eingeblendet) │  5 Shell-Zeile (optional)
├───────────────────────────────────────────────────────────────────────────────┤
│ [F3 View] [F4 Edit] [F5 Copy] [F6 Move] [F7 MkDir] [F8 Delete] [>_] [Start ▴] [Actions ▴] [Tasks 🐝] [🎨] [⌨] │  6 Button-Leiste
└───────────────────────────────────────────────────────────────────────────────┘
```

## Regeln

### Zwei Seiten und Splitter

- Zeilen 1–4 sind je in **links | Trenner | rechts** geteilt; **ein** Splitter verschiebt alle vier Zeilen gemeinsam
  (CSS-Grid mit gemeinsamer Spaltenbreite). Doppelklick auf den Trenner = 50 / 50. Die Position wird **gespeichert**
  (alt: nicht gespeichert).
- Klick irgendwo in eine Seite (Header, Tabs, Liste, Statuszeile) macht sie zum **aktiven Panel** (Quelle). Das andere
  ist Ziel. `Tab` wechselt die Seite.
- Aktives Panel deutlich erkennbar: eigene Farben für Liste und gewählten Tab (`--fnf-activepanel-*` aus den alten
  Designs). Der Zeilen-Cursor wird im inaktiven Panel nur gedämpft angezeigt (alt: gar nicht; beide Varianten im
  Design von 004 entscheiden).

### Zeile 1 – Pfad-Header

- Breadcrumb `/ Segment / Segment / …`, jedes Segment klickbar; bei langen Pfaden rechtsbündig, sodass das Ende des
  Pfads sichtbar bleibt. Daneben der **Favoriten-Stern** (an/aus).
- Ergebnis-Tab einer Suche: statt des Pfads `Search: "<Muster>"`; Doppelklick öffnet die Suche erneut (Prompt 009).
- **Freie Fläche = Pfad eingeben** (053): Klick links neben/zwischen die Segmente öffnet das Pfadfeld (alles markiert,
  Ende sichtbar; Tastatur: „Go to path…“ `Mod+L`). Beim Überfahren dezent eine Feld-Andeutung mit Stift, Tooltip mit
  vollem Pfad und Kürzel. Nur im Ordner-Kopf, nicht in Ergebnis-Köpfen.
- **Enter im Pfadfeld** (079): Ordnerpfad → hinwechseln. **Dateipfad** → in den Ordner wechseln, Cursor auf die
  Datei, Fokus in die Liste, dann die Datei öffnen wie per Doppelklick ohne Taste (Doppelklick-Regel → Ansicht →
  Standard-App; ein Archiv wird betreten). **Shift+Enter** oder ein Pfad mit `/` am Ende: nur hinspringen. Fehler
  (Tippfehler, Datei inzwischen weg) stehen im Feld, das Feld bleibt offen, nichts startet. Platzhalter und Tooltip
  des Feldes nennen beide Tasten. Serverpfade und Pfade in ein Archiv werden nicht geöffnet. Nichts öffnet, wenn
  der Nutzer inzwischen woanders ist (Esc, Fokus aus dem Feld, andere Seite aktiv, ein Dialog offen), wenn ein
  MCP-Client gerade die Ansicht geändert hat (mit Meldung) oder wenn das Feld unverändert
  abgeschickt wird. Die Schreibweise darf abweichen (`README.TXT` für `ReadMe.txt`, wo das Dateisystem das zulässt).
- **Feste Höhe** (049): `--panel-header-height` (eine Zeile `--panel-header-line` = 1,25rem + Polsterung). Pfadfeld,
  Fehlerhinweis und alle Kopf-Varianten (Suche, Flach, Dubletten, Belegung, Archiv/Server) passen in diese Zeile –
  Tab-Leiste und Liste bewegen sich nie; beide Seiten sind immer gleich hoch.

### Zeile 2 – Tab-Reiter

Von links nach rechts:

1. **Menü-Button ▾**: Laufwerke/Volumes, Favoriten, zuletzt besuchte Ordner (je Gruppe getrennt, ohne Dubletten).
   `Alt+1`/`Alt+2` aktivieren die Seite und öffnen dieses Menü (mr-Verhalten).
   Seit 051 mit Icon je Eintrag (Home, Laufwerksart, Server – verbunden = Stecker –, Stern, Uhr); Favoriten und
   „Zuletzt“ alphabetisch (Einstellung „Zuletzt besuchte Ordner“: alphabetisch / zuletzt zuerst).
2. **Tabs** mit dem letzten Pfadsegment als Titel (Such-Tabs mit Lupe). Rechtsklick: Neu laden, Schließen, In anderes
   Panel verschieben, In anderes Panel klonen, Nach links/rechts verschieben. Langer Druck oder eigener Eintrag:
   Verlauf des Tabs. Doppelklick: neu laden.
   Das Tab-Menü zeigt Icons (Pfeil in Richtung der anderen Seite) und die Kürzel der Tab-Aktionen (052).
3. **+ / −**: Tab klonen / aktuellen Tab schließen (letzter bleibt).
4. Rechtsbündig: **versteckte Dateien** ein/aus (👁), **Filter** ein/aus (⏷) und das Filter-Eingabefeld (nur sichtbar,
   wenn aktiv). Beide Einstellungen gelten **je Tab**.

### Zeile 3 – Dateiliste

GuiExpert Table (Prompt 001): Spalten Name, Ext, Size, Date; Ordner oben; `..`-Zeile (Prompt 003); markierte
Einträge rot mit Häkchen; Cursor als ganze Zeile. Darstellungsvarianten der alten Version (Ordner als `[Name]`,
Dateiname ohne Endung, Datum als `yyyy-mm-dd` + kleine Uhrzeit) werden in Prompt 015 als Einstellung angeboten.

### Zeile 4 – Statuszeile je Seite

`<Größe markiert> / <Größe gesamt> in <Dateien markiert> / <Dateien> Files, <Ordner markiert> / <Ordner> Folders`
(ohne `..`; markierte Zahlen im aktiven Panel hervorgehoben; Tooltip mit exakten Bytes). Einheiten korrekt (die
AngularJS-Version lag um Faktor 1000 daneben).

### Zeile 4b – Terminal (optional, Prompt 080)

Über die volle Breite, zwischen den Seiten und der Shell-Zeile (`features/terminal/terminal-panel.*`), ein- und
ausgeblendet mit `Mod+J`; die Höhe zieht man am oberen Rand (Tastatur: `↑/↓` am Griff), sie steht in der Sitzung. Oben
eine Leiste: Terminal-Tabs (Tab-Muster nach APG, `Entf` schließt), `+` (neue Shell), daneben die Wahl der Shell,
rechts Suche, „Ordner der aktiven Seite“ (`cd` ohne Enter), Split und Ausblenden. Darunter je Tab ein oder zwei
Bildschirme nebeneinander (xterm). Im Bildschirm gehören alle Tasten der Shell; nur `Mod+J`, `Mod+Shift+J` (Liste ↔
Terminal) und die Befehlspalette laufen von dort. Ausgeblendet laufen die Shells weiter; nach einem Neustart ist das
Feld wieder da, aber ohne Shell (Knopf „Terminal starten“). Im Grid des Fensters ist das Zeile 5, die Shell-Zeile
Zeile 6, die Button-Leiste Zeile 7.

### Zeile 5 – Shell-Zeile (optional, Prompt 021)

Über die volle Breite, zwischen den Seiten und der Button-Leiste (`features/shell/shell-bar.*`). Oben die Ausgabe
(Monospace, stderr farblich, Exit-Code ≠ 0 als Meldung; Höhe am Griff ziehbar bzw. `↑/↓`, einklappbar, Kopieren,
Leeren), darunter `<Ordner>>` (in der Mitte gekürzt, voller Pfad im Tooltip) + Eingabefeld. Der Befehl läuft im
Ordner des aktiven Panels (im Ergebnis-Tab im Suchordner); im Archiv ist das Feld gesperrt. `Shift+F11` schaltet die
Sichtbarkeit immer um (beim Einblenden mit Fokus ins Feld); Sichtbarkeit, Höhe und Klappzustand stehen in der Sitzung. Sicherheitsmodell:
Design 021 E1 / `CLAUDE.md` §4.

### Zeile 6 – Button-Leiste

- **Funktions-Buttons** mit Tastenkürzel-Badge links und Kurzlabel. Der Satz wechselt mit gedrückter Modifier-Taste
  (Total-Commander-Prinzip, Konfiguration wie mr `button/defaults/data.json`):

  | gedrückt               | Buttons                                                    |
  | ---------------------- | ---------------------------------------------------------- |
  | –                      | View, Edit, Copy, Move, MkDir, Delete                      |
  | Shift                  | View, Create File, Copy, Rename, MkDir, Delete permanently |
  | Strg, ⌘ oder ⌃ (macOS) | View, Edit\*, Copy, Multi Rename, MkDir, Delete            |
  | Alt/⌥                  | View, Edit, Pack, Multi Rename, MkDir, Delete              |

  **View** steht in jedem Satz vorn, der Editor an zweiter Stelle: kein Button wandert, solange eine Taste gehalten
  wird. **Edit\*** ist der eingebaute Editor (`Strg/⌘/⌃+F4`, Badge `F4`; der Tooltip nennt den vollen Namen),
  **Edit** das Tool `edit` (`F4`). macOS hat je einen Satz für ⌘ (`cmd`) und ⌃ (`ctrl`); ein Klick mit gehaltenem ⌃ ist
  dort ein Rechtsklick und löst den Button trotzdem aus. In der Browser-Version (089) gibt es nur den eingebauten Editor,
  sein Button heißt **Edit** (`F4`); Quelle: `WEB_BUTTONS` in `src/web/web-host.ts` (`Host.buttons`). Bis 1300 px
  Fensterbreite rücken die Buttons enger zusammen.

  Das Badge zeigt das Kürzel ohne die gerade gehaltenen Modifier (Shift gehalten → Rename zeigt `F6`). Deaktivierte
  Buttons (z. B. Rename bei Mehrfachauswahl) sind sichtbar, aber gedimmt. Die Freigaberegeln stehen in mr §3
  („Button enable states“).

- **>_ Terminal ein/aus**: schaltet das Terminal-Feld (`TOGGLE_TERMINAL`, `Mod+J`) ein/aus (`aria-pressed`).
- **Start ▴**: Startermenü (`OPEN_STARTER_MENU`, `Alt+S`, Prompt 032).
- **Actions ▴**: Menü in vier Spalten (Navigation/Ansicht · Auswahl/Panels/Tabs · Dateioperationen · Konfiguration und
  Tools), jeder Eintrag mit Kürzel (mr §1.8).
- **Tasks**: Status der Job-Warteschlange (Fortschritt `fertig / gesamt`), Klick öffnet die Job-Liste (Prompt 005).
- **🎨 Theme-Menü** (die acht Designs + eigene, Prompt 013/019) und **⌨ Tastenkürzel-Übersicht** (Prompt 002).

## Dialoge: Tastenregel (Prompt 057)

Alle Dialoge nutzen den gemeinsamen Rahmen `app-modal` (Fokusfalle, Autofokus) und **eine** Tastenregel; die Rolle
steht deklarativ am Knopf (`appDialogKey`, `shared/dialog/dialog-key.ts`), der `Modal` wertet die Tasten aus:

| Taste                         | Wirkung                                                                                                                                                                                                                                           |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Enter`                       | Hauptknopf (`primary`, farbig rechts) – auch aus Textfeld, Checkbox, Radio oder Select. Nicht: Fokus auf einem anderen Knopf (der gilt), `textarea`, Listen/Grids/Comboboxen/Menüs mit eigenem Enter, IME-Eingabe, Auto-Repeat, gesperrter Knopf. |
| `Esc`                         | Abbrechen/Schließen – ein offenes Popup im Dialog (Liste, Menü, Vorlagenname) schließt zuerst.                                                                                                                                                    |
| `⌘`/`Strg` + Buchstabe        | Nebenknopf (`secondary:L`), Buchstabe fest je Dialog; beim Halten von `⌘`/`Strg` zeigt jeder solche Knopf seinen Buchstaben als Badge. Nie `A C V X Y Z` (Textbearbeitung) und `Q W H M` (macOS).                                                 |
| `⌘⇧`/`Strg+Shift` + Buchstabe | Unwiderrufliches (`destructive:L`), z. B. „Endgültig löschen“ = `⌘⇧D`/`Ctrl+Shift+D`. **Enter löst nie Destruktives aus** – ein destruktiver Hauptknopf (endgültig löschen, gefährlicher Pfad, `cancelFirst`) hat nur dieses Kürzel.              |

Jeder Knopf mit Rolle trägt `aria-keyshortcuts` und einen Tooltip „Tastenkürzel: …“. Ausnahme: der Konfliktdialog
behält seine Alt-Buchstaben (005). Neue Dialoge: jeder `.btn.primary` braucht eine Rolle (`dialog-roles.spec.ts`).
Übersicht im ⌨-Dialog, Abschnitt „In Dialogen“; Tabelle aller Dialoge: `prompts/done/057-dialog-tasten.design.md`.

## Dialoge: Größe

Ein Dialog nutzt die Höhe des Fensters, statt früh zu scrollen (`shared/dialog/modal.css`):

- **Ohne Höhenangabe** ist er so hoch wie sein Inhalt, höchstens `--dialog-room` (Fensterhöhe minus Abstand oben
  und ein kleiner Rand unten – kein fester Anteil wie früher 80 %).
- **`minHeight`** (Einstellungen): mindestens so hoch, sonst so hoch wie der Inhalt des gewählten Tabs; die einmal
  erreichte Höhe bleibt, solange der Dialog offen ist (die Knöpfe springen beim Tab-Wechsel nicht zurück).
- **`height`** in `vh` für Dialoge mit Tabelle (sie braucht eine feste Höhe), **`fill`** für die großen Werkzeuge.
- **Listen im Dialog** mit eigener Obergrenze legen `--dialog-spare` drauf
  (`max-height: calc(12rem + var(--dialog-spare, 0px))`): was das Fenster höher ist als ein kleines (50rem), kommt
  der Liste zugute. Keine festen `rem`-Obergrenzen ohne diesen Zuschlag.

## Abweichungen von der alten Version (bewusst)

- Splitter-Position, Sortierung und aktive Seite werden gespeichert.
- Kein Vollbild-Button im Fenster (Betriebssystem-Vollbild genügt); kein Debug-/Bug-Button.
- Modifier-Satz auch für **Strg** (Windows/Linux), `Alt` wird als `⌥` bzw. `Alt` korrekt angezeigt.
- Tastenkürzel werden auf `keydown` mit kanonischer Notation ausgewertet (Prompt 002), nicht auf `keyup`.
