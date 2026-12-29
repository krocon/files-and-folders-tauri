# Design 092: Kürzel-Editor – Lücken schließen, dann Tastatur-Ansicht

> **Status:** freigegeben von Marc am 29.12.2026 (E1–E13 wie empfohlen). Beide Phasen fertig, Abnahme mit echter Tastatur offen.
> **Datum:** 29.12.2026 · **Branch:** `feat/kuerzel-editor` von `main` · **Auftrag:**
> [092-kuerzel-editor.md](092-kuerzel-editor.md)
> **Grundlage:** Design 002 (D2 Notation, D4/D5 Override, D6 Tasten der Table), 014 E6 (natives Menü), 057/076
> (Dialog-Tasten), 089 E9 (Browser-Version). Reines Frontend, kein Rust-Code.

## Kurzfassung

| # | Entscheidung | zum Prompt |
|---|---|---|
| **E1** | Ein einzelnes Zeichen ohne ⌘/⌃/⌥ (auch mit Shift) lässt sich nicht aufnehmen. Einträge, die schon in der Datei stehen, gelten weiter. | wie empfohlen |
| **E2** | Akkorde nur anzeigen und entfernen. `⌃K` allein wird abgelehnt; steht es in der Datei, verliert es **auch in `resolveKeymap`**. | ergänzt |
| **E3** | Browser: `Host.reservedKeys`, Liste in `web-host.ts`. | wie empfohlen |
| **E4** | Vom System geschluckte Tasten: ein Satz im Aufnahme-Text. | wie empfohlen |
| **E5** | Layout wählbar, Vorbelegung **aus getippten Tasten**, erst dann aus der Sprache. | **geändert** (Messung M4) |
| **E6** | Farbe nur als Kante, `--color-usage-1…4`. | wie empfohlen |
| **E7** | Klick auf eine Taste während der Aufnahme = Tastendruck mit der gewählten Ebene. | wie empfohlen |
| **E8** | Navigationsblock immer, Ziffernblock ab 1360 px Fensterbreite. | wie empfohlen, Zahl gemessen |
| **E9** | In diesem Dialog Beschriftung nach Layout, US-Notation im Tooltip. | wie empfohlen |
| **E10** | `keyboard.layout` und `keyboard.showMap` im Schema, beide werden mit exportiert. | entschieden |
| **E11** | **Neu:** ⌘Ö/⌘Ä werden normale, sichtbare Defaults für Zurück/Vor; das native Menü bekommt keine Kürzel mehr, die macOS umdeutet. | **neu** (Messung M3) |
| **E12** | **Neu:** Meldungen über unbekannte oder ungültige Einträge zitieren den Text aus der Datei. | **neu** (Ausnahme zu Kriterium 8) |
| **E13** | **Neu:** Probleme der Keymap sind Daten, kein fertiger Text. | **neu** |

## 1. Messungen (29.12.2026, macOS, deutsche ISO-Tastatur, Systemsprache `en-US`)

Debug-Build der App in eigenem HOME, Frontend aus `dist/`. Eine Hilfsbibliothek außerhalb des Repos hat echte `NSEvent`s
in die Ereignisschleife der App gestellt und mitgeschrieben, wann das native Menü gefragt wird. Das sind keine
Tastendrücke an der Hardware: Was das **System** vorher abfängt (⌘Leertaste, ⌘Tab), ist damit nicht geprüft.

| | Frage | Ergebnis |
|---|---|---|
| **M1** | Schluckt AppKit bei offenem Dialog Menü-Kürzel? | **Nein.** ⌘⇧P, ⌘D, F5, ⌘,, ⌘C und auch ⌘W, ⌘M, ⌘H, ⌘Q kommen zuerst in der Seite an. Beim Aufnehmen (`preventDefault`) wird das Menü gar nicht gefragt. **Keine Sonderlösung nötig**; das Risiko aus 057/076 ist erledigt. |
| **M2** | L1, L2, L3, L6, L8 im echten Fenster | L1, L2, L3, L6 wie im Prompt; bei L8 die Meldung (dass der Akkord gewinnt, ist am Dispatcher gelesen). ⌘W/⌘M/⌘H/⌘Q/Bild↓ löschen die Belegung ohne Hinweis. |
| **M3** | Satzzeichen im nativen Menü | macOS deutet `⌘[`/`⌘]` auf der deutschen Tastatur in **⌘Ö/⌘Ä** um, die App hört auf **⌘Ü/⌘+**. Beide Paare navigieren. Der Dialog hielte ⌘Ö für frei. → E11 |
| **M4** | Sprache als Hinweis auf das Layout | `navigator.language` ist `en-US`, die Tastatur deutsch: Die Sprache läge auf Marcs Mac falsch. → E5 |
| **M5** | Halten von ⌘, ⌘⇧ und Loslassen bei offenem Dialog | kommt an, die Button-Leiste dahinter schaltet mit. `KeyboardDispatcher.held` reicht für Phase 2. |
| **M6** | Leertaste, Enter, Tab, ⌃Tab beim Aufnehmen | werden aufgenommen, der Knopf löst nicht zusätzlich aus. |
| **M7** | `^` und `<` auf der ISO-Tastatur | WKWebView nennt sie `IntlBackslash` und `Backquote`, also umgekehrt zur US-Lage. → 4.1 |
| **M8** | Passt die Tastatur? (Prototyp mit echten Styles und echter Keymap, Chrome) | 1100 × 720, Taste 54 × 44 px: 215 px für die Liste. Abzüglich Tabellenkopf und der eingeklappten Zeile „In dialogs“ (gerechnet, nicht im Prototyp) gut **5 Zeilen**; kein waagerechtes Scrollen. Auf der ⌘-Ebene sind auf Deutsch 10 Namen gekürzt, auf Englisch 7. Nur das helle Schema ist angesehen. |

