# Design 083: Metadaten lesen mit ExifTool – Multi-Rename, Eigenschaften/F3, Gruppieren, „Select if…“, Suche

> **Status:** freigegeben (Marc, 22.12.2026), in Umsetzung nach [Plan](083-metadaten-exiftool.plan.md) · **Datum:** 22.12.2026
> · **Auftrag:** [083-metadaten-exiftool.md](083-metadaten-exiftool.md) · **Branch:** `feat/metadaten-exiftool` (von `feat/mole-aufraeumen`: 082 ist nicht in `main`, sein Brew-Teil wird gebraucht)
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
          -q -q  -@ <argumentdatei>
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

### Rust `metadata/` (rein, ohne Tauri)

```rust
// locate.rs
pub const MIN_VERSION: [u32; 3] = [12, 38, 0];
pub const SECURITY_VERSION: [u32; 3] = [13, 68, 0];
pub struct MetaTool { pub tool: ToolStatus, pub security_hint: bool }      // camelCase
pub fn locate(setting: &str, dirs: &[PathBuf]) -> Found;
pub fn probe(found: &Found, env: &ToolEnv) -> MetaTool;                    // `-ver` über run::command

// run.rs
pub struct ToolEnv { pub program: Option<PathBuf>, pub path_dirs: Vec<PathBuf>, pub locale: Vec<(String,String)>, pub home: PathBuf }
pub fn command(program: &Path, env: &ToolEnv) -> Command;                  // einzige Stelle mit Command::new
pub fn read(env: &ToolEnv, files: &[PathBuf], cancel: &AtomicBool, running: &Running) -> Vec<FileMeta>;

// parse.rs  (Ausgabe ist feindlich; Reihenfolge der Schlüssel über einen eigenen MapAccess-Visitor, kein neues Crate)
pub struct MetaTag { pub group0: String, pub group1: String, pub name: String, pub text: String,
                     pub raw: Option<String>, pub binary: bool, pub truncated: bool }
pub enum MetaState { Ok, Unreadable, Skipped }
pub struct FileMeta { pub state: MetaState, pub tags: Vec<MetaTag> }
// Grenzen: ≤ 2 000 Tags je Datei, Wert ≤ 4 096 Zeichen (truncated), Namen ≤ 64, Schachtelung fällt weg,
// ein Objekt, dessen SourceFile keinem angefragten Pfad gleicht, fällt weg.

// keys.rs / clean.rs / matcher.rs
pub struct MetaKey { /* Tag | Gruppe:Tag | @taken | @track */ }            // MetaKey::parse(&str) -> Result
pub struct MetaDate { pub y: u16, pub mo: u8, pub d: u8, pub h: u8, pub mi: u8, pub s: u8, pub has_time: bool }
pub struct MetaValue { pub text: String, pub safe: String, pub raw: Option<String>, pub date: Option<MetaDate> }
pub fn lookup(meta: &FileMeta, key: &MetaKey) -> Option<MetaValue>;
pub struct MetaTest { pub key: String, pub op: MetaOp, pub value: String } // deny_unknown_fields
pub fn matches(meta: &FileMeta, test: &CompiledTest) -> bool;

// mod.rs
pub struct MetadataHub { /* ToolEnv-Lieferant, Cache (LRU 48 MiB), laufende Prozessgruppen */ }
impl MetadataHub { pub fn status(&self) -> MetaTool; pub fn get(&self, files, cancel) -> Vec<Arc<FileMeta>>; pub fn shutdown(&self); }
```

### Job und Commands

```rust
JobSpec::Metadata { paths: Vec<String>, #[serde(default)] keys: Vec<String>, #[serde(default)] tests: Vec<MetaTest> }
JobEvent::MetadataRows { id, rows: Vec<MetaRow>, done: u32, total: u32 }
pub struct MetaRow { pub path: String, pub state: MetaState, pub values: Vec<Option<MetaValue>>, pub matches: Vec<bool> }
```

