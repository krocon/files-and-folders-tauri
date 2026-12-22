# Design 082: Mac aufräumen mit Mole

> **Status:** umgesetzt (22.12.2026) nach [Plan](082-mole-aufraeumen.plan.md); offen: echter Aufräumlauf, echte Installation und Klick-Durchlauf im echten Fenster (Abnahme Marc) · **Datum:** 22.12.2026
> · **Auftrag:** [082-mole-aufraeumen.md](082-mole-aufraeumen.md) · **Branch:** `feat/mole-aufraeumen`
> Von Marc entschieden (22.12.2026): Zuschnitt „nur `mo clean`“, Installation bei Bedarf, Weg „Homebrew“.
> Alles andere unten sind Vorschläge von Claude und als solche markiert („mein Vorschlag“).

## Worum es geht

Mole (`mo`) räumt auf dem Mac Caches, Logs und Reste auf. Es ist ein Terminal-Programm; wer es nicht täglich
benutzt, sieht vor dem Lauf schlecht, was verschwindet. Der Commander soll das sichtbar machen: Vorschau als
Tabelle, einzelne Pfade schützen, dann bewusst aufräumen. Fehlt Mole, installiert der Commander es auf Wunsch über
Homebrew.

**Ziele**

- Vorschau von `mo clean` als Tabelle mit Pfad und Größe, ohne Terminal.
- Schützen einzelner Pfade über Moles eigene Schutzliste.
- Aufräumen als Job mit deutlicher Bestätigung und Abbruch.
- Installation mit einem Klick, wenn Mole fehlt und Homebrew da ist.

**Nicht-Ziele:** sudo und System-Caches, die übrigen Mole-Befehle, Mole aktualisieren/entfernen, Windows/Linux, MCP.

**Was ein Fehlschlag wäre, auch wenn es technisch läuft**

- Der Nutzer verliert Dateien aus dem Papierkorb, ohne dass der Dialog es vorher klar gesagt hat.
- Der Commander startet etwas mit sudo oder fragt nach einem Passwort.
- Etwas wird installiert oder aus dem Netz geladen, ohne dass der Nutzer es angeklickt hat.
- Die Vorschau zeigt wegen eines geänderten Textformats falsche oder unvollständige Zeilen als sicher an.
- „Schützen“ zerstört Moles Vorgaben, so dass beim nächsten Lauf mehr gelöscht wird als vorher.

## Kurzfassung der Entscheidungen

| | Entscheidung | von |
|---|---|---|
| E1 | Mole läuft als **Job ohne Shell** mit festen Argumenten (Muster 078), nicht im Terminal-Feld und nicht nachgebaut. | Marc (Zuschnitt), Begründung §2 |
| E2 | Installation **nur über Homebrew** (`brew install mole`), nur nach Klick; ohne Homebrew nur ein Hinweis. | Marc |
| E3 | Das Frontend schickt für die drei Jobs **keinen einzigen Parameter**. Programm, Argumente, Umgebung baut Rust. | Vorschlag |
| E4 | Standard-Eingabe der Prozesse ist **immer geschlossen** (`Stdio::null`): Mole fragt dann nichts und liest keine Taste. Gegen sudo **ohne** Passwort hilft das nicht – dafür E11. | Vorschlag |
| E5 | Vorschau = `clean-list.txt` (Pfade, Größen) **plus** Moles Textzeilen ohne Pfad. Wird etwas nicht erkannt, zeigt der Dialog Moles Text statt einer Tabelle; Aufräumen bleibt dann möglich, solange E11 erfüllt ist. | Vorschlag |
| E6 | „Schützen“ schreibt Moles Schutzliste. Gibt es die Datei noch nicht, wird sie mit den **gerade aktiven Mustern** aus der Vorschau angelegt, erst dann kommt der neue Pfad dazu. | Vorschlag |
| E7 | Der **Papierkorb** ist **eine** Zeile der Vorschau (Mole liefert je Eintrag eine; der Commander fasst sie zusammen). „Schützen“ dieser Zeile schützt den ganzen Papierkorb. Die Bestätigung warnt immer vor dem Leeren, außer der Papierkorb steht wörtlich in der Schutzliste. Keine Vorgabe „Papierkorb behalten“. | Vorschlag – bitte prüfen |
| E8 | Mindestversion **1.53.0** (daran geprüft). Ältere Versionen: Vorschau und Aufräumen gesperrt, Hinweis `brew upgrade mole`. | Vorschlag |
| E9 | Drei Job-Arten `molePreview`, `moleClean`, `moleInstall`; laufen sofort (nicht in der seriellen Warteschlange), aber **nie zwei zugleich**. Kein MCP, keine Pause, kein Retry für `moleClean`. | Vorschlag |
| E10 | Kein Tastenkürzel, keine neue Einstellung, keine neue Abhängigkeit. | Vorschlag |
| E11 | **Aufräumen nur, wenn die Vorschau ausdrücklich gemeldet hat, dass System-Caches übersprungen werden.** Meldet Mole Admin-Zugriff (sudo ohne Passwort eingerichtet) oder fehlt die Meldung, verweigert der Commander den Lauf und verweist aufs Terminal. Zweite Sicherung: erscheint im echten Lauf „sudo session active“, wird er sofort beendet. | Vorschlag – bitte prüfen |

## 1. Bestand

| Baustein | Wofür | passt / fehlt |
|---|---|---|
| `url_download/tools.rs` (`find_in`, `path_dirs`, `run_version`) | Programm in bekannten Orten und im Login-`PATH` suchen, `--version` mit Zeitlimit | passt als Muster; die Helfer in ein gemeinsames Modul ziehen oder wiederverwenden (Sache des Bauenden) |
| `commands/shell.rs::tool_env` (061) | Login-`PATH`, `LANG`, `LC_*` | passt – Mole ruft selbst `brew`, `npm`, `pip` … auf und braucht den `PATH` |
| `platform/process.rs` (`spawn_group`, `terminate`, `kill`) | eigene Prozessgruppe, TERM dann KILL | passt – Mole startet viele Kinder |
| `shell/text.rs` (`Decoder`, `strip_ansi`) | Ausgabe entfärben | passt – Mole färbt auch ohne Terminal |
| `jobs/download.rs` + `tests_download.rs` | fremdes Programm als Job, Fake-Programm im Test | Vorlage für alle drei Jobs |
| `jobs/manager.rs`, `JobSpec`, `JobEvent` | Job-Art, Ereignisse | erweitern: drei Arten, ein Ereignis `moleReport` |
| `mcp/jobs.rs` (`READ_KINDS`) | MCP startet nur lesende Jobs | passt – die drei Arten stehen nicht darin (Test ergänzen) |
| `fs_atomic.rs` | atomar schreiben | passt für die Schutzliste |
| `commands/update.rs::open_release_page` | feste URL im Browser öffnen | Muster für „Projektseite öffnen“ |
| `features/diskaccess/`, `menu-model.ts` (`{ when: 'macos' }`) | Menüeintrag nur unter macOS | Muster nur fürs Menü: `OPEN_DISK_ACCESS_DLG` selbst ist auf jedem OS registriert; Palette und Kürzel-Dialog zeigen alle `ACTION_IDS` |
| `shared/preview-grid/` | GuiExpert Table in Dialogen | **reicht nicht**: kein Sortieren, kein Tastatur-Cursor, kein Kontextmenü → eigene Table nach dem Muster `features/jobs/job-table.ts` |
| `McpGuardService` (071) | Sperre nach Ansichtsänderung durch einen Client | passt – Aktion ist während der Sperre vetiert |
| `features/cleanfolders/` (077) | „Ordner aufräumen“ | bleibt unberührt; anderes Werkzeug (Ordner des Nutzers, Papierkorb als Default) |