L4, L5, L7 und L9 sind am Code bestätigt. Die Zahlen des Prompts stimmen: 129/120 Kürzel, 14/8 Ebenen, 22/16 Aktionen
mit mehreren Kürzeln.

## 2. Bestand

| Baustein | Bewertung |
|---|---|
| `core/actions/keymap.ts` `resolveKeymap` | erweitern: Probleme als Daten (E13), Akkord gewinnt (E2), reservierte Tasten des Wirts (E3) |
| `core/actions/shortcut.ts` (`eventKey`, `strokeFromEvent`, `formatShortcut`) | passt; `eventKey` gilt auch für gezeichnete Tasten |
| `ActionService.setOverride` | reicht nicht: eine Aktion je Schreibvorgang. Neu `changeOverrides` |
| `ActionService.extraIndex` | kennt Gewinner und Text; der Dialog braucht zusätzlich Art und Verlierer als Daten |
| `features/actions/shortcut-dialog.ts` | wird neu aufgebaut |
| `Modal.onKeydown` | bleibt; die Aufnahme hört in der **Capture-Phase** und ist damit vorher dran (L6) |
| `Modal` mit `fill` und `compact` | passt für eine Größe in beiden Phasen |
| `KeyboardDispatcher.held` | passt (M5) |
| `Tips` (`[appTips]`, `data-tip`) | passt für Tasten und Chips |
| `features/mrimport/mr-import-logic.ts` | hat eine eigene Kopie der gesperrten Tasten → nutzt künftig `reservedKeys` |
| `features/menus/menu-model.ts` `toNativeSpec` | kleine Änderung für E11 |

## 3. Phase 1

### 3.1 Eine Prüfung (`core/actions/shortcut-check.ts`, rein)

```ts
type ReservedReason = 'system' | 'list' | 'browser';   // Menü von macOS · Navigation der Liste · Browser
type Owner =
  | { kind: 'action'; id: ActionId; left: readonly string[] }        // was der Aktion bleibt
  | { kind: 'extra'; id: string; label: string };                    // Tool oder Startmenü
type ShortcutCheck =
  | { kind: 'free' } | { kind: 'same' }
  | { kind: 'taken'; owner: Owner }
  | { kind: 'reserved'; reason: ReservedReason }
  | { kind: 'chordPrefix'; chords: readonly { shortcut: string; id: ActionId }[] }
  | { kind: 'quickSearch' };

interface CheckContext {
  platform: Platform;
  keymap: ResolvedKeymap;
  extras: ReadonlyMap<string, { id: string; label: string }>;        // nur wirksame Kürzel
  reserved: ReadonlyMap<string, ReservedReason>;                      // reservedKeys(platform, host)
}
function checkShortcut(ctx: CheckContext, id: ActionId | null, shortcut: string): ShortcutCheck;
function reservedKeys(platform: Platform, host: Pick<Host, 'reservedKeys'>): ReadonlyMap<string, ReservedReason>;
```

- **Reihenfolge:** `same` → `reserved` → `chordPrefix` → `quickSearch` → `taken` → `free`. `same` zuerst, damit eine alte
  Belegung aus der Datei (E1) nicht als Fehler erscheint; Reserviertes ist nie wirksam und kann nicht `same` sein.
- `id = null` fragt ohne Aktion. So färbt Phase 2 die Tasten.
- `reservedKeys` ist die einzige Quelle, auch für `resolveKeymap` und den mr-Import.
- **quickSearch:** keine Zusatztaste außer Shift **und** ein Tastenname aus einem Zeichen. Leertaste, Ziffernblock,
  F-Tasten und benannte Tasten haben längere Namen und bleiben erlaubt.

