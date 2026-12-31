# Werbeseite krocon.de/products/fnf

Eine statische Seite in sechs Sprachen (Prompt 044), ohne Build und ohne Bibliotheken:

| Datei        | Inhalt                                                                                                                   |
| ------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `index.html` | alle Texte auf Englisch, CSS inline – ohne JavaScript bleibt die Seite vollständig lesbar                                |
| `privacy.html` | Datenschutz der App und des Servers (nur Englisch). Die Adresse ist die `PrivacyUrl` des winget-Pakets und muss stabil bleiben |
| `i18n.js`    | die Texte für en, de, fr, es, pl und ru, Sprachwahl                                                                      |
| `page.js`    | interaktive Teile: Hell/Dunkel-Schalter, Dateimanager zum Ausprobieren, Umbenennen, Palette, Kapitel-Tabs + Lightbox, 27 Farben, Tastatur |
| `themes.js`  | die Farben aller Schemata, **erzeugt** aus der App (`scripts/site-themes.mjs`)                                           |
| `img/`       | Bilder, Ordner für `pnpm site`                                                                                           |

**Keine Webfonts, keine Tracker, keine Anfragen an fremde Server.** Wer „weniger Bewegung“ eingestellt hat, sieht
überall gleich den Endzustand. Szenen laufen nur, solange sie im Bild sind, und hören auf, sobald jemand selbst
etwas anfasst. Der Dateimanager auf der Seite ist nachgebaut (Dateien nur im Speicher), seine Beschriftung englisch
wie auf den Bildern.

## Hochladen

```bash
pnpm site                  # baut site/dist/: index.html, privacy.html, i18n.js, themes.js, page.js, favicon.png, img/
```

Danach den Inhalt von `site/dist/` ins Astro-Projekt von krocon.de kopieren (`CLAUDE.md` §10) – oder direkt in den
Ordner `/products/fnf` des Webspaces. Serverlogik gibt es keine.

## Bei jedem Release prüfen

- **Version:** `hero.note` und `faq.a2` in `index.html` und in allen sechs Sprachen von `i18n.js`.
- **Panel „New in the app“** (`news.*`): Version und Text je Zeile; die älteste Zeile fällt unten heraus.
- **Docker-Abschnitt** (`#server`): was nur die Desktop-App kann (`server.not`), der Hinweis „neu, zuerst mit einer
  Test-Freigabe“ (`server.new`) und die Befehle müssen zu `docs/unraid.md` und `docs/server.md` passen.
- **Datenschutz:** Ändert sich, was App oder Server speichern, löschen oder im Netz tun, `privacy.html` samt Datum mitziehen.
- **Zahlen:** Sprachen, Farbschemata (neues Schema: `themes.js` neu erzeugen, der Test zählt mit).

## Texte ändern

Jeder Text steht zweimal auf Englisch: in `index.html` (`data-i18n="schlüssel"`) und wortgleich in `i18n.js` → `en`. Ein
Test (`node --test scripts/site.test.mjs`) vergleicht beide und verlangt jeden Schlüssel in allen sechs Sprachen. Was die
Seite verspricht, muss der Stand halten (Signierung, Plattformen, Funktionen) – gleiche Aussagen wie in der README.

## Bilder und Farben erneuern

`site/img/` ist die einzige Quelle; `pnpm site` macht keine Bilder. Alle zeigen das Design Norton, Linux, Englisch, in
doppelter Auflösung. Alles nach `pnpm build`:

```bash
pnpm screenshots --chrome --theme classic-norton --flat --out screenshots/site-2x --scale 2   # die Szenen
node scripts/editor-picture.mjs --chrome --site                                               # editor
node scripts/theme-studio-e2e.mjs --readme --site --chrome --no-build                         # live-colour-editor
pnpm build:web && node scripts/server-picture.mjs --chrome                                    # server, image-overview (Docker nötig)
node scripts/site-themes.mjs --chrome                                                         # themes.js
```

- Dateiname = Szene. Umwandeln: `cwebp -near_lossless 60 -z 7 in.png -o out.webp` (alle zusammen ~2,7 MB).
- `main.png` bleibt PNG: Es ist auch das Vorschaubild beim Teilen (`og:image`). Es und `colour-schemes-overview.png` (aus
  `docs/screenshots/`) sieht auf der Seite nur, wer kein JavaScript hat – sonst stehen dort die Live-Szenen.
- Der Test verlangt jedes Bild der Seite in `img/` und dort keines, das die Seite nicht zeigt.

## Hinweise

- **Datenschutz der Webseite:** Sie lädt nichts von anderen Servern und setzt keine Cookies; `i18n.js` merkt sich nur die
  gewählte Sprache im `localStorage`. Es bleiben die üblichen Zugriffsprotokolle des eigenen Webservers. Impressum:
  Link im Fuß auf `https://krocon.de/#imprint`.
- **Open-Graph-Bild** (Vorschau beim Teilen): `https://krocon.de/products/fnf/img/main.png` – passt nur, wenn die
  Seite wirklich unter `/products/fnf/` liegt; sonst `og:url`/`og:image` im Kopf der Seite anpassen.
- **Marken:** Der englische Hinweis zu Unraid® im Fuß bleibt wörtlich, wie er ist.
- Lokal ansehen: `site/index.html` oder `site/dist/index.html` im Browser öffnen.