### Mole-Fakten, nachgeprüft am 22.12.2026

Quellen: lokal installierte **1.53.0** (Homebrew, `libexec/bin/clean.sh`, `lib/core/base.sh`, ein echter Lauf von
`mo clean --dry-run` ohne Terminal) und `bin/clean.sh` der **1.77.0** von GitHub. Der echte Aufräumlauf wurde
**nicht** ausgeführt.

- Start: `mo clean --dry-run` bzw. `mo clean`. `--select`, `--categories`, `--exclude` gibt es nicht mehr (1.77
  bricht damit ab). Unbekannte Optionen → Exit 1.
- Ohne Terminal an der Standard-Eingabe (`[[ -t 0 ]]` falsch): „Running in non-interactive mode“, keine Rückfrage,
  `SYSTEM_CLEAN=false`, solange `adopt_sudo_session` keine bestehende sudo-Sitzung findet. In beiden Versionen gleich.
- Vorschau schreibt `~/.config/mole/clean-list.txt` (fester Ort, wird überschrieben):
  Kopfzeile `# Mole Cleanup Preview - <Datum Zeit>`, Abschnitte `=== <Name> ===`, Zeilen
  `<Pfad>  # <Größe>` (zwei Leerzeichen, Raute, Leerzeichen; Größe wie `48.3MB`, `27.69GB`, `0B` oder
  `size unknown`, danach optional eine Notiz), am Ende `# Potential cleanup: <Größe>`. In beiden Versionen gleich.
- Text der Vorschau: Abschnitte mit `➤`, Einträge mit `→ <Name> · <Detail>`, Hinweise mit `⊙`/`◎`/`•`, `✓ Nothing
  to clean`, am Anfang `✓ Whitelist: <n> core patterns active` mit je einer Zeile `↳ <Muster>`, am Ende
  `Potential space: <Größe> | Items: <n> | Categories: <n>`.
- Nicht alles hat einen Pfad: „npm cache · would clean“, „Homebrew · would cleanup“, „pip cache · would clean“ sind
  Aufrufe anderer Programme; „manual review“, „would skip“ sind Hinweise. Der echte Lauf tut mehr, als in
  `clean-list.txt` steht.
- Schutzliste `~/.config/mole/whitelist`: eine Zeile je Muster, `#` = Kommentar, Ränder werden abgeschnitten, `~` und
  `$HOME` werden ersetzt; abgelehnt werden `..`, Steuerzeichen, nicht absolute Pfade, `//` und Systempfade. Muster
  dürfen `*` enthalten. **Eine vorhandene Datei ersetzt die Vorgaben** (`DEFAULT_WHITELIST_PATTERNS`, z. B.
  Playwright-, Gradle-, JetBrains-Caches, Ollama-Modelle); nur die Sicherheitsmuster (`SAFETY_WHITELIST_PATTERNS`)
  gelten immer.
- **Elternregel:** Ein Ziel gilt auch dann als geschützt, wenn ein Muster **unterhalb** davon liegt
  (`lib/core/app_protection.sh`). Wer `…/Caches/Google/Chrome/Profile 1` schützt, schützt damit auch `…/Caches/Google`,
  sofern Mole diesen Ordner als Ganzes abräumt.
- **Papierkorb:** Die Vorschau führt jeden Eintrag einzeln als `~/.Trash/<Name>`; eine Zeile `~/.Trash` gibt es
  nicht. Mole prüft vor dem Leeren nur `$HOME/.Trash` – wegen der Elternregel schaltet schon **ein** geschützter
  Eintrag das Leeren ganz ab, und das bleibt so, auch wenn der Eintrag längst weg ist. Leerer und geschützter
  Papierkorb sehen in der Vorschau gleich aus (keine Zeile „Trash · would empty“).
- **sudo:** `adopt_sudo_session` ruft `sudo -n -v` auf. Mit `NOPASSWD` in sudoers oder einer globalen sudo-Sitzung
  gelingt das auch ohne Terminal; Mole meldet dann in der Vorschau „Admin access available, system preview included“
  bzw. im echten Lauf „System-level cleanup enabled, sudo session active“ und löscht System-Caches mit
  `sudo -n rm`. Sonst: „System caches need sudo …“ bzw. „System-level cleanup skipped, requires sudo“.
- Signale: `TERM` → Aufräumen der Temp-Dateien, Exit 143; `INT` → Exit 130.
- Mole schreibt selbst ein Protokoll (`~/Library/Logs/mole/`); das bleibt, wie es ist.
- Homebrew: Formel `mole` in homebrew-core, Stand 1.77.0, fertiges Paket (Bottle), keine Laufzeit-Abhängigkeiten.

## 2. Wege, die zur Wahl standen

### Wie Mole läuft

| Weg | Was es bedeutet | Urteil |
|---|---|---|
| **A – Job ohne Shell (gewählt)** | Rust startet `mo` direkt mit festen Argumenten, liest die Ausgabe, zeigt sie als Tabelle. | Passt zu 078; kein Text erreicht eine Shell; Abbruch und Fortschritt kommen von der Job-Engine. Preis: wir lesen Text, dessen Format Mole ändern darf (→ E5). |
| B – im Terminal-Feld (080) | Der Commander tippt `mo clean` ins Terminal, Mole zeigt seine eigene Oberfläche. | Verstößt gegen die Terminal-Regel (Bytes nur von der Tastatur) und ist kein UI, sondern ein Starter. |
| C – Moles Regeln nachbauen | Eigene Liste von Cache-Orten in Rust. | Hunderte Regeln, die Mole laufend pflegt; Nachbau wäre abgeschriebener GPL-Code oder schlechter. |