### 3.2 Änderungen (`core/actions/shortcut-edit.ts`, rein)

```ts
type OverridePatch = Readonly<Partial<Record<ActionId, readonly string[] | null>>>;   // null = Eintrag weg
function addShortcut(state, id, shortcut): OverridePatch;      // nimmt es zugleich der anderen Aktion weg
function removeShortcut(state, id, shortcut): OverridePatch;
function resetShortcuts(state, id): { patch: OverridePatch; taken: readonly { shortcut: string; owner: Owner }[] };
// ActionService
changeOverrides(patch: OverridePatch): Promise<void>;          // ein Schreibvorgang, Speichern nacheinander
```

- Ausgangspunkt ist immer die **wirksame** Liste, also das, was der Dialog zeigt. Dadurch gewinnt die gerade aufgenommene
  Aktion unabhängig von der Reihenfolge der Datei (L5): Die andere Aktion hat das Kürzel danach nicht mehr.
- Entspricht eine Liste wieder dem Default, verschwindet der Eintrag und mit ihm „changed“.
- **Folge von „Use here“:** Kopieren gilt danach als geändert. „Reset“ bei „Reload“ gibt F5 frei, legt es aber nicht
  zurück auf Kopieren; das macht „Reset“ bei Kopieren. Nichts ändert sich an einer Zeile, die man nicht angefasst hat.
- Höchstens 8 Kürzel je Aktion, danach ist „+ Add“ gesperrt (mit Grund im Tooltip). Ein Spec vergleicht die Zahl mit
  `MAX_SHORTCUTS` in `keymap.rs`.
- Ein Tool oder Startmenü-Eintrag verliert sein Kürzel, weil Aktionen Vorrang haben. Seine Datei bleibt unverändert.

### 3.3 Keymap (`keymap.ts`)

```ts
type KeymapProblem =
  | { kind: 'invalid' | 'unknown'; source: 'default' | 'file'; raw: string; id?: ActionId }
  | { kind: 'reserved'; source: 'default' | 'file'; shortcut: string; id: ActionId; reason: ReservedReason }
  | { kind: 'conflict'; shortcut: string; owner: ActionId; id: ActionId }
  | { kind: 'chord'; shortcut: string; chord: string; owner: ActionId; id: ActionId };
function describeProblem(p: KeymapProblem, platform: Platform): string;   // Namen, Anzeige-Notation
```

- **E13:** Heute liest `keymap` beim Rechnen Texte; ein Sprachwechsel rechnet die ganze Keymap neu, und Meldungen bleiben
  in der alten Sprache stehen. Als Daten kann außerdem jede Zeile ihr eigenes Problem zeigen.
- **E2:** Steht `⌃K` allein in der Datei und gibt es `⌃K F6`, verliert `⌃K` die Belegung in `bindings` und `lookup`. Das
  entspricht dem Dispatcher, der nach `⌃K` auf die zweite Taste wartet. Wer den Akkord entfernt, bekommt `⌃K` frei.
  `extraIndex` prüft dasselbe für Tools.
- **E12:** Ein unbekannter Eintrag hat keinen Namen und ein ungültiges Kürzel keine Anzeigeform. Beide erscheinen in
  Anführungszeichen so, wie sie in der Datei stehen – sonst fände man sie dort nicht. Alle übrigen Meldungen enthalten
  weder Id noch `Mod+`.

### 3.4 Browser (E3)

`Host.reservedKeys: readonly string[]`, am Desktop leer. In `web-host.ts`, nach den Kürzeln, die Chromium einer Seite nie
gibt: `Mod+T/W/N`, `Mod+Shift+T/W/N`, Tab-Wechsel (`Ctrl+Tab`, `Ctrl+Bild↑/↓`, je mit Shift bei Tab), Beenden, außerhalb
von macOS `Mod+F4`, `Alt+F4`. Die Liste habe ich aus dem Gedächtnis aufgestellt; sie wird bei der Umsetzung am Chromium-Quelltext
geprüft. Verglichen ist schon: Kein heutiges Kürzel der Browser-Version steht darauf.

### 3.5 E11 – das native Menü und ⌘Ö

Heute gibt es unter macOS zwei Wahrheiten: die Keymap (⌘Ü) und was AppKit daraus macht (⌘Ö).

| Option | Folge |
|---|---|
| **a) Keymap ist die einzige Wahrheit** ✅ Empfehlung | `toNativeSpec` gibt Kürzel mit `[`, `]`, `;`, `'` und den übrigen Satzzeichen außer Komma und Punkt nicht mehr als Accelerator weiter. `macos.json` bekommt `Mod+;` und `Mod+'` als zweites Kürzel für Zurück/Vor. ⌘Ö/⌘Ä funktionieren weiter, stehen im Dialog und sind änderbar. **Preis:** Im Menü steht neben „Zurück“ und „Vor“ kein Kürzel mehr; auf US-Tastaturen navigieren zusätzlich ⌘; und ⌘'. |
| b) nichts ändern | kein Aufwand, aber der Dialog meldet ⌘Ö als frei, obwohl es navigiert |
| c) nur aus dem Menü nehmen, ohne neue Defaults | sauber, aber ⌘Ö/⌘Ä hören auf zu funktionieren |

