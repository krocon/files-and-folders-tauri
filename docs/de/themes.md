[English](../themes.md) · **Deutsch** · [Français](../fr/themes.md) · [Español](../es/themes.md) · [Polski](../pl/themes.md) · [Русский](../ru/themes.md)

# Eingebaute Farbschemata – Herkunft

Neben den Basisschemata `light`/`dark` (= `src/styles.css`), Crimson und den acht klassischen Designs der alten
Version (`legacy/`, Design 019) liefert die App Schemata aus, die an bekannte Editor-Themes angelehnt sind
(`src/app/core/theme/themes/*.json`, registriert in `EXTRA_THEMES` von `builtin-themes.ts`).

- Es werden ausschließlich **Farbwerte** übernommen und von Hand auf unsere Tokens abgebildet; keine Datei der
  Originale ist Teil des Builds. Farbwerte sind kein urheberrechtlich geschütztes Werk, daher ist kein Lizenztext in
  `THIRD-PARTY-NOTICES.txt` nötig; die Herkunft wird hier aus Höflichkeit genannt.
- Jedes Schema definiert alle Tokens und besteht alle `CONTRAST_PAIRS` (WCAG AA) **ohne** die automatische Korrektur
  der klassischen Designs – wo eine Originalfarbe für ihre Rolle hier zu schwach ist, wird eine hellere/dunklere
  Stufe verwendet (unten aufgeführt).
- Die Vorlagen (Theme-Dateien, Screenshots) bleiben nur als Referenz in `prompts/done/<NNN>-…/`.

