# Prompt 092: Kürzel-Editor – Lücken schließen, dann Tastatur-Ansicht

> **Slug:** `kuerzel-editor` · **Braucht:** 002 (Keymaps, Override), 011/032 (Kürzel von Tools und Startmenü), 014
> (natives Menü), 015/091 (Texte), 057/076 (Dialog-Tasten), 089 (Browser-Version) · **Umfang:** M (Phase 1: S, Phase 2:
> S–M; reines Frontend, kein Rust)
> Lies zuerst `prompts/000-arbeitsweise.md`, dann [`done/002-aktionen-tastatur.design.md`](done/002-aktionen-tastatur.design.md) (D2 Notation, D4/D5 Override, D6 Tasten der
> Table).
> **Ablauf:** erst ein gemeinsames Design-Dokument für beide Phasen 🛑, dann Phase 1, dann Phase 2. Phase 1 ist für sich
> fertig und nutzbar (eigene Commits, grüner `pnpm check`) – sie darf auch allein nach `main`.

## Auftrag (Marc, 29.12.2026)

Vorbild ist die „Keyboard Map“ von Mako: eine gezeichnete Tastatur, gefärbt nach Art der Funktion, umschaltbar nach
Zusatztasten (auch durch Halten von Strg/Alt/Shift), mit QWERTZ/QWERTY-Umschalter. Marcs Frage war, ob so etwas für
unseren Kürzel-Editor sinnvoll ist. Ergebnis der Analyse, von Marc so beauftragt:

- Die Tastatur kommt **zusätzlich** über die Liste, sie ersetzt sie nicht. Die Tastatur beantwortet „Was ist noch frei?“
  und „Was liegt auf ⌘⇧?“, die Liste „Welche Taste hat diese Aktion?“ – und 69 von 170 Aktionen haben unter macOS gar
  kein Kürzel, kämen auf der Tastatur also nicht vor.
- **Phase 1:** die Lücken im heutigen Dialog. **Phase 2:** die Tastatur.

## Ist-Zustand

`features/actions/shortcut-dialog.ts`: Suche, Tabelle aller Aktionen, je Zeile „Record“, „Remove“, „Reset“, darunter „In
dialogs“ und die Konflikte. Der Dialog ist 48rem breit. Auswertung in `core/actions/keymap.ts` (`resolveKeymap`).

**Lücken**, L1–L6 am 29.12.2026 im gebauten Frontend mit Demo-Daten nachgestellt (Chrome, Plattform macOS), L7–L9 am Code
gelesen:

| | Lücke | Beobachtet |
|---|---|---|
| **L1** | „Record“ ersetzt **alle** Kürzel der Aktion. Betroffen: 22 Aktionen unter macOS, 16 unter Windows/Linux haben mehrere. | „Go to path…“ `⌘L ⌃⌥D`, Aufnahme von ⇧⌘9 → nur noch `⇧⌘9` |
| **L2** | Ein **reserviertes** Kürzel (`RESERVED_MACOS`, `TABLE_NAVIGATION_KEYS`) löscht die Belegung ohne Meldung. `resolveKeymap` meldet es in `problems`, der Dialog zeigt nur `conflicts`; der Hinweis kommt erst beim nächsten Start. | „Reload“ `⌘R ⌃⌘R`, Aufnahme von ⌘W → `–`, kein Hinweis |
| **L3** | Ein **vergebenes** Kürzel wird ohne Rückfrage übernommen, die andere Aktion verliert es. | „Reload“ auf F5 → Kopieren ohne F5, nur eine Zeile unten |
| **L4** | Kürzel von **Tools** und **Startmenü** (`ExtraAction`, `setExtras`) fehlen im Dialog, obwohl sie Tasten belegen und gegen jede Aktion verlieren. | Zeilen kommen nur aus `ACTION_IDS` |
| **L5** | Eine **ältere** eigene Änderung gewinnt gegen die gerade aufgenommene (Reihenfolge der Keymap-Datei, nicht der Eingabe). | F9 auf „Reload“, dann F9 auf „Settings…“ → „Settings…“ hat kein Kürzel mehr |
| **L6** | **Esc** beim Aufnehmen schließt den ganzen Dialog, obwohl „Esc cancels“ dasteht: `Modal.onKeydown` liegt innen und ist zuerst dran. | Dialog zu |
| **L7** | Meldungen nennen **Ids** und die Datei-Notation („Shortcut F5 is used by RELOAD_DIR and OPEN_COPY_DLG“). | – |
| **L8** | **Akkorde** (`Ctrl+K F6`, `Ctrl+K Ctrl+M`, nur macOS): Wer `⌃K` allein belegt, bekommt „blocks the chord“ – im `KeyboardDispatcher` gewinnt aber der Akkord, das einzelne Kürzel feuert nie. | Meldung und Verhalten widersprechen sich |
| **L9** | Ein **einzelnes Zeichen ohne Zusatztaste** (z. B. `X`) lässt sich belegen und nimmt damit der Schnellsuche der Liste diesen Buchstaben (`isQuickSearchStartKey`). | keine Warnung |