### 3.6 Bedienung

```
┌ Keyboard shortcuts ─────────────────────────────────────────────────────────────┐
│ [ Search…                                                                     ] │
│ Action                     Shortcuts                                            │
│ Go to path…                [⌘L ×] [⌃⌥D ×]             [ + Add ]  [ Reset ]      │
│ Reload            changed  [⌘R ×]                     [ Cancel ] [ Reset ]      │
│    Press the new shortcut… (Esc cancels). Keys the system keeps never arrive.   │
│    ⌘W belongs to the macOS menu.                                                │
│ Find…                      [⌥F7 ×] [⌘F ×]             [ + Add ]  [ Reset ]      │
│    F5 belongs to “Copy…”. Copy… keeps ⌃⌘C.          [ Cancel ]  [ Use here ]    │
│ ── Tools and Start menu ──────────────────────────────────────────────────────  │
│ VS Code (tool)             [⌃⇧V]                      [ Change in Tools… ]      │
│ ▸ In dialogs                                                                    │
│                                                                      [ Close ]  │
└─────────────────────────────────────────────────────────────────────────────────┘
```

Es ist immer nur **eine** Zeile in Aufnahme oder Rückfrage (die Skizze zeigt beides). Größe `fill`, `compact`, 66rem –
schon in Phase 1, damit sich das Fenster mit Phase 2 nicht ändert.

| Zustand | Ereignis | Wirkung |
|---|---|---|
| Ruhe | „+ Add“ | Aufnahme, Fokus bleibt auf dem Knopf (heißt jetzt „Cancel“) |
| Aufnahme | Zusatztaste allein, Tastenwiederholung, IME | nichts (Enter auf „+ Add“ gehalten nimmt sonst Enter auf) |
| | `free` | schreiben, Ruhe |
| | `same`, `reserved`, `chordPrefix`, `quickSearch` | Grund in der Zeile, Aufnahme läuft weiter, nichts geschrieben |
| | `taken` | Rückfrage, Fokus auf „Use here“ |
| | Esc, „Cancel“, Klick in eine andere Zeile oder die Suche | Ruhe, Fokus auf „+ Add“ (beim Klick bleibt er dort) |
| Rückfrage | „Use here“ | ein Schreibvorgang für beide, Ruhe |
| | „Cancel“, Esc | Ruhe, nichts geschrieben |
| Ruhe | × an einem Kürzel | weg; Fokus auf das nächste ×, sonst auf „+ Add“ |
| | „Reset“ | Default zurück; hat ihn jemand anderes: **eine** Rückfrage für alle betroffenen Kürzel |

- Esc ohne Aufnahme und ohne Rückfrage schließt den Dialog wie bisher.
- Die Knöpfe der Zeilen tragen `data-no-dialog-key`. „Close“ bleibt, weil jede Änderung sofort gilt.
- **ARIA:** eine ständige Live-Region (`assertive`) für Aufnahme, Ablehnung und Rückfrage; Rückfrage als `role="group"`
  mit Beschriftung; × heißt „Remove ⌃⌥D from Go to path…“.
- Schlägt das Speichern fehl, steht das auch im Dialog, nicht nur in der Hinweiszeile dahinter.
- **Texte:** neue Schlüssel (`addShortcut`, `removeOne`, `useHere` …). `record`, `recordFor`, `remove`, `removeFor` und die
  Meldungen mit geänderter Bedeutung entfallen mit `pnpm i18n:drop`.

### 3.7 Abweichungen bei der Umsetzung

- **`reservedKeys` liegt in `keymap.ts`**, nicht in `shortcut-check.ts`: `resolveKeymap` braucht die Liste, und die Prüfung
  importiert schon die Keymap – sonst ein Kreis.
- **`Host.reservedKeys` ist eine Funktion der Plattform** (`(platform) => readonly string[]`), weil Chromium je System
  anderes behält. Am Quelltext geprüft (Dezember 2026: `kReservedCommandIds`, `accelerator_table.cc`,
  `accelerators_cocoa.mm`, `global_keyboard_shortcuts_mac.mm`); dazu kamen gegenüber 3.4 die Tab-Wechsel von macOS
  (`⌥⌘←/→`, `⇧⌘[`/`]`, `⌃Bild↑/↓`).