### Wie Mole auf den Rechner kommt

| Weg | Was es bedeutet | Urteil |
|---|---|---|
| **1 – Homebrew (gewählt, Marc)** | `brew install mole` als Job, `brew` nur aus `/opt/homebrew/bin` oder `/usr/local/bin`. | Kein Admin-Passwort, Prüfsummen prüft Homebrew, Updates bleiben bei Homebrew. Grenze: ohne Homebrew nur ein Hinweis. |
| 2 – Moles Installationsskript | Skript aus dem Netz in bash, nach `~/.local/bin`. | Führt frisch geladenen Code ungeprüft aus; Version müssten wir pflegen. |
| 3 – eigener Download mit Prüfsumme | Archiv in den App-Ordner. | Wir würden Mole (GPL-3.0) verteilen und je Release nachziehen. |

## 3. Verhalten

### Aktion und Platz

- Aktion `OPEN_MOLE_CLEAN_DLG`, Texte „Clean up Mac (Mole)…“ / „Mac aufräumen (Mole)…“, Kategorie `files`.
- Hauptmenü „Commands“, direkt unter „Ordner aufräumen…“; Palette. Nicht im Actions-Menü, nicht in der Button-Leiste,
  kein Kürzel (E10).
- Menüeintrag nur unter macOS (`{ when: 'macos' }`); der Handler wird nur unter macOS registriert. Unter Windows
  und Linux erscheint die Aktion deshalb in Palette und Kürzel-Dialog wie jede Aktion ohne Handler als „nicht
  verfügbar“ – kein neuer Filter je Betriebssystem.
- Unter macOS ist die Aktion auch ohne Mole sichtbar – sonst käme niemand zur Installation.

### Zustände des Dialogs

| Zustand | Was der Nutzer sieht | Knöpfe |
|---|---|---|
| prüft | „Suche Mole…“ | Schließen |
| fehlt, Homebrew da | „Mole ist nicht installiert.“ + zwei Sätze, was installiert wird (Mole, GPL-3.0, über Homebrew aus homebrew-core; der Commander liefert und aktualisiert Mole nicht) | **Mit Homebrew installieren**, Projektseite öffnen, Schließen |
| fehlt, kein Homebrew | Hinweis, dass Homebrew fehlt, und der Befehl `brew install mole` zum Kopieren | Befehl kopieren, Projektseite öffnen, Schließen |
| installiert gerade | letzte Zeilen von Homebrew als Text | Abbrechen |
| zu alt (E8) | gefundene Version, Hinweis `brew upgrade mole` zum Kopieren | Befehl kopieren, Schließen |
| Vorschau läuft | aktueller Bereich („Developer tools“) | Abbrechen |
| Vorschau | Tabelle, Hinweise, Summe (Skizze unten) | Im Panel zeigen, Schützen, Vorschau erneuern, **Aufräumen…**, Schließen |
| Vorschau als Text (E5) | Moles Text, Hinweis „Format nicht erkannt“ | Vorschau erneuern, Aufräumen… (nur mit E11), Schließen |
| Admin-Zugriff (E11) | Vorschau wie sonst, darüber: „Auf diesem Mac läuft sudo ohne Passwort. Mole würde auch System-Caches löschen; das macht der Commander nicht.“ + `mo clean` zum Kopieren | wie Vorschau, aber **ohne** Aufräumen… |
| räumt auf | aktueller Bereich, Moles Zeilen laufen als Text mit | Abbrechen |
| fertig | Moles Zeilen und Schlusszeile als Text | Neue Vorschau, Schließen |
| Fehler | Grund über `describeFsError` | Erneut versuchen, Schließen |

Nach einer erfolgreichen Installation startet die Vorschau von selbst. Schließt der Nutzer den Dialog, wird eine
laufende **Vorschau** abgebrochen; **Installation** und **Aufräumen** laufen als Task weiter, und der Dialog zeigt
beim nächsten Öffnen deren Stand. Die letzte Vorschau bleibt im Speicher, bis die App endet oder eine neue kommt.

### Skizze der Vorschau

```
┌ Mac aufräumen (Mole) ───────────────────────────────────────────────────┐
│ Mole 1.53.0                                         [Vorschau erneuern] │
├─────────────────────────────────────────────────────────────────────────┤
│ Bereich            Pfad                                         Größe ▼ │
│ Developer tools    /Library/Developer/CoreSimulator/Caches/dyld 27,69 GB│
│ User essentials    /Users/demo/Library/Caches/Google             48,3 MB│
│ Browsers           /Users/demo/Library/Caches/Google/Chrome/…    48,3 MB│
│ Papierkorb         /Users/demo/.Trash  (12 Einträge)           ≈ 310 MB │
│ …                                                                       │
├─────────────────────────────────────────────────────────────────────────┤
│ Außerdem, ohne Pfad                                                     │
│   Developer tools · npm cache · would clean                             │
│   Developer tools · Homebrew · would cleanup                            │
│   Developer tools · Codex runtimes · manual review (1.34GB)             │
│ System-Caches bleiben unberührt (brauchen sudo).                        │
├─────────────────────────────────────────────────────────────────────────┤
│ Möglich: 27,89 GB · 44 Einträge · 19 Muster geschützt (Schutzliste zeigen)│
│ [Im Panel zeigen] [Schützen]                  [Aufräumen…]  [Schließen] │
└─────────────────────────────────────────────────────────────────────────┘
```

- Tabelle: eigene GuiExpert Table `mole-table.ts` (Muster `features/jobs/job-table.ts`: Cursor per Tastatur, Zeilen
  rein in `mole-rows.ts`), eine Zeile je Pfad, sortiert nach Größe absteigend, Sortieren per Doppelklick auf den
  Spaltenkopf. Jede Zeile trägt ihre Nummer im `Report`, damit Sortieren die Zuordnung nicht bricht. Pfade werden
  **vollständig und unverändert** gezeigt (opake Strings, kein Kürzen zu `~`).
- Papierkorb (E7): Rust fasst alle Zeilen direkt unter `<Home>/.Trash` zu einer Zeile zusammen – Pfad `<Home>/.Trash`,
  Zahl der Einträge, Größe als Summe mit „≈“ (aus Moles gerundeten Angaben).