**Zahlen für die Tastatur** (Default-Keymaps, `resolveKeymap`):

| | macOS | Windows/Linux |
|---|---|---|
| Kürzel · davon Akkorde | 129 · 2 | 120 · 0 |
| Ebenen (Kombinationen der Zusatztasten, „ohne“ mitgezählt) | 14 | 8 |
| größte Ebenen | ⌘ 25, ⌘⇧ 19, ohne 16, ⌥ 15 | Strg 30, Strg+Shift 22, ohne 19, Alt 18 |
| Aktionen mit · ohne Kürzel | 101 · 69 | 103 · 67 |
| Ziffernblock, Einfg, Menütaste | 6 | 7 |

- 61 der 101 belegten Aktionen haben schon auf Englisch mehr als 12 Zeichen (`shortLabel`), dazu kommen 41 Sprachen.
  Selbst bei Mako sind „Inspector“ und „Properties“ auf den Tasten abgeschnitten.
- Der Katalog kennt vier Kategorien, unter macOS mit 43/43/36/7 Kürzeln.
- **Layout:** Buchstaben kommen aus `key` (Layout des Nutzers), Ziffern und Satzzeichen aus `code` (US-Namen). „Zurück“
  heißt deshalb `⌘[` und liegt auf einer deutschen Tastatur auf **⌘Ü**, `⌘]` auf ⌘+. Auf kyrillischen und griechischen
  Tastaturen gilt der Buchstabe der US-Taste.
- Das App-Fenster startet mit 1100 × 720, kleinstes Maß 640 × 400. Makos Seitenleiste passt da nicht daneben.
- `KeyboardDispatcher.held` (gehaltene Zusatztasten) läuft auch bei offenem Dialog weiter.

---

## Phase 1 – Lücken im Dialog

### Ziel

```
┌ Keyboard shortcuts ────────────────────────────────────────────────────────────┐
│ [ Search…                                                                    ] │
│ Action                     Shortcuts                                           │
│ Go to path…                [⌘L ×] [⌃⌥D ×]            [ + Add ]  [ Reset ]      │
│ Reload            changed  [⌘R ×]                    [ + Add ]  [ Reset ]      │
│   ┌───────────────────────────────────────────────────────────────────────┐    │
│   │ F5 belongs to “Copy…”. Copy… keeps ⌃⌘C.     [ Cancel ]  [ Use here ]  │    │
│   └───────────────────────────────────────────────────────────────────────┘    │
│ Settings…                  Press the new shortcut… (Esc cancels)               │
│ ── Tools and Start menu ───────────────────────────────────────────────────    │
│ VS Code (tool)             [⌃⇧V]                     [ Change in Tools… ]      │
└────────────────────────────────────────────────────────────────────────────────┘
```

1. **Ein Kürzel dazu, ein Kürzel weg** (L1): Aufnehmen fügt hinzu, jedes Kürzel hat ein eigenes ×, „Reset“ stellt die
   Defaults der Aktion wieder her. Höchstens 8 je Aktion (`MAX_SHORTCUTS` in `keymap.rs` schneidet sonst still ab).