- **`ResolvedKeymap.chords`**: Der Dispatcher liest die ersten Tasten der Akkorde dort, statt sie selbst zu sammeln.
- **`ActionService.saveError`** und **`extraProblem(id)`** sind neu (Fehler beim Speichern im Dialog, Grund in der Zeile
  eines Tools). `setOverride` ist entfallen, alles geht über `changeOverrides`.
- **„Use here“ und „Cancel“ stehen unter der Frage** in der Spalte der Kürzel, nicht in der Spalte der Knöpfe: Dort hätte
  sich die Spaltenbreite mit jeder Rückfrage geändert. „Use here“ hat die Rolle `primary` (057) und zeigt ↩.
- **„In dialogs“** ist ein `<details>` unter der Liste, zugeklappt.
- Begriff im UI ist „starter menu“ / „Startermenü“ wie im Rest der App, nicht „Start menu“.

**Gemessen im echten Fenster** (macOS, Debug-Build, 23 echte Tastenereignisse): ⌘Ö und ⌘Ü gehen zurück, ⌘Ä vor – jedes
erreicht die Seite, das Menü fragt nicht mehr danach. In der Aufnahme kommen ⌘W ⌘Q ⌘H ⌘M ⇧⌘P Tab, Leertaste und Enter an
und bekommen die richtige Antwort; Esc beendet erst die Aufnahme, dann den Dialog; F5 bei „Reload“ fragt, Enter übernimmt.

### 3.8 Review durch einen frischen Reviewer (29.12.2026)

Alle Befunde zuerst als roter Test, 1 bis 3 vorher und nachher im echten Fenster gemessen, diesmal mit echten
Mausereignissen.

| Befund | Lösung |
|---|---|
| **1. Nach einem Mausklick auf „+ Add“ nahm der Dialog unter macOS nichts auf.** WebKit gibt einem Knopf beim Klick keinen Fokus; die Tasten gingen an die Seite, vorbei am Dialog. Die erste Messung hatte den Fokus selbst gesetzt. | Der Dialog setzt den Fokus und hört auf `document` (Capture) |
| 2. ⌥Leertaste und Ziffernblock `=` landeten als ungültiger Text in der Datei. | `eventKey` nennt nur Tasten, die `parseStroke` wieder liest; Test über Tasten × Codes |
| 3. Esc eine Spur zu lang gehalten schloss doch den Dialog. | Die Wiederholungen einer Taste gehören dem, der sie zuerst genommen hat |
| 4. Mit einer Datei des alten Dialogs (`RELOAD_DIR: ["F5"]`) blieb nach „Use here“ ein Konflikt mit dem Default einer dritten Aktion; deren „Reset“ war gesperrt. | `patchFor` prüft auch Defaults; „changed“ und „Reset“ richten sich nach der wirksamen Liste; der Eigenschaftstest prüft jetzt Konflikte |
| 5. Ein Klick in eine Zeile darunter ging verloren, weil sie beim Drücken nach oben rutschte. | Die Aufnahme endet mit `click`, nicht mit `pointerdown` |
| 6. Akkorde von Tools galten als wirksam, laufen aber nie. | gelten als ungültig, auch im Editor des Startermenüs |
| 7. „Reset“ übersah einen Akkord, der mit einem Default beginnt. | steht mit in der Rückfrage |
| 8. mr-Import und Startermenü-Editor nahmen die erste Taste eines Akkords an. | wird übersprungen bzw. gemeldet |
| Kleinigkeiten | Suche beendet eine offene Frage; „F9 now runs “Reload”.“ wird angesagt; gleiche Meldungen nur einmal; Zeile wird ganz in Sicht gescrollt |

Bewusst so gelassen: Die Datei wird nicht als Ganzes bereinigt. Ein Konflikt zwischen zwei Aktionen, die niemand anfasst,
bleibt stehen und wird im Dialog genannt.

## 4. Phase 2

### 4.1 Layouts (E5, E9)

```ts
// keyboard-layouts/iso.json, ansi.json: Reihen aus { code, width } oder { gap }
// keyboard-layouts/de.json: { "id": "de", "label": "QWERTZ (Deutsch)", "form": "iso", "caps": { "KeyY": "Z", … } }
function keyName(layout, code): string | null;                 // = eventKey({ key: cap, code })
function shortcutLabel(shortcut, platform, layout): string;    // ⌘[ → ⌘Ü
function layoutEvidence(evt: { key; code; … }): LayoutId | null;
```

- `keyName` ruft **dieselbe** Funktion wie ein echter Tastendruck. Es gibt keine zweite Zuordnungstabelle.
- **Vorbelegung („Automatic“):** 1. eine getippte Taste, die nur zu einem Layout passt (`z` auf `KeyY`, `ü` auf
  `BracketLeft`), beobachtet im `KeyboardDispatcher`; gemerkt wird nur die Layout-Id, im Speicher; 2. wo es sie gibt
  `navigator.keyboard.getLayoutMap()`; 3. Sprache und Region. Eine eigene Auswahl geht immer vor.