| Id | Name | Original | Lizenz des Originals | Prompt |
|---|---|---|---|---|
| `combat-2` | Combat 2 | eigenes Schema, rot-monochrom nach dem klassischen „combat“ | – | – |
| `g-man` | G-Man | eigenes helles Schema nach der Struktur von „cypress“ und einem Gmail-Screenshot (Farben aus dem Bild gemessen) | – | – |
| `one-dark` | One Dark | JetBrains-Plugin „One Dark theme“ von Mark Skelton (nach Atom One Dark) | MIT | 062 |
| `one-dark-vivid` | One Dark Vivid | dasselbe, Variante „Vivid“ | MIT | 062 |
| `true-dark` | True Dark | JetBrains-Theme „True Dark“ von Ahmed Elshaer (`ahmed3elshaer/IntelliJ-True-Black-Theme`) | MIT (README des Repos) | 063 |
| `true-black` | True Black | dasselbe, „True Black“ | MIT | 063 |
| `true-light` | True Light | dasselbe, „True Light“ | MIT | 063 |
| `matrix` | Matrix | eigenes Schema nach einem Screenshot eines grünen VS-Code-Themes (Farben aus dem Bild gemessen, keine Theme-Datei) | – | 064 |
| `amber` | Amber | eigenes Schema „Amber“ aus Marcs Editor *editlicious* (derselbe Autor), Bernstein-Monochrommonitor | MIT | – |
| `solarized-light` | Solarized Light | VS-Code-eigenes „Solarized (light)“ (`microsoft/vscode`, `extensions/theme-solarized-light`), Palette von Ethan Schoonover | MIT (beide) | 065 |
| `mystico-c64` | Mystico – C64 | VS-Code-Theme „Mystico C64“ von chibanti (`chibanti/mystico-c64-vscode-theme`); Farben aus Screenshots gemessen. Der Notepad++-Port `MysticoNpp_C64.xml` (luk3Z, GPL-2) wurde nur angesehen, nichts kopiert | MIT | 066 |
| `rainglow-bold` | Bold (Rainglow) | Rainglow „bold“ von Dayle Rees (`rainglow/vscode`, Fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-earthsong` | Earthsong (Rainglow) | Rainglow „earthsong“ von Dayle Rees (`rainglow/vscode`, Fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-legacy` | Legacy (Rainglow) | Rainglow „legacy“ von Dayle Rees (`rainglow/vscode`, Fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-heroku` | Heroku (Rainglow) | Rainglow „heroku“ von Dayle Rees (`rainglow/vscode`, Fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-piggy` | Piggy (Rainglow) | Rainglow „piggy“ von Dayle Rees | MIT | 068 |

## Abweichungen von den Originalen (Kontrast)

**Combat 2**

- Eine Rotachse (OKLCH-Farbton ≈ 25°) für alle Rottöne, abgestuft nur über Helligkeit und Sättigung (Karmin
  `#860815` für Cursor, Auswahl, primären Button und Zähler mit `#eca098` / `#e8d8cc`).
- Schwarz, Flächen (`#0a0607`, `#140e0f`, `#1b1314`) und Rahmen (`#32201e`, `#462826`, `#66322f`) sind leicht rot
  getönt, nie blau.
- Hervorgehobenes (markierte Einträge, Favoritenstern, Shortcut-Tasten, markierte Zahlen der Statuszeile) nutzt
  Warmweiß `#e8d8cc` (unter dem Cursor `#f2e6dc`), kein Papierweiß.
- Amber (`#e8a64c`, Fehlerfläche `#2b1a04` mit `#ebc082`) ist die einzige zweite Farbe und steht nur für Warnung,
  Fehler und Gefahr.
- Das aktive Panel ist das dunkelste Feld (`#0a0607`) mit der hellsten Schrift (`#d85757`); das ruhende Panel ist
  eine Stufe heller im Grund (`#140e0f`) und eine Stufe dunkler in der Schrift (`#c65c5d`), mit dunkelrotem inaktivem
  Cursor (`#220b0b`).
- Rahmenwerk (Spaltenköpfe, nicht gewählte Tabs, Statuszeile, gedämpfter/versteckter Text) ist gedämpft (`#a96b69`),
  damit die Liste führt; alle Paare bestehen WCAG AA ohne automatische Korrektur.

**G-Man**

- Helles Schema in der Panel-Struktur von Cypress mit den Gmail-Material-3-Farben aus dem Screenshot: eisweißes
  Rahmenwerk (`#f8fafd`) für Kopf- und Statuszeile, kühles Suchleisten-Blaugrau (`#e9eef6`) für Eingaben und Hover.
- Das aktive Panel ist reines Weiß (`#ffffff`, Schrift `#1f1f1f`) wie ungelesene Zeilen, während das ruhende Panel
  im Ton gelesener Zeilen zurücktritt (`#f2f5fc`, Schrift `#3c4043`) und keinen Cursor-Balken zeigt (`transparent`).
- Markierte Einträge im aktiven Panel tragen das Hellblau ausgewählter Zeilen (`#c3dbff` mit `#000000`-Text und
  rotem Haken `#cc0100`) – analog zum getönten Markierungsband von Cypress –, während sie im inaktiven Panel
  transparent bleiben (`#0842a0`).
- Aktiver Cursor und primäre Schaltflächen nutzen Google-Blau (`#0b57d0` mit Weiß; markiert unter dem Cursor warmes
  Gelb `#ffe066`); Shortcut-Badges übernehmen das Himmelblau des „Schreiben“-Buttons (`#c2e7ff` mit `#001d35`); der
  Favoriten-Stern leuchtet gold-orange (`#d47b00`, von `#ffae45` auf 3:1 gegen `#f8fafd` abgedunkelt).
- Fehler- und Gefahrakzente nutzen Gmail-Rot (`#c5221f`, Zähler `#d93025`, Fehlerfläche `#fce8e6` mit `#a50e0e`); alle
  Paare bestehen WCAG AA ohne automatische Korrektur.

**One Dark / One Dark Vivid (062)**

- Gedämpfter Text `#8f96a2` statt `#7e8491` (3,7:1 auf der Liste `#282c34`; Kommentare `#5c6370` nur 2,3:1).
- Cursor `#3d63b0` statt der Baumauswahl `#4d78cc`: Weiß auf `#4d78cc` liegt bei 4,3:1, und das Gelb eines
  markierten Eintrags unter dem Cursor (`#ffe599`) braucht das dunklere Blau (4,7:1).
- Primäre Schaltfläche `#4269b9` mit weißem Text (der Akzent `#568af2` erreicht mit Weiß nur 3,3:1); der Akzent bleibt
  für Linien, Fokusringe und das aktive Panel.
- Fehlertext `#e8848c` (Vivid `#f47a8b`) statt `#e06c75`/`#ef596f` (4,4:1 / 4,2:1 auf der Liste).
- Die „Islands“-Varianten sind weggelassen: Sie unterscheiden sich von One Dark vor allem in der Form (abgerundete
  Inseln auf dunklerem Rahmen); ihre Farben (Rahmen `#202329`, Liste `#282c34`) sind bereits die von One Dark.
- Ordnersymbole gelb `#e5c07b` (Klassenfarbe), nicht blau.

**True Dark / True Black / True Light (063)**

- True Dark: Cursor und primäre Schaltfläche `#6d28d9` mit weißem Text (Akzent `#8b5cf6` mit Weiß nur 4,2:1); der
  Akzent für Linien/Text ist `#9469f7` (`#8b5cf6` als Text auf `#121212`: 4,4:1). Gedämpfter Text `#8a96a2`
  (Zeilennummern `#5a6577`: 3:1). Panels, Kopf- und Statuszeile eine Stufe heller (`#1f1f1f`), damit sich die Bereiche
  absetzen. Markiert = Orange `#ffa14f`, unter dem Cursor `#ffd9a8`.
- True Black: kein Farbakzent – Fokus, aktive Panellinie und primäre Schaltfläche weiß; Rahmen und Splitter `#353535`
  (das originale `#1c1c1c` verschwindet auf Schwarz); Cursor `#505050`, inaktiv `#353535`; markiert Bernstein `#fbbf24`.
- True Light: Akzent `#2a62dc` statt `#2d69eb` (4,4:1 auf `#f2f4fe`), gedämpfter Text `#566180` (`#7f8aaa`/`#677290`
  zu schwach), markiert `#96287e` (String-Farbe `#ae3a93`, abgedunkelt für den inaktiven Cursor `#d0d0d0`), Fehler
  `#c4002a`. Die primäre Schaltfläche ist dunkle Tinte `#1c1a1a` mit hellem Text – die umrandete helle Schaltfläche des
  Originals lässt sich nicht ausdrücken (der Rahmen einer Schaltfläche folgt ihrem Hintergrund).
- „Islands“-Varianten weggelassen (gleiche Farben, nur abgerundete Formen); ihre Hover-Werte flossen in den
  Zeilen-Hover ein.
- *Dem System folgen* kann True Light mit True Dark/Black paaren (jedes helle und jedes dunkle Schema ist wählbar).

**Matrix (064)**

- Gedämpfter/versteckter Text `#00a000` (die dunklen Grüntöne des Bildes `#006600`/`#008800` erreichen nur
  2,7:1/4,2:1; sie bleiben für Rahmen, Splitter und Archivsymbol). Fehler und Gefahr in hellem Magenta `#ff5fa8` (das
  `#c70067` des Bildes liegt als Text bei 3,4:1; es bleibt als Badge-Hintergrund mit weißem Text).
- Cursor invertiert wie im Terminal: `#00cc00` mit schwarzem Text; markiert = Gold `#e6b422`, unter dem Cursor
  Dunkelbraun `#4a3200`; inaktiver Cursor `#0f3d0f` mit `#88ff88`.
- Die Liste nutzt einen Monospace-Stack `ui-monospace, Menlo, Consolas, monospace` (nur ein Token-Wert dieses Schemas).
- Dateisymbole in Grüntönen (ausführbare Dateien Gold) – die Symbolform zeigt den Typ.

**Amber (editlicious)**

- Farben aus dem `amber`-Schema von editlicious: Fenster `#0b0804`/`#120d06`, Liste = Editor `#0f0b05`, Text `#ffb000`,
  gedämpft `#b07a1a`, Rahmen `#3a2a10`/`#5c4210` (Gutter), Fokus `#ffc640`, Akzente aus den Syntaxfarben.
- Wie Matrix ein Monochrom-Terminal: Liste in Monospace, Cursor invertiert (`#ffb000` mit schwarzem Text), inaktiver
  Cursor `#3a2a10` mit `#ffcc33`. Markiert = blasses Bernstein `#ffe0a0`, unter dem Cursor Dunkelrost `#7a2e00`.
- Fehler/Gefahr im Rot-Orange `#ff5a1f` (`--syn-invalid`), Badges Orange `#ff8c1a` mit dunklem Text; alle Paare
  bestehen ohne Korrektur.

**Solarized Light (065)**

- Text auf den Creme-/Beige-Flächen: Chrome `#4a5d63`, Liste `#586e75` (base00 `#657b83` ist 4,1:1 auf `#fdf6e3`);
  gedämpft `#56676b`. Kommentare `#93a1a1` nur als Dekoration (Belegungsdiagramm).
- Cursor `#dfca88` mit `#073642` statt `#6c6c6c` (3,2:1); inaktiver Cursor `#d1cbb8`.
- Markiert = dunkles Solarized-Rot `#a3221a` auf `#f6e3c8` (`#dc322f` ist 4,3:1 und auf dem goldenen Cursor unlesbar).
- Primäre Schaltfläche `#ac9d57` mit `#002b36` (Weiß: 2,7:1); Eingaben/Schaltflächen `#ddd6c1` mit `#3f5157`.
- Aktive Panellinie Gold `#a07800` (= `#b58900` auf 3:1 auf der Liste abgedunkelt; Gold wie Badge und Fortschritt,
  Blau bleibt für Ordnersymbole); Fokusring `#8f6f4c` (focusBorder `#b49471` ist 2,3:1); Akzent als Text `#7a5c00`.
- Symbole aus der Palette, Cyan/Grün für 3:1 abgedunkelt (`#1f8a82`, `#738500`); Diff-Flächen heller als vorgeschlagen
  (`#fce9e2`, `#fbecdb`), damit der Listentext 4,5:1 behält.
- *Dem System folgen* bietet es als helles Schema an; ein „Solarized Dark“ wäre der natürliche Partner (eigener Prompt).

**Mystico – C64 (066)**

- Kopfzeile, Tabs und Statuszeile `#695ece` statt dem C64-Hellblau `#7a70d3` (Weiß darauf: 4,1:1); `#7a70d3` bleibt für
  den Splitter zwischen den Panels, Rahmen, Scrollbalken und Dialograhmen – der „Rahmen um den Bildschirm“.
- Cursor als C64-Invers: Weiß mit C64-Blau `#3c319c`; markiert Gelb `#d2dc7f`, unter dem Cursor Dunkeloliv `#6b5a00`;
  inaktiver Cursor `#554ab2` mit Weiß.
- Gedämpfter/versteckter Text `#c2bee0` (die Variablenfarbe `#8e85da` liegt bei 3,1:1, Kommentare `#808080` bei 2,5:1).
  Gewählter Tab des aktiven Panels `#8e85da` mit dunklem `#1a1450` (Weiß darauf 3,2:1).
- Fehler Hellrosa `#ffa8b8`; Gefahrenbereich `#7a2f5e`; die Statuszeilen-Warnung `#ffeef2` ist fast weiß (die
  Statuszeile lässt keinen Raum für eine Farbe mit 4,5:1).
- Primäre Schaltfläche C64-Grün `#b9e893` mit Dunkelblau `#2a2270`. Symbole aus der C64-Palette, Grün/Braun/Cyan für
  3:1 aufgehellt (`#86c95c`, `#d9a39a`, `#8fc4d0`). Keine C64-Schrift, keine `READY.`-Texte.

**Rainglow: Bold, Earthsong, Legacy, Heroku (067)**

- Erzeugt mit `node scripts/rainglow-theme.mjs <rainglow.json> --id rainglow-<name> --name "<Name> (Rainglow)"
  --out src/app/core/theme/themes/rainglow-<name>.json` (Test: `scripts/rainglow-theme.test.mjs`). Das Skript bildet
  die fünf Grundstufen und die Akzente auf alle Tokens ab (Liste = Editor, Fenster = Sidebar, Kopfzeile = Tab-Leiste,
  Menüs = Dropdown, Dialoge = Panel, Eingaben = Input) und verschiebt einen schwachen Vordergrund Richtung Weiß oder
  Schwarz, bis das Paar besteht – eine einmalige Wahl beim Erstellen der Datei, keine Laufzeitkorrektur. Weitere
  Rainglow-Themes (> 100) entstehen genauso; Screenshots danach prüfen.
- Namen tragen „(Rainglow)“, damit „Legacy (Rainglow)“ nicht mit den klassischen Designs verwechselt wird.
- Die Signaturfarbe füllt **Statuszeile und Button-Leiste** beider Panels (der Charakter dieser Themes, wie die
  VS-Code-Statusleiste) sowie den gewählten Tab des aktiven Panels; die aktive Panellinie nutzt sie ebenfalls. Weißer
  Text, wo er 4,5:1 erreicht (Heroku), sonst die dunkle Titelfarbe (Earthsong-Grün, Legacy-Blau); das Petrol `#3d8e91`
  von Bold wird leicht abgedunkelt, bis Weiß lesbar ist.
- Cursor = `list.activeSelection*` (Earthsong/Heroku: dunkle Titelfarbe als Text, der Auswahl-Vordergrund verfehlt
  4,5:1). Markiert = String-Farbe (Bold `#f7a21b`, Earthsong `#f8bb39`, Legacy `#ff410d`, Heroku `#a6fa62`), unter dem
  Cursor eine dunkle Mischung davon.
- Rot `#ba0e2e` nur als Badge/Fläche; als Text ein helles Rot. Gedämpfter Text aus der Zeilennummernfarbe, aufgehellt.

**Piggy (068)**

- `node scripts/rainglow-theme.mjs prompts/done/067-rainglow/piggy.json --id rainglow-piggy --name "Piggy (Rainglow)"
  --marked "#e6db74" --symlink "#8fbe00" --hidden "#92757e"`, danach vier Handänderungen: Archivsymbol und Belegung 6
  Gelb `#e6db74`, Ausführbar-Symbol und Belegung 8 Grün `#8fbe00` – sonst wäre fast alles rosa.
- Grundton aus der aktuellen JSON-Datei (Rosébraun `#3d2f34`); Marcs Screenshot zeigt eine ältere, neutral dunkelgraue
  Version. Falls der neutrale Ton gewünscht ist: `editor`/`sideBar` usw. von Bold (`#2a2626` …) mit den Akzenten von
  Piggy.
- Markiert Gelb `#e6db74`, Symlinks Grün, versteckt `#92757e` aufgehellt auf `#ad989e`, Fehlertext Blassrosa `#e7acb7`
  (abgesetzt von den Rosa-Akzenten); die Statuszeile ist Piggy-Rosa abgedunkelt auf `#dd2958`, damit Weiß 4,5:1
  erreicht – markierte Werte sind dort daher fast weiß. Unter dem Cursor (`#fd6a5d`) sind markierte Einträge dunkel wie
  der Cursor-Text; das Häkchen in der Zeile unterscheidet sie (auf diesem Korallton erreicht kein Gelb 4,5:1).

## Gewählter Tab = Farbe der Liste (069)

In allen Schemata (seit dem Nachtrag zu 069 auch light, dark, crimson und die alten Designs) haben der gewählte Tab und die Spaltenkopf-Zeile jeder Seite die Hintergrundfarbe der Liste darunter
(`--color-tab-selected-bg` = `var(--color-list-bg)`, `--color-active-panel-tab-bg` = `var(--color-active-list-bg)`) –
Tab und Liste wirken aus einem Guss (Marc, 02.11.2026). Vorher hatten Mystico – C64, True Dark/Black/Light und die
Rainglow-Schemata einen farbigen Tab auf der aktiven Seite (Signaturfarbe). Die aktive Seite bleibt an der Akzentlinie
des Tabs, dem Cursor und der Statuszeile erkennbar. `scripts/rainglow-theme.mjs` erzeugt es ebenso; eine Regel in
`builtin-themes.spec.ts` hält es fest.

## Eigene Schemata live bauen

_Ansicht ▸ Farbschema ▸ Farben live bearbeiten…_ öffnet ein kleines Fenster, das eine Kopie des aktiven Schemas bearbeitet
(Design 084). Mit dem Zeiger eine Fläche anklicken, ihre Farbe ändern, der App zusehen. Viele Farben folgen einer anderen
(`var(--color-…)`): mit der Gruppe _Allgemein_ beginnen und eine folgende Farbe nur ändern, wo das Schema abweichen soll –
_Lösen_ gibt ihr einen eigenen Wert, _Wieder verknüpfen_ stellt die Verknüpfung her. Der Filter _Kontrast_ zeigt die Paare
unter WCAG AA. Schrift, Schriftgröße und Schatten sowie Import und Export bleiben im Dialog _Farbschemata…_.
