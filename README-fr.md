[English](README.md) · [Deutsch](README-de.md) · **Français** · [Español](README-es.md) · [Polski](README-pl.md) · [Русский](README-ru.md)

<p align="center">
  <img src="docs/logo/png/ff-green-128x128.png" width="96" height="96" alt="Logo de Files and Folders">
</p>

<h1 align="center">Files and Folders (FnF)</h1>

<p align="center">
  <b>Un gestionnaire de fichiers rapide à double panneau, pensé pour le clavier, pour macOS, Windows et Linux –<br>
  dans l'esprit de Norton Commander et Total Commander.</b>
</p>

<p align="center">
  <img alt="Licence : MIT" src="https://img.shields.io/badge/license-MIT-green">
  <img alt="Plateformes : macOS | Windows | Linux" src="https://img.shields.io/badge/platform-macOS%20%7C%20Windows%20%7C%20Linux-blue">
  <a href="https://github.com/krocon/files-and-folders-tauri/releases"><img alt="Version : v1.22.0" src="https://img.shields.io/github/v/release/krocon/files-and-folders-tauri?label=release"></a>
</p>

![Files and Folders dans le thème classique Norton : deux panneaux avec onglets, quatre photos sélectionnées et la barre de boutons](docs/screenshots/readme/two-panels.png)

**Devenez maître de la gestion de fichiers.** Je développe des gestionnaires de fichiers pour mon propre usage depuis
2016 – d'abord une version dans le navigateur, aujourd'hui une véritable application de bureau. FnF place deux dossiers
côte à côte, vous permet de tout faire au clavier et exécute les tâches longues en arrière-plan pendant que vous
continuez à travailler. Copier, déplacer, renommer des centaines de fichiers d'un coup, trouver des doublons, explorer
des archives et des serveurs – sans jamais toucher la souris.

