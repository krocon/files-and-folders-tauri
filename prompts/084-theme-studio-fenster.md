# Prompt 084: Live-Farbeditor, Teil 1 – Zweitfenster, Relay, Sitzung („Theme-Studio“)

> **Slug:** `theme-studio` (ein Branch `feat/theme-studio` für 084–087) · **Braucht:** 002 (Aktionen), 013/019
> (Farbschemata, `ThemeService`, Token-Katalog), 014/056 (Menümodell), 015 (Sprache zur Laufzeit), 057/076
> (Dialog-Tasten), 070 (Picker, `preview`) · **Umfang:** L
> Lies zuerst `prompts/000-arbeitsweise.md`, dann [`084-theme-studio.design.md`](084-theme-studio.design.md)
> (E1–E8, E16–E22, §3 Verträge, §4 Oberfläche, §5 Sicherheit) und [`084-theme-studio.plan.md`](084-theme-studio.plan.md)
> (Aufgaben 0–11, „Arbeitsweise für diesen Lauf“, „Global Constraints“).
> **Design und Plan sind mit dem Start-Kommando freigegeben – kein Haltepunkt nach Phase 1.**

## Auftrag (Marc, 24.12.2026)

Einen **weiteren** Farbschema-Editor: Man sieht die Anwendung normal, und ein Mini-Editor liegt in einem
**Extra-Fenster**. Farbänderungen werden **während des Änderns direkt im Hauptfenster** sichtbar. Das aktuelle
Farbschema wird **als Kopie** bearbeitet: eingebaute Schemata lassen sich nicht verändern, nur als Kopie unter anderem
Namen speichern. Gute Optik, gute Bedienbarkeit. (Zeiger: 085 · Regler, benutzte Farben: 086 · Pipette: 087.)

## Ist-Zustand

- „Colour schemes…“ (013) ist ein modaler Dialog mit allen Tokens als Liste; die App dahinter ist verdeckt und
  gesperrt. Live-Vorschau gibt es schon (`ThemeService.preview`), Speichern als eigenes Schema auch (`saveTheme`).
- Die App hat genau ein Fenster (`main`); ohne weitere Vorkehrung dürfte ein zweites Fenster jeden Command rufen,
  und das native Menü (macOS) ließe seine Kürzel im Hauptfenster wirken, während man im zweiten Fenster tippt.
- `saveTheme` kann nicht scheitern: ein Schreibfehler erscheint nur als Meldung im Hauptfenster, ein 51. eigenes
  Schema verwirft Rust ohne Fehler.
- Das Hauptbündel liegt knapp unter der Warnschwelle des Budgets.

## Ziel (Gerüst, das von Anfang bis Ende trägt)

1. **Zweitfenster** `theme-studio` aus Rust (Kind des Hauptfensters, 380 × 680), eigene Wurzel-Komponente,
   als Lazy-Chunk; Einstieg über die Aktion `OPEN_THEME_STUDIO` („Edit colours live…“ / „Farben live bearbeiten…“):
   Menü *View ▸ Colour scheme*, Spalte *Configuration*, Palette, Link im Picker.
2. **Fenster-Schranke** (`window_gate`): das Zweitfenster darf nur seine eigenen Commands; neuer Fehlercode
   `window_not_allowed`.
3. **Relay** in Rust (`theme_studio/`: Nachrichten, Hub, Commands) mit geprüften Nachrichten; Fehlercode
   `invalid_message`.
4. **Host** im Hauptfenster (Lazy-Chunk): Sitzung, Vorschau je Bild gebündelt, Sperren (E6); **Speichern, das
   scheitern kann und es sagt** – neuer Weg `ThemeService.saveThemeChecked` (E22).
5. **Studio-Fenster**: Kopf (Name, hell/dunkel, „Kopie von …“), Farbliste (Gruppen, Suche, Filter „Geändert“),
   einfacher Wert-Editor (Textfeld + System-Farbwähler als Übergang), Rückgängig/Wiederholen, Fußzeile
   (Abbrechen · Als Kopie · Speichern) mit Nachfrage, neutrale Farben nach dem Schalter „dunkel“ des Entwurfs (E8),
   eigene Tasten, sechs Sprachen.
6. **Schließen/Beenden** mit ungespeichertem Entwurf fragt im Studio nach (E7).
7. **Fokus im Studio = wie ein offener Dialog** (E21): kein Menüeintrag und kein Kürzel wirkt im Hauptfenster.
8. **Prüfwerkzeug:** Zwei-Seiten-E2E mit Mock-Relay (`pnpm studio:e2e`) und Rauchtest der echten App mit dem
   Debug-Treiber (`scripts/theme-studio-app-check.mjs`).

```
Hauptfenster (unverändert bedienbar)                         Studio (eigenes Fenster)
┌──────────────────────────────────────────────┐            ┌ Live-Farbeditor ──────────── ✕ ┐
│ ◀ ▶  ~/Projekte                              │            │ Name [Norton (2)        ] ☾     │
│ ┌──────────────┬──────────────┐              │            │ Kopie von „Norton“ – eingebaute │
│ │ Name      Gr.│ Name      Gr.│  ← färbt sich │  ◀──────── │ Schemata bleiben unverändert    │
│ │ docs         │ IMG_4711.jpg │    sofort um  │   patch    │ [↶][↷]                          │
│ │ src          │ IMG_4712.jpg │              │            │ 🔎 Farbe suchen…  (Alle)(Geänd.)│
│ └──────────────┴──────────────┘              │            │ ▾ Dateiliste                    │
│ F3 View  F4 Edit  F5 Copy …                  │            │   ▣ Hintergrund    [#0000aa   ] │
└──────────────────────────────────────────────┘            │ [Abbrechen] [Als Kopie speichern]│
                                                             └─────────────────────────────────┘
```

