# 091 – 41 Sprachen: Entwurf und Plan

Auftrag (Marc, 28.12.2026): die Oberfläche in den 41 Sprachen der Vorlage
`greetings/apps/web/src/app/i18n/languages.ts` (Namen, Reihenfolge, Aliase). Freigegeben: Umbau **und** alle
Übersetzungen in einem Zug; später fehlende Texte erscheinen auf Englisch.

## Ziele

- „Sprache“ in den Einstellungen: System, danach die 41 Sprachen mit Eigennamen in der Reihenfolge der Vorlage.
- „System“ erkennt sie auch (`de-AT` → de, `no`/`nn` → nb, `sr-Latn-RS` → sr-Latn, `sr-ME` → cnr, `sh` → sr-Latn …).
- Alle Texte sind übersetzt; Pluralformen, Datum und Zahlen folgen der Sprache.
- Das Startpaket enthält nur Englisch.

**Nicht dabei:** README/Doku/Webseite in weiteren Sprachen; die eigenen Texte der Component `editlicious-editor` (kennt
sechs Sprachen, sonst Englisch); Prüfung durch Muttersprachler.

## Entscheidungen

- **E1 Eine Tabelle** `core/i18n/languages.ts`: Kennung → Eigenname, `locale` (BCP 47), `load()`. `Language` ist ihr
  Schlüsseltyp. `settings-schema.json` und `theme_studio/messages.rs` führen dieselben Kennungen, Tests vergleichen.
- **E2 Laden bei Bedarf:** Je Sprache ein Paket `src/app/i18n/<sprache>/index.ts` (Katalogname → Texte). `translatable(name,
  en)` kennt nur noch Englisch. `useLanguage(lang)` lädt und schaltet dann um, die letzte Wahl gewinnt; scheitert das
  Laden, bleibt die bisherige Sprache. `setLanguage` schaltet sofort um und verlangt ein geladenes Paket.
- **E3 Pflicht sind Englisch und Deutsch** (`*-texts.ts`, `*-texts.de.ts` beim Feature, `Translation<…>` = jeder Schlüssel).
  Alle anderen liegen unter `src/app/i18n/<sprache>/` und sind `PartialTranslation<…>`; was fehlt, kommt – auch in
  verschachtelten Objekten – aus dem Englischen.
- **E4 Lücken sichtbar:** `pnpm i18n:missing` listet je Sprache fehlende Texte und solche, deren englische Quelle sich seit
  der letzten Übersetzung geändert hat (`src/app/i18n/source.json`; nach dem Übersetzen `pnpm i18n:done`). Ein veralteter
  Text ist in einem Dateimanager schlimmer als ein englischer. `pnpm i18n:prune` entfernt Schlüssel, die es im
  Englischen nicht mehr gibt, `pnpm i18n:drop <katalog.schlüssel>` Übersetzungen, deren Bedeutung nicht mehr stimmt.
- **E5 `Intl`:** Srpski (lateinisch) nutzt `sr-Latn-RS`, Crnogorski `sr-Latn-ME` – mit `sr-RS` wären Monatsnamen
  kyrillisch. Die Region des Systems gilt weiter (`en-DE`), aber nur, wenn die Schrift zur Sprache passt.
- **E6 Pluralformen** über `forms(lang)` (`Intl.PluralRules` der Sprache) statt handgeschriebener Rechnungen je Datei.
- **E7 Srpski aus Српски:** ein Skript schreibt kyrillisch → lateinisch um (`pnpm i18n:sr-latn`, `scripts/i18n-lib.mjs`), damit beide gleich
  bleiben.
- **E8 Spaltenbreiten der Vorschau-Tabellen** richten sich nach den Wörtern (`GridColumn.words`), nicht nach
  Pixeln, die für Englisch passen: „caiff ei ddileu“ oder „διαγράφεται“ sind länger als „goes“.
- **E9 Suche in Palette und Einstellungen** findet Buchstaben mit Akzent auch ohne ihn (`s` findet `š`); wer `š`
  tippt, bekommt nur `š`.
- **E10 Tasten bleiben lateinisch:** die Alt-Buchstaben des Konfliktdialogs vergleicht der Code mit der
  physischen Taste – kyrillische und griechische Texte nennen sie deshalb in Klammern: „Заменить (O)“.

## Verworfen

- Alle Sprachen im Startpaket: 35 × rund 220 KB, das Budget (5 MB) reißt.
- JSON statt TypeScript: rund 600 der 3 500 Einträge sind Funktionen mit Pluralformen und Bedingungen.
- Jede Sprache Pflicht (Compiler verlangt alles): jede Textänderung bräuchte 40 Übersetzungen.
- Dateien weiter neben dem Feature: rund 50 × 39 Dateien in den Feature-Ordnern.

## Worauf Prüfungen achten

1. Eine Sprache lässt sich nicht laden (Server weg, neues Image): die App bleibt bedienbar in der alten Sprache.
2. Schnelles Umschalten: die letzte Wahl gilt, auch wenn das erste Paket später ankommt.
3. Start: kein Aufblitzen englischer Texte, wenn eine andere Sprache eingestellt ist.
4. Platzhalter: jeder Wert, den der englische Text nennt (Name, Anzahl, Pfad), steht auch in der Übersetzung.
5. Löschen/Überschreiben: „endgültig“ und „Papierkorb“ sind in keiner Sprache vertauscht.

## Plan

- [x] 1 `languages.ts`, `matchLanguage`, `localeFor`, `forms` (Tests zuerst)
- [x] 2 `useLanguage`, Pakete, tiefer Rückfall auf Englisch; fr/es/pl/ru umziehen; Einstellungen, Studio, Editor
- [x] 3 Rust: Schema und Studio-Nachrichten
- [x] 4 `src/testing/i18n-compare.ts`: Schlüssel, Signaturen, Platzhalter; `i18n:missing`, `i18n:done`, `i18n:prune`
- [x] 5 Übersetzungen (je Sprache ein Übersetzer, danach ein zweiter Leser für die Texte zum Löschen und Überschreiben)
- [x] 6 Oberfläche in Bildern (Mock-Backend) und Browser-Version am echten Server angesehen, Doku, `pnpm check`

## Offen

- Kein Muttersprachler hat die 35 neuen Sprachen gelesen. Unsicher sind vor allem Fachwörter ohne festen Begriff
  („Release-Reste“, „Begleitdatei“) und in Lëtzebuergesch, Malti, Gaeilge und Cymraeg die Namen von macOS (dort gibt
  es keine Oberfläche in diesen Sprachen, deshalb Englisch).
- `view.dialogKeys` (unterstrichener Buchstabe mit Alt) kennt nur A–Z und findet in griechischen und kyrillischen
  Beschriftungen meist keinen Buchstaben; die Tastenkappen (Enter, Esc …) gelten überall.
- Die Component `editlicious` bringt eigene Texte nur in sechs Sprachen mit; sonst zeigt sie Englisch.
- Webseite und README sind nicht in die neuen Sprachen übersetzt.