> [!NOTE]
> **La version 1.22.0 est disponible** – paquets pour macOS, Windows et Linux sur la [page des versions GitHub](https://github.com/krocon/files-and-folders-tauri/releases)
> (voir [Installation](#installation)).
> Les tests automatisés tournent sur Linux, macOS et Windows, mais certaines spécificités de plateforme (corbeille par
> lecteur sous Windows, attributs, liens) nécessitent encore des tests sur de vraies machines macOS et Windows.
> Sauvegardez ce qui compte pour vous – et signalez-moi ce qui ne fonctionne pas.

## Fonctionnalités principales

1. [Deux panneaux, des onglets partout](#deux-panneaux-des-onglets-partout)
2. [Le clavier d'abord – chaque fonction à portée d'une touche](#le-clavier-dabord)
3. [Tout trouver depuis la palette de commandes](#tout-trouver-depuis-la-palette-de-commandes)
4. [Tâches en arrière-plan](#tâches-en-arrière-plan)
5. [Sûr par défaut](#sûr-par-défaut)
6. [Renommage multiple avec aperçu et annulation](#renommage-multiple-avec-aperçu-et-annulation)
7. [Métadonnées avec ExifTool](#métadonnées-avec-exiftool)
8. [Rechercher dans un onglet](#rechercher-dans-un-onglet)
9. [Vue à plat](#vue-à-plat)
10. [Doublons et images similaires](#doublons-et-images-similaires)
11. [Espace disque](#espace-disque)
12. [Archives comme dossiers](#archives-comme-dossiers)
13. [Serveurs FTP, FTPS et SFTP](#serveurs-ftp-ftps-et-sftp)
14. [Visionneuse et aperçu rapide](#visionneuse-et-aperçu-rapide)
15. [Comparer des fichiers](#comparer-des-fichiers)
16. [Comparer et synchroniser des dossiers](#comparer-et-synchroniser-des-dossiers)
17. [Regrouper des fichiers et nettoyer des dossiers](#regrouper-des-fichiers-et-nettoyer-des-dossiers)
18. [Télécharger depuis des URL](#télécharger-depuis-des-url)
19. [Nettoyer le Mac avec Mole](#nettoyer-le-mac-avec-mole)
20. [Ligne de commandes](#ligne-de-commandes)
21. [Terminal](#terminal)
22. [Menu Démarrer](#menu-démarrer)
23. [Thèmes de couleurs](#thèmes-de-couleurs)
24. [Et plus encore](#et-plus-encore)

Les raccourcis sont indiqués sous la forme _Windows/Linux · macOS_. Tous sont personnalisables.

## Deux panneaux, des onglets partout

**La source à gauche, la cible à droite – la manière la plus rapide de déplacer des fichiers.**
Chaque côté dispose d'un chemin cliquable, de favoris, d'une ligne d'état et d'autant d'onglets que souhaité. Faites
glisser les onglets pour les réorganiser ou les déplacer de l'autre côté, inversez les panneaux ou affichez dans la
cible le même dossier que la source. Onglets, curseur, sélections, tri et largeurs de colonnes survivent au
redémarrage ; chaque onglet retient même ses 50 derniers dossiers.

Cliquez dans le chemin (ou appuyez sur `Ctrl+L` / `⌘L`) et saisissez ou collez votre destination. Un dossier s'ouvre ;
le chemin complet d'un **fichier** amène l'onglet dans son dossier, place le curseur sur le fichier et l'ouvre comme un
double-clic – y compris vos actions de double-clic. `Maj+Entrée` se contente d'y aller sans rien ouvrir.

`Tab` changer de panneau · `Ctrl+T` / `Ctrl+W` nouvel onglet / fermer · `Ctrl+U` inverser les panneaux · `Ctrl+Alt+O` cible = source ·
macOS : `Tab` · `⌘⌥T` / `⌘⌥W` · `⌘U` · `⌘⌥O`

## Le clavier d'abord

**Chaque fonction est une action dotée d'un nom et d'un raccourci – tapez quelques lettres, appuyez sur Entrée.**
La _Palette de commandes_ retrouve n'importe quelle action par son nom et affiche son raccourci, pour apprendre les
touches au fil de l'usage. Le menu _Actions_ les regroupe toutes. Les touches classiques sont là où vous les attendez :
`F3` voir, `F5` copier, `F6` déplacer, `F7` nouveau dossier, `F8` supprimer. La barre de boutons en bas s'adapte avec
`Maj`, `Alt` et `Ctrl`.

`Ctrl+Maj+P` palette · `Ctrl+F12` menu Actions · `Ctrl+Maj+K` raccourcis ·
macOS : `⌘⇧P` · `⌃K ⌃M` · `⌘⇧K`

Chaque boîte de dialogue suit la même logique : `Entrée` = bouton principal (même depuis un champ texte ou une case à
cocher), `Échap` = annuler, `Ctrl`/`⌘` + lettre = les autres boutons (maintenez la touche pour voir les lettres). Les
actions irréversibles comme _Supprimer définitivement_ exigent `Ctrl+Maj`/`⌘⇧` + lettre – `Entrée` ne supprime jamais
définitivement.

![La palette de commandes : taper « co » liste Copy, Connect to server … avec leurs raccourcis, puis les dossiers correspondants](docs/screenshots/readme/keyboard.png)

<details>
<summary>Le menu <i>Actions</i> – toutes les actions sur quatre colonnes</summary>

![Le menu Actions : toutes les actions regroupées en quatre colonnes avec leur raccourci clavier](docs/screenshots/readme/actions-menu.png)

</details>

## Tout trouver depuis la palette de commandes

**Tapez `invoice 2025` – fichiers de tous vos dossiers, actions et dossiers dans une seule liste, et agissez aussitôt sur un résultat.**
La palette interroge un index des noms construit et maintenu à jour en arrière-plan (uniquement noms, tailles et dates,
uniquement en mémoire – environ 50 Mo par million de fichiers), ainsi que vos onglets, favoris et dossiers récents.
Chaque mot doit figurer dans le nom ou un dossier parent ; la casse et les accents sont ignorés. Affinez avec
`ext:pdf`, `in:Projects`, `size>10m`, `modified:2025` ou `is:dir` ; `>` ne liste que les actions, `~/` complète un
chemin. Sur un résultat, vos touches habituelles fonctionnent : `Entrée` ouvre, `F3` affiche un aperçu à côté de la
liste, `F5`/`F6` ouvrent le dialogue de copie/déplacement vers l'autre panneau, `Maj+F6` renomme ; `Tab` propose tout
le reste – aller à l'emplacement, trouver des fichiers similaires, analyser le dossier parent, afficher tous les
résultats dans un onglet.

`Ctrl+Maj+P` palette · `Tab` actions sur le résultat · `Inser` en marquer plusieurs ·
macOS : `⌘⇧P` · `Tab` · `Insert`

![La palette de commandes pour « invoice 2025 » : cinq fichiers issus de Downloads, Documents et Projects, avec les mots surlignés](docs/screenshots/readme/palette.png)

## Tâches en arrière-plan

**Lancez une grosse copie et continuez à travailler – l'application ne se fige jamais.**
Copie, déplacement, suppression, archivage et recherche s'exécutent en tâches avec progression, débit et temps restant.
Mettez-les en pause, reprenez-les ou annulez-les ; plusieurs tâches s'enchaînent dans une file. Les lecteurs réseau et
serveurs lents sont traités de la même façon – les panneaux restent réactifs.

`F5` copier · `F6` déplacer · `Ctrl+F11` tâches · macOS : `F5` · `F6` · `⌃K F6`

![La liste des tâches : une copie à 62 % avec débit et bouton Pause, un déplacement en attente et une suppression terminée](docs/screenshots/readme/jobs.png)

## Sûr par défaut

**La suppression envoie à la corbeille, rien n'est écrasé sans demander.**
Lorsqu'un fichier existe déjà, vous voyez les deux versions avec taille et date et décidez une fois – ou pour tous les
conflits suivants : écraser, ignorer, écraser si plus récent ou renommer. Les copies sont d'abord écrites sous un nom
temporaire afin qu'aucun fichier incomplet n'apparaisse jamais sous le nom définitif. Le renommage n'écrase jamais, et
les cibles sensibles (racine, dossier personnel, dossiers système) demandent une double confirmation.

`F8` corbeille · `Maj+F8` supprimer définitivement · macOS : `F8`, `⌘⌫` · `⇧F8`, `⌘⌥⌫`

![Dialogue de conflit : le nouveau IMG_4738.jpg et l'existant avec taille et date, boutons Écraser, Ignorer, Renommer, Écraser si plus récent et Annuler la copie](docs/screenshots/readme/safety.png)

## Renommage multiple avec aperçu et annulation

**Renommez des centaines de fichiers d'un coup – et voyez chaque nouveau nom avant de valider.**
Composez des noms avec des macros comme `[N]` nom, `[E]` extension, `[C]` compteur, `[D]` date, appliquez des règles de
casse, recherchez et remplacez par expressions régulières, nettoyez les accents et caractères risqués. Les erreurs
(doublons, caractères invalides) s'affichent dans l'aperçu. Enregistrez vos modèles en préréglages – et en cas d'erreur :
annuler.

`Ctrl+M` · macOS : `⌘F6`

![Renommage multiple : le modèle « Italy 2026 - [C].[E] » transforme quatre photos en « Italy 2026 - 0001.jpg » et ainsi de suite](docs/screenshots/readme/multi-rename.png)

## Métadonnées avec ExifTool

**Nommer les photos d'après le jour de prise de vue, la musique d'après l'artiste et le titre.**
Avec [ExifTool](https://exiftool.org/) installé, FnF lit ce que contiennent vos fichiers – en lecture seule, les
métadonnées ne sont jamais modifiées.

- Le **renommage multiple** accepte des champs, choisis dans le menu _Métadonnées…_ ou saisis : `[=@taken]_[C].[E]`
  → `2026-08-14_17-03-22_0001.jpg`, `[=Artist] - [=Title].[E]`, `[=@track] - [=Title].[E]`. Vous décidez ce qui se
  passe quand une valeur manque (ignorer le fichier, utiliser la date du fichier, un texte) et si le compteur suit la
  liste ou la date de prise de vue. Une valeur ne peut pas sortir du dossier : séparateurs et caractères de contrôle
  sont retirés.
- **Un tableau de toutes les métadonnées** d'un fichier, avec filtre, copie de la valeur et copie comme champ :
  `Alt+F3` · `⌥F3`, `M` dans la visionneuse (`F3`), un bouton dans l'aperçu rapide, un onglet dans les propriétés.
- **Regrouper des fichiers par métadonnées** (par exemple `[=@taken;YM]` – un dossier par mois), **Select if…** avec
  des conditions sur les métadonnées (_Photos sans date de prise de vue_, _Photos avec GPS_) et **recherche par
  métadonnées** (jusqu'à trois conditions, comme `Model` contient `X-T5`).

ExifTool **ne fait pas partie de Files and Folders**. Il faut la version 12.38 ou plus récente : sous macOS, l'avis
affiché dans la boîte de dialogue l'installe avec Homebrew après un clic (`brew install exiftool`), sinon prenez le
paquet sur exiftool.org ; sous Linux `sudo apt install libimage-exiftool-perl` ou
`sudo dnf install perl-Image-ExifTool` ; sous Windows, prenez le paquet sur exiftool.org et renommez
`exiftool(-k).exe` en `exiftool.exe`. Seuls les fichiers locaux sont lus (ni sur les serveurs ni dans les archives).
Sous KDE, `Alt+F3` ouvre le menu de fenêtre du bureau – donnez-y un autre raccourci à l'action.

![Renommage multiple avec un champ de métadonnées : le modèle « [=@taken]_[C].[E] » donne aux photos un nom fait de la date de prise de vue et d'un compteur](docs/screenshots/readme/metadata.png)

## Rechercher dans un onglet

**Les résultats de recherche arrivent dans un onglet manipulable comme un dossier.**
Recherchez par nom (glob ou regex), contenu, taille, date et profondeur ; les résultats apparaissent au fil de la
recherche. Copiez, déplacez, supprimez, renommez ou affichez les résultats directement, sautez vers le dossier d'un
résultat ou relancez la recherche. Conservez vos recherches fréquentes comme modèles.

`Alt+F7` rechercher · `Ctrl+Maj+F7` relancer la recherche · `Alt+F10` trouver un dossier · macOS : `⌥F7` · `⌘⇧F7` · `⌥F10`

![Recherche de *.jpg : 22 résultats dans un onglet dédié avec une colonne Dossier](docs/screenshots/readme/search.png)

## Vue à plat

**Tous les fichiers sous un dossier dans une seule liste.**
Comme la vue arborescente à plat de Total Commander : tous les fichiers de tous les sous-dossiers dans le même onglet,
avec une colonne _Chemin_. Triez-les, sélectionnez-les, copiez-les, supprimez-les ou renommez-les à travers tous les
sous-dossiers en une fois. La même touche rétablit la vue normale.

`Ctrl+B` · macOS : `⌘B`

![Vue à plat du dossier photo : 36 entrées provenant du dossier et de ses sous-dossiers Edited, Panorama et Videos](docs/screenshots/readme/flat-view.png)

## Aperçu d'images

**Trouvez une photo en la regardant.**
Une touche transforme la fenêtre à deux panneaux en grille de vignettes, comme un explorateur photo : une arborescence
à gauche, des tuiles redimensionnables au curseur (ou `Ctrl` + molette), et en option toutes les images des
sous-dossiers. Un double-clic affiche l'image en grand – dans la fenêtre ou en plein écran (`F` bascule), les flèches
font défiler. Sélectionnez des images pour les copier, déplacer ou supprimer comme d'habitude ; la même touche (ou
`Échap`) ramène les panneaux exactement comme ils étaient. Les vignettes sont générées en arrière-plan (la demande la
plus récente d'abord) et mises en cache ; les fichiers RAW d'appareil photo affichent leur aperçu intégré.

`Ctrl+Maj+I` · macOS : `⌘⇧I`

## Doublons et images similaires

**Libérez de l'espace sans crainte : des règles décident quelle copie conserver.**
Trouvez les fichiers de contenu identique (SHA-256, ou octet par octet en option), les **images similaires** (autre
taille, qualité ou format) ou les bandes dessinées similaires. Des règles comme _garder le plus ancien_, _le chemin le
plus court_, _la plus haute résolution_ ou _pas celui nommé « copy »_ marquent le reste ; les liens physiques sont
reconnus comme un même fichier. Vérifiez chaque groupe avec des vignettes, puis envoyez à la corbeille, supprimez
définitivement ou déplacez dans un dossier – chaque copie est re-comparée juste avant.

`Alt+Maj+F7` · `Alt+↓` / `Alt+↑` groupe suivant / précédent · macOS : `⌥⇧F7` · `⌥↓` / `⌥↑`

![Images similaires : un original et sa copie retouchée côte à côte en vignettes, la liste marque la plus petite copie pour suppression](docs/screenshots/readme/duplicates.png)

## Espace disque

**Voyez d'un coup d'œil ce qui remplit votre disque.**
Analysez les dossiers sélectionnés, le dossier sous le curseur ou tout le lecteur. La liste affiche les tailles avec
des barres de proportion, l'autre panneau trace des anneaux ou des tuiles. Entrez dans les dossiers avec `Entrée`,
listez les plus gros fichiers, rassemblez ce qui peut partir dans tous les dossiers et supprimez-le avec `F8`.

`Ctrl+Maj+D` · macOS : `⌘⇧D`

![Espace disque du dossier personnel : liste triée par taille avec barres de proportion et graphique en anneau ; deux dossiers marqués pour suppression](docs/screenshots/readme/disk-usage.png)

## Archives comme dossiers

**Ouvrez ZIP, TAR, 7z et RAR comme n'importe quel autre dossier.**
Appuyez sur `Entrée` sur une archive pour la parcourir ; affichez (`F3`) et ouvrez les fichiers qu'elle contient,
copiez-les au dehors. Compressez en ZIP, 7z, TAR ou TAR.GZ et extrayez, y compris avec mot de passe (ZIP AES/ZipCrypto,
7z, RAR) conservé uniquement en mémoire. Les archives externes sont traitées comme hostiles : pas de zip-slip, pas de
zip-bombes.
ZIP, TAR et TAR.GZ sont modifiables : copiez ou déplacez des fichiers dedans (`F5`/`F6`, glisser-déposer), supprimez
des entrées (`F8`) et créez des dossiers (`F7`). L'archive est réécrite dans un fichier temporaire puis remplacée une
fois l'opération achevée – les entrées non modifiées restent identiques au bit près, une annulation laisse l'original
intact. 7z et RAR restent en lecture seule.

`Entrée` ouvrir · `Alt+F5` compresser · `Alt+F9` extraire · `F5`/`F6`/`F8`/`F7` vers ou dans un ZIP/TAR · macOS : `Entrée` · `⌥F5` · `⌥F9`

![Dans « Italy 2026 best of.zip » : dossiers et photos de l'archive](docs/screenshots/readme/archives.png)

## Serveurs FTP, FTPS et SFTP

**Votre espace web comme un dossier dans le panneau.**
Connectez-vous à des serveurs FTP, FTPS et SFTP et travaillez dessus comme sur un dossier local : onglets, historique,
copie et déplacement dans les deux sens en tâches, suppression, renommage, visualisation. Mots de passe et phrases
secrètes de clés restent **uniquement dans le trousseau du système** (Trousseau macOS, Gestionnaire d'informations
d'identification Windows, Secret Service). Les clés d'hôte SSH et certificats FTPS sont vérifiés ; le FTP non chiffré
est clairement signalé.

`Ctrl+K` · macOS : `⌘K`

![Le panneau droit affiche le dossier example.org sur le serveur SFTP « My server »](docs/screenshots/readme/servers.png)

## Visionneuse et aperçu rapide

**Consultez les fichiers sans lancer un autre programme.**
`F3` affiche du texte (avec recherche et détection d'encodage), de l'hexadécimal et des images. L'aperçu rapide affiche
dans l'autre panneau le fichier sous le curseur à mesure que vous parcourez la liste. _Propriétés_ affiche les dates,
permissions et propriétaire.

`F3` voir · `Ctrl+Q` aperçu rapide · `Alt+Entrée` propriétés · macOS : `F3` · `⌃Q` · `⌘I`

![Aperçu rapide : le panneau gauche affiche la photo sous le curseur du panneau droit](docs/screenshots/readme/viewer.png)

### Éditeur intégré

**Modifiez un fichier texte sans quitter l'application.**
Chaque fichier s'ouvre dans sa propre fenêtre, aux couleurs de votre thème : coloration syntaxique, rechercher et
remplacer, plusieurs curseurs, annulation. L'encodage, les fins de ligne, les permissions et les attributs sont
conservés, ou vous en choisissez d'autres en bas. Si un autre programme modifie le fichier entre-temps, rien n'est
écrasé sans demander. `F4` ouvre toujours votre propre éditeur.

`Ctrl+F4` · macOS : `⌘F4` · dans la version navigateur : `F4`, dans un onglet du navigateur

![L'éditeur intégré devant la fenêtre principale en bleu Norton : docker-compose.yml avec coloration syntaxique](docs/screenshots/readme/editor.png)

## Comparer des fichiers

**Deux fichiers côte à côte, les différences en couleur.**
Numéros de ligne, lignes modifiées, ajoutées et supprimées ; ignorer les espaces ou la casse ; fichier entier ou
uniquement les différences, `F7` passe à la suivante. Les fichiers binaires sont comparés octet par octet – ou envoyez
les deux fichiers à FileMerge, WinMerge ou Meld.

Sélectionnez deux fichiers – dans un panneau, ou un de chaque côté – puis _Fichier ▸ Comparer les fichiers…_

![Comparaison de tsconfig.json avec tsconfig.spec.json : trois différences mises en couleur](docs/screenshots/readme/compare.png)

## Comparer et synchroniser des dossiers

**Quels fichiers diffèrent – et rendre les deux côtés identiques.**
`Maj+F2` marque ce qui manque ou est plus récent de l'autre côté (premier niveau, comme Total Commander). _Fichier ▸
Synchroniser les dossiers…_ (`Ctrl+Maj+S` / `⌘⇧S`) compare les deux dossiers avec tous leurs sous-dossiers – taille et
date avec tolérance (FAT/SMB : 2 s, option pour ignorer un décalage d'une heure), ou octet par octet en option – et
propose une action par ligne : copier →, copier ←, supprimer, rien. Modifiez-les aux flèches, `Suppr` et `Espace`,
vérifiez le résumé, lancez. Les copies passent par des fichiers temporaires, les suppressions vont à la corbeille, et
rien de ce qui a changé depuis la comparaison n'est écrasé. Les noms en NFC et NFD (macOS) et – lorsque le système
ignore la casse – `A.txt` et `a.txt` sont reconnus comme un même fichier.

![Synchroniser les dossiers : le dossier photo face à sa sauvegarde, onze fichiers à copier à droite et un à gauche](docs/screenshots/readme/sync.png)

## Regrouper des fichiers et nettoyer des dossiers

**Mettez de l'ordre dans un dossier encombré en une étape.**
_Regrouper les fichiers_ déplace ou copie les fichiers dans des dossiers créés à partir de leurs noms (le nom avant un
numéro séquentiel, le premier mot, le texte avant un tiret, les premières lettres) – avec aperçu. _Nettoyer les
dossiers_ évalue chaque dossier marqué – ou, sans sélection, chaque dossier contenu dans celui affiché : un _résidu_ ne
contient que des dossiers vides et des fichiers annexes et part en bloc, un dossier avec contenu reste – et la fenêtre
explique pourquoi (« 3 fichiers · 1,8 Go (.cbr) »). Le profil _Dossiers vides uniquement_ est sûr partout ; _Résidus de
release_ traite aussi `.nfo`, `.sfv` et les échantillons vidéo comme annexes (un « sample » de plus de 300 Mio est un
film et garde son dossier ; `sample-contract.docx` est un document et reste ; les sous-titres ne partent qu'avec un tel
résidu – seuls ou à côté d'un film ils comptent comme contenu – tout comme les images d'une release : celles dans un
dossier `Proof` et celle portant le nom du dossier ; un dossier photo reste) ; _Personnalisé_ accepte vos propres noms
et motifs comme `*.bak`. Tout va à la corbeille par défaut, chaque résidu en une seule entrée. _Créer des dossiers_
crée de nombreux dossiers depuis un modèle.
_Regrouper les séries par saison_ rassemble les épisodes d'un ou plusieurs dossiers de séries marqués – y compris depuis
les sous-dossiers de release – et les copie (ou déplace) dans `S01`, `S02` … de l'autre côté, dans le dossier de la
série ou dans un dossier portant son nom, en reconnaissant `S01E01`, `1x01` et équivalents ; les échantillons et `.nfo`
sont écartés, et après un déplacement les dossiers de release vidés peuvent partir à la corbeille.

`Alt+G` regrouper · `Alt+Maj+G` séries par saison · `Ctrl+Alt+R` nettoyer · `Ctrl+F7` plusieurs dossiers · macOS : `⌥G` · `⌥⇧G` · `⌘⌥R` · `⌘F7`

![Regrouper les fichiers : quatre photos vont dans le dossier IMG, montré en aperçu](docs/screenshots/readme/organize.png)

![Nettoyer les dossiers : trois dossiers de release ne contenant que des fichiers .nfo et des échantillons sont des résidus, les bandes dessinées restent](docs/screenshots/readme/clean-folders.png)

## Télécharger depuis des URL

**Collez des adresses, choisissez le dossier du panneau gauche ou droit, appuyez sur Télécharger.**
Files and Folders confie chaque adresse à [yt-dlp](https://github.com/yt-dlp/yt-dlp) et suit le téléchargement comme
une tâche : progression par adresse, annulation (y compris du `ffmpeg` lancé), _Réessayer_ pour les échecs. Des
préréglages couvrent les cas courants – _Meilleure vidéo_, _Vidéo jusqu'à 1080p (mp4)_, _Audio uniquement (mp3)_ – et le
nom du fichier provient d'un modèle avec aperçu. Pendant la réception, la liste affiche une seule ligne en italique avec
son futur nom et une barre de progression – à la place des fichiers `.part` et `.ytdl` de yt-dlp (paramètre _Afficher
les téléchargements comme le fichier final_). Seules des adresses `http`/`https` simples sont acceptées, sans champ
d'options yt-dlp libres : le programme est lancé directement, jamais via un shell, et n'écrit que dans le dossier choisi.

yt-dlp **ne fait pas partie de Files and Folders** – installez-le vous-même (`brew install yt-dlp ffmpeg deno`,
`winget install yt-dlp.yt-dlp`, `pipx install yt-dlp`) ; `ffmpeg` est nécessaire pour l'audio et la fusion, un moteur
JavaScript tel que `deno` pour YouTube. La fenêtre indique ce qui a été détecté. Il vous appartient de disposer du droit
de télécharger les contenus.

`Ctrl+Alt+U` · macOS : `⌘⌥U`

![Télécharger depuis des URL : dossier cible, trois adresses dont une refusée, préréglage Meilleure vidéo et modèle de nom de fichier](docs/screenshots/readme/url-download.png)

## Nettoyer le Mac avec Mole

**Voyez ce qu’un nettoyage supprimerait – avant que quoi que ce soit ne soit supprimé.** _(macOS)_
Files and Folders pilote [Mole](https://github.com/tw93/Mole), l’outil de nettoyage libre `mo clean`. Son aperçu
devient un tableau – zone, chemin, taille, le plus gros d’abord – avec, en dessous, les remarques de Mole et son
propre total. _Afficher dans le panneau_ saute à un élément, _Protéger_ l’ajoute à la liste de protection de Mole.
_Nettoyer…_ demande encore une fois et dit ce que cela signifie : Mole supprime définitivement et vide la
corbeille. L’exécution est une tâche que vous pouvez annuler.

Mole **ne fait pas partie de Files and Folders**. S’il manque, la boîte de dialogue propose de l’installer avec
Homebrew (`brew install mole`) – un clic, et rien ne se passe sans lui ; les mises à jour restent chez Homebrew.
L’application n’utilise jamais `sudo` et ne demande jamais de mot de passe : les caches système restent intacts, et
sur un Mac où `sudo` fonctionne sans mot de passe, la boîte de dialogue vous renvoie au terminal.

Menu _Commands → Nettoyer le Mac (Mole)…_ ou la palette de commandes.

![Nettoyer le Mac avec Mole : l’aperçu sous forme de tableau avec zone, chemin et taille, les remarques et le total de Mole et les boutons Afficher dans le panneau, Protéger et Nettoyer](docs/screenshots/readme/mole.png)

## Ligne de commandes

**Une ligne de commandes sous les panneaux – dans le dossier affiché.**
Tapez une commande, appuyez sur `Entrée` ; la sortie défile dessous, l'historique retient vos commandes.
`Ctrl+Maj+Entrée` insère les noms sélectionnés, correctement échappés pour votre shell. Pour les programmes interactifs,
_Ouvrir un terminal ici_ lance votre vrai terminal.

`Maj+F11` · macOS : `⇧F11`

![La ligne de commandes avec la sortie de git status dans le dossier photo](docs/screenshots/readme/shell.png)

## Terminal

**Un vrai terminal sous les panneaux – pour tout ce que la ligne de commandes ne peut pas faire.**
`vim`, `htop`, `ssh` avec son invite de mot de passe, un afficheur paginé, des couleurs : le terminal lance votre shell
(zsh, bash, fish ; PowerShell ou cmd sous Windows) dans le dossier du panneau actif. Plusieurs terminaux en onglets,
deux côte à côte, recherche dans la sortie, copier et coller. Tant que vous tapez dedans, chaque touche va au shell –
`F5` ne copie rien. _Aller dans le dossier du panneau actif_ écrit le `cd` à votre place et vous laisse appuyer sur
`Entrée` ; le terminal ne change jamais de lui-même le dossier d'un panneau. Il peut être désactivé dans les paramètres.

`Ctrl+J` · macOS : `⌘J` l'affiche et le masque, `Ctrl+Maj+J` · `⌘⇧J` bascule entre la liste de fichiers et le terminal.

![Deux terminaux côte à côte sous les panneaux, la recherche a trouvé README deux fois](docs/screenshots/readme/terminal.png)

## Menu Démarrer

**Votre propre lanceur pour programmes, scripts et dossiers.**
Construisez un menu avec sous-menus et attribuez vos raccourcis aux entrées. Les paramètres fonctionnent comme dans
Total Commander : `%P%N` le fichier sous le curseur, `%S` tous les fichiers sélectionnés, `%T` le dossier de l'autre
panneau. Les programmes sont lancés directement – jamais via un shell – ou, par entrée, dans une fenêtre de terminal qui
affiche la sortie et reste ouverte.

`Alt+S` · macOS : `⌥S`

![Le menu Démarrer : VS Code, GIMP, Terminal ici, Projects, Backup drive et un sous-menu Scripts](docs/screenshots/readme/starter.png)

## Thèmes de couleurs

**Bleu Norton ? Blanc papier ? Sombre ? À vous de choisir – ou créez le vôtre.**
Vingt-sept thèmes intégrés : les huit thèmes classiques des versions précédentes (Light, Paper, Bitbucket, Cypress,
Blackboard, Coffee, Combat, Norton) plus les thèmes modernes Light, Dark, Crimson, Combat 2, G-Man, One Dark, One Dark Vivid, True Dark,
True Black, True Light, Matrix, Amber, Solarized Light, Mystico – C64 et cinq thèmes Rainglow (Bold, Earthsong, Legacy,
Heroku, Piggy). _Suivre le système_ alterne entre un thème clair et un thème sombre. L'éditeur en direct vérifie le
contraste WCAG de chaque paire de couleurs ; les thèmes s'exportent et s'importent.

_Configuration ▸ Éditeur de thèmes…_ · `Ctrl+Alt+Maj+T` thème suivant · macOS : `⌘⌃⌥T` · Origine et notes de contraste : [docs/fr/themes.md](docs/fr/themes.md)

![L'éditeur de thèmes de couleurs avec le thème Norton sélectionné et le contrôle de contraste réussi](docs/screenshots/readme/themes.png)

### Modifier les couleurs en direct

**Pointez, modifiez, voyez le résultat aussitôt.**
Un petit éditeur dans sa propre fenêtre : l'application reste telle quelle à côté et montre immédiatement chaque
mouvement d'un curseur. Le **pointeur** nomme les couleurs de la zone cliquée : texte, arrière-plan, ligne. Zone de
couleur, curseurs, HEX, RGB et HSL, couleurs déjà utilisées par le thème, **pipette** pour l'application et (macOS,
Windows) pour tout l'écran ; le contraste est vérifié au fur et à mesure. Annuler revient sur un glissement entier. Les
thèmes intégrés ne changent jamais : vous travaillez sur une copie.

_Affichage ▸ Thème de couleurs ▸ Modifier les couleurs en direct…_ · Pointeur `Ctrl+Maj+E` · macOS : `⌘⇧E`

![L'éditeur de couleurs en direct à côté de la fenêtre principale en bleu Norton : le pointeur nomme les couleurs de la liste de fichiers](docs/screenshots/readme/live-colour-editor.png)

Les vingt-sept thèmes :

![La fenêtre principale dans les vingt-sept thèmes de couleurs](docs/screenshots/colour-schemes-overview.png)

## Et plus encore

Les petits détails qui font gagner du temps chaque jour :

- **Filtre rapide par onglet** – tapez `*.jpg -thumb` et la liste n'affiche que ce qui correspond (`Ctrl+Alt+F` ·
  `⌘⌥F`) ; fichiers cachés affichés ou masqués (`Ctrl+H` · `⌘⇧.`)
- **Colonnes et vues par onglet** – choisissez les colonnes de la liste et leur ordre (clic droit sur l'en-tête de
  colonne, ou _Affichage → Colonnes_) : extension, taille, modifié, créé, dernier accès, permissions, type – pour les
  deux panneaux et tous les onglets, les largeurs restant par onglet. Chaque onglet affiche son dossier en mode
  _complet_ (`Ctrl+F2` · `⌘1`), _compact_ avec les noms côte à côte (`Ctrl+F1` · `⌘2`) ou en _vignettes_
  (`Ctrl+Maj+F1` · `⌘3`) – mêmes curseur, sélections et touches dans les trois modes
- **Tailles de dossiers** – `Espace` sur un dossier le marque et calcule sa taille, `Alt+Maj+Entrée` le fait pour tous
  les dossiers marqués (annulable, les liens symboliques ne sont pas suivis)
- **Menu dossier ▾** – lecteurs avec système de fichiers et espace libre, serveurs, favoris (`Ctrl+D` · `⌘D`) et
  dossiers récemment visités dans un seul menu (`Alt+F1` / `Alt+F2`)
- **Historique par onglet** – précédent et suivant avec position du curseur et du défilement (`Alt+←` / `Alt+→` · `⌘[` /
  `⌘]`, également boutons de souris 4/5)
- **Marquer par motif** – _Étendre / Réduire la sélection_ par jokers ou regex et préréglages en un clic par type de
  fichier (images, vidéos, documents … ; `Num+` / `Num−`)
- **Agents IA (MCP)** – un client MCP sur votre ordinateur (Claude Desktop, Claude Code) peut voir les panneaux et les
  fichiers marqués, utiliser la recherche, l'espace disque, les doublons et la comparaison de dossiers, et _proposer_ de
  copier, déplacer, renommer ou supprimer : la fenêtre normale s'ouvre avec la liste complète et rien ne change tant que
  vous n'y confirmez pas. Désactivé par défaut, local uniquement, aucun outil pour le shell ou l'ouverture de fichiers –
  voir [docs/fr/mcp.md](docs/fr/mcp.md)
- **Sélectionner si…** – sélection conditionnelle selon les fichiers associés dans le même dossier (p. ex. _tous les
  films et leurs pochettes lorsqu'une pochette existe_, films sans pochette, RAW sans JPEG), comparaison avec l'autre
  panneau, taille, date/âge et règles de nommage, avec aperçu en direct et modèles enregistrés (`Ctrl+Alt+S` · `⌘⌥S`)
- **Presse-papiers** – noms ou chemins complets des entrées marquées, y compris en JSON (`Ctrl+Alt+N` / `Ctrl+Alt+C` ·
  `⌘⌥N` / `⌘⌥C`)
- **Menu contextuel** adapté à la sélection (`Maj+F10`), barre de menus avec toutes les actions – native sur macOS
- **Nouveaux fichiers et dossiers imbriqués** – `Maj+F4` crée un fichier, `F7` accepte `a/b/c`, et après `S01`, `S02` il
  suggère `S03`
- **Respectueux de la vie privée** – aucun compte, aucune télémétrie, rien ne contacte de serveur ; les mots de passe
  serveur vivent dans votre trousseau système, les mots de passe d'archive uniquement en mémoire
- **Vérifier les mises à jour** – interroge GitHub pour la dernière version uniquement lorsque vous choisissez
  _Aide → Vérifier les mises à jour…_ (macOS : menu de l'application), ou une fois par jour si vous l'activez dans les
  paramètres ; vous téléchargez vous-même la nouvelle version
- **Conçu avec l'accessibilité en tête** – chaque dialogue, menu et liste fonctionne au clavier seul ; rôles et annonces
  ARIA sont en place, mais l'application n'a pas encore été testée avec un lecteur d'écran

Et les outils plus conséquents :

- **Modifier les attributs** – permissions (en octal ou par bit), attributs Windows, _caché_ macOS, horodatages ; sur de
  nombreuses entrées à la fois et en option sur le contenu des dossiers (`Ctrl+Maj+F2` · `⌘⇧F2`)
- **Sommes de contrôle** – créer et vérifier des listes SHA-256/SHA-512/SHA-1/MD5 (compatibles `sha256sum`)
- **Glisser-déposer** entre panneaux, depuis et vers Finder/Explorateur/votre gestionnaire de fichiers ; avec
  `Ctrl+Maj` (`⌘⌥`) pour créer des liens symboliques
- **Images du navigateur** – faites glisser une image d'une page web dans un panneau : elle est téléchargée et
  enregistrée à cet endroit (macOS ; ne remplace jamais un fichier)
- **Actualisation automatique** – les modifications faites par d'autres programmes apparaissent en moins d'une seconde
- **Outils externes** et _Ouvrir un terminal ici_ / _Afficher dans le Finder/l'Explorateur_ – lancés sans shell
- **Personnalisable** – barre de boutons, types de fichiers, raccourcis par OS ; fenêtre de paramètres avec recherche,
  export et import
- **Import depuis la version précédente** (_files-and-folders-mr_) : raccourcis, boutons, thèmes de couleurs, outils …
- **41 langues** – Bosanski, Català, Čeština, Crnogorski, Cymraeg, Dansk, Deutsch, Eesti, English, Español, Euskara,
  Français, Gaeilge, Galego, Hrvatski, Íslenska, Italiano, Latviešu, Lëtzebuergesch, Lietuvių, Magyar, Malti,
  Nederlands, Norsk, Polski, Português, Română, Shqip, Slovenčina, Slovenščina, Srpski, Suomi, Svenska, Türkçe,
  Ελληνικά, Беларуская, Български, Македонски, Русский, Српски, Українська. L’application suit la langue du système ou
  celle choisie dans les réglages et change aussitôt. La plupart sont des traductions automatiques, pas encore relues
  par des locuteurs natifs – les corrections sont les bienvenues
- Réactif avec les **lecteurs lents et réseau** (cache de listage, rien ne bloque la fenêtre)

La liste complète avec tous les détails se trouve dans [docs/fr/features.md](docs/fr/features.md).

## Installation

**La version 1.22.0** est disponible sur la [page des versions GitHub](https://github.com/krocon/files-and-folders-tauri/releases) ;
vous pouvez aussi compiler l'application vous-même (voir [Développement](#développement)) :

| OS      | Minimum                                               | Paquet                                       |
| ------- | ----------------------------------------------------- | -------------------------------------------- |
| macOS   | 12 Monterey (Apple Silicon et Intel)                  | `.dmg` (universel)                           |
| Windows | 10 / 11 (x64)                                         | `-setup.exe` (sans droits admin) ou `.msi`   |
| Linux   | WebKitGTK 4.1 – Ubuntu 22.04+, Debian 12+, Fedora 36+ | `.deb`, `.rpm`, `.AppImage`                  |

L'application macOS est signée avec un Apple Developer ID et notarisée par Apple. Les installeurs Windows ne sont
**pas encore signés** : dans SmartScreen, choisissez _Informations complémentaires_ → _Exécuter quand même_.

### Sur un serveur (Unraid, Docker)

Le même gestionnaire de fichiers pour les partages d'un NAS, utilisé dans le navigateur :
`ghcr.io/krocon/files-and-folders` (amd64, arm64), publié avec chaque version. Le partage système est verrouillé,
les disques individuels sont masqués, d'autres dossiers peuvent être verrouillés, les fichiers supprimés vont dans un
`.Recycle.Bin` de leur partage et un mot de passe est obligatoire. Guide : [docs/unraid.md](docs/unraid.md), tous les
réglages : [docs/server.md](docs/server.md) (en anglais).

## Raccourcis clavier (sélection)

Tous les raccourcis sont modifiables dans **Raccourcis clavier…** (`Ctrl+Maj+K` / `⌘⇧K`) ; la palette de commandes
(`Ctrl+Maj+P` / `⌘⇧P`) liste chaque action.

| Action                                           | Windows / Linux                       | macOS                   |
| ------------------------------------------------ | ------------------------------------- | ----------------------- |
| Voir                                             | `F3`                                  | `F3`                    |
| Éditer (outil `edit`)                            | `F4`                                  | `F4`                    |
| Modifier dans l'éditeur intégré                  | `Ctrl+F4`                             | `⌘F4`                   |
| Copier / Déplacer                                | `F5` / `F6`                           | `F5` / `F6`             |
| Créer un dossier                                 | `F7`                                  | `F7`                    |
| Supprimer (corbeille) / supprimer définitivement | `F8` / `Maj+F8`                       | `F8`, `⌘⌫` / `⌘⌥⌫`      |
| Renommer dans la liste / boîte de dialogue       | `F2` / `Maj+F6`                       | `F2` / `⇧F6`            |
| Renommage multiple                               | `Ctrl+M`                              | `⌘F6`                   |
| Afficher les métadonnées                         | `Alt+F3`                              | `⌥F3`                   |
| Palette de commandes – actions, dossiers, fichiers | `Ctrl+Maj+P`                        | `⌘⇧P`                   |
| Menu Actions ▴ / menu Démarrer ▴                 | `Alt+A` / `Alt+S`                     | `⌥A` / `⌥S`             |
| Rechercher                                       | `Alt+F7`                              | `⌥F7`                   |
| Trouver un dossier (changer de répertoire)       | `Alt+F10`                             | `⌥F10`                  |
| Comparer des dossiers (marquer) / synchroniser   | `Maj+F2` / `Ctrl+Maj+S`               | `⇧F2` / `⌘⇧S`           |
| Vue à plat (tous les fichiers dessous)           | `Ctrl+B`                              | `⌘B`                    |
| Aperçu d'images (tuiles, grande vue)             | `Ctrl+Maj+I`                          | `⌘⇧I`                   |
| Vue complète / compacte / vignettes de l'onglet  | `Ctrl+F2`, `Ctrl+F1`, `Ctrl+Maj+F1`   | `⌘1`, `⌘2`, `⌘3`        |
| Marquer / démarquer                              | `Espace`, `Inser`                     | `Espace`                |
| Sélectionner si… (sélection conditionnelle)      | `Ctrl+Alt+S`                          | `⌘⌥S`                   |
| Changer de panneau                               | `Tab`                                 | `Tab`                   |
| Nouvel onglet / fermer l'onglet                  | `Ctrl+T` / `Ctrl+W`                   | `⌘⌥T` / `⌘⌥W`           |
| Inverser les panneaux (avec tous les onglets)    | `Ctrl+U` (`Ctrl+Maj+U`)               | `⌘U` (`⌘⇧U`)            |
| Cible = source / ouvrir dans l'autre panneau     | `Ctrl+Alt+O` / `Ctrl+←`, `Ctrl+→`     | `⌘⌥O` / `⌘⌥←`, `⌘⌥→`    |
| Déplacer l'onglet à gauche / à droite            | `Ctrl+Maj+PgUp` / `Ctrl+Maj+PgDn`     | `⌃⇧PgUp` / `⌃⇧PgDn`     |
| Créer un lien                                    | `Ctrl+Maj+F5`                         | `⌘⇧F5`                  |
| Aller au chemin                                  | `Ctrl+L`                              | `⌘L`                    |
| Afficher / masquer les fichiers cachés           | `Ctrl+H`                              | `⌘⇧.`                   |
| Aperçu rapide                                    | `Ctrl+Q`                              | `⌃Q`                    |
| Compresser / extraire                            | `Alt+F5` / `Alt+F9`                   | `⌥F5` / `⌥F9`           |
| Regrouper les séries par saison                  | `Alt+Maj+G`                           | `⌥⇧G`                   |
| Trouver les doublons / groupe suivant, précédent | `Alt+Maj+F7` / `Alt+↓`, `Alt+↑`       | `⌥⇧F7` / `⌥↓`, `⌥↑`     |
| Propriétés / modifier les attributs              | `Alt+Entrée` / `Ctrl+Maj+F2`          | `⌘I` / `⌘⇧F2`           |
| Ouvrir un terminal ici                           | `Ctrl+Maj+C`                          | `⌘⇧C`                   |
| Se connecter à un serveur                        | `Ctrl+K`, `Ctrl+N`                    | `⌘K`, `⌘N`              |
| Ligne de commandes                               | `Maj+F11`                             | `⇧F11`                  |
| Terminal / liste ↔ terminal                      | `Ctrl+J` / `Ctrl+Maj+J`               | `⌘J` / `⌘⇧J`            |
| Plein écran                                      | `F11`                                 | `⌃⌘F` (menu _Fenêtre_)  |
| Paramètres                                       | `Ctrl+,`                              | `⌘,`                    |

Le tableau complet se trouve dans [docs/fr/features.md](docs/fr/features.md).

## Personnalisation

Tout est enregistré en JSON dans le dossier de configuration de l'application et modifiable directement dans
l'interface :

- **Couleurs** – fenêtre _Thèmes de couleurs…_ avec aperçu en direct ; les thèmes s'exportent en `<name>.theme.json` et
  se réimportent (l'ancien format `--fnf-*` des versions précédentes est également reconnu).
- **Raccourcis** – par OS (`macos`, `windows`, `linux`), surcharges dans `keymap.json`. Une action peut avoir plusieurs
  raccourcis, et les séquences comme `⌃K F6` sont prises en charge.
- **Outils externes** – `tools.json` : `program` + tableau `args` avec variables comme `{file}`, `{files}`, `{dir}`,
  `{targetDir}` ; `shortcut` optionnel. Exemple :

  ```json
  { "id": "edit", "label": "Edit", "program": "code", "args": ["{files}"] }
  ```

- **Actions de double-clic** – menu _Configuration_ ou menu _Actions_ → _Actions de double-clic…_ : des règles associant
  un motif de fichier, une confirmation oui/non facultative et une commande (`*.js` → `node %N`) déterminent ce que fait
  un double-clic sur un fichier correspondant au lieu de l'ouvrir – avec ou sans touches maintenues, afin que
  Maj+double-clic lance `node %N` tandis qu'un double-clic simple continue d'ouvrir le fichier (une règle exige
  exactement ses touches ; les marques du premier clic sont rétablies). Le programme s'exécute dans le dossier du
  fichier, en arrière-plan ou dans une fenêtre de terminal qui affiche sa sortie et reste ouverte ; les noms de fichiers
  ne deviennent jamais de la syntaxe shell. Chaque règle correspondante figure aussi dans le menu contextuel du fichier
  (_Exécuter : node %N_) et dans la palette de commandes. Préinstallé : `node %N` pour `*.js *.mjs *.cjs` dans une
  fenêtre de terminal (⌘/Ctrl+double-clic). La boîte de dialogue inclut sa propre aide. Stocké dans `file-actions.json`.
- **Menu Démarrer** – menu _Démarrer_, bouton _Démarrer ▴_ à côté de _Actions ▴_ ou `Alt+S` : vos propres raccourcis de
  lancement (programmes, scripts, dossiers, sous-menus), édités via _Modifier le menu Démarrer…_ et enregistrés dans
  `starter.json`. Paramètres identiques à Total Commander – `%P%N` fichier sous le curseur, `%N` nom, `%O`/`%E` nom sans
  extension / extension seule, `%P`/`%T` dossier du panneau actif/autre, `%S` toutes les entrées marquées ; chaque mot
  est un argument, rien ne passe par un shell. Chaque entrée peut disposer de son propre raccourci.
- **Boutons** – _Configuration des boutons…_ (menu _Configuration_) : pour chaque jeu de modificateurs (aucun, `Maj`,
  `Ctrl`/`⌘`, `Alt`), les actions de la barre inférieure ; les jeux modifiés sont conservés dans `buttons.json`.
- **Types de fichiers** – _Types de fichiers…_ : catégories avec extensions, icône et couleur ; elles pilotent les icônes
  de fichiers et les préréglages de _Marquer par motif_ (`filetypes.json`, l'ancien format `[{label, extensions}]` reste
  lu).
- **Paramètres** – `settings.json` (tailles, format de date, hauteur de ligne, corbeille, dossier de démarrage, langue,
  modèles de recherche personnels…) ; toute la configuration peut être exportée et importée en un seul fichier.
- **Depuis la version précédente** – _Importer depuis Files and Folders (ancien)…_ (menu _Configuration_,
  _Paramètres ▸ Données_) lit le dossier `assets` de _files-and-folders-mr_ (le dossier du dépôt suffit), montre par
  domaine ce qui serait importé, ce qui entre en conflit et ce qui ne peut pas être transféré, et conserve un `.bak` de
  chaque fichier modifié.

## Développement

Prérequis : **Node.js** `^22.22.3` / `^24.15.0` / `>=26`, **pnpm** 10 (`corepack enable`), **Rust** stable ≥ 1.90 et
les [prérequis Tauri](https://v2.tauri.app/start/prerequisites/) de votre OS
(macOS : outils en ligne de commande Xcode ; Windows : outils de build C++ + WebView2 ; Linux : `libwebkit2gtk-4.1-dev`
et dépendances associées).

```bash
git clone https://github.com/krocon/files-and-folders-tauri.git
cd files-and-folders-tauri
pnpm install
pnpm tauri dev        # Serveur de dev Angular (port 1420) + fenêtre de bureau
```

| Tâche                                                       | Commande                                                        |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| Toutes les vérifications (format, lint, tests, build, Rust) | `pnpm check`                                                    |
| Tests frontend (Vitest)                                     | `pnpm test`                                                     |
| Tests Rust / Clippy                                         | `pnpm rust:test` / `pnpm rust:lint`                             |
| Build de release (paquets par OS)                           | `pnpm tauri build`                                              |
| Captures de chaque thème × chaque dialogue                  | `pnpm screenshots` ([docs/screenshots.md](docs/screenshots.md)) |
| Les images de ce README                                     | `pnpm screenshots:readme`                                       |

Architecture et règles : [docs/fr/architecture.md](docs/fr/architecture.md) et [CLAUDE.md](CLAUDE.md) ;
processus de release : [docs/fr/release.md](docs/fr/release.md) ; ce qui est fait et ce qui suit :
[docs/roadmap.md](docs/roadmap.md) et [docs/feature-parity.md](docs/feature-parity.md).

### Pile technique

- **Tauri 2** – enveloppe native légère, commandes étroites et validées, CSP stricte, aucun plugin système de fichiers ou shell générique
- **Rust** – listage, opérations sur fichiers, moteur de tâches, recherche, archives, observateur de fichiers, code plateforme
- **Angular 22** – composants standalone, signaux, zoneless, CSS pur avec jetons de design
- **[GuiExpert Table](https://github.com/guiexperttable/mono)** – la liste de fichiers et toutes les grilles d'aperçu
- **Font Awesome 4.5** – icônes

## Historique

FnF a débuté en 2016 comme mon terrain d'expérimentation pour les technologies web : un gestionnaire de fichiers tournant
dans le navigateur, appuyé sur un serveur Node.js pour le travail sur les fichiers. En 2025 je l'ai reconstruit avec
NestJS et Angular, et en 2026 il est devenu une vraie application de bureau – un petit programme natif, sans serveur
web local, sans onglet de navigateur.

| Année | Projet                                                                 | Stack                                                 |
| ----- | ---------------------------------------------------------------------- | ----------------------------------------------------- |
| 2016  | [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) | Node.js, Socket.IO, AngularJS – dans le navigateur    |
| 2025  | [files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) | NestJS, Angular 20 – dans le navigateur               |
| 2026  | **files-and-folders-tauri** (ce dépôt)                                 | Tauri 2, Rust, Angular 22 – application native        |

## Contribuer

Les signalements et idées sont les bienvenus sur [GitHub](https://github.com/krocon/files-and-folders-tauri/issues).
L'application évoluant rapidement, merci d'ouvrir une issue avant de démarrer une pull request conséquente.

## Licence

[MIT](LICENSE) © Marc Kronberg

Licences tierces : [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) (textes complets fournis avec l'application), vue d'ensemble dans [docs/licenses.md](docs/licenses.md).
