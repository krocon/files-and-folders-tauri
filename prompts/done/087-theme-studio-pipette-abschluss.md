# Prompt 087: Live-Farbeditor, Teil 4 – Pipette für Farbwerte, Fensterlage, Doku, Abschluss

> **Slug:** `theme-studio` (Branch `feat/theme-studio`) · **Braucht:** 084, 085, 086 · **Umfang:** M
> Lies zuerst `prompts/000-arbeitsweise.md`, dann [`084-theme-studio.design.md`](084-theme-studio.design.md)
> (E15, E20, §5 Sicherheit, §7 Risiken) und [`084-theme-studio.plan.md`](084-theme-studio.plan.md)
> (Aufgaben 22–26). **Freigegeben mit dem Start-Kommando – kein Haltepunkt.**

## Auftrag (Marc, 24.12.2026)

Zum Ändern eines Farbwerts gehört auch die **Pipette**. Dazu der Abschluss des ganzen Vorhabens: Doku, Bilder,
Prüfungen, Bericht.

## Ist-Zustand

Nach 086 kommt ein Farbwert aus Fläche, Reglern, Text oder der Palette des Schemas. Eine Farbe von einer anderen
Stelle der App oder aus einem anderen Programm (Vorlage, Screenshot – so sind die Schemata 064 und 066 entstanden)
lässt sich nur abtippen.

## Ziel

1. **Pipette „Aus dem Fenster“** (alle Systeme): der Zeiger aus 085 im Modus `color` – ein Klick übernimmt den
   **Wert** der Stelle in die bearbeitete Farbe (exakt aus dem DOM, auch feste Farben).
2. **Pipette „Vom Bildschirm“**: macOS über die Lupe des Systems (`NSColorSampler`, Command
   `theme_studio_pick_screen_color`), Windows über `EyeDropper` der WebView, wenn vorhanden; unter Linux nicht
   angeboten. Kein neues Crate (Features von `objc2-app-kit`).
3. **Fensterlage** des Studios merken (Sitzungsdatei, von Rust geführt).
4. **Doku:** README in allen Sprachfassungen mit einem reproduzierbaren Bild (Hauptfenster mit Kärtchen + Studio),
   `docs/features.md` samt Sprachordnern, `docs/architecture.md`, `docs/roadmap.md`, `docs/feature-parity.md`,
   `docs/themes.md`, `docs/screenshots.md`, `CLAUDE.md` (§1–§4); bei Änderungen an `site/` der Abgleich nach
   `CLAUDE.md` §10. Prompts, Design und Plan nach `prompts/done/`, Index abhaken.
5. **Abschluss:** `pnpm check`, Debug-Build, E2E, App-Check, Review des ganzen Branches, Bericht, Push.

## Akzeptanzkriterien

1. „Pipette ▸ Aus dem Fenster“: Klick auf eine beliebige Stelle des Hauptfensters setzt deren Farbe als Wert der
   bearbeiteten Farbe (ein Rückgängig-Schritt); Esc bricht ab.
2. „Pipette ▸ Vom Bildschirm“ erscheint unter macOS und dort, wo die WebView `EyeDropper` hat; die gewählte Farbe
   kommt als `#rrggbb` an; Abbruch ändert nichts. Unter Linux gibt es nur „Aus dem Fenster“.
3. Lage und Größe des Studio-Fensters bleiben über Schließen und Neustart erhalten; eine nicht mehr erreichbare Lage
   (Bildschirm abgezogen) fällt auf die Startlage zurück.
4. README, Feature-Doku, Architektur, `CLAUDE.md` und der Prompt-Index beschreiben den Live-Farbeditor; das
   README-Bild entsteht per Skript.
5. Alle vier „Definition of Done“ sind abgehakt; der Abschlussbericht nennt, was nicht geprüft werden konnte.

## Abnahme im echten Fenster (mit Maus – macOS zuerst)

Durch Claude nur, wenn die Bildschirmsteuerung ohne Rückfrage verfügbar ist; sonst diese Liste unverändert in den
Abschlussbericht („Abnahme Marc“):

1. Studio öffnen: liegt neben dem Hauptfenster und bleibt darüber; lässt sich auf den zweiten Bildschirm ziehen;
   wandert mit dem Hauptfenster (R2 – stört das?).
2. Zeiger starten: das Kärtchen folgt der Maus ohne Extraklick; nach einem Klick ins Studio und zurück folgt es
   wieder (E12, sonst Rückfall dokumentieren).
3. Farbton-Regler ziehen: das Hauptfenster folgt flüssig.
4. Schließknopf mit Änderungen → Nachfrage; `⌘Q` mit Änderungen → Nachfrage im Studio; zweites `⌘Q` beendet.
5. **Fokus im Studio:** `⌘R`, `⌘F`, F5 und F8 bewirken im Hauptfenster nichts; die Aktionen im Menü sind grau,
   „Beenden“ und „Bearbeiten“ nicht; `⌘V`, `⌘C`, `⌘A`, `⌘Z` arbeiten im Farbfeld; `⌘W` schließt das Studio (mit
   Nachfrage bei Änderungen). Nach einem Klick ins Hauptfenster ist das Menü wieder da.
6. Hauptfenster im Vollbild: das Studio bleibt erreichbar.
7. Kontextmenü mit „in 3 Sekunden“ zeigen; Tooltip mit ⌥.
8. Pipette vom Bildschirm: Lupe erscheint, Farbe kommt an, Esc bricht ab.
9. Schalter „dunkel“ im Studio umlegen: seine Oberfläche wechselt zwischen hell und dunkel; die Kopffarbe über die
   Helligkeitsschwelle ziehen: die Oberfläche bleibt, nur die Titelleisten beider Fenster wechseln (R8 – stört das?).

## Tests

Store/Host/Overlay im Modus `color`; `to_hex`; Sichtbarkeit der Quellen je Plattform; Sitzungsdatei (altes Format
lädt, Feld überlebt, Rust überschreibt). E2E um die Pipette aus dem Fenster erweitert; README-Bild per
`--readme`. Einzelheiten: Plan, Aufgaben 22–26.

## Review (frischer Agent, Aufgabe 26 – ganzer Branch)

Sicherheit: Schranke, Relay, Debug-Treiber, der neue Command (gibt nur eine Farbe zurück, nur nach Klick, `unsafe`
eng gefasst). Bedienung: die fünf Punkte aus „Review Focus“ des Plans.

## Nicht in diesem Prompt

Bildschirm-Pipette unter Linux (Portal), Entwurf über einen Neustart retten, Studio über MCP, neue Schemata.

## Definition of Done

- [ ] Akzeptanzkriterien 1–5 erfüllt
- [ ] `pnpm check`, Debug-Build, E2E und App-Check gelaufen, Ergebnisse im Protokoll
- [ ] Review des Branches eingearbeitet
- [ ] Doku, README-Bild, Index aktuell; Prompts in `prompts/done/`
- [ ] Push, CI des Draft-PR abgewartet; Abschlussbericht mit Abnahmeliste – kein Merge, kein Release