2. **Eine Prüfung vor dem Speichern** (L2, L3, L5, L8, L9): eine reine Funktion in `core/actions/` bekommt Plattform,
   Keymap, Extras und den Tastendruck und antwortet mit genau einem Ergebnis: `free`, `same` (hat die Aktion schon),
   `taken` (Aktion oder Extra), `reserved` (mit Grund), `chordPrefix`, `quickSearch`. Phase 2 färbt mit derselben
   Funktion die Tasten – es gibt keine zweite Regel.
3. **Reserviert:** nichts wird gespeichert, der Grund steht in der Zeile, die Aufnahme läuft weiter.
4. **Vergeben:** Rückfrage in der Zeile, kein Dialog über dem Dialog. Sie nennt die andere Aktion und was ihr bleibt. „Use
   here“ schreibt **beide** Änderungen in einem Schritt: hier dazu, dort weg. Danach gibt es keinen Konflikt mehr, den die
   Reihenfolge der Datei entscheidet.
5. **„Reset“** prüft genauso: Hat inzwischen eine andere Aktion das Default-Kürzel, fragt der Dialog ebenfalls.
6. **Tools und Startmenü** (L4) als eigene Gruppe, nur lesend, mit Knopf zum jeweiligen Dialog. Verliert ein Tool sein
   Kürzel, steht das dort (`extraProblems`).
7. **Esc** bricht nur die Aufnahme ab, der Dialog bleibt offen und der Fokus auf dem Knopf (L6). Während der Aufnahme
   gehören auch Enter, Tab und `Mod+Buchstabe` der Aufnahme, nicht dem `Modal`.
8. **Meldungen** mit Namen und Anzeige-Notation (L7), auch die beim Start, in den Einstellungen und im mr-Import – sie
   kommen aus derselben Stelle (`ACTION_TEXTS`).

### Entscheidungen im Design

| | Frage | Empfehlung |
|---|---|---|
| **E1** | Einzelnes Zeichen ohne ⌘/⌃/⌥ (L9): verbieten oder warnen? | Verbieten, auch mit Shift. Leertaste, Ziffernblock, F-Tasten und benannte Tasten bleiben erlaubt. Bestehende Einträge der Datei gelten weiter. |
| **E2** | Akkorde aufnehmen? | Nein, nur anzeigen und entfernen. Der erste Anschlag eines Akkords gilt als vergeben, die Meldung in `keymap.ts` wird an das Verhalten des Dispatchers angepasst. |
| **E3** | Browser-Version: Tasten, die der Browser nie hergibt (Strg+T/W/N, Strg+Tab …) | Als `reserved` mit eigenem Grund, Liste neben `WEB_KEYS` in `src/web/web-host.ts`, über `HOST` hereingereicht. |
| **E4** | Tasten, die das System schluckt (⌘Leertaste, Alt+F4) | Sie kommen nie an. Ein Satz im Aufnahme-Text, keine gepflegte Liste. |

### Zuerst messen (Risiko)

Schluckt AppKit bei offenem Dialog Kürzel, die im nativen Menü stehen (z. B. ⌘⇧P)? Der `MenuService` schaltet die Einträge
dann ab, ob ein abgeschalteter Eintrag die Taste trotzdem verbraucht, ist im echten macOS-Fenster zu prüfen – in jsdom und
Chrome sieht man es nicht. Falls ja: Lösung im Design festhalten, bevor Code entsteht (Risiko schon in 057 und 076 notiert).

### Akzeptanzkriterien

1. „Go to path…“ hat nach dem Aufnehmen von ⇧⌘9 drei Kürzel; das × an `⌃⌥D` entfernt nur dieses.
2. ⌘W, ⌘Q, Bild↓ und (E1) `X` werden mit Grund abgelehnt, die Belegung bleibt unverändert, `keymap.json` wird nicht
   geschrieben.
