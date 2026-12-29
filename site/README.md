# Werbeseite krocon.de/products/fnf

Eine statische Seite in sechs Sprachen (Prompt 044): `index.html` auf Englisch mit CSS inline, dazu `i18n.js` mit den
Texten für en, de, fr, es, pl und ru. **Keine Webfonts, keine Tracker, keine Anfragen an fremde Server**; ohne
JavaScript bleibt die Seite auf Englisch vollständig lesbar. Die Bilder liegen in `img/` neben der Seite.

## Hochladen

```bash
pnpm site                  # baut site/dist/: index.html, i18n.js, favicon.png, img/*.png
```

Danach den Inhalt von `site/dist/` ins Astro-Projekt von krocon.de kopieren (`CLAUDE.md` §10) – oder direkt in den
Ordner `/products/fnf` des Webspaces. Serverlogik gibt es keine.

## Bei jedem Release prüfen

- **Version:** `hero.note` und `faq.a2` in `index.html` und in allen sechs Sprachen von `i18n.js`.
- **Panel „New in the app“** (`news.*`): Version und Text je Zeile; die älteste Zeile fällt unten heraus.
- **Docker-Abschnitt** (`#server`): was nur die Desktop-App kann (`server.not`), der Hinweis „neu, zuerst mit einer
  Test-Freigabe“ (`server.new`) und die Befehle müssen zu `docs/unraid.md` und `docs/server.md` passen.
- **Zahlen:** Sprachen, Farbschemata.

## Texte ändern

Jeder Text steht zweimal auf Englisch: in `index.html` (`data-i18n="schlüssel"`) und wortgleich in `i18n.js` → `en`. Ein
Test (`node --test scripts/site.test.mjs`) vergleicht beide und verlangt jeden Schlüssel in allen sechs Sprachen. Was die
Seite verspricht, muss der Stand halten (Signierung, Plattformen, Funktionen) – gleiche Aussagen wie in der README.

## Bilder erneuern

`site/img/` ist die einzige Quelle; `pnpm site` macht keine Bilder. Alle zeigen das Design Norton, Linux, Englisch.

```bash
pnpm screenshots --chrome --theme classic-norton --flat --out screenshots/site             # die Szenen, 1280 × 760
pnpm screenshots --chrome --theme classic-norton --flat --out screenshots/site-2x --scale 2 --scene main,actions-menu
pnpm build:web && node scripts/server-picture.mjs --chrome                                 # server, image-overview (Docker nötig)
```

- Dateiname = Szene; `terminal.png` ist die Szene `terminal-split`.
- `editor.png` und `live-colour-editor.png` sind Kopien aus `docs/screenshots/readme/`, `colour-schemes-overview.png` aus
  `docs/screenshots/` (`docs/screenshots.md`).
- Vor dem Ablegen auf 256 Farben verkleinern, zum Beispiel mit ImageMagick:
  `magick in.png -strip -dither None -colors 256 -define png:compression-level=9 PNG8:out.png` (alle 30 zusammen ~2,6 MB).
- Der Test verlangt jedes Bild der Seite in `img/` und dort keines, das die Seite nicht zeigt.

## Hinweise

- **Datenschutz:** Die Seite lädt nichts von anderen Servern und setzt keine Cookies; `i18n.js` merkt sich nur die
  gewählte Sprache im `localStorage`. Es bleiben die üblichen Zugriffsprotokolle des eigenen Webservers. Impressum und
  Datenschutzerklärung: Link im Fuß auf `https://krocon.de`.
- **Open-Graph-Bild** (Vorschau beim Teilen): `https://krocon.de/products/fnf/img/main.png` – passt nur, wenn die
  Seite wirklich unter `/products/fnf/` liegt; sonst `og:url`/`og:image` im Kopf der Seite anpassen.
- **Marken:** Der englische Hinweis zu Unraid® im Fuß bleibt wörtlich, wie er ist.
- Lokal ansehen: `site/index.html` oder `site/dist/index.html` im Browser öffnen.