- Größe: Moles Text wird angezeigt wie geliefert, nur in die Zahlenschreibweise der Einstellungen gebracht; für die
  Sortierung rechnet Rust den Text in Bytes um (`size unknown` sortiert ans Ende).
- „Außerdem, ohne Pfad“: alle Eintrags- und Hinweiszeilen aus Moles Text, die keinen Pfad in `clean-list.txt` haben,
  als reiner Text. Die Texte bleiben englisch, wie Mole sie schreibt.
- Summe: Moles eigene Zahlen. Der Commander rechnet nichts nach.
- Fokus beim Öffnen: Tabelle. Tab-Reihenfolge: Tabelle → Hinweise (scrollbar, fokussierbar) → Knöpfe links → rechts.
  `role="dialog"`, `aria-modal`, Statuswechsel in einer Live-Region.

### Im Panel zeigen

Schließt den Dialog, wechselt im aktiven Panel in den Ordner des Pfads und setzt den Cursor auf den Eintrag.
Navigieren öffnet nie etwas (Regel 079). Den Elternordner rechnet Rust. Beim erneuten Öffnen des Dialogs steht die
letzte Vorschau noch da.

### Schützen (E6)

- Gilt für die Zeile unter dem Cursor. Der Pfad muss aus der **aktuellen Vorschau** stammen: das Frontend nennt nur
  die Nummer der Zeile und die Kennung der Vorschau, Rust schlägt den Pfad im eigenen Speicher nach.
- Rust lehnt ab (mit Grund im Dialog), was Mole nicht als wörtlichen Pfad lesen würde: `*`, `?`, `[`, Leerraum am
  Rand, Steuerzeichen, `..`, `//`, `$`, führendes `~`.
- Datei fehlt: zuerst anlegen mit den Mustern, die die Vorschau als aktiv gemeldet hat (`↳`-Zeilen), dann den Pfad
  anhängen. Datei vorhanden: unverändert lassen, nur anhängen, wenn die Zeile noch nicht drinsteht. Konnte die
  Vorschau die aktiven Muster nicht lesen (E5-Fall) und fehlt die Datei, ist „Schützen“ gesperrt.
- Geschrieben wird atomar; ein symbolischer Link, ein Ordner oder eine fremde Datei an der Stelle → Ablehnung.
  Vor der ersten Änderung durch den Commander eine Kopie `whitelist.fnf-backup` (einmalig, nie überschrieben).
- Papierkorb-Zeile: geschrieben wird `<Home>/.Trash`. Einzelne Einträge des Papierkorbs lassen sich nicht schützen
  (Rust lehnt Pfade unterhalb von `<Home>/.Trash` ab) – wegen Moles Elternregel würde das den ganzen Papierkorb
  dauerhaft schützen, ohne dass man es der Liste ansieht.
- Wegen der Elternregel kann „Schützen“ mehr schützen als die eine Zeile. Der Dialog sagt das in einem Satz neben dem
  Knopf; die neue Vorschau zeigt das Ergebnis.
- Danach startet eine neue Vorschau.
- Entfernen aus der Schutzliste bietet der Dialog nicht. Er zeigt die Zahl der Muster; „Schutzliste zeigen“ in der
  Fußzeile springt im Panel zur Datei (Bearbeiten mit F4). Kein Kontextmenü in der Tabelle.

### Aufräumen

- Erst möglich, wenn in diesem Dialog eine Vorschau fertig geworden ist **und** sie „System-Caches übersprungen“
  gemeldet hat (E11).
- Bestätigungsdialog (Warntext in `--color-dialog-danger-text`, Vorgabe-Knopf „Abbrechen“, Aufräumen nur per Klick
  oder `Mod+Enter`):
  - „Mole löscht **endgültig**, nicht in den Papierkorb.“
  - „Mole **leert den Papierkorb**“ – mit der Zahl der Einträge, wenn die Vorschau Papierkorb-Zeilen hatte, sonst
    „falls er dann nicht leer ist“. Entfällt nur, wenn unter den aktiven Mustern der Vorschau wörtlich
    `<Home>/.Trash` steht (E7). Moles Muster-Abgleich wird nicht nachgebaut: lieber einmal zu oft gewarnt.
  - „Mole entscheidet beim Lauf neu. Es kann mehr oder weniger sein als in der Vorschau.“
  - „Mole ruft dabei auch andere Programme auf (z. B. Homebrew, npm).“ – wenn die Vorschau solche Zeilen hatte.
  - Summe aus der Vorschau.
- Der Job `moleClean` läuft danach ohne weitere Frage. Abbruch beendet die Prozessgruppe; was bis dahin gelöscht
  wurde, bleibt gelöscht (der Dialog sagt das im Abbruch-Zustand).
- Meldet Mole im echten Lauf doch „sudo session active“ (die Lage hat sich seit der Vorschau geändert), beendet Rust
  die Prozessgruppe sofort; Mole gibt diese Zeile aus, bevor es etwas löscht. Fehler `mole_admin_session`.
- Ergebnis: Moles Zeilen als Text. Die Zeilen des echten Laufs werden **nicht** in eine Tabelle zerlegt (ihr Format
  ist hier nicht geprüft, s. „Offen“).

### Installieren (E2)

- Knopf startet `moleInstall`: `brew install mole`, sonst nichts – kein eigener Aufruf von `brew update`, kein Tap,
  kein `--cask`. Der Commander setzt **keine** `HOMEBREW_*`-Variablen: ob Homebrew sich vorher selbst aktualisiert
  oder danach aufräumt, bleibt so, wie der Nutzer es eingerichtet hat (ein veraltetes Homebrew würde sonst eine zu
  alte Mole-Version liefern).
- Der Dialog zeigt die letzten 20 Zeilen von Homebrew als Text. Nach Exit 0 sucht Rust Mole neu und prüft die Version.
- Der Commander entfernt und aktualisiert Mole nie. „Projektseite öffnen“ öffnet die feste Adresse
  `https://github.com/tw93/Mole` im Browser.

## 4. Verträge

### Rust `mole/` (rein, ohne Tauri)

