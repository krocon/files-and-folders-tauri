# Prompt 085: Live-Farbeditor, Teil 2 – Zeiger: Fläche anklicken, Farbe des Schemas finden

> **Slug:** `theme-studio` (Branch `feat/theme-studio`) · **Braucht:** 084 · **Umfang:** M
> Lies zuerst `prompts/000-arbeitsweise.md`, dann [`084-theme-studio.design.md`](084-theme-studio.design.md)
> (E9–E12, „Vorab gemessen“, §4 „Hauptfenster bei aktivem Zeiger“) und
> [`084-theme-studio.plan.md`](084-theme-studio.plan.md) (Aufgaben 12–16).
> **Freigegeben mit dem Start-Kommando – kein Haltepunkt.**

## Auftrag (Marc, 24.12.2026)

Im Extra-Fenster soll man **eine Pipette (oder einen Zeiger) starten** können, mit der man auf Bereiche der Anwendung
klickt. Ist der Zeiger **in der Nähe eines Hintergrundes oder Textes**, werden die Werte **als „klickbar“ angezeigt**.
Klickt man darauf, kann man den entsprechenden Farbwert ändern.

## Ist-Zustand

- Nach 084 erreicht man eine Farbe nur über die Liste – man muss wissen, wie sie heißt („Selected tab background“
  im aktiven Panel oder im inaktiven?).
- Welche Farbe eine Fläche färbt, steht nirgends: Tokens gehen durch die GuiExpert-Brücke (`--ge-table-*`), werden im
  aktiven Panel umgedeutet und in einigen Stellen gemischt (`color-mix`).
- Vorab gemessen: eine **Sonde mit Markerfarben** findet das Token jeder geprüften Fläche in ~3 ms (Design §1).

## Ziel

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ⌖ Farbzeiger – Fläche anklicken · ⌥ Zustand unter der Maus · Esc beendet    │
├──────────────────────────────────────────────────────────────────────────────┤
│   ┌╌╌╌╌╌╌╌╌┐                                                                 │
│   ╎ Docs   ╎  ← Fläche unter dem Zeiger, umrandet                            │
│   └╌╌╌╌╌╌╌╌┘                                                                 │
│     ┌───────────────────────────────────────────────┐                        │
│     │ ▣ Text         Text des gewählten Tabs  #fff  │  Kärtchen: die Farben  │
│     │ ▣ Hintergrund  Hintergrund des gew. Tabs #00a │  dieser Stelle; nach   │
│     │ ▣ Linie        Akzentlinie            #ffff55 │  dem Klick anklickbar  │
│     └───────────────────────────────────────────────┘                        │
└──────────────────────────────────────────────────────────────────────────────┘
```

1. **Sonde** (`host/pick/token-probe.ts`, rein + DOM-Adapter): Text, Icon, Hintergrund-Schichten bis zur deckenden,
   Rahmen in Kantennähe (≤ 6 px), Fokusring, SVG-Füllung; gemischte Farben per Halbierung; `data-theme-tokens` für
   Terminal und Diagramm der Speicherbelegung; Scrollbar-Zone.
2. **Overlay mit Kärtchen** im Hauptfenster: Überfahren zeigt, Klick hält fest und macht die Zeilen anklickbar; die
   nächstliegende Farbe ist sofort im Studio gewählt. Der Zeiger bleibt an bis Esc.
3. **Im Studio:** Zeiger-Knopf (gedrückt = an) mit „in 3 Sekunden“, Liste „An dieser Stelle“, Statuszeile.
4. **Flüchtiges und Zustände:** Countdown (Menü, Kontextmenü, Dialog vorher öffnen); Alt/⌥ = Zustand unter der Maus.
5. **Fokus** zwischen den Fenstern (E12) samt Rückfall.
6. **„Im Fenster zeigen“**: die Farbe blinkt kurz im Hauptfenster.
7. Aktion `THEME_STUDIO_PICK` („Colour pointer“ / „Farbzeiger“), `Mod+Shift+E`: öffnet bei Bedarf das Studio und
   schaltet den Zeiger.

## Akzeptanzkriterien

1. Der Zeiger-Knopf im Studio und `Mod+Shift+E` schalten den Zeiger: Hinweiszeile im Hauptfenster, Fadenkreuz; die
   App reagiert solange nicht auf Klicks und Tasten (außer Esc).
2. Beim Überfahren erscheinen Rahmen und Kärtchen mit den Farben der Stelle – Farbfeld, Rolle, Name, Wert –
   richtig für: Dateiliste der inaktiven und der aktiven Seite, Cursorzeile, markierte Zeile, Spaltenkopf, Tabs
   (gewählt und nicht, beide Seiten), Pfadzeile, Statuszeile, Button-Leiste samt Tastenkappen, einen offenen Dialog,
   Menü und Kontextmenü, Shell-Leiste, Terminal, Scrollbar.
3. Ein Klick hält die Stelle fest; die nächstliegende Farbe ist im Studio gewählt und änderbar, die Änderung färbt
   die Fläche sofort. Eine andere Zeile (im Kärtchen oder im Studio) wechselt die Farbe; ein Klick auf eine andere
   Fläche wählt neu.
4. „In 3 Sekunden“ erlaubt, vorher ein Menü oder Kontextmenü zu öffnen und dessen Farben zu zeigen. Mit Alt/⌥ zeigt
   der Zeiger den Zustand unter der Maus (Zeile unter der Maus, Tooltip).
5. Esc beendet den Zeiger aus beiden Fenstern; danach ist nichts von ihm im DOM und die App reagiert wie zuvor.
6. Eine Fläche ohne Schemafarbe (feste Farbe, Bild, Verlauf) zeigt „keine Schemafarbe“ – kein Fehler, nichts wählbar.
7. „Im Fenster zeigen“ lässt eine Farbe der Liste im Hauptfenster blinken, ohne den Entwurf zu ändern.
8. Eine Abfrage dauert im p95 höchstens 8 ms (Chrome und WKWebView gemessen; sonst fragt der Zeiger nur ab, wenn die
   Maus kurz ruht).

## Tests

`token-probe.spec` (Fake-DOM, Fälle in Aufgabe 12), `probe-dom.spec`, `pick-overlay.spec`, Host (Countdown, an/aus,
Blinken), Store und Komponenten des Studios (Zeiger, Liste, Fokus), Keymaps eindeutig. E2E über die Flächenliste aus
Kriterium 2 mit erwarteten Tokens; Messung `data-probe-ms`; App-Check um Treffer und Dauer in WKWebView erweitert.

## Review (frischer Agent, Aufgabe 16)

Bleibt je etwas am DOM zurück (`fnf-probing`, Inline-Werte, Listener)? Erreicht ein Klick oder eine Taste die App,
solange der Zeiger an ist? Ausnahmen in der Sonde? Lesbarkeit des Kärtchens auf hellem und dunklem Schema.

## Nicht in diesem Prompt

Der Farbeditor selbst (086), Farbwerte aufnehmen (087). Nativ gezeichnete Flächen (Titelleiste, natives Menü).
Zeiger über MCP.

## Definition of Done

- [ ] Akzeptanzkriterien 1–8 erfüllt, Flächenliste im E2E grün
- [ ] p95 der Abfrage im Protokoll des Plans
- [ ] Specs und `pnpm check` grün, Bilder mit Kärtchen angesehen (hell und dunkel, alle vier Ränder)
- [ ] Review eingearbeitet, Doku ergänzt (Kürzel, `data-theme-tokens` in `CLAUDE.md` §4)
- [ ] Commits auf `feat/theme-studio`, Push