- **`^` und `<` (M7):** Unter macOS vertauscht WKWebView die beiden Codes. Beide Tasten werden gezeichnet; ihr Name kommt
  aus einer kleinen Ausnahme für diesen Fall. Kein Default nutzt sie. Abnahme an Marcs Tastatur.

### 4.2 Zustand je Taste (`features/actions/keyboard-map-logic.ts`, rein)

```ts
interface MapKey { code: string; cap: string; name: string | null;
  state: 'action' | 'extra' | 'reserved' | 'chordPrefix' | 'free';
  id?: string; label?: string; category?: ActionCategory; changed: boolean;
  others: readonly { shortcut: string; label: string }[] }      // andere Ebenen, für Tooltip und aria-label
function keyboardMap(ctx: CheckContext, layout, layer: HeldModifiers, parts: { numpad: boolean }):
  { rows; count: number; rest: readonly { shortcut: string; label: string }[] };
```

- Der Zustand kommt aus `checkShortcut(ctx, null, …)`. Beim Aufnehmen sperrt die Karte alles außer `free` und `taken`.
- **Rest-Zeile:** jedes wirksame Kürzel, das auf keiner gezeichneten Taste liegt, für **alle** Ebenen. Kriterium 2 ist
  damit eine Eigenschaft der Funktion: Summe der Ebenen + Rest = Aktionen + Extras.
- **Ohne Farbe unterscheidbar:** belegt = Name, frei = leer, reserviert = Schraffur, geändert = Punkt, Tool = Symbol. In
  manchen Schemata (Matrix) sind sich die Kantenfarben ähnlich; die Kategorie steht deshalb auch im Tooltip.

### 4.3 Bedienung

- **Platz:** Tastatur ab 1000 × 700 px Fenster, darunter nur die Liste mit einem Satz statt des Schalters. Ziffernblock ab
  1360 px. Taste 44 px hoch, auch die F-Reihe (im Prototyp mit 38 px waren Namen angeschnitten).
- **Ebene:** gewählt über Schalter (`aria-pressed`), überlagert durch gehaltene Tasten. Nur Shift gehalten und Fokus in
  einem Textfeld: keine Überlagerung. Während der Aufnahme folgt die Karte ebenfalls den gehaltenen Tasten.
- **Hängende Zusatztaste:** `blur` setzt zurück (vorhanden), jeder Tastendruck korrigiert (vorhanden), neu korrigiert auch
  eine Mausbewegung über der Karte anhand ihrer Zusatztasten.
- **Karte:** `role="group"`, ein Tab-Stopp, Pfeile wandern nach Lage, Pos1/Ende in der Reihe. Enter, Leertaste oder Klick
  filtert die Liste (Chip „Key: R ×“); während der Aufnahme belegt ein **Klick** die Taste (E7). Die Tasten selbst gehören
  dann der Aufnahme.
- **Liste → Karte:** Die Zeile mit Fokus hebt ihre Tasten hervor. Liegen sie auf anderen Ebenen, nennt der Text neben den
  Schaltern die Kürzel.
- Wer die Aufnahme per Klick auf die Karte bedient, verlässt sie nicht: Die Karte zählt nicht als „Klick woanders“.

### 4.4 Einstellungen (E10)

`keyboard.layout` (`auto`, `de`, `us`; Default `auto`) und `keyboard.showMap` (Default an) in `settings-schema.json`,
Abschnitt „Keyboard“ des Einstellungsdialogs. Rust liest das Schema ein, Rust-Code ändert sich nicht. Beide werden mit
exportiert: Sie sind harmlos, ein falsches Layout sieht man sofort, und `auto` löst jeder Rechner selbst auf.

### 4.5 Abweichungen bei der Umsetzung

- **⌥ auf dem Mac (gemessen am 29.12.2026, deutsche Belegung):** Mit ⌥ und ⌥⌘ schreibt macOS auf der mit Z beschrifteten
  Taste `Ω`, `eventKey` hat dann nur den Code und nennt sie `Y`; mit ⌃⌥ kommt wieder `z`. `keyName` fragt deshalb nach
  den Zusatztasten, sonst speicherte ein Klick auf „Z“ ein Kürzel, das nie auslöst. Die Beschriftung im Dialog nennt die
  Taste, die man drücken muss (`Alt+Y` = ⌥Z). Der Rest der App zeigt dort weiter ⌥Y; kein Default ist betroffen.