```rust
// locate.rs
pub struct Located { pub mole: Option<PathBuf>, pub brew: Option<PathBuf> }
/// mole: `mo` in /opt/homebrew/bin, /usr/local/bin, dann in den absoluten Ordnern des Login-PATH.
/// brew: nur /opt/homebrew/bin/brew oder /usr/local/bin/brew – nie aus dem PATH.
pub fn locate(path_dirs: &[PathBuf]) -> Located;
pub fn parse_version(first_line: &str) -> Option<Version>;   // "Mole version 1.53.0"
pub const MIN_VERSION: Version = Version(1, 53, 0);

// preview.rs – alles feindlich: ≤ 2 MiB je Quelle, ≤ 20 000 Zeilen, Zeile ≤ 4 096 Bytes, sonst `recognised = false`
pub struct Report {
    pub id: String,                 // zufällig, je Vorschau
    pub recognised: bool,           // false → der Dialog zeigt `raw`
    pub rows: Vec<Row>,             // aus clean-list.txt
    pub notes: Vec<Note>,           // Textzeilen ohne Pfad
    pub summary: Option<Summary>,   // Moles Schlusszeile
    pub protected: Vec<String>,     // aktive Muster (↳-Zeilen)
    pub system: System,             // Skipped | Included | Unknown – nur Skipped erlaubt moleClean (E11)
    pub trash_items: Option<u64>,   // Zahl der zusammengefassten Papierkorb-Zeilen
    pub trash_protected: bool,      // `<Home>/.Trash` steht wörtlich in `protected`
    pub runs_tools: bool,           // es gab Zeilen "would clean"/"would cleanup" ohne Pfad
    pub raw: Vec<String>,           // Moles Text ohne ANSI, ≤ 2 000 Zeilen
}
pub struct Row { pub section: String, pub path: String, pub size_text: String, pub size_bytes: Option<u64>, pub note: Option<String>, pub trash: bool }
pub enum System { Skipped, Included, Unknown }
pub struct Note { pub section: String, pub text: String }
pub struct Summary { pub space_text: String, pub items: u64, pub categories: u64 }
pub fn parse(stdout: &str, list: Option<&str>, home: &Path) -> Report;   // `home` für die Papierkorb-Zeile

// whitelist.rs
pub enum ProtectError { NotLiteral, InTrash, Missing, Unsafe, Io }
pub fn protect(file: &Path, active: &[String], path: &str) -> Result<Added, ProtectError>; // Added::Yes | Already
```

`recognised` ist nur wahr, wenn **alle** Bedingungen gelten: Kopfzeile von `clean-list.txt` erkannt und die Datei
nach dem Start des Jobs geschrieben; jede Nicht-Kommentar-Zeile hat die Form `<absoluter Pfad>  # <Größe…>`; die
Schlusszeile der Ausgabe wurde gefunden; Exit 0. `clean-list.txt` wird nur am selbst berechneten Ort gelesen (nicht
an dem Pfad, den Mole ausgibt), nur als normale Datei des Nutzers, ohne Links zu folgen.

### Jobs

```rust
JobSpec::MolePreview {}   // kind "molePreview": mo clean --dry-run
JobSpec::MoleClean {}     // kind "moleClean":   mo clean
JobSpec::MoleInstall {}   // kind "moleInstall": brew install mole
```

- Alle drei: `is_parallel() == true`; `JobManager::start` lehnt mit `mole_busy` ab, solange einer der drei läuft.
  `moleClean` wird zusätzlich abgelehnt, wenn in dieser App-Sitzung keine Vorschau fertig wurde (`mole_no_preview`)
  oder die letzte Vorschau nicht `System::Skipped` gemeldet hat (`mole_admin_session`). Rust prüft das am eigenen
  Speicher, nicht an einer Angabe des Frontends.
- Prozess: Programm = der absolute Pfad aus `locate` (beim Start neu gesucht), `spawn_group`, **`stdin` = null**,
  `stdout`/`stderr` als Pipes, Arbeitsordner `/`, Umgebung = `tool_env` (Login-`PATH`, nur absolute Ordner) +
  `TERM=dumb`. Nichts aus dem Frontend. Unter anderen Betriebssystemen: `not_supported`.
- Version unter `MIN_VERSION` → `mole_too_old`, bevor etwas startet.
- Fortschritt: unbestimmt; `Progress.current` = Name des laufenden Bereichs (`➤`-Zeile, entfärbt, ≤ 80 Zeichen).
- Ergebnis: ein Ereignis **`moleReport`** je Job am Ende – bei `molePreview` der ganze `Report`, bei `moleClean` und
  `moleInstall` nur `raw` (und `recognised = false`). Während `moleClean`/`moleInstall` laufen, kommen neue Zeilen
  gebündelt als `moleReport` mit `partial = true` (≤ 20 Zeilen je 100 ms, Muster `Batcher`).
- Abbruch: `terminate` (TERM an die Gruppe), nach 5 s `kill`. Kein Pausieren. 10 Minuten ohne jede Ausgabe →
  Abbruch mit `timed_out`.
- Exit ≠ 0 → `mole_failed` (bei `moleInstall`: `brew_failed`); der Dialog zeigt `raw`.
- `moleClean`: Zeile „sudo session active“ in der Ausgabe → sofort `terminate`/`kill`, Fehler `mole_admin_session`.
- Retry (048): für `molePreview` und `moleInstall` der normale Neustart; für `moleClean` **keiner** – ein zweiter
  Lauf braucht eine neue Bestätigung.
- Nichts aus der Ausgabe wird geloggt; die Task-Liste zeigt nur Titel und Zustand.
- `mcp::jobs::READ_KINDS` bleibt unverändert; ein Test hält fest, dass keine der drei Arten darin steht.

### Commands (`commands/mole.rs`, alle `async`, nur Hauptfenster)

| Command | Rückgabe | Bemerkung |
|---|---|---|
| `mole_status()` | `MoleStatus { supported, state: 'ok' \| 'missing' \| 'tooOld' \| 'broken', version?, brew: bool, whitelistPath, lastReport? }` | sucht neu, `mo --version` mit 5 s Zeitlimit; `lastReport` = letzte Vorschau im Speicher |
| `mole_protect(reportId, row)` | `{ added: bool, protected: number }` | schlägt den Pfad im gespeicherten `Report` nach; `reportId` veraltet → `stale` |
| `mole_locate_row(reportId, row)` | `{ dir, path }` | Elternordner für „Im Panel zeigen“ |
| `mole_open_homepage()` | – | feste Adresse, wie `open_release_page` |

Neue Fehlercodes (Rust `FsErrorCode`, TS, `describeFsError`, Englisch + alle fünf Übersetzungen): `mole_missing`,
`mole_too_old`, `mole_busy`, `mole_no_preview`, `mole_admin_session`, `mole_failed`, `brew_missing`, `brew_failed`. `not_supported`, `timed_out`, `stale` nur, falls es
sie noch nicht gibt.

### Frontend

