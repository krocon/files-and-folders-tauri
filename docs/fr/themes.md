[English](../themes.md) · [Deutsch](../de/themes.md) · **Français** · [Español](../es/themes.md) · [Polski](../pl/themes.md) · [Русский](../ru/themes.md)

# Thèmes de couleurs intégrés – origine

Outre les thèmes de base `light`/`dark` (= `src/styles.css`), Crimson et les huit designs classiques de l'ancienne
version (`legacy/`, design 019), l'application inclut des thèmes inspirés de thèmes d'éditeurs populaires
(`src/app/core/theme/themes/*.json`, enregistrés dans `EXTRA_THEMES` de `builtin-themes.ts`).

- Seules les **valeurs de couleur** sont reprises et associées à la main à nos jetons ; aucun fichier des originaux ne
  fait partie du build. Les valeurs de couleur n'étant pas protégeables par le droit d'auteur, aucun texte de licence
  n'est nécessaire dans `THIRD-PARTY-NOTICES.txt` ; l'origine est citée ici par courtoisie.
- Chaque thème définit tous les jetons et réussit toutes les `CONTRAST_PAIRS` (WCAG AA) **sans** la correction
  automatique des designs classiques – lorsqu'une couleur d'origine est trop faible pour son rôle ici, un palier plus
  clair ou plus foncé est utilisé (détaillé ci-dessous).
- Les modèles (fichiers de thème, captures d'écran) restent dans `prompts/done/<NNN>-…/` à titre de référence uniquement.

| Id | Nom | Original | Licence de l'original | Prompt |
|---|---|---|---|---|
| `combat-2` | Combat 2 | thème maison, monochrome rouge d'après le « combat » classique | – | – |
| `g-man` | G-Man | thème clair maison inspiré de « cypress » et d'une capture Gmail (couleurs mesurées sur l'image) | – | – |
| `one-dark` | One Dark | Plugin JetBrains « One Dark theme » par Mark Skelton (d'après Atom One Dark) | MIT | 062 |
| `one-dark-vivid` | One Dark Vivid | idem, variante « Vivid » | MIT | 062 |
| `true-dark` | True Dark | Thème JetBrains « True Dark » par Ahmed Elshaer (`ahmed3elshaer/IntelliJ-True-Black-Theme`) | MIT (README du dépôt) | 063 |
| `true-black` | True Black | idem, « True Black » | MIT | 063 |
| `true-light` | True Light | idem, « True Light » | MIT | 063 |
| `matrix` | Matrix | thème maison d'après une capture d'écran d'un thème VS Code vert (couleurs mesurées sur l'image, sans fichier de thème) | – | 064 |
| `amber` | Amber | thème maison « Amber » de l'éditeur *editlicious* de Marc (même auteur), moniteur monochrome ambre | MIT | – |
| `solarized-light` | Solarized Light | « Solarized (light) » intégré à VS Code (`microsoft/vscode`, `extensions/theme-solarized-light`), palette d'Ethan Schoonover | MIT (les deux) | 065 |
| `mystico-c64` | Mystico – C64 | Thème VS Code « Mystico C64 » par chibanti (`chibanti/mystico-c64-vscode-theme`) ; couleurs mesurées sur captures. Le portage Notepad++ `MysticoNpp_C64.xml` (luk3Z, GPL-2) a seulement été consulté, rien n'a été copié | MIT | 066 |
| `rainglow-bold` | Bold (Rainglow) | Rainglow « bold » par Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-earthsong` | Earthsong (Rainglow) | Rainglow « earthsong » par Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-legacy` | Legacy (Rainglow) | Rainglow « legacy » par Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-heroku` | Heroku (Rainglow) | Rainglow « heroku » par Dayle Rees (`rainglow/vscode`, fork `ahmadawais/vscode-1`) | MIT | 067 |
| `rainglow-piggy` | Piggy (Rainglow) | Rainglow « piggy » par Dayle Rees | MIT | 068 |

## Écarts par rapport aux originaux (contraste)

**Combat 2**

- Un seul axe de rouge (teinte OKLCH ≈ 25°) pour tous les rouges, nuancé uniquement par la luminosité et la saturation
  (carmin `#860815` pour le curseur, la sélection, le bouton principal et le badge avec `#eca098` / `#e8d8cc`).