3. F5 auf „Reload“ fragt nach. „Cancel“ ändert nichts. „Use here“ gibt „Reload“ F5, Kopieren behält ⌃⌘C, und
   `resolveKeymap(…).conflicts` ist leer.
4. Dasselbe mit einer schon geänderten Aktion (Fall L5): Die gerade aufgenommene gewinnt, unabhängig von der Reihenfolge.
5. „Reset“ einer Aktion, deren Default inzwischen woanders liegt, fragt nach.
6. Kürzel von Tools und Startmenü stehen im Dialog und lösen beim Aufnehmen die Rückfrage aus.
7. Esc beim Aufnehmen lässt den Dialog offen, ein zweites Esc schließt ihn.
8. Keine Meldung enthält eine Id oder `Mod+`.
9. Alles geht nur mit der Tastatur; Aufnahme, Ablehnung und Rückfrage werden angesagt (Live-Region).

### Tests

- Zuerst rot: je ein Spec für L1, L2, L3, L5, L6 mit den Fällen aus der Tabelle oben.
- Prüf-Funktion als Katalog (`*.cases.json`) für alle Ergebnisse × drei Plattformen, dazu Host „web“.
- `dialogs.spec.ts`: die Erwartungen des vorhandenen Kürzel-Specs ändern sich bewusst (Aufnehmen ersetzt nicht mehr).

---

## Phase 2 – Tastatur

### Ziel

```
┌ Keyboard shortcuts ────────────────────────────────────────────────────────────┐
│ [⌃] [⌥] [⇧] [⌘]▪    ⌘ · 25 shortcuts        Layout [QWERTZ ▾]  [Hide keyboard] │
│ ┌────┐  ┌────┬────┬────┬────┐ ┌────┬────┬────┬────┐ ┌────┬────┬────┬────┐      │
│ │Esc │  │ F1 │ F2 │ F3 │ F4 │ │ F5 │ F6 │ F7 │ F8 │ │ F9 │F10 │F11 │F12 │      │
│ └────┘  └────┴────┴────┴────┘ └────┴────┴────┴────┘ └────┴────┴────┴────┘      │
│ ┌────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬───────┐     │
│ │ ^  │ 1  │ 2  │ 3  │ 4  │ 5  │ 6  │ 7  │ 8  │ 9  │ 0  │ ß  │ ´  │  ⌫    │ …   │
│ ├────┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬──┴─┬─────┤     │
│ │  ⇥   │ Q░ │ W░ │ E  │ R  │ T  │ Z  │ U  │ I  │ O  │ P  │ Ü  │ +  │  ↩  │ …   │
│ └──────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴─────┘     │
│   ░ reserved   ▁ colour of the group   • changed   ⚒ tool or Start menu        │
│ Not on this keyboard: ⌃K F6 · ⌃K ⌃M · Num+ · Num−                              │
├────────────────────────────────────────────────────────────────────────────────┤
│ [ Search…            ]  [ Key: R × ]                                           │
│ Action                     Shortcuts                  (die Liste aus Phase 1)  │
└────────────────────────────────────────────────────────────────────────────────┘
```

1. **Tastatur über der Liste**, ein- und ausklappbar, der Zustand bleibt gemerkt. Passt sie nicht (Fenster zu schmal oder
   zu niedrig), bleibt nur die Liste – nie eine waagerecht scrollende oder unlesbar kleine Tastatur. Ist sie sichtbar,
   ist der Abschnitt „In dialogs“ eingeklappt, sonst fehlt bei 720 px Höhe der Platz für die Liste.
2. **Ebenen:** ein Schalter je Zusatztaste; ihre Kombination ist die Ebene, daneben steht, wie viele Kürzel sie hat. Halten
   der echten Tasten zeigt die Ebene, solange sie gedrückt sind (`KeyboardDispatcher.held`), danach gilt wieder die
   gewählte. Shift beim Tippen im Suchfeld schaltet nicht um.
3. **Eine Taste zeigt** ihre Beschriftung im gewählten Layout und den Namen der Aktion, zwei Zeilen, dann abgeschnitten. Der
   volle Name, die Kategorie und die Belegung auf den anderen Ebenen stehen im Tooltip (`Tips`) und im `aria-label`.
