# Prompt 083: Metadaten lesen mit ExifTool – Multi-Rename, Eigenschaften/F3, Gruppieren, „Select if…“, Suche

> **Slug:** `metadaten-exiftool` · **Braucht:** 005 (Jobs), 007 (Multi-Rename), 008 (Gruppieren), 009 (Suche),
> 010 (Ansicht F3, Schnellvorschau, Eigenschaften), 011 (`tools.rs`: Start ohne Shell), 015 (Einstellungen),
> 022 (Konfig-Dateien), 027 (letzte Dialogeingaben), 046 („Select if…“), 057/076 (Dialog-Tasten), 061 (Login-`PATH`),
> 078 (externes Programm suchen, Argumente nur aus Rust, feindliche Ausgabe) · **Umfang:** L (zwei Stufen)
> Lies zuerst `prompts/000-arbeitsweise.md`, dann `prompts/done/078-url-download.design.md` (Programm suchen,
> Argument-Bau, Erlaubnisliste, `child_env`), `prompts/done/007-multi-rename.design.md` (E3 Tokens, E4 Makros,
> Vorschau, Undo) und `prompts/done/046-select-if.design.md` (reine Engine + Fallkatalog).

## Auftrag (Marc, 22.12.2026)

Das Tool **ExifTool** (<https://exiftool.org/>) nutzen, **nur lesend**, für drei Dinge:

1. **Multi-Rename mit Metadaten** – Platzhalter wie `[=DateTimeOriginal]_[C]` oder `[=Artist] - [=Title]`: Fotos
   nach Aufnahmedatum, Musik nach Tags, PDFs nach Titel.
2. **Eigenschaften / F3** – eine Tabelle aller Metadaten der Datei.
3. **Gruppieren, „Select if…“ und Suche** nach Metadaten – sobald das Lesen steht.

Schreiben von Metadaten und Metadaten-Spalten in der Dateiliste gehören **nicht** dazu (eigene Prompts).

## Ausgangslage: ExifTool (recherchiert am 22.12.2026 – in Phase 1 an der Projektseite nachprüfen)

- Kommandozeilen-Programm in Perl, aktuelle Version **13.70** (21.12.2026). Lizenz: „same terms as Perl itself“
  (Artistic oder GPL).
- Verteilung: **Windows** ZIP `exiftool-13.70_64.zip` (11 MB, Perl eingebaut; die Datei heißt
  `exiftool(-k).exe` und wartet so am Ende auf eine Taste – brauchbar ist nur die umbenannte `exiftool.exe` neben
  dem Ordner `exiftool_files`), **macOS** `ExifTool-13.70.pkg` nach `/usr/local/bin` oder Homebrew, **Linux**
  Distributionspaket oder `tar.gz` (braucht Perl). Paketnamen je OS für die Installationshilfe nachschlagen.
- Liest rund 180 Dateitypen: Fotos samt RAW, Video (MP4/MOV, MKV, AVI …), Audio (MP3, FLAC, OGG, M4A …), PDF,
  Office (DOCX, ODT …). „ExifTool NEVER makes an internet connection.“
- Für den Aufruf aus einem Programm: `-json`/`-j`, `-G`/`-G1` (Gruppe je Tag), `-a` (Doppelte), `-n` (keine
  Print-Umwandlung), `-l` (in JSON: Beschreibung, Wert, Rohwert), `-d` (Datumsformat), `-charset filename=…`,
  `-fast`, `-api OPT=…`, `-@ ARGFILE`, `-stay_open`, `-execute`, `-common_args`.
- **Gefährlich:** `-config`, `-if`, `-p`, `-api filter`, `-userParam` führen Perl-Code aus bzw. öffnen den Weg
  dorthin. Eine **`.ExifTool_config`** im Home-Ordner oder neben dem Programm wird **beim Start automatisch
  geladen** und ist Perl-Code; abschalten lässt sich das nur mit `-config ""` als **erstem** Argument der
  Kommandozeile (nicht in einer Argumentdatei). Schreibend bzw. zerstörend sind `-TAG=…`, `-TAG<…`,
  `-FileName<…`/`-Directory<…` (benennt um/verschiebt), `-tagsFromFile`, `-o`, `-w`/`-W`, `-overwrite_original`,
  `-delete_original`, `-restore_original`, `-geotag`, `-json=`/`-csv=`.
- Dateinamen, die mit `-` beginnen, liest ExifTool als Option.
- ExifTool parst fremde Dateien: 2021 gab es darüber Code-Ausführung (CVE-2021-22204, DjVu, behoben in 12.24).

Beobachtungen, die das Design tragen müssen:

1. **Nicht bündeln.** ExifTool ist ein Programm des Nutzers: suchen, Version prüfen. **Fehlt es, bietet die App
   unter macOS die Installation über Homebrew an – wie bei Mole (082)** (Marc, 22.12.2026): nur nach Klick, nur
   `brew install exiftool`, `brew` nur von seinen zwei festen Orten. Sonst eine Installationshilfe als Text.
2. **Nur lesend – als Positivliste.** Die Argumente sind eine feste Liste aus Rust; das Frontend schickt nur
   Pfade. Es gibt keine Stelle, an der Nutzertext zu einem Argument wird.
3. **Ein Tag-Name als Argument kann eine Option sein.** `-Artist` liest einen Tag, `-if`, `-p`, `-o`, `-w`, `-k`,
   `-config`, `-delete_original` sind Optionen mit gleicher Schreibweise. Ein Platzhalter `[=delete_original]`
   darf ExifTool deshalb **nie** als `-delete_original` erreichen (E-c).
4. **Metadaten sind fremder Inhalt.** Werte enthalten `/`, `\`, `..`, Zeilenumbrüche, Steuerzeichen,
   Richtungswechsel-Zeichen, Megabytes an Text oder Binärdaten. Bevor ein Wert Teil eines Dateinamens wird, wird er
   gesäubert; die Prüfung der fertigen Namen in Rust (`plan_rename`, `paths::validate_name`) bleibt wie sie ist.
5. **Die Regel-Engine bleibt rein** (007): `rename-engine.ts` rechnet ohne Backend. Metadaten kommen vorher als
   Daten herein (Pfad → Tag → Wert); Rust führt beim Umbenennen weiter nur fertige Paare aus.
6. **Metadaten sind privat** (GPS, Autor, Seriennummer): nie loggen, nicht in Job-Berichte, nicht über MCP.
7. Die App liest EXIF heute nur für die Bildausrichtung selbst (`images/raw.rs`). Das bleibt – Miniaturen dürfen
   nicht von einem fremden Programm abhängen.

## Ziel

```
Multi-Rename                                                          ExifTool 13.70 ✓
 Muster:   [[=DateTimeOriginal]_[C].[E]                            ]   [Platzhalter ▾]
 Fehlt ein Wert:  (•) Datei auslassen   ( ) Dateidatum nehmen   ( ) Text: [unbekannt]
 Zähler nach:     [Aufnahmedatum ▾]
 ┌──────────────────────┬──────────────────────────────┬──────────────────────────────┐
 │ Alter Name           │ Neuer Name                   │ Hinweis                      │
 │ IMG_4711.JPG         │ 2026-08-14_170322_0001.JPG   │                              │
 │ IMG_4712.JPG         │ 2026-08-14_170409_0002.JPG   │                              │
 │ scan.png             │ scan.png                     │ kein Wert: DateTimeOriginal  │
 └──────────────────────┴──────────────────────────────┴──────────────────────────────┘
 Metadaten: 212 von 340 gelesen …                                  [Esc Abbrechen]  [↩ Umbenennen]
```

```
Eigenschaften / F3 · Ansicht „Metadaten“                       Filter: [date          ]
 Gruppe      Tag                 Wert
 ExifIFD     DateTimeOriginal    2026:08:14 17:03:22
 ExifIFD     CreateDate          2026:08:14 17:03:22
 IFD0        Model               X-T5
 GPS         GPSLatitude         48 deg 8' 14.23" N
 …                                        [Wert kopieren]  [Als Platzhalter kopieren: [=Model]]
```

## Abgrenzung zum Bestand

- `[D]`/`[T]` (Dateidatum/-zeit) und alle Tokens aus 007 bleiben unverändert; alte Vorlagen laden wie bisher.
- `jobs/rename.rs`, Undo, Ketten/Zyklen: unverändert – es kommen nur andere Namen an.
- Kein eigener Metadaten-Parser in Rust, kein neues Crate für EXIF/ID3/PDF. Ohne ExifTool gibt es die neuen
  Funktionen nicht; alles andere arbeitet wie vorher (kein Fehler, kein Hinweis außerhalb der neuen Stellen).
- Nur echte lokale Dateien. Serverpfade (`remote::is_remote`), Einträge in Archiven und Ergebnis-Zeilen ohne
  Datei werden abgelehnt bzw. als „nicht verfügbar“ gezeigt (F3 auf einen Archiv-Eintrag: im Design entscheiden,
  ob die Kopie im App-Cache gelesen wird).

## Entscheidungsfragen (Phase 1, Design `083-metadaten-exiftool.design.md`: Optionen, Empfehlung, Begründung)

- **E-a Woher kommt ExifTool?** Entschieden (Marc, 22.12.2026): suchen und, wenn es fehlt, unter macOS auf Klick
  über Homebrew installieren – den Brew-Teil von 082 (`jobs/mole.rs`, `mole::locate::find_brew`, „nie zwei
  zugleich“) dafür wiederverwenden statt kopieren; nichts mitliefern, nichts aktualisieren. Suche: Einstellung `metadata.exiftoolPath` (leer = Login-`PATH`
  + bekannte Orte, in `settings::LOCAL_ONLY_KEYS`), `-ver` mit Zeitlimit, **Mindestversion** festlegen (nicht
  unter 12.38 – s. Design E-a). Die Suche aus `url_download/tools.rs` (`find_in`, `path_dirs`, `run_version`) wiederverwenden –
  prüfen, ob sie dafür in ein gemeinsames Modul wandert. Unter Windows nie `exiftool(-k).exe` starten.
- **E-b Schreibweise der Platzhalter.** Vorschlag `[=Tag]` und `[=Gruppe:Tag]` (Groß-/Kleinschreibung egal wie
  bei ExifTool). Zu klären: Ausschnitt wie bei `[N2-5]`; **Datumsformat** (Default wie `[D]`/`[T]`, eigenes Format
  je Platzhalter?); bequeme Sammel-Platzhalter, z. B. „Aufnahmedatum“ = `DateTimeOriginal` → `CreateDate` →
  nichts. Unbekannte Tokens bleiben wie heute Text mit Hinweis.
- **E-c Welche Tags werden gelesen?** A: immer alle Tags mit fester Argumentliste, Auswahl in Rust –
  **Empfehlung** (kein Nutzertext im Argument-Array, s. Beobachtung 3). B: nur die verwendeten Tags als
  Argumente – nur, wenn die Messung A ausschließt, und dann nie als `-<Name>` aus Nutzertext, sondern gegen die
  Tag-Liste des installierten ExifTool geprüft und in einer Form, die keine Option sein kann. Messen: 500 Fotos,
  500 MP3, lokale SSD und `FNF_TEST_SLOW`.
- **E-d Ein Prozess je Anfrage oder `-stay_open`?** Empfehlung: ein Aufruf je Stapel mit Argumentdatei; den
  dauerhaften Prozess nur, wenn F3/Schnellvorschau messbar träge sind (dann: Lebensdauer, Abbruch, „kein Prozess
  bleibt übrig“ wie beim Terminal 080).
- **E-e Wie kommen viele Werte ins Frontend?** Empfehlung: Job-Art **`metadata`** (nur lesend, Fortschritt,
  Abbruch, Zeilen gebündelt als Ereignis `metadataRows` wie `searchHits`/`compareRows`) für Listen; für **eine**
  Datei (F3, Eigenschaften) ein dünner async Command mit Zeitlimit. Nicht in `mcp::jobs::READ_KINDS`.
- **E-f Print-Umwandlung oder Rohwert?** Empfehlung: Anzeige = umgewandelt (englisch, feste Sprache, damit
  Vorlagen übertragbar bleiben), Vergleichen/Sortieren/Datumsrechnung = Rohwert; beide in einem Aufruf holen.
  Zeitzonen: EXIF-Zeiten sind Ortszeit ohne Zone, QuickTime-Zeiten UTC – Regel festlegen und testen.
- **E-g Fehlender Wert im Multi-Rename.** Empfehlung: Datei auslassen (Zeile „unverändert“ mit Grund); wählbar
  „Dateidatum nehmen“ (nur für Datums-Platzhalter) oder fester Text. Nie stillschweigend ein leerer Namensteil.
- **E-h Reihenfolge des Zählers.** `[C]` zählt heute in Listenreihenfolge. Für Fotos: Auswahl „Zähler nach“
  Liste / Aufnahmedatum / Tag? Empfehlung im Design begründen.
- **E-i Säubern der Werte für Dateinamen.** Festlegen: Ersatz für `/ \ : * ? " < > |` und Steuerzeichen,
  Richtungswechsel-Zeichen entfernen, NFC, Leerraum zusammenziehen, Länge je Wert begrenzen, führende Punkte und
  abschließende Punkte/Leerzeichen. Eine Funktion, ein Fallkatalog.
- **E-j Vergleichsregeln für „Select if…“ und Suche.** Operatoren (vorhanden/fehlt, gleich, enthält, Regex,
  Zahl </>, Datum vor/nach/zwischen) laufen im Frontend (046, Gruppieren) **und** in Rust (Suche): gemeinsamer
  Fallkatalog `.cases.json` wie bei 043, oder alles in Rust? Empfehlung mit Begründung.
- **E-k Cache.** Werte je Datei im Speicher behalten (Schlüssel Pfad + Größe + Änderungszeit, begrenzt, nie auf
  Platte)? Für Vorschau beim Tippen im Multi-Rename nötig – Umfang und Grenzen festlegen.

## Aufgaben

### Stufe 1 – Lesen, Multi-Rename, Eigenschaften/F3

1. **Bestand prüfen:** `url_download/tools.rs`, `jobs/download.rs::child_env`, `shell/env.rs` (Login-`PATH`),
   `platform/process.rs`, `jobs/search.rs` (Bündeln), `features/multirename/` (`rename-engine.ts`: `parsePattern`,
   Tokens, `multirename.store.ts`, `preview-table.ts`, Vorlagen), `features/preview/` (`preview-providers.ts`,
   `views/info-view.ts`, `properties-dialog.ts`, `quick-view.store.ts`, `viewer-keys.ts`), `shared/preview-grid/`.
   Tabelle „Baustein → passt / fehlt“. ExifTool-Fakten oben gegen `exiftool_pod.html` prüfen; echte Ausgaben für
   JPEG, RAW, HEIC, MP4/MOV, MP3, FLAC, PDF, DOCX aufzeichnen (Fixtures).
2. **Reines Modul `metadata/` (Rust, ohne Tauri):**
   - `locate.rs`: Programm finden, Version lesen und vergleichen, Zustand `ok / fehlt / zu alt / startet nicht`.
   - `args.rs`: die **eine** feste Argumentliste – `-config ""` zuerst, dann Lese-Optionen, dann `-@ <Datei>`;
     Pfade stehen nur in der Argumentdatei (UTF-8, absolut, über `paths` geprüft, ein Pfad je Zeile, kein Pfad mit
     Zeilenumbruch). Tabellentest: kein Argument enthält `=`, `<`, Nutzertext oder einen Tag-Namen (E-c A).
   - Umgebung des Kindprozesses: `EXIFTOOL_HOME`, `PERL5LIB`, `PERL5OPT`, `PERLLIB`, `PERL5DB` entfernt, `PATH`
     nur absolute Ordner, neutraler Arbeitsordner, Standard-Eingabe geschlossen, eigene Prozessgruppe.
   - `parse.rs`: JSON → `MetaRecord { path, tags: [{ group, name, text, raw }] }`. Feindlich und begrenzt: Größe
     der Ausgabe, Anzahl Tags je Datei, Länge je Wert, Tiefe; Binärwerte nur als „(binär, n Bytes)“; was nicht
     sicher erkannt wird, fällt weg statt zu raten. Ausgabe von ExifTool nie loggen.
   - `clean.rs`: Säubern nach E-i (Katalog), Datumswerte parsen nach E-f.
   - Stapel: Dateien in Portionen, Zeitlimit je Portion, Abbruch beendet die Prozessgruppe; eine Datei, die
     ExifTool nicht lesen kann, ist eine Zeile mit Grund, kein Abbruch des Ganzen.
3. **Job `metadata`** (`jobs/metadata.rs`, `JobSpec::Metadata { paths }`) nach E-e; Pfade über
   `paths::validate_job_path`, Serverpfade abgelehnt. Command `metadata_status()` und `read_metadata(path)` für
   eine Datei (async, `spawn_blocking`, Zeitlimit; `commands::command_rules` bleibt grün). DTOs Rust ↔ TS, neue
   `FsError`-Codes (`metadata_tool_missing`, `metadata_tool_outdated`, `metadata_unreadable`, `metadata_timeout` …)
   auf beiden Seiten + `describeFsError()`.
4. **Frontend-Kern** `core/metadata/` (`MetadataApi`, DTOs, `FakeMetadataApi` in `src/testing/`) und ein reines
   `meta-tokens.ts`: Platzhalter erkennen, Wert auflösen (Gruppe, Sammel-Platzhalter, Ausschnitt, Datum), Katalog
   `.cases.json`. `MetadataStore` (Root): Zustand des Programms, Cache nach E-k, veraltete Antworten verwerfen.
5. **Multi-Rename:** Token `[=…]` in `parsePattern`; enthält das Muster einen solchen Token, lädt der Store die
   Metadaten der Auswahl (entprellt, mit Fortschrittszeile, abbrechbar beim Schließen), die Engine bekommt sie als
   Parameter. Fehlender Wert nach E-g, Zähler nach E-h, Spalte „Hinweis“. Menü **„Platzhalter“**: gängige Tags je
   Dateiart plus die Tags, die die erste Datei wirklich hat. Eingebaute Vorlagen: „Fotos: Aufnahmedatum + Zähler“,
   „Musik: Künstler - Titel“, „Musik: Nr - Titel“, „PDF: Titel“. Fehlt ExifTool: Muster mit `[=…]` zeigt den Grund
   und die Installationshilfe, der Knopf ist gesperrt; Muster ohne `[=…]` merken nichts davon.
6. **Eigenschaften / F3 / Schnellvorschau:** Ansicht „Metadaten“ als Provider (`views/metadata-view.ts`) und als
   Abschnitt im Eigenschaften-Dialog: Tabelle Gruppe · Tag · Wert über `PreviewGrid`, Filterfeld, sortierbar,
   „Wert kopieren“, „Als Platzhalter kopieren“. Werte nur als Text (`textContent`), lange Werte gekürzt mit
   Tooltip (`Tips`). Gelesen wird erst, wenn die Ansicht sichtbar ist – nie bei jeder Cursorbewegung nebenbei.
7. **Einstellungen (015):** `metadata.exiftoolPath`; Texte in **allen** Katalogsprachen (`catalogs.spec.ts`).

### Stufe 2 – Gruppieren, „Select if…“, Suche (erst nach grüner Stufe 1, eigener Commit je Teil)

8. **Gruppieren (008):** neue Art „nach Metadaten“ – Ordnername aus einem Muster mit denselben Platzhaltern
   (`[=Artist]`, Jahr/Monat des Aufnahmedatums); fehlender Wert → Gruppe „ohne“ bzw. auslassen (Design). Job
   `group` unverändert.
9. **„Select if…“ (046):** neue Bedingung `metadata` (Tag, Operator, Wert) nach E-j; Werte der Einträge des Panels
   über den Job `metadata`, Live-Auswertung erst nach dem Laden, Schnellvorlagen („Fotos ohne Aufnahmedatum“,
   „mit GPS“, „Kamera = …“).
10. **Suche (009):** `SearchCriteria.metadata` (Liste von Bedingungen), ausgewertet im Job `search` **nach** den
    billigen Filtern (Name, Größe, Datum), in Portionen; Grenze für die Zahl geprüfter Dateien mit Hinweis im
    Ergebnis; Suchvorlagen (022) nehmen die Bedingungen auf. Fehlt ExifTool, ist der Abschnitt im Dialog gesperrt
    mit Grund.
11. **Doku:** `docs/architecture.md` (Entscheidungen; eigener Absatz „ExifTool ist keine Shell-Ausnahme und liest
    nur“), `CLAUDE.md` §3/§4, `docs/licenses.md` (wird nicht mitgeliefert), README-Feature mit Screenshot (044,
    Szene mit Mock-Backend), `docs/roadmap.md`, `docs/feature-parity.md`, Index `prompts/README.md`.

## Akzeptanzkriterien

- Muster `[=DateTimeOriginal]_[C].[E]` auf einen Ordner mit Fotos: Vorschau zeigt die neuen Namen, Zähler in der
  gewählten Reihenfolge; eine Datei ohne den Tag bleibt unverändert mit Grund; Umbenennen und **Rückgängig**
  arbeiten wie bisher.
- `[=Artist] - [=Title].[E]` auf MP3s, deren Titel `AC/DC`, `..`, einen Zeilenumbruch, ein Emoji und 400 Zeichen
  enthalten → gültige Namen im selben Ordner, nichts außerhalb, kein Name nur aus Punkten.
- Platzhalter `[=delete_original]`, `[=if]`, `[=config]`, `[=FileName<x]`: ExifTool bekommt dafür **kein**
  Argument; die Vorschau zeigt „kein Wert“ bzw. „unbekannt“. Eine Datei namens `-overwrite_original.jpg` wird
  gelesen und nicht als Option verstanden.
- Eine `.ExifTool_config` im Home-Ordner, die beim Laden eine Datei anlegt, wird nicht ausgeführt (Test mit echtem
  ExifTool, `--ignored`).
- F3/Eigenschaften zeigen die Metadaten-Tabelle für JPEG, MP3 und PDF; Filter per Tastatur; Datei ohne Metadaten →
  leerer Zustand; nicht lesbare Datei → Grund statt Tabelle.
- ExifTool fehlt oder ist zu alt → Installationshilfe an den neuen Stellen, alles andere unverändert.
- 2 000 Dateien: Fenster bleibt bedienbar, Fortschritt sichtbar, Abbruch beendet den Prozess; kein Prozess bleibt
  übrig (auch beim App-Ende).
- Stufe 2: Gruppieren nach `[=Artist]`, „Select if… Fotos ohne Aufnahmedatum“ und Suche „Model enthält X-T5“
  liefern dieselben Dateien wie die Tabelle in F3 erwarten lässt.
- Bedienung komplett per Tastatur, light und dark, alle Katalogsprachen.

## Tests

- **Rust:** Argumentliste (Tabelle), Umgebung des Kindprozesses, Parser gegen aufgezeichnete Fixtures (auch
  kaputtes/abgeschnittenes JSON, überlange Werte, Nicht-UTF-8, Binärwerte), Säubern (Katalog), Datum/Zeitzone,
  Programmsuche mit künstlichem `PATH`, Versionen. Job-Tests mit einem **Fake-`exiftool`** (gibt Fixtures aus,
  schläft, endet mit Fehler, protokolliert seine Argumente) – wie `tests_download.rs`/`tests_mole.rs`. Dazu
  `cargo test real_exiftool -- --ignored` gegen das installierte Programm mit kleinen Testdateien im Repo.
- **Frontend:** `meta-tokens` und die erweiterten Kataloge (`rename-engine.cases.json`, Select-if, Gruppieren),
  Stores mit `FakeMetadataApi` (Laden nur bei `[=…]`, veraltete Antworten, Abbruch beim Schließen, fehlendes
  Programm), Ansicht „Metadaten“ (kein `innerHTML`), `dialog-roles.spec.ts`, `catalogs.spec.ts`.
- **E2E:** im Container mit dem Fake-Programm (Pfad über die Einstellung); der Lauf mit echtem ExifTool und Marcs
  Fotos/Musik ist Marcs Abnahme auf dem Mac – im Bericht ausdrücklich so nennen.
- **Review durch einen separaten Agenten** (000 Phase 6), Schwerpunkte: Argument-Injektion (Tag-Namen,
  Dateinamen), Laden einer Konfigurationsdatei/Umgebung, Metadaten-Werte in Dateinamen und im UI, Prozess beim
  Abbruch, Metadaten in Logs/Events/Job-Berichten.

## Nicht in diesem Prompt (→ „Offen“ im Design)

- **Metadaten schreiben** (GPS/EXIF entfernen, Aufnahmezeit verschieben, Dateidatum aus Aufnahmedatum setzen,
  Tags bearbeiten) – eigener Prompt mit Job und Bestätigung.
- Metadaten-**Spalten** in der Dateiliste (041) und Sortieren danach.
- ExifTool mitliefern, selbst herunterladen, aktualisieren oder entfernen; Installation unter Windows/Linux.
- Metadaten über MCP (071), für Serverpfade oder direkt aus Archiven.
- Dubletten/ähnliche Bilder (042) und Bilder-Übersicht (074) mit Metadaten verknüpfen.
- ExifTools eigenes Umbenennen (`-FileName<…`) – umbenannt wird nur über den Job `rename`.