- **`^` und `<` haben jetzt je einen Namen.** Gemessen: `^` kam je nach Zusatztaste als `^`, `°`, `„` oder gar nicht, `<` als
  `<`, `>` oder `≤`. `eventKey` nennt sie `` ` `` und `<`, erkannt am Zeichen, weil WebKit unter macOS die Codes
  vertauscht. Alte Einträge mit `^`, `°`, `„`, `“`, `>` und `|` werden beim Lesen übersetzt. Nur ein altes ⌘< vom Mac
  (gespeichert als ``Mod+` ``) liegt danach auf `^`, auf Tastaturen ohne diese Taste auf keiner.
- **Layout-Beweis nur aus A–Z auf Buchstabentasten.** `ü` auf `BracketLeft` gibt es auch auf Estnisch, `ö` auf
  `Semicolon` auch auf Schwedisch, beide mit QWERTY.
- Das Layout einer weiteren Sprache ist eine Datei plus ein Wert in `settings-schema.json` und `LAYOUTS`.
- **„In dialogs“ steht neben „Close“** statt unter der Liste, Listenzeilen sind 33 px hoch, der Abstand unter dem Titel
  entfällt (`compact`): Erst damit bleiben bei 1100 × 720 fünf Zeilen.
- **E7, Hinweis beim Aufnehmen:** Ein Klick kann eine Taste belegen, die das System schluckt; das Kürzel wirkt aber erst,
  wenn das System sie freigibt. Der Satz sagt das, statt den Klick nur zu empfehlen.
- Die Pfeiltasten überspringen eine Reihe, in der an dieser Stelle nichts steht (zwischen `↑` und `End`).
- Namen auf den Tasten trennt der Browser (`hyphens: auto`), sonst brach „Vollansicht“ mitten im Wort um.
- Die Begründung einer Ablehnung liegt in `shortcut-refusal.ts`; Zeile, Tooltip und `aria-label` sagen denselben Satz.

**Gemessen** (Chrome mit Mock-Backend und echtes Fenster unter macOS mit nativen Ereignissen): 1100 × 720 fünf Zeilen,
1360 × 768 sechs, 640 × 400 nur die Liste, nie seitliches Rollen. Im echten Fenster: ⌘ und ⇧⌘ halten und loslassen,
Mausklick auf F5 filtert, `→` und Enter filtern F6, Klick auf 8 belegt ⌘8, Klick auf W wird abgewiesen und die Aufnahme
läuft weiter. Einmal in 18 Läufen fiel die Ebene beim Halten zurück, ohne `keyup` oder `blur`; vermutlich bewegte sich die
echte Maus über der Karte, die von den simulierten Zusatztasten nichts weiß. Mit echter Tastatur prüfen.

### 4.6 Review durch einen frischen Reviewer (29.12.2026)

Jeder Befund zuerst als roter Test (`keyboard-map.spec.ts` › „review of phase 2“, `keyboard-layout.spec.ts`,
`shortcut-check.cases.json`).