- `core/mole/`: `MoleApi` (die vier Commands) + DTOs. `testing/FakeMoleApi`.
- `features/mole/`: `MoleStore` (Root: Zustand des Dialogs, Jobs über `JobsStore.start`, `moleReport` über den
  Ereigniskanal, veraltete Antworten per Sequenz verwerfen), `mole-logic.ts` (rein: Zustandsübergänge, Zeilen für die
  Tabelle, Text der Bestätigung), `mole-table.ts` + `mole-rows.ts`, `MoleDialog`, `MoleConfirmDialog`,
  `mole-actions.ts`, Texte `mole-texts.ts` + die fünf Übersetzungen (`.de`, `.fr`, `.es`, `.pl`, `.ru` –
  `catalogs.spec.ts` verlangt alle).
- `DialogKind` um `moleClean` und `moleConfirm` ergänzen; `workspace.ts` bindet sie ein.
- Menü: `menu-model.ts` (Hauptmenü „Commands“), Eintrag mit `{ when: 'macos' }`.
- Keine Einträge in den Keymaps, in `buttons.json`, in `settings-schema.json`.

## 5. Sicherheitsmodell (kurz) – so soll es in `CLAUDE.md` §4 stehen

> **Mole (Design 082) ist keine weitere Shell-Ausnahme, aber die einzige Stelle, an der der Commander ein fremdes
> Programm installiert.** Die Jobs `molePreview`, `moleClean`, `moleInstall` haben keine Parameter; Programm
> (absoluter Pfad aus `mole::locate`, `brew` nur aus `/opt/homebrew/bin` oder `/usr/local/bin`), Argumente und
> Umgebung baut nur Rust. Die Standard-Eingabe ist immer geschlossen – Mole fragt dann nichts. Der Commander startet
> nie etwas mit sudo und fragt nie nach einem Passwort; weil Mole selbst `sudo -n` versucht, läuft `moleClean` nur,
> wenn die Vorschau „System-Caches übersprungen“ gemeldet hat, und wird beendet, sobald Mole eine sudo-Sitzung
> meldet. Installiert wird nur nach einem
> Klick im Dialog und nur `brew install mole`; nichts aktualisiert oder entfernt Mole. Moles Ausgabe und
> `clean-list.txt` sind feindlich (Grenzen, nur Text, nie geloggt); was nicht sicher erkannt wird, zeigt der Dialog
> als Text statt als Tabelle. `moleClean` löscht endgültig und leert den Papierkorb: es läuft nur nach dem eigenen
> Bestätigungsdialog, nie über MCP, nie per Retry. In Moles Schutzliste schreibt nur `mole::whitelist::protect`, nur
> einen Pfad aus der aktuellen Vorschau, nie einen einzelnen Eintrag des Papierkorbs, und nie so, dass Moles Vorgaben
> verloren gehen.

## 6. Tests

**Rust**

- `preview::parse`: echte Ausgabe und echte `clean-list.txt` der 1.53.0 als Fixture (Nutzername durch `demo`
  ersetzt); dieselbe Form mit den Zeilen der 1.77.0; leere Vorschau („Nothing to clean“ überall); Papierkorb: mehrere
  Zeilen `…/.Trash/<Name>` werden eine, `trash_protected` nur bei wörtlichem Muster; `System`: „need sudo“ →
  `Skipped`, „Admin access available“ → `Included`, keine der beiden Zeilen → `Unknown`;
  `size unknown`; Pfade mit Leerzeichen, Umlauten, Emoji, ` # ` im Namen; feindlich: ANSI-Reste, Steuerzeichen,
  überlange Zeile, zu viele Zeilen, relative Pfade, `..`, fehlende Schlusszeile, veraltete Liste (älter als der
  Job) → jeweils `recognised = false` und nie ein Absturz.
- Größen: `0B`, `18KB`, `48.3MB`, `27.69GB`, `1.2TB`, Unsinn → `None`.
- `whitelist::protect`: Datei fehlt → Vorgaben + Pfad; Datei da → nur anhängen; schon enthalten → `Already`;
  Kommentare und Reihenfolge bleiben; Pfad mit `*`/Rand-Leerraum/`..` → `NotLiteral`; Pfad unter `.Trash` →
  `InTrash`, `.Trash` selbst erlaubt; Link oder Ordner an der Stelle
  → `Unsafe`; Sicherung genau einmal.
- `locate`: `mo` in bekanntem Ort, nur im `PATH`, relativer `PATH`-Eintrag wird ignoriert, `brew` nur an den zwei
  festen Orten; `parse_version` mit Müll.
- Jobs mit Fake-Programm (Skript im Temp-Ordner, wie `tests_download.rs`): Argumente genau `clean --dry-run` /
  `clean` / `install mole`; Standard-Eingabe ist kein Terminal und sofort am Ende; Umgebung enthält nur absolute
  `PATH`-Ordner; Exit ≠ 0; Abbruch beendet auch ein Enkelkind; 10-Minuten-Wächter (mit verkürzter Zeit);
  `mole_busy`; `moleClean` ohne Vorschau; `moleClean` nach Vorschau mit `Included`/`Unknown` → `mole_admin_session`;
  Fake gibt im echten Lauf „sudo session active“ aus → sofort beendet, eine danach angelegte Markerdatei entsteht
  nicht; zu alte Version.
- `mcp`: keine der drei Arten in `READ_KINDS`; `commands::command_rules` bleibt grün.
- Andere Betriebssysteme: `not_supported` (`pnpm rust:cross`).

**Frontend**

- `mole-logic`: jeder Zustandsübergang der Tabelle in §3; Text der Bestätigung mit/ohne Papierkorb, mit/ohne
  „andere Programme“.
- `MoleStore` mit `FakeMoleApi`: Installation → Vorschau von selbst; veraltete Vorschau verwerfen; Schließen bricht
  die Vorschau ab, das Aufräumen nicht; „Schützen“ gesperrt im Text-Fall ohne Datei.
- Dialoge: Fokus, Vorgabe-Knopf „Abbrechen“, Dialog-Tasten (076), Live-Region.
- Handler und Menüeintrag nur unter macOS; während der MCP-Sperre vetiert. Kataloge vollständig (alle fünf Sprachen).

**Ende-zu-Ende (Mac, echtes Mole)**

- Vorschau gegen `mo clean --dry-run` im Terminal vergleichen (Pfade, Summe). Schützen einer Zeile und wieder
  von Hand entfernen. Abbruch der Vorschau, danach kein `mo`-Prozess mehr.
- **Durch Marc:** ein echter Aufräumlauf; eine echte Installation (`brew uninstall mole` vorher). Beides verändert
  seinen Mac und wird nicht von Claude ausgelöst.

## 7. Was dem Bauenden überlassen bleibt