- Le noir, les surfaces (`#0a0607`, `#140e0f`, `#1b1314`) et les bordures (`#32201e`, `#462826`, `#66322f`) sont
  légèrement teintés de rouge, jamais de bleu.
- Les éléments mis en valeur (entrées marquées, étoile des favoris, touches de raccourci, compteurs de la ligne
  d'état) utilisent un blanc chaud `#e8d8cc` (sous le curseur `#f2e6dc`), pas un blanc papier.
- L'ambre (`#e8a64c`, panneau d'erreur `#2b1a04` avec `#ebc082`) est l'unique seconde couleur et sert uniquement aux
  avertissements, erreurs et dangers.
- Le panneau actif est le champ le plus sombre (`#0a0607`) avec le texte le plus clair (`#d85757`) ; le panneau
  inactif est un cran plus clair en fond (`#140e0f`) et un cran plus foncé en texte (`#c65c5d`), avec un curseur
  inactif rouge foncé (`#220b0b`).
- L'encadrement (en-têtes de colonnes, onglets non sélectionnés, ligne d'état, texte atténué/caché) est atténué
  (`#a96b69`) pour que la liste domine ; toutes les paires passent WCAG AA sans correction automatique.

**G-Man**

- Thème clair reprenant la structure des panneaux de Cypress avec les couleurs Material 3 de Gmail mesurées sur la
  capture : cadre blanc glacé (`#f8fafd`) pour l'en-tête et la ligne d'état, bleu-gris de barre de recherche (`#e9eef6`)
  pour les champs et le survol.
- Le panneau actif est blanc pur (`#ffffff`, texte `#1f1f1f`) comme les lignes non lues, tandis que le panneau inactif
  recule vers le ton des lignes lues (`#f2f5fc`, texte `#3c4043`) sans barre de curseur (`transparent`).
- Les entrées marquées du panneau actif portent le bleu des lignes cochées (`#c3dbff` avec texte `#000000` et coche
  rouge `#cc0100`), à l'image de la bande teintée de Cypress, tout en restant transparentes sur le panneau inactif
  (`#0842a0`).
- Le curseur actif et les boutons principaux utilisent le bleu Google (`#0b57d0` sur blanc ; marqué sous le curseur en
  jaune chaud `#ffe066`) ; les badges de raccourci reprennent le bleu ciel du bouton « Nouveau message » (`#c2e7ff`
  avec `#001d35`) ; l'étoile des favoris est ambre doré (`#d47b00`, assombri depuis `#ffae45` pour 3:1 sur `#f8fafd`).
- Les accents d'erreur et de danger utilisent le rouge Gmail (`#c5221f`, badge `#d93025`, panneau d'erreur `#fce8e6`
  avec `#a50e0e`) ; toutes les paires passent WCAG AA sans correction automatique.

**One Dark / One Dark Vivid (062)**

- Texte atténué `#8f96a2` au lieu de `#7e8491` (3,7:1 sur la liste `#282c34` ; commentaires `#5c6370` seulement 2,3:1).
- Curseur `#3d63b0` au lieu de la sélection d'arbre `#4d78cc` : le blanc sur `#4d78cc` est à 4,3:1, et le jaune d'une
  entrée marquée sous le curseur (`#ffe599`) requiert ce bleu plus foncé (4,7:1).