| Befund | Lösung |
|---|---|
| **1. Die neuen Namen für `^` und `<` galten für alle Tastaturen.** `Mod+§` (britischer Mac), `Mod+@` (französischer Mac) und ``Mod+` `` auf der Taste `\|` (norwegischer PC) liefen ohne Meldung ins Leere. | Umbenannt wird nur noch, was die deutsche Taste am Mac schreibt; `„` und `“` werden beim Lesen übersetzt |
| **2. Der Fokus fiel auf die Seite, danach wirkten weder Esc noch ⌘K:** nach einem Mausklick auf eine Ebene oder „Hide keyboard“ (WebKit) und wenn die Taste mit dem Fokus nicht mehr gezeichnet wird. | Nach jedem Klick und jeder Größenänderung holt der Dialog einen verlorenen Fokus zurück |
| **3. Ein Klick auf das gezeichnete Esc belegte Esc,** das man nie drücken kann, und nahm der Liste ihren Ausweg. | `checkShortcut` lehnt Esc allein ab; von Hand in der Datei bleibt es möglich (wie E1) |
| 4. Die Korrektur per Mausbewegung konnte eine Zusatztaste auch setzen. | Sie nimmt nur noch weg |
| 5. Ein Wechsel des Layouts konnte bei aktivem Filter die aufnehmende Zeile verstecken. | Die Zeile bleibt immer in der Liste |
| 6. Beim Aufnehmen sahen eigene und von Hand belegte Tasten frei aus. | Gesperrt wird nach der Prüfung für genau diese Aktion, Tooltip und `aria-label` nennen den Grund |
| 7. Die Zeile eines Tools nannte `⌘[`, die Aktion darüber `⌘Ü`. | eine Schreibweise |
| 8. Mit der Tastatur lässt sich beim Aufnehmen keine gezeichnete Taste wählen. | bleibt so (siehe 7), 4.3 berichtigt |
| 9. Filter plus Suche ohne Treffer zeigte nichts; Namen der Zusatztasten standen nicht im Katalog. | Satz in der Liste; `modifierNames` |

Befund 2 ist auch im echten WebKit-Fenster geprüft: Fokus auf der Seite, Klick auf eine Ebene oder „Hide keyboard“, danach
schließt ein natives Esc den Dialog. Der Klick kam dabei aus einem Skript, nicht von der Maus (Bildschirm gesperrt).

Vom Reviewer geprüft und in Ordnung: 1337 zufällige Änderungen auf drei Plattformen ohne stillen Verlust; 11 648 Vergleiche zwischen Klick
und Tastendruck ohne Unterschied; keine Taste verlässt die Aufnahme, wo auch immer der Fokus steht.

## 5. Tests

| Ebene | Fälle |
|---|---|
| zuerst rot | L1, L2, L3, L5, L6 mit den Werten aus dem Prompt |
| `shortcut-check.cases.json` | jedes Ergebnis × macOS/Windows/Linux, dazu Browser; Vorrang der Ergebnisse |
| `shortcut-edit.spec.ts` | dazu, weg, Reset mit und ohne Rückfrage, zurück auf Default = kein Eintrag; **Eigenschaft:** nach jeder Änderung ist `conflicts` leer und kein anderes Kürzel verschwunden, auch mit einer von Hand kaputt bearbeiteten Datei |
| `keymap.spec.ts` | Akkord gewinnt, Probleme als Daten, jede Meldung ohne Id und ohne `Mod+` (außer E12) |
| `menu-model.spec.ts` | keine umgedeuteten Satzzeichen im nativen Menü (E11) |
| Dialog | Zustandstabelle 3.6 Zeile für Zeile, Fokus, Live-Region, Tastenwiederholung, 8 Kürzel |
| Phase 2 rein | `keyName` je Layout, Kriterium 2 für alle Keymaps × Layouts, jedes Default-Kürzel auf genau einer Taste oder im Rest, `layoutEvidence` |
| Phase 2 Komponente | Schalter, Halten/Loslassen/`blur`, Shift im Suchfeld, Filter, roving tabindex, Aufnahme per Klick |
| Bilder | `shortcuts-dialog`, `shortcuts-keyboard` in hell, dunkel, `classic-norton`, `true-black`; Englisch, Deutsch, Finnisch |

**Abnahme Marc (Hardware):** Aufnahme mit ⌘W, ⌘⇧P, ⌘Ü, ⌘Ö; `^` und `<`; Halten von ⇧⌘ und Wechsel mit ⌘Tab. Windows und
Linux kompiliert und testet nur die CI.

## 6. Ablauf

1. `keymap.ts` (E2, E12, E13), `shortcut-check.ts`, `shortcut-edit.ts`, `changeOverrides`, E3, E11 – Commit
2. Dialog, Texte Englisch/Deutsch, `i18n:drop`, Bilder, Doku zu Phase 1, `pnpm check` – Commit. **Darf nach `main`.**
3. Layouts, `keyboard-map-logic.ts`, Einstellungen – Commit
4. Karte, Filter, Aufnahme per Klick, Bilder, Doku, `pnpm check` – Commit
5. Review durch einen frischen Agenten, Prompt und Design nach `done/`

## 7. Bekannte Grenzen

- **Server-Version mit gemischten Rechnern:** Alle Browser teilen eine `keymap.json`. `⌃⌘C` vom Mac wird unter Windows zu
  `Strg+C`. Das gilt schon heute für jede Änderung; „Use here“ schreibt zusätzlich die andere Aktion. Getrennte Dateien je
  Betriebssystem wären ein eigenes Thema.
- Menüs, Button-Leiste und Palette zeigen weiter `⌘[` statt `⌘Ü` (im Prompt ausgeschlossen).
- **Aufnahme per Klick geht nur mit der Maus:** Solange aufgenommen wird, ist jeder Tastendruck das neue Kürzel, auch Enter
  auf einer gezeichneten Taste.
- Windows mit NumLock: Das System nimmt Shift bei den Ziffern des Nummernblocks weg, ein angeklicktes `Shift+Num4` löst
  dort vermutlich nicht aus (nicht gemessen).
- VoiceOver benutzt ⌃⌥: Beim Erkunden kann die Karte auf diese Ebene wechseln (nicht gemessen).

## Fortschritt

- [x] Phase 0: Bestand, Messungen M1–M8, Entwurf
- [x] 🛑 Freigabe durch Marc (29.12.2026, E1–E13 wie empfohlen)
- [x] Phase 1 (29.12.2026), mit Review; Abnahme mit der Tastatur von Marc offen
- [x] Phase 2 (29.12.2026); Abnahme mit der Tastatur von Marc offen
- [x] Review (4.6), Doku, Abschluss (29.12.2026)