4. **Zustände:** belegt, frei, reserviert, geändert, Tool/Startmenü. Sie sind auch ohne Farbe zu unterscheiden.
5. **Taste → Liste:** Klick oder Enter filtert die Liste auf diese Taste (alle Ebenen), der Filter steht als entfernbarer
   Chip neben der Suche.
6. **Liste → Taste:** Die Aktion mit Fokus leuchtet auf der Tastatur; liegt sie auf einer anderen Ebene, sagt das der Text
   neben den Schaltern.
7. **Beim Aufnehmen** sind freie Tasten hervorgehoben und reservierte gesperrt – aus der Prüf-Funktion von Phase 1.
8. **Rest-Zeile** „Not on this keyboard“: Akkorde, F13–F24 und alles, was die gezeichnete Tastatur nicht hat. Kein Kürzel
   verschwindet still.

### Entscheidungen im Design

| | Frage | Empfehlung |
|---|---|---|
| **E5** | Woher kommt das Layout? `navigator.keyboard.getLayoutMap()` gibt es nur in Chromium (WebView2), nicht in WKWebView und WebKitGTK; Rust könnte es je OS lesen (drei Implementierungen). | Auswahl im Dialog, Layouts als Daten (JSON: Geometrie + Beschriftung je `code`), Vorbelegung nach Sprache und Region. Start mit QWERTY (US) und QWERTZ (DE); jedes weitere Layout ist nur eine Datei. Rust-Erkennung nicht in diesem Prompt. |
| **E6** | Farben: neue Tokens oder vorhandene? | Farbe nur als Kante der Taste, aus `--color-usage-1…4`; Text immer `--color-text` auf `--color-surface`. So entsteht kein neues Kontrastpaar und jedes Farbschema passt. Keine feinere Gruppierung des Katalogs. |
| **E7** | Klick auf eine Taste **während der Aufnahme** | Wirkt wie der Tastendruck mit der gewählten Ebene, über dieselbe Prüfung. Das ist der Weg für Kombinationen, die das System schluckt. |
| **E8** | Ziffernblock und Navigationsblock | Navigationsblock immer, Ziffernblock nur bei genug Breite, sonst in die Rest-Zeile. |
| **E9** | `⌘[` oder `⌘Ü` in der Liste? | In diesem Dialog die Beschriftung des gewählten Layouts, die US-Notation im Tooltip. Datei und Notation (002 D2) bleiben, der Rest der App auch. |
| **E10** | Wo merken: Layout, Tastatur sichtbar? | Einstellung in `settings-schema.json` (gemeinsam mit Rust). Im Design klären, ob das Layout dort mit exportiert werden soll. |

### Bausteine (Vorschlag)

- `core/actions/keyboard-layouts/*.json` + `keyboard-layout.ts` (rein): Geometrie, Beschriftung, Taste ↔ kanonischer Name.
  Buchstaben über die Beschriftung, Ziffern und Satzzeichen über `code` – dieselbe Regel wie `eventKey`.
- `features/actions/keyboard-map-logic.ts` (rein): Ebene + Keymap + Extras → Zustand je Taste, Zähler, Rest-Zeile.
- `features/actions/keyboard-map.ts`: Darstellung; ein Tab-Stopp, Pfeiltasten wandern zwischen den Tasten (roving
  tabindex). Tasten sind keine `.btn`, die Dialog-Tasten aus 076 gelten für sie nicht.

### Akzeptanzkriterien

1. Bei 1100 × 720 sind Tastatur ohne Ziffernblock und mindestens fünf Zeilen der Liste sichtbar, ohne waagerechtes
   Scrollen. Bei 640 × 400 erscheint nur die Liste.
2. Die Summe aller Ebenen und der Rest-Zeile ist die Zahl der Kürzel in der Keymap, plus Tools und Startmenü – auf allen
   drei Plattformen.
