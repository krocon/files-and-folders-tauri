# Design 083: Metadaten lesen mit ExifTool – Multi-Rename, Eigenschaften/F3, Gruppieren, „Select if…“, Suche

> **Status:** umgesetzt (freigegeben Marc 22.12.2026, nach [Plan](083-metadaten-exiftool.plan.md)) · **Datum:** 22.12.2026
> · **Auftrag:** [083-metadaten-exiftool.md](083-metadaten-exiftool.md) · **Branch:** `feat/metadaten-exiftool` (Draft-PR #40)
> **Offen:** keine der neuen Flächen wurde im echten Fenster gesehen · Windows nur von der CI kompiliert · echtes
> `brew install exiftool` und der Lauf mit Marcs Fotos/Musik = Abnahme Marc · ExifTool 12.38–12.87 nicht erprobt ·
> kein Tastaturweg zum Metadaten-Umschalter der Schnellvorschau · [Zurückgestellt](#zurückgestellt).
> Mit der Freigabe gelten die Empfehlungen aus §6: Datum `2026-08-14_17-03-22`, Reiter im Eigenschaften-Dialog.

## Kurzfassung der Entscheidungen

| | Entscheidung |
|---|---|
| E-a | ExifTool wird **gesucht**: Einstellung `metadata.exiftoolPath` → Login-`PATH` + bekannte Orte (`commands::shell::tool_env`). **Fehlt es, bietet der Dialog unter macOS „Mit Homebrew installieren“ an** (Marc, 22.12.2026: wie Mole) – Job `metadataInstall` ohne Parameter, `brew install exiftool`, nur nach Klick; ohne Homebrew und unter Windows/Linux nur der Befehl als Text. Nichts wird mitgeliefert oder aktualisiert. Mindestversion **12.38** (sperrt, s. Nachtrag in E-a), Hinweis „Sicherheitsupdate verfügbar“ unter **13.68**. Die Versionsabfrage läuft **nicht** über `run_version` (s. E-l). |
| E-b | Platzhalter `[=Tag]`, `[=Gruppe:Tag]`, Sammel-Platzhalter `[=@taken]` und `[=@track]`; Zusätze nach `;`: Ausschnitt `;2-5`, Datumsteil `;D` `;T` `;Y` `;YM` `;compact`. Datum ohne Zusatz = `2026-08-14_17-03-22` (wie `[D]`+`[T]`). |
| E-c | **A: immer alle Tags**, feste Argumentliste aus Konstanten. Tag-Namen sind Daten, die Rust in der gelesenen Liste nachschlägt – nie Argumente. Notausgang bei schlechter Messung: eine feste Tag-Liste als Rust-Konstante (kein Nutzertext). |
| E-d | **Ein Prozess je Portion** (≤ 40 Dateien) mit Argumentdatei. Kein `-stay_open` in diesem Prompt. |
| E-e | Job **`metadata`** (parallel, Helfer-Job) mit Ereignis `metadataRows` für Listen; Command `read_metadata(path)` für eine Datei. Der Job liefert nur die **angefragten Schlüssel**, nicht alle Tags. |
| E-f | Anzeige = Print-Wert (englisch), Vergleichen/Datum = Rohwert, beide aus einem Aufruf (`-l`). EXIF-Zeit = Ziffern wie geschrieben; QuickTime über `-api QuickTimeUTC=1` in die Ortszeit dieses Rechners. |
| E-g | Fehlender Wert: **Datei auslassen** (Default) · Dateidatum nehmen (nur Datums-Platzhalter) · fester Text. |
| E-h | „Zähler nach“: **Liste** (Default) oder **Aufnahmedatum** (`@taken`, Gleichstand und Dateien ohne Wert in Listenreihenfolge am Ende). Die Vorschau zeigt die Zeilen dann in Zählerreihenfolge. |
| E-i | Säubern **nur in Rust** (`metadata/clean.rs`, ein Fallkatalog); das Frontend bekommt den fertigen Namensteil (`safe`). |
| E-j | Vergleichsregeln **nur in Rust** (`metadata/matcher.rs`): der Job `metadata` nimmt Tests entgegen und liefert je Datei Wahr/Falsch. „Select if…“ bleibt rein und bekommt die Ergebnisse als Daten. Kein zweiter Vergleicher in TypeScript. |
| E-k | Cache **in Rust** (`MetadataHub`): Schlüssel Pfad + Größe + Änderungszeit, alle gesäuberten Tags, LRU bis 48 MiB, nur im Speicher. Ein neuer Platzhalter beim Tippen startet ExifTool nicht noch einmal. |
| E-l (neu) | **Genau eine Funktion baut den Prozess** (`metadata::run::command`): `-config ""` zuerst, Umgebung geleert und als Positivliste, leerer eigener Ordner als `EXIFTOOL_HOME`, `HOME` und Arbeitsordner. Auch `-ver` läuft darüber. |
| E-m (neu) | Betrachter (F3) und Schnellvorschau bekommen einen Umschalter **Inhalt / Metadaten** (Taste `M`); der Eigenschaften-Dialog bekommt Reiter **Allgemein / Metadaten** bei fester Dialoggröße. Neue Aktion `OPEN_METADATA_VIEW` (`Alt+F3`). |
| E-n (neu) | Die Suche prüft Metadaten **portionsweise** hinter dem Durchlauf; über MCP gestartete Suchen dürfen keine Metadaten-Bedingungen tragen. |

## 1. Bestand

| Baustein | Wofür | passt / fehlt |
|---|---|---|
| `url_download/tools.rs` (`find_in`, `path_dirs`, `Found`, `local_path`, `parse_version`, `version_numbers`, `ToolState`, `ToolStatus`) | Programm suchen, Zustand melden | **passt**; `is_program`, `configured`, `search`, `at_least` sind privat → `pub(crate)` |
| `jobs/mole.rs` (`MoleOp::Install`, `args` = `["install", "mole"]`), `mole::locate::find_brew`, `MoleHub` („nie zwei zugleich“) | Installation über Homebrew | **passt als Muster**, ist aber auf Mole zugeschnitten → Brew-Teil nach `jobs/brew.rs` herausziehen, Formel als Enum |
| `tools.rs::run_version` / `run_output` | `--version` mit Zeitlimit | **passt nicht**: nur ein Argument, erbt die Umgebung – ExifTool würde dabei `.ExifTool_config` laden |
| `commands::shell::tool_env` + `shell/env.rs` (061) | Login-`PATH`, `/opt/homebrew/bin`, `/usr/local/bin` | **passt** (unter Windows leer → `PATH` der App) |
| `jobs/download.rs::child_env` | Umgebung des Kindprozesses | **passt nicht**: entfernt nichts aus der geerbten Umgebung, kein `env_clear()` – `PERL5LIB`/`EXIFTOOL_HOME` kämen durch |
| `platform/process.rs` (`spawn_group`, `terminate`, `kill`, `group_alive`) | eigene Prozessgruppe, Abbruch | **passt** |
| `jobs/download.rs` (`reader`, `next_block`) | Ausgabe begrenzt lesen | Muster übernehmen (hier: ganze Ausgabe einer Portion mit Obergrenze) |
| `jobs/mod.rs` (`JobSpec`, `JobEvent`), `manager.rs` (`normalize`, `validate`, `run`) | neue Job-Art | **erweitern**: `Metadata`, `MetadataRows`, `Summary.metadata` |
| Helfer-Jobs (`is_helper`) beim Beenden | – | **Lücke**: `RunEvent::Exit` bricht Jobs nicht ab; ein Kind unter `setsid` überlebt vermutlich die App (aus dem Code geschlossen, nicht getestet) → `MetadataHub::shutdown()` |
| `mcp/jobs.rs::READ_KINDS` | MCP startet nur lesende Jobs | **passt**: `metadata` kommt nicht hinein; aber `search` steht darin → E-n |
| `search.rs::walk` (einzelner Thread, Filter Größe → Datum → Inhalt → `max_hits`) | weitere teure Bedingung | **erweitern** hinter dem Inhaltsfilter, als Puffer (E-n) |
| `settings-schema.json` (`"type": "string"`), `settings::LOCAL_ONLY_KEYS` | Programmpfad | **passt** |
| `FsErrorCode` (`ProgramNotFound`, `TimedOut`, `TooMany`, `RemoteUnsupported`) | Fehler | wiederverwenden + vier neue Codes |
| `rename-engine.ts` (`parsePattern`, `compileRules`, `newName(c, source, index)`) | Platzhalter | **erweitern**; `[=Tag]` ist heute „unbekannt, bleibt Text“ |
| `MultiRenameStore` (Engine in `computed`, `plan_rename` mit `seq`, Zeilenstatus `pending`) | Vorschau | **erweitern**: Metadaten als Signal; `pending` gibt es schon |
| `TOKENS`-Knöpfe + `insertToken` im Dialog | Platzhalter einfügen | **erweitern** um ein Menü „Metadaten“ |
| `MACROS` (5 Regex-Ersetzungen) | eingebaute Vorlagen | **fehlt** für Muster → neue Liste `PATTERN_PRESETS` |
| `preview-providers.ts` (Wahl nach `Preview.kind`), `ViewerStore.mode` | Ansicht wechseln | **fehlt**: kein Umschalter zwischen Ansichten → `pane` (E-m) |
| `properties-dialog.ts` (ein flaches `<dl>`) | Abschnitt Metadaten | **erweitern** um Reiter |
| `shared/preview-grid` (`columns`, `rows`, `activeIndex`, `rowClick`) | Tabelle | **passt**; Filter = gefilterte Zeilen übergeben, kein Sortieren per Spaltenkopf |
| `group-engine.ts` (`groupEntries(names, o)`) | Gruppieren | **erweitern**: Art `metadata`, Gruppennamen als zweite Eingabe |
| `select-if-engine.ts` (`evaluateSelectIf(entries, rule, ctx)`, synchron) | Bedingung | **erweitern**: Art `metadata`, Ergebnisse über `ctx` |
| `find-form.ts`, `SearchCriteria` | Suche | **erweitern**: `metadata` |
| `JobsStore.onSearchHits` (je Job, gepuffert) | Zeilen empfangen | Muster für `onMetadataRows` |
| Texte in sechs Sprachen, `catalogs.spec.ts` | i18n | neuer Katalog muss dort **importiert** werden (Nebenbefund: `features/mole/mole-texts` steht nicht in der Importliste) |

### ExifTool-Fakten, nachgeprüft am 22.12.2026

Quelle: exiftool.org (`exiftool_pod.html`, `config.html`, `ExifTool.html`, `faq.html`, `install.html`, `history.html`).
**Kein Lauf des Programms** – ExifTool ist auf Marcs Mac nicht installiert (s. „Offen für Marc“).

Wörtlich belegt:

- Version 13.70 (21.12.2026). `history.html` nennt für **13.68** und **13.59** je ein „Security update“.
- Die Konfigurationsdatei wird im Home-Ordner gesucht, der „the first defined of“ `EXIFTOOL_HOME`, `HOME`,
  `HOMEDRIVE`+`HOMEPATH` ist, sonst im aktuellen Ordner; außerdem im Ordner des Programms. `-config` „must be the
  first option on the command line“. In der API schaltet ein leerer Name die Datei ab.
- Eine Konfigurationsdatei kann Tags, API-Optionen und Kommandozeilen-Argumente vorgeben; Umrechnungen dürfen
  „a code reference“ sein. `-api Filter` ist ein „Perl expression“.
- Exit-Status: 0 Erfolg, 1 Fehler, 2 wenn alle Dateien an `-if` scheitern. `-charset` hat den Default UTF8.
  Beschreibungen sind englisch, solange `-lang` fehlt. Binärwerte erscheinen als „Binary data … bytes“.
- Windows: `exiftool(-k).exe`, `-k` = „Pause before terminating“; `exiftool.exe` gehört neben `exiftool_files`.

Nur aus Zusammenfassungen, **am echten Programm zu prüfen** (Phase 2, erster Schritt – Annahmen A1–A7):

- A1 `-config ""` auf der Kommandozeile schaltet die Datei ab.
- A2 Argumentdatei: ein Argument je Zeile, Leerzeilen und `#`-Zeilen übersprungen, führender Leerraum entfernt,
  keine Shell-Quotierung. Offen: Dateinamen mit Leerzeichen am Ende.
- A3 JSON: Array mit einem Objekt je Datei, Schlüssel `SourceFile`; mit `-G0:1` Schlüssel `Familie0:Familie1:Tag`;
  mit `-l` je Tag ein Objekt (`desc`, `val`, `num`).
- A4 Mit `-json` kommen Tags gleichen Namens aus verschiedenen Gruppen alle an.
- A5 Eine nicht lesbare Datei erscheint als Objekt mit einem `Error`-Tag (Gruppe `ExifTool`).
- A6 `-api QuickTimeUTC=1` rechnet QuickTime-Zeiten in Ortszeit um.
- A7 Version 12.24 behob die DjVu-Lücke (CVE-2021-22204): die Seite `ancient_history.html` nennt „Security update
  (vulnerability in DjVu reader)“, die CVE-Nummer stammt nicht von der Seite.

Der Parser wird gegen **aufgezeichnete echte Ausgaben** gebaut; weicht eine Annahme ab, ändert sich `args.rs` oder
`parse.rs`, nicht das Modell darüber.

**Nachtrag 22.12.2026 – am installierten ExifTool 13.68 geprüft** (Einzelheiten im Plan): A1 bestätigt (`-ver` ohne
`-config ""` führt eine `.ExifTool_config` aus, mit `-config ""` nicht; in einer Argumentdatei wird `-config`
ignoriert). A2 bestätigt, auch für Namen mit Leerzeichen am Ende, `#` und führendem `-` als absolute Pfade.
A3 bestätigt mit einer Feinheit: heißen beide Familien gleich, steht die Gruppe nur einmal (`PDF:Title`); `val` kann
Zahl oder Array sein, `num` fehlt, wenn es nicht abweicht. A4 bestätigt. **A5 anders:** eine fehlende Datei
erscheint gar nicht in der Ausgabe (Zeile auf stderr, Exit 1), die übrigen kommen trotzdem – „nicht lesbar“ heißt
also „kein Objekt für diesen Pfad“; eine kaputte Datei trägt `ExifTool:Warning`. A6 bestätigt. Messung: 100 kleine
JPEGs in 0,36 s, `-ver` in 0,05 s – E-d bleibt, `-fast` entfällt. A7 bleibt ungeprüft (nur die Seite).

### Vor-Start-Befund

- Der Arbeitsbaum liegt auf `feat/mole-aufraeumen` mit 19 geänderten Dateien (082, nicht committet). `pnpm check`
  lief deshalb **nicht**: es hätte den Mole-Zwischenstand geprüft, nicht `main`. Der Branch `feat/metadaten-exiftool`
  entsteht, sobald 082 committet ist oder Marc sagt, wie es weitergeht.
- Auftrag und Design liegen als neue Dateien in `prompts/`, dazu eine Zeile in `prompts/README.md` – nichts committet.

## 2. Entscheidungen im Einzelnen

### E-a Woher kommt ExifTool? → suchen, unter macOS auf Klick über Homebrew installieren

Reihenfolge: `metadata.exiftoolPath` (absolut, lokal, ausführbar; ist er gesetzt, wird nie gesucht) → Ordner aus
`tool_env`. Der Name ist fest `exiftool` (`find_in` hängt unter Windows `.exe` an) – `exiftool(-k).exe` wird so nie
gefunden; steht der Name in der Einstellung, lehnt `locate` ihn mit Grund ab. Zustände wie 078:
`ok / missing / tooOld / failed`. Der Schlüssel kommt in `LOCAL_ONLY_KEYS`.

**Installation wie bei Mole (082 E2), von Marc am 22.12.2026 gewünscht.** Was der Dialog zeigt, wenn ExifTool fehlt:

| Lage | Text | Knöpfe |
|---|---|---|
| macOS, Homebrew da | „ExifTool ist nicht installiert.“ + zwei Sätze: was installiert wird (ExifTool, Perl-Lizenz, über Homebrew aus homebrew-core; der Commander liefert und aktualisiert es nicht) | **Mit Homebrew installieren** (Default), Projektseite öffnen, Abbrechen |
| macOS, kein Homebrew | derselbe Hinweis + der Weg über das `.pkg` von exiftool.org als Text | Projektseite öffnen, Erneut suchen, Abbrechen |
| Windows, Linux | Befehl bzw. Paketname als Text (nicht anklickbar, nicht ausgeführt) | Projektseite öffnen, Erneut suchen, Abbrechen |
| zu alt (< 12.38) | „ExifTool ist zu alt“ + `brew upgrade exiftool` als Text | Erneut suchen, Abbrechen – **kein** Knopf: der Commander aktualisiert nichts |

Umsetzung über den Bestand von 082, nicht daneben:

- Der Teil von `jobs/mole.rs`, der `brew install …` startet (Programm nur aus `mole::locate::KNOWN_DIRS` über
  `find_brew`, nie aus dem `PATH`; Standard-Eingabe geschlossen; keine eigenen `HOMEBREW_*`-Variablen; Zeilen
  gebündelt an den Dialog), wandert in ein gemeinsames `jobs/brew.rs`. Die Formel ist ein **Enum**
  (`Formula::Mole`, `Formula::Exiftool` → `&'static str`), nie ein String aus dem Frontend.
- Neue Job-Art `metadataInstall {}` ohne Parameter (nur `cfg(target_os = "macos")` startbar, sonst
  `metadata_unsupported`). Kein MCP, kein Retry, keine Pause. **Nie zwei Homebrew-Läufe zugleich** – die Sperre aus
  `MoleHub` (`mole_busy`) wird zur gemeinsamen Sperre für beide Formeln.
- Schließt man den Dialog, läuft die Installation weiter (wie bei Mole); danach sucht der Dialog neu. Scheitert
  sie, zeigt er `brew_failed` und die letzten Zeilen von Homebrew als Text.
- Die Hinweisfläche ist **ein** Bauteil (`MetadataMissing`) für alle fünf Stellen (Multi-Rename, Betrachter,
  Eigenschaften, Select if, Suche) – der Knopf steht überall, wo der Hinweis steht.
- Regeltext: `CLAUDE.md` §4 nennt Mole heute „die einzige Stelle, an der der Commander ein fremdes Programm
  installiert“ – das wird zu „zwei Stellen, beide über `jobs/brew.rs`“.

**Nachtrag aus dem Review von Aufgabe 2 (22.12.2026): Mindestversion 12.38 statt 12.24.** Bis 12.37 öffnete
ExifTool einen Dateinamen, der auf `|` endet, als Pipe – eine Datei namens `x;befehl|` führte beim bloßen Lesen
einen Befehl aus (CVE-2022-23935, behoben in 12.38). Dagegen helfen weder absolute Pfade noch `-config ""` noch die
saubere Umgebung. Deshalb: `MIN_VERSION = 12.38`, und als zweite Sperre gibt `run` einen Pfad, der auf `|` endet,
nie an ExifTool (Zeile „übersprungen“). Am installierten 13.68 geprüft: eine solche Datei wird normal gelesen,
nichts wird ausgeführt.

Offen aus Sicht der Prüfung: Die echte Installation ist – wie bei Mole – Marcs Abnahme auf dem Mac; getestet wird
mit einem Fake-`brew`.

### E-b Schreibweise der Platzhalter

```
[=Tag]            erster Eintrag dieses Namens in der Reihenfolge, in der ExifTool ihn ausgibt
[=Gruppe:Tag]     Gruppe passt auf Familie 0 (EXIF, XMP, ID3, QuickTime, PDF …) oder 1 (ExifIFD, IFD0, XMP-dc …)
[=@taken]         Aufnahmedatum: DateTimeOriginal → CreateDate → MediaCreateDate → kein Wert
[=@track]         Titelnummer: Track → TrackNumber → Tracknumber, „3/12“ → „03“
[=Title;0-20]     Ausschnitt wie [N0-20] (Zeichen, Ende exklusiv), auf den gesäuberten Wert
[=@taken;D] ;T ;Y ;YM ;compact      2026-08-14 · 17-03-22 · 2026 · 2026-08 · 20260814_170322
```

- Namen: `[A-Za-z][A-Za-z0-9_-]*`, Groß-/Kleinschreibung egal. Alles andere (`[=FileName<x]`, `[=a b]`) ist ein
  unbekanntes Token: bleibt Text, Hinweis unter dem Feld (wie heute `[X]`).
- Die Gruppen `System` und `ExifTool` sind als Platzhalter gesperrt („kein Wert“): Name, Ordner und Dateidatum gibt
  es als `[N]`, `[P]`, `[D]`; `Directory` enthielte den vollen Pfad.
- „Erster Eintrag“ statt ExifTools Priorität: ohne zweiten Aufruf nicht zu bekommen. Die Tabelle in F3 macht die
  Regel sichtbar – „Als Platzhalter kopieren“ liefert `[=Tag]` nur für die Zeile, die `[=Tag]` auch träfe, sonst
  `[=Gruppe:Tag]`.
- Ein Datumsteil an einem Wert, der kein Datum ist → „kein Wert“.

### E-c / E-d Feste Argumente, ein Prozess je Portion

```
exiftool  -config ""  -charset filename=utf8  -json  -l  -G0:1  -api QuickTimeUTC=1  -api LargeFileSupport=1
          -api StructFormat=JSONQ  -q -q  -@ <argumentdatei>
```

Alle Teile sind `&'static str`; als einziges wird der Pfad der Argumentdatei eingesetzt (eigener Temp-Ordner der
App). Der Auftrag verlangt „kein Argument enthält `=`“ – das geht nicht (`filename=utf8`, `QuickTimeUTC=1`).
**Abweichung:** Der Test vergleicht die ganze Liste mit der erwarteten und prüft am Quelltext, dass `metadata/`
kein `format!`/`push` auf die Argumentliste außer für die Argumentdatei kennt.

In der Argumentdatei steht je Zeile ein **absoluter** Pfad. Ein absoluter Pfad beginnt nie mit `-`, `#` oder
Leerraum; Pfade mit Zeilenumbruch, nicht-UTF-8-Namen (Linux) und Serverpfade werden vorher als „übersprungen“
gemeldet.

Portion = 40 Dateien, Zeitlimit 20 s + 1 s je Datei, Ausgabe höchstens 32 MiB. Reißt eine Portion eine Grenze,
läuft sie Datei für Datei neu (10 s, 4 MiB); was dann scheitert, ist eine Zeile „nicht lesbar“. Messung in Phase 2
(500 Fotos, 500 MP3, SSD und `FNF_TEST_SLOW`) entscheidet über Portionsgröße, `-fast` und einen zweiten Worker.

### E-e Job `metadata`

Parallel (liest nur, wartet nicht hinter einer Kopie) und Helfer-Job (nicht in der Task-Liste; den Fortschritt
zeigt der Dialog, der ihn gestartet hat). Weil Helfer-Jobs beim Beenden nicht abgebrochen werden, führt der
`MetadataHub` Buch über laufende Prozessgruppen und beendet sie in `RunEvent::Exit` (`shutdown()` wie beim
Terminal). Höchstens 20 000 Pfade je Job (`too_many`), Bündel ≤ 50 Zeilen / 100 ms, am Ende immer ein letztes.

### E-f Werte und Zeiten

Je Tag: `text` (Print-Wert, für Anzeige und Namen) und `raw` (für Zahl- und Datumsvergleich). Datumswerte parst
`clean.rs` tolerant (`YYYY:MM:DD[ HH:MM:SS[.fff][Z|±HH:MM]]`); verwendet werden die **Ziffern wie geschrieben** –
bei EXIF ist das die Ortszeit der Kamera. `0000:00:00 00:00:00` ist kein Wert. Bekannte Einschränkung: Videos aus
einer anderen Zeitzone bekommen die Ortszeit dieses Rechners.

### E-g / E-h Fehlender Wert, Zählerreihenfolge

Neue Felder in `RenameRules` mit Defaults, damit alte Vorlagen unverändert laden: `missing: 'skip'`,
`missingText: ''`, `counterBy: 'list'`. „Auslassen“ heißt: Zeile „unverändert“, Hinweis „kein Wert: <Platzhalter>“,
die Datei geht nicht an `plan_rename`. „Dateidatum“ greift nur bei Datums-Platzhaltern und zeigt den Hinweis
„Dateidatum verwendet“.

### E-i Säubern (Rust, ein Katalog)

NFC → Steuerzeichen, Zeilenumbrüche und Richtungswechsel-Zeichen (U+202A–202E, U+2066–2069, U+200E/F) entfernen →
`/ \ : * ? " < > |` durch `-` ersetzen → Leerraum zusammenziehen → führende Punkte und abschließende
Punkte/Leerzeichen entfernen → auf 120 Zeichen kürzen (Codepoints). Leeres Ergebnis = kein Wert. Die Prüfung der
fertigen Namen (`plan_rename`, `paths::validate_name`) bleibt die zweite Linie.

### E-j Vergleichen (Rust)

`MetaTest { key, op, value }` mit `exists · missing · equals · contains · regex · gt · lt · before · after`.
Text ohne Groß-/Kleinschreibung auf `text`; `gt`/`lt` auf `raw` als Zahl (keine Zahl → falsch); `before`/`after`
auf dem geparsten Datum gegen `YYYY-MM-DD`; `regex` über das vorhandene Crate `regex` mit Größengrenze.
Begründung für „nur Rust“: Die Suche braucht den Vergleicher ohnehin dort; ein zweiter in TypeScript liefe
auseinander. Beim Tippen antwortet der Cache, ExifTool startet nicht neu.

### E-l Ein Prozess-Bauer, saubere Umgebung

`metadata::run::command(program, env) -> Command` ist die einzige Stelle in `metadata/`, die `Command::new` ruft
(Test am Quelltext). Sie setzt immer: `-config ""` als erste zwei Argumente; `env_clear()`; dann nur `PATH`
(absolute Ordner aus `tool_env`), `LANG`/`LC_*`, `TMPDIR` und `EXIFTOOL_HOME` = `HOME` = Arbeitsordner = ein
leerer Ordner im App-Cache (0700; liegt darin irgendetwas, wird nicht gestartet). Unter Windows zusätzlich
`SystemRoot`, `SystemDrive`, `TEMP`, `TMP`. Standard-Eingabe geschlossen, eigene Prozessgruppe.

Doppelt gesichert, weil A1 nur aus einer Zusammenfassung stammt: selbst wenn `-config ""` nicht wirkte, fände
ExifTool in keinem der dokumentierten Home-Ordner eine Datei. Eine Konfigurationsdatei **neben dem Programm**
bleibt möglich – wer dort schreiben kann, kann auch das Programm ersetzen.

### E-m Wo die Tabelle erscheint

- **Betrachter (F3):** `ViewerStore.pane: 'content' | 'metadata'`, Knopf in der Werkzeugleiste und Taste `M` (im
  Dialog frei: belegt sind `Mod+F`, `F3`, `W`, `+ - 0 1`). `MetadataView` ersetzt im Zustand `metadata` die
  Provider-Komponente; die Provider-Liste bleibt unverändert.
- **Schnellvorschau:** derselbe Umschalter im Kopf. Steht er auf Metadaten, liest jede Cursorbewegung nach 300 ms
  Ruhe (die vorige Anfrage wird verworfen, ihr Prozess beendet). Steht er auf Inhalt, läuft ExifTool nie.
- **Eigenschaften:** Reiter „Allgemein | Metadaten“ (APG-Tabs), der Dialog behält eine Größe; gelesen wird beim
  ersten Wechsel auf den Reiter.
- **Aktion** `OPEN_METADATA_VIEW` („Show metadata“ / „Metadaten anzeigen“, Kategorie `files`, `Alt+F3` – in allen
  drei Keymaps frei): öffnet den Betrachter mit `pane = 'metadata'`. Kontextmenü, Hauptmenü, Palette.
- Tabelle über `PreviewGrid`: Spalten Gruppe · Tag · Wert, Filterfeld (Teilstring über alle drei), Umschalter
  „Reihenfolge der Datei / Tag A–Z“ statt Sortieren per Spaltenkopf (**Abweichung**, `PreviewGrid` kann es nicht),
  Pfeiltasten wählen die Zeile, Knöpfe „Wert kopieren“ und „Als Platzhalter kopieren“.
- Archiv-Einträge, Serverpfade, Ordner: „Metadaten sind hier nicht verfügbar“ (kein Lesen aus dem App-Cache in
  diesem Prompt).

### E-n Suche

`walk` reicht Kandidaten, die alle bisherigen Filter bestanden haben, in einen Puffer; bei 40 Stück oder am Ende
prüft der Hub sie in einem Aufruf, Treffer gehen in der Reihenfolge des Durchlaufs weiter, `max_hits` wird danach
geprüft. Höchstens 50 000 geprüfte Dateien je Suche; `SearchStats` bekommt `metaChecked` und `metaLimitHit`.
Fehlt ExifTool, lehnt `validate` die Suche mit `metadata_tool_missing` ab. Das MCP-Werkzeug für die Suche lässt
`metadata` nicht zu (Test) – sonst läse ein Client Metadaten über einen Umweg.

## 3. Verträge

Stand der Umsetzung; maßgeblich ist der Code.

### Rust `metadata/` (rein, ohne Tauri)

```rust
// args.rs – alle Argumente als Konstanten: CONFIG, READ (s. E-c, mit `-api StructFormat=JSONQ`), ARGFILE, VERSION
// locate.rs
pub const MIN_VERSION: [u32; 3] = [12, 38, 0];
pub const SECURITY_VERSION: [u32; 3] = [13, 68, 0];
pub struct MetaTool { pub tool: ToolStatus, pub security_hint: bool, pub can_install: bool }  // camelCase
pub fn locate(setting: &str, dirs: &[PathBuf]) -> Found;
pub fn probe(found: &Found, env: &ToolEnv, cancel: &AtomicBool, running: &Running) -> MetaTool;
//   `can_install` nur: macOS, Zustand `missing`, `brew` an seinem Ort, kein Pfad eingestellt. Ist ein Pfad
//   eingestellt, der kein Programm nennt, steht er in `tool.path`.

// run.rs
pub struct ToolEnv { pub program: Option<PathBuf>, pub path_dirs: Vec<PathBuf>,
                     pub locale: Vec<(String, String)>, pub home: PathBuf, pub args_dir: PathBuf }
//   `args_dir`: Argumentdateien liegen außerhalb des leeren Home-Ordners
pub fn command(program: &Path, env: &ToolEnv) -> Command;                  // einzige Stelle mit Command::new
pub fn read(env, files, cancel, running) -> Result<Vec<FileMeta>, FsError>; // genau eine Datei: ein Lauf mit
                                                                           // den Einzelgrenzen

// parse.rs  (Ausgabe ist feindlich)
pub struct MetaTag { group0, group1, name, text: String, raw: Option<String>, binary, truncated: bool }
pub enum MetaState { Ok, Unreadable, Skipped }
pub struct FileMeta { pub state: MetaState, pub tags: Vec<MetaTag> }
// Grenzen: 32 MiB Ausgabe, ≤ 2 000 Tags je Datei, Wert ≤ 4 096 Zeichen, Namen ≤ 64. Bricht die Ausgabe ab,
// läuft die Portion Datei für Datei neu.

// keys.rs / clean.rs / matcher.rs
MetaKey::parse(&str)      // Tag | Gruppe:Tag | @taken | @track; `System:`/`ExifTool:` werden angenommen,
                          // liefern aber nie einen Wert
pub struct MetaValue { text, safe: String, raw: Option<String>, date: Option<MetaDate> }
                          // ohne Buchstaben oder Ziffer im gesäuberten Text: kein Wert
                          // Datum: `YYYY:MM:DD[ HH:MM[:SS[.fff]][Z|±HH:MM]]`, `0000:00:00` ist keins
pub struct MetaTest { key: String, op: MetaOp, value: String }              // deny_unknown_fields
pub fn matches(meta, test) -> bool;                                         // state != Ok -> immer false

// mod.rs
pub enum ReadSlot { Viewer, Quick, Properties, Rename }
impl MetadataHub {
  status() -> MetaTool; get(files, cancel) -> Result<Vec<Arc<FileMeta>>, FsError>;  // Fehler: Programm fehlt/zu alt/startet nicht
  begin(slot) -> Arc<AtomicBool>; read_one(file, cancel); clear(); shutdown();
}
```

Cache: LRU 48 MiB nach Pfad + Größe + Änderungszeit; das Gewicht zählt je Tag `size_of::<MetaTag>()` + Längen +
16 Byte je Text, je Eintrag 256 Byte + zweimal den Pfad. Nur Gelesenes (`Ok`), nur im Speicher.

### Job und Commands

```rust
JobSpec::Metadata { paths, #[serde(default)] keys, #[serde(default)] tests }   // ≤ 20 000 / 32 / 16
JobSpec::MetadataInstall {}                                                     // nur macOS
JobEvent::MetadataRows { id, rows: Vec<MetaRow>, done: u32, total: u32 }        // je Portion (≤ 40)
JobEvent::MetadataInstallOutput { id, lines }                                   // ≤ 20 Zeilen, höchstens alle 100 ms
pub struct MetaRow { path, state, values: Vec<Option<MetaValue>>, matches: Vec<bool> }
```

- Zeilen in der Reihenfolge von `paths`; das Ende meldet `Finished` (kein abschließendes Zeilen-Ereignis). Nicht
  lesbare Datei oder Ordner ist eine Zeile `unreadable`, kein Fehler. Kein Pause, kein Retry, nicht in `READ_KINDS`.
- `jobs/brew.rs`: `Formula { Mole, Exiftool }`, eine `BrewLock` je `JobManager` (`brew_busy`), auch `moleClean` hält
  sie. `jobs/watched.rs`: Überwachen des Kindprozesses (vorher in `jobs/mole.rs`).
- `commands/metadata.rs`: `metadata_status() -> MetaTool`, `read_metadata(path, slot) -> MetaRecord { state, tags }`
  (`slot` = `viewer | quick | properties | rename`; ein neues Lesen im selben Slot bricht das alte ab, das dann mit
  `metadata_failed` endet), `metadata_open_homepage()`.
- Codes: `metadata_tool_missing`, `metadata_tool_too_old`, `metadata_unsupported`, `metadata_failed`, `brew_busy`.
- `SearchCriteria.metadata: Vec<MetaTest>` (≤ 3, leer weggelassen), `SearchStats.metaChecked`, `.metaLimitHit`
  (bei 0/false weggelassen). `search.rs` kennt keinen Hub, sondern bekommt `MetaCheck` (`walk_checked`);
  Portionen 40, ≤ 50 000 geprüfte Dateien, `max_hits` nach der Prüfung, nur reguläre Dateien, Serverwurzel
  `remote_unsupported`.

### Frontend

- `core/metadata/`: Modelle, `MetadataApi` (`status`, `read(path, slot)`, `openHomepage`) + `FakeMetadataApi`,
  `meta-tokens.ts` (`parseMetaToken`, `metaKey`, `resolveMeta`, `placeholderFor`, `parseMetaPattern`,
  `resolveMetaPattern`), `meta-test.ts` (`checkMetaTest`, `META_OPERATORS`, `META_KEYS`).
- `features/metadata/`: `MetadataStore` (`tool`, `searching`, `rescan`, `load(paths, keys, tests, onRows) → { cancel,
  done }`, `readOne(path, slot)`, `install`), **`MetadataLoader`** – ein Ladeweg für Multi-Rename, Gruppieren und
  „Select if…“ (250 ms Ruhe, Sequenz, Abbruch, „Try again“ außer bei `too_many`, je Öffnen eine neue Suche nach dem
  Programm) – und `<app-metadata-missing>` (immer gerendert; „Install with Homebrew“ ist kein Default-Knopf).
- **Multi-Rename:** `RenameRules.missing` (`skip` | `fileDate` | `text`), `missingText`, `counterBy` (`list` |
  `taken`). Leerer Text wirkt wie `skip`; Dateidatum auch für `[=DateTimeOriginal]`, `CreateDate`,
  `MediaCreateDate`, `ModifyDate`. Eine nicht gelesene Datei wird immer ausgelassen. Ausgelassene Dateien
  verbrauchen keine Zählernummer.
- **Ansicht:** `views/metadata-view.ts` in Betrachter (`M`, `Alt+F3`), Schnellvorschau (Umschalter) und Reiter der
  Eigenschaften; erster Pfad sofort, jeder weitere nach 300 ms Ruhe.
- **Gruppieren:** `GroupMode` `metadata`, `GroupOptions.metaPattern` (≤ 255). **Select if:** Bedingung
  `{ kind: 'metadata', key, operator, value }`, `ctx.metaMatches`, „Anwenden“ gesperrt, bis alles gelesen ist;
  Vorlagen `photosWithoutDate`, `photosWithGps`. **Suche:** `FindForm` mit drei Zeilen (neun Textfelder), „Remove
  conditions“, wenn das Programm nicht nutzbar ist.
- Einstellung `metadata.exiftoolPath`; Texte in sechs Sprachen.

## 4. Sicherheitsmodell (Kurz; der Absatz steht in `CLAUDE.md` §4)

**ExifTool (Design 083) ist keine Shell-Ausnahme und liest nur.** Das Frontend schickt Pfade, Schlüssel und Tests
als Daten – nie ein Programm, ein Argument oder eine Umgebung. Argumente sind Konstanten in `metadata::args`; ein
Tag-Name erreicht ExifTool nie. Jeder Start geht durch `metadata::run::command` (`-config ""` zuerst, geleerte
Umgebung mit Positivliste, leerer Home- und Arbeitsordner). Pfade stehen absolut in einer Argumentdatei, nie ein
Pfad, der auf `|` endet; Mindestversion 12.38 (CVE-2022-23935). ExifTools Ausgabe und alle Metadaten sind feindlich:
begrenzt, nur Text, nie geloggt, nicht in Job-Berichten; in einen Dateinamen kommt ein Wert nur über
`metadata::clean`. Eine nicht gelesene Datei erfüllt keinen Test und wird nie mit einem Ersatzwert umbenannt. Lesen
einer einzelnen Datei ist je Slot abbrechbar. Installiert wird nur unter macOS, nur nach einem Klick im Hinweis und
nur `brew install exiftool` über `jobs/brew.rs` (`brew` nur von seinen zwei festen Orten, Formel als Konstante,
keine eigenen `HOMEBREW_*`-Variablen, nie zwei Läufe zugleich, nie neben einem Mole-Aufräumen); nichts aktualisiert
oder entfernt ExifTool. Nicht über MCP – auch nicht über die Suche; `metadata.exiftoolPath` wird nie importiert.
Beim App-Ende bleibt kein Leseprozess übrig.

## 5. Tests

- **Rust rein:** Argumentliste gegen die erwartete; Quelltext-Tests (ein `Command::new`, kein Zusammenbau von
  Argumenten); `ToolEnv` → Umgebung des Kindes; Parser gegen echte Aufzeichnungen (JPEG, RAW, HEIC, MP4/MOV, MP3,
  FLAC, PDF, DOCX) und gegen Kaputtes (abgeschnitten, 100 000 Tags, Wert 5 MiB, Nicht-UTF-8, fremdes
  `SourceFile`, tiefe Schachtelung); `clean` und `matcher` je ein Katalog; `MetaKey::parse` mit `delete_original`,
  `if`, `config`, `FileName<x`; Datum/Zeitzone; Cache (Größe/Zeit geändert → neu gelesen, Grenze, LRU).
- **Rust Job** (`tests_metadata.rs`, `cfg(unix)`, Fake-`exiftool` als Shell-Skript, protokolliert Argumente,
  Umgebung und Arbeitsordner): Portionen, Abbruch mitten im Lauf, Zeitlimit, zu große Ausgabe → Einzelläufe,
  Fehlercode, Datei `-overwrite_original.jpg`, Pfad mit Zeilenumbruch, Serverpfad, `shutdown()` beendet das Kind.
  Suche mit Metadaten-Bedingung (Reihenfolge, `max_hits`, Grenze). MCP: `metadata` nicht in `READ_KINDS`, Suche
  eines Clients mit `metadata` abgelehnt. Installation mit Fake-`brew` (Argumente genau `install exiftool`,
  `brew` nur von den zwei Orten, zweiter Lauf neben einer Mole-Installation → `brew_busy`, Fehlerfall); die
  Mole-Tests bleiben nach dem Herausziehen von `jobs/brew.rs` unverändert grün.
- **Rust echt** (`--ignored`): `real_exiftool_reads_the_samples`, `real_exiftool_ignores_a_config_file` (eine
  `.ExifTool_config`, die eine Datei anlegen würde, in einem künstlichen `HOME` – einmal mit, einmal ohne unsere
  Umgebung), `real_exiftool_argfile_edge_names`.
- **Frontend:** `meta-tokens` (Katalog), `rename-engine.cases.json` um `meta` je Fall erweitert, Store (lädt nur
  bei `[=…]`, veraltete Antworten, Abbruch beim Schließen, `pending`, fehlendes Programm, `counterBy`),
  `MetadataView` (Filter, kein `innerHTML`, Platzhalter-Regel „erste Zeile“), Reiter im Eigenschaften-Dialog,
  Gruppieren, Select-if, Suchformular, `dialog-roles.spec.ts`, `catalogs.spec.ts`, Spiegel-Test des Menüs.
- **E2E:** Container mit Fake-Programm; echter Lauf mit Fotos/Musik = Marcs Abnahme.
- **Review** durch einen frischen Agenten nach Stufe 1 und nach Stufe 2 (Schwerpunkte aus dem Auftrag).

## 6. Offen für Marc (vor Phase 2)

1. **ExifTool für die Entwicklung installieren.** Ohne das Programm gibt es keine Aufzeichnungen, keine Messung
   und keine Prüfung der Annahmen A1–A7 – und den Knopf aus E-a gibt es erst, wenn er gebaut ist. Entweder
   installierst du es jetzt (`brew install exiftool`), oder du sagst, dass ich das tun soll.
2. **Datum ohne Zusatz:** `2026-08-14_17-03-22` (passt zu `[D]`/`[T]`, Empfehlung) oder kompakt
   `20260814_170322` wie in der Skizze des Auftrags?
3. **Eigenschaften:** Reiter (Empfehlung) oder nur ein Knopf „Metadaten…“, der den Betrachter öffnet?
4. **Branch:** 082 zuerst committen und dann `feat/metadaten-exiftool` von `main`?

## 7. Nicht in diesem Prompt

Wie im Auftrag; zusätzlich aus dem Design: `-stay_open`, Metadaten aus Archiv-Einträgen (App-Cache), ExifTools
Priorität bei gleichnamigen Tags, Zeitzonen-Korrektur für Videos, ein gemeinsames Modul für die Programmsuche
(dritter Nutzer nach yt-dlp und Mole – lohnt beim vierten).

## Fortschritt

- [x] Phase 1: Bestand, Fakten, Design (22.12.2026) – freigegeben
- [x] Phase 2a: ExifTool-Annahmen geprüft, Messung; Aufzeichnungen (13.68)
- [x] Phase 2b: Rust `metadata/`, Job, Commands (Stufe 1)
- [x] Phase 3: Frontend-Kern, Multi-Rename, Betrachter/Eigenschaften, Installation über Homebrew (Stufe 1) → Review
      mit Korrekturrunde
- [x] Stufe 2: Gruppieren · Select if (mit Review) · Suche
- [x] Phase 5: Doku
- [ ] Phase 4/6: Durchlauf im echten Fenster (Abnahme Marc), Windows, abschließendes Review und Release

## Entscheidungen bei der Umsetzung

In der Reihenfolge, in der sie fielen; „sonst“ = was es kostet, wenn die Entscheidung falsch war.

1. Umsetzung mit Subagenten je Aufgabe, ohne nachzufragen („go“) – sonst: Marc hätte es anders gewollt, die Arbeit ist dieselbe.
2. Überschriften im Plan „Task“ statt „Aufgabe“ (für das Skript der Aufträge) – sonst: nichts.
3. `ToolEnv` bekommt `args_dir` – sonst: ein Feld umbenennen.
4. `MetadataHub::get` liefert `Result` (fehlendes/zu altes Programm ist ein Fehler, keine Zeilen) – sonst: Aufrufer anpassen.
5. Mindestversion 12.38 statt 12.24, Pfade auf `|` werden nie übergeben – sonst: Nutzer von 12.24–12.37 müssen aktualisieren.
6. `Finished` ist das letzte Ereignis des Jobs, kein leeres Zeilen-Ereignis – sonst: wenige Zeilen nachrüsten.
7. Keine Installationshilfe im Zustand `failed` (das Programm ist da) – sonst: ein Zweig im Template.
8. „Metadata…“ ist ein natives `<select>` mit Gruppen, „aus der ersten Datei“ lädt beim ersten Fokus – sonst: Bedienelement tauschen.
9. `placeholderFor` („erste Zeile des Namens“) liegt in `meta-tokens.ts`, geteilt von Dialog und Tabelle – sonst: nichts.
10. `missing: text` mit leerem Text wirkt wie `skip` (nie ein leerer Namensteil) – sonst: unsichtbar.
11. Ausgelassene Dateien verbrauchen keine Zählernummer (**Marc bestätigen**) – sonst: eine Hilfsfunktion zurückdrehen.
12. „Install with Homebrew“ ist ein normaler Knopf, nicht der Default des Dialogs (abweichend von E-a) – sonst: ein Attribut je Dialog.
13. `jobs/brew.rs` mit Zeilen-Rückruf, eigenes Ereignis für ExifTool, eine Sperre für beide Formeln – sonst: nichts Sichtbares.
14. Kein Installationsangebot, wenn ein Pfad eingestellt ist; der Hinweis sagt „korrigieren oder leeren“ – sonst: nichts.
15. Der Hinweis nennt die Lizenz (Artistic oder GPL) – sonst: nichts.
16. `MetaKey::parse` nimmt gesperrte Gruppen an (ohne Wert), TS prüft gegen Rusts `keys.cases.json` – sonst: nichts.
17. Nicht gelesene Dateien werden im Multi-Rename immer ausgelassen, nie ersetzt – sonst: wer das Dateidatum wollte, muss erneut versuchen.
18. Ein gesäuberter Wert ohne Buchstaben oder Ziffer ist kein Wert – sonst: Titel aus Satzzeichen oder ein einzelnes Emoji fallen weg.
19. Datums-Platzhalter auch am Namen erkannt (`DateTimeOriginal`, `CreateDate`, `MediaCreateDate`, `ModifyDate`) – sonst: Liste ändern.
20. `read_metadata` bekommt `slot`, ein neues Lesen bricht das alte ab – sonst: ein Parameter zu viel.
21. `-api StructFormat=JSONQ` (am Programm bestätigt: nur Anführungszeichen und `True`/`False`) – sonst: ein Argument streichen.
22. Sekunden im Datum optional; je Öffnen eine neue Suche nach dem Programm; kein „Try again“ bei `too_many` – sonst: klein.
23. Eine nicht gelesene Datei erfüllt keinen Test, auch nicht `missing` – sonst: unlesbare Dateien werden nicht markiert/gefunden.
24. `exists`/`missing` heißt „hat einen nutzbaren Wert“ (binär, leer, gesperrt = fehlt) – sonst: Regel ändern.
25. Ein gemeinsamer `MetadataLoader` für Multi-Rename, Gruppieren und „Select if…“ – sonst: Umbau an funktionierendem Code, abgesichert durch die alten Specs.
26. ExifTools eigener Tag `Error` (Gruppe `ExifTool`) macht eine Datei unlesbar, nicht „ohne Wert“; `Warning` nicht – sonst: auch leere Dateien und unbekannte Formate erfüllen `missing` nicht.
27. Ändert ein MCP-Client die Ansicht, springt die Schnellvorschau von „Metadaten“ auf den Inhalt zurück – sonst: der Nutzer schaltet einmal mehr um.
28. Gesperrte Gruppen (`System`, `ExifTool`) werden in Bedingungen abgelehnt (Dialoge und `matcher::compile`) – sonst: `missing` träfe jede Datei.

## Zurückgestellt

Kleine Punkte aus den Reviews, noch offen (Stand vor der letzten Korrekturrunde):

- Namensteile über 255 Byte: geprüft – `plan_rename` meldet die Zeile als `invalid_name`, nichts wird umbenannt (Test in `jobs/rename.rs`).
- `parse.rs`: nacktes Array als `val`/`num` und eine leere Liste ergeben Zeilen statt wegzufallen.
- Argumentdateien können nach Absturz liegen bleiben (`args_dir` beim Start leeren).
- Ein kaputter Ordner im `PATH` leert den ganzen `PATH`; eine `.DS_Store` im Home-Ordner schaltet die Funktion ohne sichtbaren Grund ab.
- `get` prüft den Abbruch nicht beim `stat`; fehlende Tests (Argumentordner nach Abbruch, Nicht-UTF-8-Pfad, Kind ignoriert SIGTERM).
- Eine kaputte Installation (Status 1 ohne Ausgabe) zeigt „nicht lesbar“ statt eines Fehlers.
- Commands: `init` kehrt still zurück, wenn App-Ordner fehlen (zwei verschiedene Codes); `main_only` ungetestet; Kommentar „keep their order“ zu den Slots abschwächen.
- Multi-Rename: Neuberechnung je Portion (10 000 Dateien = 250 Durchläufe); Fortschritt wird bei jeder Portion angesagt; „aus der ersten Datei“ ohne Ladeanzeige; `counterBy` zurück auf „Liste“ lädt neu; Pfeil auf geschlossenem Select fügt unter Windows ein (auch beim Gruppieren).
- Ansicht: Ordner ohne ExifTool zeigt Hinweis und „nicht verfügbar“; Fehlerzustand kann stehen bleiben; Zwischenablage-Fehler still; `Mod+F` in der Tabelle ohne Wirkung; `aria-keyshortcuts` für `M` fehlt; Reiter „General“ nicht per Tastatur scrollbar; Knöpfe der Schnellvorschau geben den Fokus auch bei Tastaturbedienung an die Liste; Schließen beendet ein laufendes Lesen nicht (≤ 10 s).
- Kein Tastaturweg zum Metadaten-Umschalter der Schnellvorschau (`Alt+F3` zeigt dieselbe Tabelle im Betrachter).
- Unter KDE ist `Alt+F3` das Fenstermenü (in der README genannt).
- Hinweisfläche: `searching` sollte Pflicht-Input sein; Fehler von `openHomepage` landet in `installError`; `jobs/watched.rs` holt die Zeilenbereinigung aus `mole::preview`.
- `moleInstall` lässt sich weiter wiederholen (unverändert, `moleClean` und `metadataInstall` nicht).
- Gruppieren: `R.E.M.` wird eine Fehlerzeile (Punkt am Ende); Windows-Gerätenamen erst in Rust abgelehnt; Namen nur in Groß-/Kleinschreibung verschieden sind zwei Gruppen.
- „Select if…“: Hinweis zu nicht lesbaren Dateien sagt nicht, dass sie nicht passen, und zählt auch gefilterte; gelesen wird jede Datei, egal was der Zielfilter sagt; fehlende Tests.
- `multirename-logic.ts` re-exportiert aus dem Loader (zieht Angular in eine reine Datei).
- Ein Schlüssel ohne Gruppe, den es nur in gesperrten Gruppen gibt (`FileName`, `Directory`), trifft mit „fehlt“ weiter jede lesbare Datei – nur per Hand eingebbar, die Vorschau zeigt es.
- Leere Dateien und unbekannte Dateitypen gelten seit der Schlussrunde als „nicht lesbar“ (ExifTool meldet `Error`); „Erneut versuchen“ wird dafür angeboten, obwohl es nicht hilft, und sie werden nie zwischengespeichert. Bewusst nicht enger gefasst: sonst gälte „fehlt“ wieder für beschädigte Fotos.
- Schon vor 083 da: `multirename-dialog.html` zeigt Rusts Rohmeldung über `planFailed(e.message)`; `groupfiles.store.ts` schreibt `summary.error.message` in den Job-Bericht.
- CI: `palette::tests::a_new_query_cancels_the_old_one` ist unter Windows bei Last wackelig (0 statt 2 Treffer, im zweiten Lauf grün); der macOS-Runner wird von GitHub zeitweise nicht zugeteilt („job was not acquired“) – neu starten genügt.

**Stand 23.12.2026:** über PR #40 in `main`, Release-Entwurf `v1.16.0` mit allen Paketen gebaut (nicht veröffentlicht).

Ungeprüft: das echte Fenster (keiner der neuen Dialoge wurde darin gesehen), Windows (`SourceFile` mit `/`, `-charset filename=utf8` könnte auch für den Namen der Argumentdatei
gelten – nicht-ASCII-Pfad zum App-Cache), ExifTool 12.38–12.87 (`StructFormat=JSONQ` wirkt laut Änderungsprotokoll
erst ab 12.88 auf alle Werte), keine RAW- und MP4/MOV-Aufzeichnungen.