- Ob die Such-Helfer aus `url_download/tools.rs` verschoben oder nur wiederverwendet werden.
- Spaltenbreiten, genaue Texte, Icon des Menüeintrags (Font Awesome 4.5.0).
- Ob `moleReport` ein Ereignis mit `partial` ist oder zwei Ereignisse.
- Screenshot-Szene `mole-clean` mit Mock-Backend und ein Norton-Bild fürs README.
- Doku in Phase 5: `CLAUDE.md` (§1, §3, §4 wie oben), `README`, `docs/architecture.md` (Entscheidung, keine neue
  Abhängigkeit), `docs/roadmap.md`, `docs/feature-parity.md` (neu gegenüber mr), `prompts/README.md`.

## 8. Offen (nicht in diesem Prompt)

- Ausgabe des **echten** Laufs als Tabelle: das Format ist hier nicht geprüft; erst nach Marcs Abnahmelauf.
- `mo uninstall` (hat `--list` als JSON und nutzt den Papierkorb) wäre der nächste sinnvolle Schritt.
- `mo purge`, `mo installer` als weitere Reiter; System-Caches (bräuchten einen Weg für sudo, den es bewusst nicht gibt).
- Hinweis auf fehlenden Festplattenvollzugriff im Dialog (`DiskAccessStore`).

## Fortschritt

- [x] Phase 1: Recherche an Mole 1.53.0/1.77.0, Design geschrieben, gegengelesen (22.12.2026): Papierkorb (E7), sudo
      ohne Passwort (E11), eigene Table statt `PreviewGrid`, fünf Sprachen, Registrierung je OS korrigiert
- [x] 🛑 Freigabe durch Marc (22.12.2026, einschließlich E7 und E11)
- [x] Umsetzungsplan [082-mole-aufraeumen.plan.md](082-mole-aufraeumen.plan.md); Nummer 082 statt 081 (081 steht im
      Aktionskatalog schon für den lokalen Webserver)
- [x] Phase 2: Rust – `mole/` (preview, whitelist, locate, Hub), Jobs `molePreview`/`moleClean`/`moleInstall`,
      Commands `mole_status`/`mole_protect`/`mole_locate_row`/`mole_open_homepage`
- [x] Phase 3: Frontend – `core/mole/`, `features/mole/` (Logik, Store, Dialog, Bestätigung, Aktion), Menü, Texte in
      sechs Sprachen
- [x] Phase 4: Vorschau mit dem **echten** Mole 1.53.0 über die Job-Engine (`real_mole_preview`, ignoriert): 63 Zeilen
      = Moles „Items: 63“, System-Caches übersprungen. Dialog gesehen über die Screenshot-Szenen `mole-preview`,
      `mole-confirm`, `mole-missing` (Mock-Backend, hell und Norton). **Nicht** gemacht: echter Aufräumlauf, echte
      Installation, Klick-Durchlauf im echten Fenster.
- [x] Phase 5: Doku (README in sechs Sprachen + Bild, `CLAUDE.md`, Architektur, Roadmap, Feature-Parität)
- [x] Phase 6: Abschlussprüfung

## Was beim Bauen anders wurde als hier beschrieben

| Im Design | Gebaut | Warum |
|---|---|---|
| eigene Table `mole-table.ts`, Sortieren per Spaltenkopf | geteiltes `PreviewGrid`, feste Reihenfolge „größte zuerst“, Cursor über Pfeil-/Bild-/Pos1-/Ende-Tasten des Dialogs | `PreviewGrid` hat Cursor-Hervorhebung und Scrollen schon; Sortieren per Kopf ist offen (s. u.) |
| Größen in der Zahlenschreibweise der Einstellungen | Moles Text unverändert (`48.3MB`, Zehnerpotenzen wie bei macOS); nur die Papierkorb-Zeile rechnet (`≈ 312 MB`), wenn Mole ihre Einträge einzeln nennt | Mole rundet selbst; nachrechnen hieße, eine Genauigkeit vorzutäuschen |
| Aufräumen in der Bestätigung per `Mod+Enter` (Rolle `confirm`) | Rolle `destructive:D` (`Mod+Shift+D`), „Abbrechen“ hat den Fokus | `confirm` ist die Rolle für MCP-Vorschläge; `destructive` ist die für „endgültig löschen“ |
| Homebrew zeigt die letzten 20 Zeilen | alle Zeilen (≤ 2 000), das Feld rollt | einfacher, und nichts geht verloren |
| Zustände ohne „Leerlauf“ | zusätzlich `idle` („Es gibt noch keine Vorschau“ + Knopf) | nach einer abgebrochenen Vorschau braucht der Dialog einen Zustand |
| `MoleStatus` ohne Ordner der Schutzliste | `whitelistDir` kommt aus Rust | das Frontend zerlegt keine Pfade |
| veraltete Vorschau-Id → eigener Code | `mole_no_preview` | es gibt keinen allgemeinen Code „veraltet“, und der Text stimmt („zuerst eine Vorschau“) |
| Fehlercodes | zusätzlich `mole_not_protectable`, `mole_unsupported` | „Schützen“ und andere Betriebssysteme brauchten eigene |

## Was der Lauf mit dem echten Mole gezeigt hat

- `mo --version` gibt mit `TERM=dumb` zuerst eine **Leerzeile** aus. Die Prüfung las nur die erste Zeile und hielt
  jedes Mole für „zu alt“. Behoben (`locate::version_of` nimmt die erste Zeile, die sich als Version liest), Test
  `the_version_need_not_be_the_first_line`.
- Ein Ordner, dessen Name einen **Zeilenumbruch** enthält, zerbricht Moles zeilenweise Liste. Die Vorschau fällt dann
  wie vorgesehen auf Text zurück (E5), Test „name with a line break“. Einen solchen Ordner (`mole` + Umbruch + `,` in
  `~/Library/Logs`, leer) hatte Mole selbst bei `mo uninstall --list` angelegt; er ist entfernt.
- Die Vorschau dauert auf Marcs Mac knapp eine Minute.

## Nach Marcs erstem Durchlauf im echten Fenster (22.12.2026)

Marc hat den Dialog in der echten App geöffnet (Scan und Vorschau mit Mole 1.53.0, 556 Einträge) und vier Dinge
angemerkt – alle umgesetzt:

| Rückmeldung | Umsetzung |
|---|---|
| „können wir die einzelnen Schritte so anhaken? als Liste untereinander“ | Rust nennt in jedem `moleReport` alle Bereiche, die Mole bisher begonnen hat (`sections`, sofort bei jedem neuen Bereich, nie gedrosselt). Der Dialog zeigt sie als Liste: fertige mit Haken, der laufende mit Drehzeichen – beim Scannen und beim Aufräumen. |
| „das kleine Fenster hatte mich irritiert … deutlich machen, dass es das erste Scanning ist“ | Das Scan-Fenster ist so groß wie die Vorschau (kein Sprung) und beginnt mit „Schritt 1 von 2 – Vorschau. … gelöscht wird noch nichts.“; das Aufräumen heißt „Schritt 2 von 2“. Ein Knopf „Abbrechen“ (Esc) statt „Abbrechen“ + „Schließen“. |
| „der ‚Clean up…‘-Button sollte der Default sein, ganz rechts und vorbelegt“ | Rolle `primary` (Enter), ganz rechts, Fokus – auch wenn die Vorschau erst nach dem Scan erscheint. Enter öffnet nur die Bestätigung; dort hat weiter „Abbrechen“ den Fokus und das Löschen braucht `Mod+Shift+D` oder einen Klick. Die Pfeiltasten bewegen den Cursor der Tabelle von überall im Dialog. |
| „‚Close‘ → ‚Cancel‘, da der Button die Aktion abbricht“ | In der Vorschau (und beim Scannen) heißt der Esc-Knopf „Abbrechen“; „Schließen“ nur dort, wo es nichts abzubrechen gibt. |

Sein Bild zeigte außerdem: Mole 1.53 nennt den **Papierkorb nur im Text** („Trash · would empty, 17 items“), nicht in
`clean-list.txt`. Der Papierkorb bekommt deshalb auch dann seine eine Zeile (ohne Größe), damit er sich schützen lässt
(E7); die Notiz entfällt dafür.

## Review durch einen frischen Reviewer (22.12.2026) – Befunde und was daraus wurde

Urteil: „with fixes“, nichts Kritisches.

| # | Befund | Erledigt |
|---|---|---|
| 1 | Eine gescheiterte oder abgebrochene Vorschau ließ die alte gültig – Aufräumen auf einem alten Stand möglich | ✅ Rust vergisst die alte Vorschau beim Start einer neuen, der Store ebenso; Tests `a_failed_preview_ends_the_one_before`, „a new preview ends the one before“ |
| 2 | „Schützen“ meldete Erfolg für Pfade mit `..` im Namen, die Mole ignoriert | ✅ `..` irgendwo im Pfad → abgelehnt; Test `not_literal` |
| 3 | Die zweite sudo-Sicherung hing an einem Wortlaut („sudo session active“) | ✅ fail-closed: ohne „System-level cleanup skipped“ vor dem ersten Bereich wird der Lauf beendet, ohne Schonfrist; Test `clean_stops_when_mole_does_not_say_the_system_is_skipped`. Grenze: ein schon laufendes `sudo rm` von Mole erreicht unser Signal nicht. |
| 4 | Nach gescheiterter Installation führte „Erneut versuchen“ in eine Sackgasse | ✅ `retry()` sieht zuerst nach, was installiert ist; Test „after a failed installation …“ |
| klein | Größen: Mole rechnet mit 1000, nicht 1024 | ✅ |
| klein | Ergebnis eines Aufräumens, das bei geschlossenem Dialog endete, wurde nie gezeigt; nach einer Installation lief ein Scan hinter dem geschlossenen Dialog | ✅ Tests in `mole.store.spec.ts` |
| klein | Fortschritt ohne Zeilenende galt als Stille (10-Minuten-Wächter) | ✅ jedes Byte zählt; Test `progress_without_line_ends_is_not_silence` |
| klein | Ein Ordner namens `x  # 1KB⏎/pfad` kann zwei gültig aussehende Zeilen vortäuschen | offen – Wirkung: Anzeige und ein harmloses „Schützen“ |
| klein | 2 s Toleranz beim Alter der Liste | offen |
| klein | Die Notiz einer Zeile (`note`) wird nicht gezeigt; „18 Muster“, wo Mole 19 sagt (ein internes Kennzeichen zählt mit) | offen |
| klein | Das Aufräumen ist nicht an genau die Mole-Datei der Vorschau gebunden (nur: `mo` ≥ 1.53.0) | offen |

## Stand der Akzeptanzkriterien

| Kriterium | Stand |
|---|---|
| Windows/Linux: kein Menüeintrag, Aktion „nicht verfügbar“ | ✅ Tests (`mole-dialog.spec.ts` „has a handler on macOS only“, Menümodell) |
| Mole fehlt, Homebrew da → Installation, danach Vorschau von selbst | ✅ Tests mit Fake-`brew`; echte Installation: Abnahme Marc |
| Mole fehlt, Homebrew fehlt → Befehl zum Kopieren, Projektseite | ✅ Tests, Screenshot |
| Vorschau = Pfade/Größen der Liste, Moles Summe | ✅ auch mit echtem Mole (`real_mole_preview`) |
| Format nicht erkannt → Moles Text | ✅ Tests; mit echtem Mole gesehen (Ordner mit Zeilenumbruch) |
| „Schützen“ erhält Moles aktive Muster | ✅ Tests (`whitelist.rs`); im echten Fenster nicht ausgeführt |
| „Aufräumen…“ erst nach Vorschau, Bestätigung nennt „endgültig“ und Papierkorb, Fokus auf „Abbrechen“ | ✅ Tests, Screenshot |
| Abbruch beendet Mole samt Kindprozessen | ✅ Test `cancel_ends_the_whole_group` (Fake); mit echtem Mole nicht geprüft |
| MCP kann keinen der drei Jobs starten; Aktion während der Sperre vetiert | ✅ Test `mcp_cannot_start_a_mole_job`; Kategorie `files` |
| Nie ein Passwort, nie sudo; Admin-Zugriff sperrt das Aufräumen | ✅ Tests (`clean_refused_after_admin_preview`, `clean_stops_at_a_sudo_session`) |
| Papierkorb = eine Zeile, „Schützen“ verhindert das Leeren | ✅ Tests; echter Lauf: Abnahme Marc |

## Offen

- Abnahme durch Marc: ein echter Aufräumlauf, eine echte Installation (`brew uninstall mole` vorher), im echten
  Fenster noch „Schützen“ und „Im Panel zeigen“ (Scan und Vorschau hat Marc am 22.12.2026 gesehen).
- Sortieren der Tabelle per Spaltenkopf; Größen in der Zahlenschreibweise der Einstellungen.
- `pnpm rust:cross` (Windows/Linux-Typprüfung) lief in dieser Sitzung nicht.