- `normalize`: jeder Pfad über `paths::validate_job_path`; `validate`: Serverpfade → `remote_unsupported`,
  ≤ 20 000 Pfade, ≤ 32 Schlüssel, ≤ 16 Tests, jeder Schlüssel über `MetaKey::parse`, ExifTool vorhanden.
- `kind() = "metadata"`, `is_parallel() = true`, `is_helper() = true`, keine Pause, kein Retry, nicht in
  `READ_KINDS` (Test).
- `JobSpec::MetadataInstall {}` (`kind() = "metadataInstall"`): sichtbar in der Task-Liste wie `moleInstall`,
  Ausgabe über ein Ereignis nach dem Muster von `moleReport` (Zeilen, begrenzt, nur Text). `MetaTool` bekommt
  `canInstall: bool` (macOS und `brew` an einem der zwei Orte gefunden). Neuer Code `brew_busy`; `brew_missing`
  und `brew_failed` gibt es schon.
- `commands/metadata.rs` (in `command_rules::SOURCES` eintragen, Zähler +1), beide `async`, nur Hauptfenster:
  `metadata_status() -> MetaTool`, `read_metadata(path) -> MetaRecord { state, tags }` (über `resolve_input`,
  Archiv-Pfad und Ordner → `metadata_unsupported`).
- Neue Codes: `metadata_tool_missing`, `metadata_tool_too_old`, `metadata_unsupported`, `metadata_failed`;
  dazu `timed_out`, `too_many`, `remote_unsupported` aus dem Bestand. Beide Seiten + `describeFsError()`.
- `SearchCriteria.metadata: Vec<MetaTest>` (`#[serde(default)]`), `SearchStats.metaChecked`, `.metaLimitHit`.

### Frontend

```ts
// core/metadata/metadata.models.ts  ↔  Rust
interface MetaTag { group0: string; group1: string; name: string; text: string; raw: string | null; binary: boolean; truncated: boolean }
interface MetaRecord { state: 'ok' | 'unreadable' | 'skipped'; tags: readonly MetaTag[] }
interface MetaValue { text: string; safe: string; raw: string | null; date: MetaDate | null }
interface MetaRow { path: string; state: MetaRecord['state']; values: readonly (MetaValue | null)[]; matches: readonly boolean[] }
interface MetaTest { key: string; op: MetaOp; value: string }

// core/metadata/meta-tokens.ts  (rein, Katalog meta-tokens.cases.json)
parseMetaToken(body: string): MetaToken | null            // body ohne Klammern, beginnt mit "="
metaKey(t: MetaToken): string                             // was an Rust geht
resolveMeta(t: MetaToken, v: MetaValue | null): string | null   // Ausschnitt, Datumsteil
```

- `MetadataApi` (`status`, `read`) + `FakeMetadataApi`. `MetadataStore` (Root): `tool`-Signal, `rescan()`,
  `load(paths, keys, tests, onRows): { cancel() }` über `JobsStore.start` + neues `JobsStore.onMetadataRows(id, …)`
  (gepuffert wie `onSearchHits`); `metadata` in `isHelperJob`.
- **Engine:** Token `{ t: 'meta', token }`; `compileRules` liefert zusätzlich `metaKeys: readonly string[]`;
  `RenameSource.meta?: ReadonlyMap<string, MetaValue | null>` (fehlt = noch nicht geladen); neu
  `nameResult(c, source, index): { name: string; missing: readonly string[]; pending: boolean }`, `newName` bleibt
  als Hülle. Zählerindex kommt weiter von außen – der Store berechnet ihn nach `counterBy`.
- **MultiRenameStore:** `metaKeys` (computed) → Effekt lädt mit 250 ms Ruhe und `seq`, bricht die vorige Ladung
  und beim Schließen ab; Zeilen ohne Antwort sind `pending` (der Knopf ist dann schon heute gesperrt). Fortschritt
  „Metadaten: 212 von 340 gelesen“ in einer Live-Region.