## Entscheidungen

Alle im Design entschieden (E1–E8, E16–E22). Was beim Umsetzen anders kommt, steht danach im Design unter
„Entscheidungen bei der Umsetzung“.

## Akzeptanzkriterien

1. „Edit colours live…“ öffnet ein zweites Fenster neben dem Hauptfenster; die App bleibt voll bedienbar
   (navigieren, Dialoge, Menüs). Erneutes Auslösen holt das Fenster nach vorn.
2. Das Studio zeigt das aktive Schema als Entwurf: eingebaut → Name `<Name> (2)` mit dem Hinweis „Kopie von …“,
   eigenes → sein Name; darunter alle Farben des Katalogs in Gruppen, mit Suche und Filter „Geändert“.
3. Eine geänderte Farbe ist ohne Speichern sofort im Hauptfenster zu sehen (Liste, Kopf, Statuszeile, offene
   Dialoge, Terminal).
4. „Als Kopie speichern“ legt ein eigenes Schema an und wählt es; das eingebaute bleibt unverändert; das Studio
   arbeitet auf der Kopie weiter. Bei einem eigenen Schema überschreibt „Speichern“. Nach einem Neustart ist das
   Schema da.
5. „Abbrechen“ oder der Schließknopf fragt bei Änderungen nach; „Verwerfen“ stellt das Hauptfenster auf das
   gespeicherte Schema zurück. Beenden der App mit ungespeichertem Entwurf fragt im Studio; ein zweiter Versuch
   beendet.
6. Rückgängig/Wiederholen (Knöpfe, `Mod+Z`, `Shift+Mod+Z`) über alle Änderungen der Sitzung.
7. Solange das Studio offen ist, sind „Colour schemes…“ und der Picker gesperrt (Meldung). Ein Schemawechsel geht
   nur ohne ungespeicherte Änderungen; dann zeigt das Studio das neue Schema.
8. Aus dem Zweitfenster ist kein anderer Command erreichbar (`window_not_allowed`) – Test und App-Check belegen es.
9. Die Oberfläche des Studios ist neutral (hell oder dunkel nach dem Schalter „dunkel“ des Entwurfs), bleibt lesbar,
   wenn der Entwurf es nicht ist, und kippt nicht, während man eine Farbe zieht; jede Funktion geht per Tastatur.
10. Hat das Studio den Fokus, löst kein Menüeintrag und kein Kürzel etwas im Hauptfenster aus (`⌘R`, `⌘F`, F-Tasten;
    die Aktionen im Menü sind ausgegraut); Ausschneiden, Kopieren, Einfügen und Rückgängig arbeiten in den Feldern
    des Studios; `Mod+W` schließt wie der Schließknopf.
11. Scheitert das Speichern (Schreibfehler, schon 50 eigene Schemata), meldet das Studio es, bleibt „geändert“ und
    offen – auch aus der Nachfrage beim Schließen oder Beenden heraus. Nichts geht still verloren.
12. `pnpm build` ohne Budget-Warnung.

## Tests

Rust: `window_gate`, `theme_studio::messages`, `theme_studio::hub` (auch Fokus-Merker), `menu_event_passes`,
`title_ok`, `initial_position`, `command_rules`. Frontend: `window-kind`, Vertragstest gegen `messages.json`,
`FakeStudioRelay`, `ThemeService.lock` und `saveThemeChecked`, `MenuService` bei Fokus im Studio, Host, reine Logik,
Store, Tasten und Komponenten des Studios, Aktion/Menüs/Picker-Link, `catalogs.spec`. E2E: `pnpm studio:e2e`
(Prüfungen 1–6 in Aufgabe 10). Echte App: `scripts/theme-studio-app-check.mjs`. Einzelheiten: Plan, Aufgaben 1–11.
Kriterium 10 lässt sich nur im echten Fenster sehen (native Kürzel entstehen im Betriebssystem) – es steht in der
Abnahmeliste von 087.

## Review (frischer Agent, Aufgabe 11)

Schwerpunkte: lässt sich die Schranke umgehen · Zustände des Hubs (hängendes Beenden, verschwundene Seite, doppelte
Verbindung, Fokus-Merker nach dem Schließen) · erreicht ein Menü-Ereignis das Hauptfenster, während das Studio den
Fokus hat · Speichern: bleibt nach einer Ablehnung wirklich alles, wie es war · Grenzen der Nachrichten · nichts wird
geloggt · Debug-Treiber existiert nur im Debug-Build.

## Nicht in diesem Prompt

Zeiger (085), Regler/Palette/Kontrast (086), Pipette und Fensterlage (087). Änderungen am Dialog „Colour schemes…“
und am Picker außer Sperre und Link.

## Definition of Done

- [ ] Akzeptanzkriterien 1–12 erfüllt (E2E-Lauf und App-Check als Beleg; was nur im echten Fenster prüfbar ist –
      vor allem Kriterium 10 –, im Bericht)
- [ ] Rust- und Frontend-Specs grün, `pnpm check` grün (bekannte lokale Ausnahme `notices:check` benannt)
- [ ] Debug-Build gebaut, Bilder des Studios in hell/dunkel angesehen
- [ ] Review eingearbeitet, `docs/architecture.md` und `CLAUDE.md` ergänzt
- [ ] Commits auf `feat/theme-studio`, Push, Draft-PR offen – kein Merge, kein Release