3. Im Layout QWERTZ liegt „Zurück“ (macOS) auf Ü und `Y`/`Z` sind vertauscht; im Layout QWERTY auf `[`.
4. Halten von ⇧⌘ zeigt die Ebene ⇧⌘, Loslassen die vorherige, auch nach einem Fokusverlust des Fensters. Ein Großbuchstabe
   im Suchfeld ändert nichts.
5. Klick auf F5 zeigt in der Liste alle Aktionen auf F5 aller Ebenen; der Chip setzt zurück.
6. Beim Aufnehmen ist ⌘W gesperrt und ein Klick auf eine freie Taste belegt sie (E7).
7. Eine Änderung in der Liste erscheint sofort auf der Tastatur.
8. Tastatur ganz ohne Maus bedienbar; Screenreader hört je Taste Name, Aktion und Zustand.
9. Geprüft in hell, dunkel, `classic-norton` und einem kontrastreichen Schema, auf Englisch, Deutsch und einer Sprache mit
   langen Wörtern (Finnisch oder Ungarisch).

### Tests

- Reine Logik mit Katalog: Taste ↔ Name je Layout, Zustände je Ebene, Kriterium 2 für alle Keymaps.
- Jedes Kürzel aller Default-Keymaps liegt in jedem Layout auf genau einer Taste oder in der Rest-Zeile.
- Komponente: Schalter, Halten/Loslassen, Filter, roving tabindex, Aufnahme per Klick.
- Szenen `shortcuts-dialog` (Phase 1) und `shortcuts-keyboard` (Phase 2) in `scripts/screenshots/scenes.json`; Bilder in
  den Schemata aus Kriterium 9 ansehen.

---

## Für beide Phasen

- **Texte:** Englisch und Deutsch. Ändert sich die Bedeutung eines Textes („Record“ ersetzt nicht mehr, „Remove“ gilt je
  Kürzel), neue Schlüssel nehmen oder die alten mit `pnpm i18n:drop` entfernen – sonst steht in 39 Sprachen das Falsche.
- **Dialog-Regeln:** eine Fenstergröße von Anfang an, auch wenn die Tastatur ausgeblendet ist; „Close“ bleibt, weil jede
  Änderung sofort gilt.
- **Browser-Version (089):** derselbe Dialog; Aktionen aus `offActions` fehlen in Liste und Tastatur.
- **Doku:** README und `docs/features.md` (Abschnitt Kürzel), `docs/feature-parity.md` (Zeile „Kürzel-Editor“),
  `docs/architecture.md` (Prüf-Funktion, Layouts), `CLAUDE.md` §1 und §3.

## Review (frischer Agent)

Kann ein Kürzel still verschwinden oder zwei Aktionen gehören? Kommt eine Taste während der Aufnahme an `Modal`, Menü oder
Dispatcher vorbei? Stimmen Liste, Tastatur und `resolveKeymap` nach jeder Änderung überein, auch mit einer von Hand
bearbeiteten `keymap.json`? Bleibt eine gehaltene Zusatztaste hängen?

## Nicht in diesem Prompt

Aktionen per Drag & Drop auf Tasten ziehen. Akkorde aufnehmen. Kürzel von Tools und Startmenü hier ändern. Tasten der
Dialoge, der Ansicht (F3) oder des Terminals auf der Tastatur. Mehrere Profile, Drucken oder Export als Bild.
Beschriftung nach Layout im Rest der App (Menüs, Button-Leiste, Palette). MCP.

## Definition of Done

- [ ] Design-Dokument freigegeben 🛑, Messung zu AppKit eingetragen
- [ ] Phase 1: Akzeptanzkriterien 1–9, L1–L9 erledigt oder im Design begründet, `pnpm check` grün, Commit
- [ ] Phase 2: Akzeptanzkriterien 1–9, Bilder angesehen, `pnpm check` grün, Commit
- [ ] Aufnahme, Halten der Zusatztasten und ⌘Ü im echten macOS-Fenster geprüft (Abnahme Marc); Windows und Linux im
      Bericht genannt
- [ ] Review eingearbeitet, Doku ergänzt, Prompt nach `done/` verschoben und im Index abgehakt