- **Dialog:** Knopf „Metadaten ▾“ in der Token-Leiste – Abschnitte Foto / Musik / Dokument / „Aus der ersten
  Datei“ (bis 60 Tags, geladen beim Öffnen des Menüs) / Vorlagen (`PATTERN_PRESETS`: „Fotos: Aufnahmedatum +
  Zähler“, „Musik: Künstler - Titel“, „Musik: Nr - Titel“, „PDF: Titel“). Zeile „Fehlt ein Wert“ und „Zähler
  nach“ nur sichtbar, wenn das Muster einen `[=…]`-Platzhalter enthält. Fehlt ExifTool: Installationshilfe nach
  dem Muster von 078 (`<dl class="install">`, „Erneut suchen“), der Knopf ist gesperrt.
- **Gruppieren:** `GroupMode` + `'metadata'`, `GroupOptions.metaPattern` (Default `[=@taken;YM]`),
  `groupEntries(names, o, metaGroups?: readonly (string | null)[])`; ohne Wert → Status `none` (Datei bleibt).
- **Select if:** `ConditionKind` + `'metadata'` (`key`, `operator`, `value`),
  `SelectIfContext.metaMatches?: ReadonlyMap<string, ReadonlyMap<string, boolean>>` (Pfad → Bedingungs-Id); ohne
  Eintrag gilt die Bedingung als „noch nicht bekannt“ – „Anwenden“ ist gesperrt, bis geladen ist. Schnellvorlagen
  „Fotos ohne Aufnahmedatum“, „mit GPS“.
- **Suche:** `FindForm` bekommt bis zu drei Zeilen Tag · Operator · Wert; ohne ExifTool gesperrt mit Grund.
- Einstellung `metadata.exiftoolPath`; Texte `metadata-texts.ts` + fünf Übersetzungen, in `catalogs.spec.ts`
  importiert.

## 4. Sicherheitsmodell (Kurz, wird der Absatz in `CLAUDE.md` §4)

**ExifTool (Design 083) ist keine Shell-Ausnahme und liest nur.** Das Frontend schickt Pfade, Schlüssel und Tests
als Daten – nie ein Programm, ein Argument oder eine Umgebung. Argumente sind Konstanten in `metadata::args`; ein
Tag-Name erreicht ExifTool nie. Jeder Start geht durch `metadata::run::command` (`-config ""` zuerst, geleerte
Umgebung, leerer Home- und Arbeitsordner). Pfade stehen absolut in einer Argumentdatei. ExifTools Ausgabe und alle
Metadaten sind feindlich: begrenzt, nur Text, nie geloggt, nicht in Job-Berichten; in einen Dateinamen kommt ein
Wert nur über `metadata::clean`. Installiert wird nur unter macOS, nur nach einem Klick im Hinweis und nur
`brew install exiftool` über `jobs/brew.rs` (dieselben Regeln wie bei Mole: `brew` nur von seinen zwei festen
Orten, Formel als Konstante, keine `HOMEBREW_*`-Variablen, nie zwei Läufe zugleich); nichts aktualisiert oder
entfernt ExifTool. Nicht über MCP – auch nicht über die Suche; `metadata.exiftoolPath` wird nie importiert. Beim
App-Ende bleibt kein Leseprozess übrig.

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
- [x] Phase 2a: ExifTool-Annahmen geprüft, Messung (22.12.2026); Aufzeichnungen entstehen in Aufgabe 1 des Plans
- [ ] Phase 2b: Rust `metadata/`, Job, Commands (Stufe 1)
- [ ] Phase 3: Frontend-Kern, Multi-Rename, Betrachter/Eigenschaften (Stufe 1) → Review
- [ ] Stufe 2: Gruppieren · Select if · Suche (je ein Commit) → Review
- [ ] Phase 4–6: E2E, Doku, Abschluss