- Bouton principal `#4269b9` avec texte blanc (l'accent `#568af2` ne donne que 3,3:1 avec du blanc) ; l'accent est
  conservé pour les lignes, anneaux de focus et le panneau actif.
- Texte d'erreur `#e8848c` (Vivid `#f47a8b`) au lieu de `#e06c75`/`#ef596f` (4,4:1 / 4,2:1 sur la liste).
- Les variantes « Islands » sont écartées : elles diffèrent surtout de One Dark par la forme (îlots arrondis sur un
  cadre plus sombre) ; leurs couleurs (cadre `#202329`, liste `#282c34`) sont déjà celles de One Dark.
- Icônes de dossier jaunes `#e5c07b` (couleur des classes), et non bleues.

**True Dark / True Black / True Light (063)**

- True Dark : curseur et bouton principal `#6d28d9` avec texte blanc (accent `#8b5cf6` à seulement 4,2:1 avec du
  blanc) ; l'accent pour lignes/texte est `#9469f7` (`#8b5cf6` en texte sur `#121212` : 4,4:1). Texte atténué `#8a96a2`
  (numéros de ligne `#5a6577` : 3:1). Panneaux, en-tête et ligne d'état un cran plus clairs (`#1f1f1f`) pour distinguer
  les zones. Marqué = orange `#ffa14f`, sous le curseur `#ffd9a8`.
- True Black : aucun accent coloré – focus, ligne du panneau actif et bouton principal en blanc ; bordures et
  séparateur `#353535` (l'original `#1c1c1c` disparaît sur noir) ; curseur `#505050`, inactif `#353535` ; marqué ambre
  `#fbbf24`.
- True Light : accent `#2a62dc` au lieu de `#2d69eb` (4,4:1 sur `#f2f4fe`), texte atténué `#566180`
  (`#7f8aaa`/`#677290` trop faibles), marqué `#96287e` (couleur des chaînes `#ae3a93`, assombrie pour le curseur
  inactif `#d0d0d0`), erreurs `#c4002a`. Le bouton principal est en encre sombre `#1c1a1a` avec texte clair – le bouton
  clair à contour de l'original ne peut pas être exprimé (la bordure du bouton suit son fond).
- Variantes « Islands » écartées (mêmes couleurs, formes arrondies uniquement) ; leurs valeurs de survol ont servi au
  survol des lignes.
- *Suivre le système* peut associer True Light avec True Dark/Black (n'importe quel thème clair et sombre peut être
  choisi).

**Matrix (064)**

- Texte atténué/caché `#00a000` (les verts foncés de l'image `#006600`/`#008800` n'atteignent que 2,7:1/4,2:1 ; ils
  restent pour les bordures, le séparateur et l'icône d'archive). Erreurs et danger en magenta clair `#ff5fa8` (le
  `#c70067` de l'image donne 3,4:1 en texte ; il reste comme fond de badge avec texte blanc).
- Curseur inversé façon terminal : `#00cc00` avec texte noir ; marqué = or `#e6b422`, sous le curseur brun foncé
  `#4a3200` ; curseur inactif `#0f3d0f` avec `#88ff88`.
- La liste utilise une pile à chasse fixe `ui-monospace, Menlo, Consolas, monospace` (uniquement une valeur de jeton de
  ce thème).
- Icônes de fichiers en nuances de vert (exécutables dorés) – la forme de l'icône indique le type.

**Amber (editlicious)**

- Couleurs reprises du thème `amber` d'editlicious : fenêtre `#0b0804`/`#120d06`, liste = éditeur `#0f0b05`, texte
  `#ffb000`, atténué `#b07a1a`, bordures `#3a2a10`/`#5c4210` (marge), focus `#ffc640`, accents tirés des couleurs de
  syntaxe.
- Comme Matrix, un terminal monochrome : liste à chasse fixe, curseur inversé (`#ffb000` avec texte noir), curseur
  inactif `#3a2a10` avec `#ffcc33`. Marqué = ambre pâle `#ffe0a0`, sous le curseur rouille foncé `#7a2e00`.
- Erreurs/danger en rouge-orangé `#ff5a1f` (`--syn-invalid`), badges orange `#ff8c1a` avec texte sombre ; toutes les
  paires passent sans correction.

**Solarized Light (065)**

- Texte sur les zones crème/beige : cadre `#4a5d63`, liste `#586e75` (base00 `#657b83` est à 4,1:1 sur `#fdf6e3`) ;
  atténué `#56676b`. Commentaires `#93a1a1` uniquement en décoration (graphique d'occupation).
- Curseur `#dfca88` avec `#073642` au lieu de `#6c6c6c` (3,2:1) ; curseur inactif `#d1cbb8`.
- Marqué = rouge Solarized foncé `#a3221a` sur `#f6e3c8` (`#dc322f` est à 4,3:1 et illisible sur le curseur doré).
- Bouton principal `#ac9d57` avec `#002b36` (blanc : 2,7:1) ; champs/boutons `#ddd6c1` avec `#3f5157`.
- Ligne du panneau actif dorée `#a07800` (= `#b58900` assombri à 3:1 sur la liste ; or comme le badge et la
  progression, le bleu reste pour les icônes de dossiers) ; anneau de focus `#8f6f4c` (focusBorder `#b49471` est à
  2,3:1) ; accent en texte `#7a5c00`.
- Icônes tirées de la palette, cyan/vert assombris (`#1f8a82`, `#738500`) pour 3:1 ; zones de diff plus claires que
  suggéré (`#fce9e2`, `#fbecdb`) afin que le texte de liste conserve 4,5:1.
- *Suivre le système* le propose en thème clair ; un « Solarized Dark » en serait le partenaire naturel (prompt dédié).

**Mystico – C64 (066)**

- En-tête, onglets et ligne d'état `#695ece` au lieu du bleu clair C64 `#7a70d3` (blanc dessus : 4,1:1) ; `#7a70d3`
  reste pour le séparateur entre panneaux, bordures, barre de défilement et cadres de dialogue – la « bordure autour de
  l'écran ».
- Curseur en vidéo inverse C64 : blanc sur bleu C64 `#3c319c` ; marqué jaune `#d2dc7f`, sous le curseur olive foncé
  `#6b5a00` ; curseur inactif `#554ab2` avec blanc.
- Texte atténué/caché `#c2bee0` (la couleur de variable `#8e85da` est à 3,1:1, commentaires `#808080` à 2,5:1). Onglet
  sélectionné du panneau actif `#8e85da` avec `#1a1450` sombre (blanc dessus 3,2:1).
- Erreurs rose clair `#ffa8b8` ; zone danger `#7a2f5e` ; l'avertissement de la ligne d'état `#ffeef2` est presque blanc
  (la ligne d'état ne laisse pas de marge pour une couleur à 4,5:1).
- Bouton principal vert C64 `#b9e893` avec bleu foncé `#2a2270`. Icônes issues de la palette C64, vert/brun/cyan
  éclaircis pour 3:1 (`#86c95c`, `#d9a39a`, `#8fc4d0`). Pas de police C64, pas de textes `READY.`.

**Rainglow : Bold, Earthsong, Legacy, Heroku (067)**

- Générés avec `node scripts/rainglow-theme.mjs <rainglow.json> --id rainglow-<name> --name "<Name> (Rainglow)"
  --out src/app/core/theme/themes/rainglow-<name>.json` (test : `scripts/rainglow-theme.test.mjs`). Le script projette
  les cinq paliers de base et les accents sur tous les jetons (liste = éditeur, fenêtre = barre latérale, en-tête =
  barre d'onglets, menus = liste déroulante, dialogues = panneau, champs = saisie) et décale un premier plan faible
  vers le blanc ou le noir jusqu'à validation de la paire – un choix ponctuel à la génération du fichier, pas une
  correction à l'exécution. D'autres thèmes Rainglow (> 100) s'ajoutent de la même façon ; vérifier ensuite les captures.
- Les noms portent « (Rainglow) » afin que « Legacy (Rainglow) » ne soit pas confondu avec les designs classiques.
- La couleur signature habille la **ligne d'état et la barre de boutons** des deux panneaux (le caractère de ces thèmes,
  comme la barre d'état VS Code) ainsi que l'onglet sélectionné du panneau actif ; la ligne du panneau actif l'utilise
  aussi. Texte blanc lorsqu'il atteint 4,5:1 (Heroku), sinon la couleur de titre sombre (vert Earthsong, bleu Legacy) ;
  le bleu sarcelle `#3d8e91` de Bold est légèrement assombri pour que le blanc soit lisible.
- Curseur = `list.activeSelection*` (Earthsong/Heroku : couleur de titre sombre en texte, la couleur de premier plan de
  sélection n'atteint pas 4,5:1). Marqué = couleur des chaînes (Bold `#f7a21b`, Earthsong `#f8bb39`, Legacy `#ff410d`,
  Heroku `#a6fa62`), sous le curseur un mélange sombre de celle-ci.
- Rouge `#ba0e2e` uniquement en badge/zone ; en texte, un rouge clair. Texte atténué issu de la couleur des numéros de
  ligne, éclaircie.

**Piggy (068)**

- `node scripts/rainglow-theme.mjs prompts/done/067-rainglow/piggy.json --id rainglow-piggy --name "Piggy (Rainglow)"
  --marked "#e6db74" --symlink "#8fbe00" --hidden "#92757e"`, puis quatre ajustements manuels : icône d'archive et
  segment d'usage 6 en jaune `#e6db74`, icône d'exécutable et segment d'usage 8 en vert `#8fbe00` – sinon presque tout
  est rose.
- Ton de base issu du JSON actuel (brun rosé `#3d2f34`) ; la capture de Marc montre une version plus ancienne gris
  foncé neutre. Si le ton neutre est souhaité : `editor`/`sideBar` etc. de Bold (`#2a2626` …) avec les accents de Piggy.
- Marqué jaune `#e6db74`, liens symboliques verts, caché `#92757e` éclairci en `#ad989e`, texte d'erreur rose pâle
  `#e7acb7` (distinct des accents roses) ; la ligne d'état est le rose Piggy assombri en `#dd2958` pour que le blanc
  atteigne 4,5:1 – les valeurs marquées y sont donc presque blanches. Sous le curseur (`#fd6a5d`), les entrées marquées
  sont sombres comme le texte du curseur ; la coche dans la ligne les distingue (aucun jaune n'atteint 4,5:1 sur ce
  corail).

## Onglet sélectionné = couleur de la liste (069)

Dans tous les thèmes (depuis l'addendum 069 également `light`, `dark`, `crimson` et les anciens designs), l'onglet
sélectionné et la ligne d'en-tête de colonnes de chaque panneau reprennent la couleur de fond de la liste située en
dessous (`--color-tab-selected-bg` = `var(--color-list-bg)`, `--color-active-panel-tab-bg` =
`var(--color-active-list-bg)`) – onglet et liste forment ainsi un seul ensemble (Marc, 02.11.2026). Auparavant,
Mystico – C64, True Dark/Black/Light et les thèmes Rainglow utilisaient un onglet coloré sur le côté actif (couleur
signature). Le panneau actif reste reconnaissable grâce à la ligne d'accent de l'onglet, au curseur et à la ligne
d'état. `scripts/rainglow-theme.mjs` génère le même comportement ; une règle dans `builtin-themes.spec.ts` le garantit.

## Créer ses thèmes en direct

_Affichage ▸ Thème de couleurs ▸ Modifier les couleurs en direct…_ ouvre une petite fenêtre qui modifie une copie du thème
actif (conception 084). Cliquez sur une zone avec le pointeur, changez sa couleur, observez l’application. Beaucoup de
couleurs en suivent une autre (`var(--color-…)`) : commencez par le groupe général et ne modifiez une couleur liée que là où
le thème doit différer. Le filtre de contraste montre les paires sous WCAG AA. Les polices, les ombres, l’import et l’export
restent dans la boîte de dialogue des thèmes.
