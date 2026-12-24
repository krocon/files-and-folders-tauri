# Prompt 086: Live-Farbeditor, Teil 3 – Farbeditor: Regler, Text, benutzte Farben, Kontrast

> **Slug:** `theme-studio` (Branch `feat/theme-studio`) · **Braucht:** 084, 085 · **Umfang:** M
> Lies zuerst `prompts/000-arbeitsweise.md`, dann [`084-theme-studio.design.md`](084-theme-studio.design.md)
> (E13, E14, §4 „Studio-Fenster“ und „Gestaltung“) und [`084-theme-studio.plan.md`](084-theme-studio.plan.md)
> (Aufgaben 17–21). Für die Oberfläche den Skill `frontend-design` laden.
> **Freigegeben mit dem Start-Kommando – kein Haltepunkt.**

## Auftrag (Marc, 24.12.2026)

Den angeklickten Farbwert ändern – **mit Texteingabe, Slider, Pipette, Auswahl der bereits genutzten Werte usw.**
Die Änderung ist **während des Änderns** im Hauptfenster zu sehen. **Es muss eine gut aussehende UI sein mit einer
guten Usability.**

## Ist-Zustand

Nach 084/085 lässt sich eine Farbe über ein Textfeld und den Farbwähler des Systems ändern (Übergang). Es fehlen
Regler, der Blick auf die schon benutzten Farben, der Umgang mit Verknüpfungen (`var(--color-…)` – die eingebauten
Schemata bestehen zu einem guten Teil daraus) und der Kontrast, den der alte Dialog zeigt.

## Ziel

```
│ Hintergrund des gewählten Tabs      ● geändert │
│ Aktives Panel · folgt: Listenhintergrund       │   [Quelle bearbeiten] [Lösen]
│ ┌──────────────────────────────┐  ┌────┬────┐ │
│ │                              │  │alt │neu │ │   Fläche Sättigung × Helligkeit
│ │              ○               │  └────┴────┘ │
│ └──────────────────────────────┘               │
│ Farbton   ━━━━━━━━━━●━━━━━━━━━━━━━             │
│ Deckkraft ━━━━━━━━━━━━━━━━━━━━━━●  100 %       │
│ [HEX|RGB|HSL]  [#0000AA      ]                 │
│ Im Schema benutzt  ▣▣▣▣▣▣▣▣▣▣▣▣ …              │
│ Kontrast  Text auf Tab 12,4 : 1 ✓ (min. 4,5)   │
│ [Zurücksetzen] [Im Fenster zeigen]             │
```

1. **Farbrechnung** (`shared/color-math.ts`, rein, Fallkatalog): HSV/HSL, Eingaben in allen üblichen Schreibweisen,
   Ausgabe `#rrggbb` bzw. `rgb(r g b / a)`.
2. **Bedienteile:** Fläche (Regler mit zwei Achsen), Farbton, Deckkraft, Umschalter HEX | RGB | HSL mit Feld bzw.
   drei Reglern und Zahlenfeldern, „alt | neu“.
3. **„Im Schema benutzt“**: die verschiedenen Farben des Entwurfs, häufigste zuerst, mit Tooltip „benutzt von …“.
4. **Verknüpfungen:** „folgt …“, „Quelle bearbeiten“, „Lösen“; Regler löst von selbst mit Hinweis; „n Farben folgen
   dieser“.
5. **Kontrast** der bearbeiteten Farbe gegen ihre Partner (`CONTRAST_PAIRS`), Summe in der Werkzeugzeile, Filter.
6. **Zurücksetzen** (diese Farbe, alles), Filter „Geändert“; ein Ziehen = ein Schritt im Verlauf.
7. **Gestaltung:** ruhig und dicht wie ein Inspektor; Bilder aus dem E2E-Lauf ansehen und nachbessern, mindestens
   zwei Runden.

## Akzeptanzkriterien

1. Fläche, Regler und Textfelder ändern die Farbe; jede Bewegung ist ohne Verzögerung im Hauptfenster zu sehen.
2. Ein Ziehen ist ein Rückgängig-Schritt; Rückgängig und Wiederholen stellen auch gelöste Verknüpfungen wieder her.
3. „alt | neu“ zeigt den Vergleich zum Sitzungsbeginn; ein Klick auf „alt“ stellt den Wert wieder her.
4. „Im Schema benutzt“ bietet die vorhandenen Farben an; ein Klick übernimmt den Wert.
5. Eine verknüpfte Farbe zeigt, wem sie folgt; „Quelle bearbeiten“ springt dorthin, „Lösen“ gibt ihr einen eigenen
   Wert.
6. Der Kontrast gegen die Partnerfarben steht mit Verhältnis, Mindestwert und ✓/✗ als Text daneben; die Summe in der
   Werkzeugzeile filtert die Liste. Speichern bleibt trotz Warnung möglich.
7. Schwarz, Weiß und Grau verlieren Farbton und Sättigung im Editor nicht; halbtransparente Farben behalten ihre
   Deckkraft.
8. Jede Funktion geht per Tastatur (Regler nach APG); ungültige Eingaben werden am Feld gemeldet und ändern nichts.
9. Das Studio sieht in hell und dunkel, deutsch und englisch, bei 340 × 520 und größer gut aus – Bilder angesehen,
   Mängel behoben.

## Tests

`color-math.spec` (Katalog), Bedienteile (Ziehen, Tastatur, `aria-valuetext`), Felder (gültig/ungültig, Modi),
Palette, Verknüpfungen, Kontrast, Store (ein Schritt je Ziehen). E2E: Regler ziehen → Hauptfenster folgt; nur
Tastatur; ungültiger Wert; Verknüpfung lösen und rückgängig; Bilder für die Sichtprüfung. Einzelheiten: Plan,
Aufgaben 17–21.

## Review (frischer Agent, Aufgabe 21)

Tastatur und Screenreader (Rollen, Namen, Live-Regionen) · Randfälle der Farbrechnung · Lesbarkeit und Kontraste der
Studio-Oberfläche in hell und dunkel.

## Nicht in diesem Prompt

Pipette (087). Neue Verknüpfungen anlegen, automatische Kontrast-Korrektur, Schrift/Schatten.

## Definition of Done

- [ ] Akzeptanzkriterien 1–9 erfüllt
- [ ] Specs und `pnpm check` grün, E2E grün
- [ ] Bilder (hell/dunkel × de/en, Mindestgröße) angesehen, zwei Runden Nachbesserung im Protokoll
- [ ] Review eingearbeitet
- [ ] Commits auf `feat/theme-studio`, Push
