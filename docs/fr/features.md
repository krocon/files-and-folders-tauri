[English](../features.md) · [Deutsch](../de/features.md) · **Français** · [Español](../es/features.md) · [Polski](../pl/features.md) · [Русский](../ru/features.md)

# Files and Folders — Fonctions en détail

> Référence détaillée (français) de toutes les fonctions, des raccourcis clavier et du développement. Vue d’ensemble : [README](../../README-fr.md).

Gestionnaire de fichiers multiplateforme pour macOS, Windows et Linux inspiré de Total Commander —
construit avec **Tauri 2**, **Angular 22** (Signals, zoneless), **TypeScript**, **CSS** et un
backend **Rust**.

> **Statut :** en développement, aucune version publiée pour l’instant. Avancement : [roadmap.md](../roadmap.md), [prompts/README.md](../../prompts/README.md),
> comparaison avec la version précédente : [feature-parity.md](../feature-parity.md).

## Ce qui fonctionne

- **Structure de la fenêtre** selon [docs/ui-layout.md](../ui-layout.md) : à gauche et à droite, un en-tête de chemin (fil d’Ariane
  cliquable, aligné à droite pour les chemins longs ; étoile de favoris), une barre d’onglets, la liste de fichiers et la barre d’état
  (`marqués / total en fichiers / dossiers`) ; un séparateur commun à toutes les lignes ; en dessous, la barre de boutons (les
  fonctions non encore disponibles sont grisées, « arrive dans le Prompt … »).
- **Côté actif** = source, autre côté = cible ; un clic dans un panneau ou `Tab` bascule, avec annonce pour lecteur d’écran.
- **Actions de panneau** (Prompt 040, comme dans Total Commander) : _Inverser les panneaux_ (`Ctrl+U` / `⌘U` ; l’onglet sélectionné se déplace
  avec son historique, son curseur et son filtre), _avec tous les onglets_ (`Ctrl+Maj+U` / `⌘⇧U`), _Cible = Source_ (`Ctrl+Alt+O` / `⌘⌥O`)
  et _Ouvrir dans le panneau gauche/droit_ (`Ctrl+←/→` / `⌘⌥←/→`) : le dossier, « .. » ou l’archive sous le curseur s’y ouvre,
  et pour un fichier c’est le dossier courant ; le focus reste sur le panneau actif.
- **Onglets par panneau** : dupliquer (`+`), fermer (`−`, le dernier reste), menu contextuel (Recharger, Fermer, déplacer/dupliquer
  vers l’autre panneau, vers la gauche/droite), double-clic pour recharger, clic du milieu pour fermer ; chaque onglet conserve chemin,
  tri, largeurs de colonnes, curseur et position de défilement.
- **Session** : les onglets des deux côtés, le côté actif, le séparateur, les favoris ainsi que la taille et la position de la fenêtre sont enregistrés dans
  `session.json` dans le dossier de configuration de l’application et restaurés au démarrage ; dossier supprimé →
  dossier parent existant le plus proche avec notification ; fichier corrompu → valeurs par défaut + avertissement (ancien fichier sauvegardé en `.bad`).
- **Mémoire des dossiers** (Prompt 027) : chaque onglet mémorise le curseur, le marquage et la position de défilement de ses 50 derniers
  dossiers, même après un redémarrage (`folder-memory.json` ; seules les entrées toujours présentes sont marquées de nouveau ; jamais pour les archives,
  les serveurs ni les onglets de résultats). Paramètre _Mémoriser le curseur et le marquage par dossier_ (désactivé = oublier).
  _Regrouper des fichiers_, _Nettoyer les dossiers_, _Créer plusieurs dossiers_ et _Sélectionner si…_ s’ouvrent avec les réglages de leur dernière exécution
  (Nettoyer démarre néanmoins toujours sur la corbeille).
- **Sélection conditionnelle (« Sélectionner si… »)** (`Ctrl+Alt+S`, macOS `⌘⌥S`, Prompt 046) : marque les entrées selon des relations et
  des propriétés — par exemple tous les films avec leur jaquette lorsqu’une image de même nom existe dans le même dossier, les films sans
  jaquette, les images orphelines sans film, les photos RAW sans JPEG, les entrées sans équivalent dans l’autre panneau, ou selon la taille,
  l’âge/la date et un motif de nom (1 à 8 conditions avec ET/OU, Remplacer/Ajouter/Retirer/Restreindre, aperçu en direct,
  7 préréglages rapides et préréglages personnalisés enregistrables dans `settings.json`). Fonctionne dans les dossiers locaux, les archives,
  sur les serveurs, en vue à plat (par sous-dossier) et dans les onglets de résultats. Ce qu’une tâche en cours est en train de supprimer
  (barré) est considéré comme absent : il n’est ni marqué ni compté comme élément correspondant.
- Sans session enregistrée : les deux panneaux s’ouvrent dans le dossier personnel (Home) de l’utilisateur courant.
- **Navigation** (Prompt 003) : ligne « .. », Précédent/Suivant par onglet (y compris boutons de souris 4/5) avec curseur et position de défilement,
  curseur et marquage mémorisés par dossier, menu ▾ avec Home, favoris et dossiers récemment visités (`Alt+F1`/`Alt+F2`),
  saisie de chemin (`Ctrl/⌘+L`, `~` accepté, fichier → dossier avec le curseur placé dessus).
- **Fichiers cachés** (👁, `Ctrl+H` / `⌘⇧.`) et **filtre rapide** (⏷, `Ctrl/⌘+Alt+F`, par ex. `*.jpg -thumb`) par onglet ;
  **saisie rapide (type-ahead)** : taper des lettres saute au nom correspondant.
- **Taille des dossiers** : Espace sur un dossier le marque et calcule sa taille (annulable, ne suit pas les liens symboliques) ;
  `Alt+Maj+Entrée` pour tous les dossiers marqués.
- **Ouvrir des fichiers** avec l’application par défaut (Entrée/double-clic) ; confirmation préalable pour les exécutables.
- **Copier et déplacer** (`F5`/`F6`, Prompt 005/006) : boîte de dialogue avec comptage en direct (fichiers, dossiers, taille), dossier cible
  (champ texte + suggestions : autre panneau, onglets, favoris, récemment visités), nouveau nom pour une source unique
  (copie dans le même dossier), action par défaut en cas de fichier existant et « en arrière-plan ». S’exécute comme tâche avec progression, débit
  et temps restant (bouton Tâches, liste des tâches `Ctrl+F11` / `⌃K F6`), pause, reprise, annulation ; jamais de fichier incomplet sous son
  vrai nom. Si un fichier existe déjà : Écraser, Ignorer (par défaut), Renommer, Si plus récent, Annuler —
  aussi « pour tous ». Sur un même lecteur, le déplacement ne fait que renommer ; entre deux lecteurs, chaque fichier est d’abord copié
  puis supprimé.
- **Relancer les tâches en échec** (Prompt 048) : dans la liste des tâches, les tâches en échec et celles terminées avec des erreurs disposent
  d’un bouton _Réessayer_ (également à côté de la liste d’erreurs). Une tâche totalement échouée repart intégralement ; pour _Terminé avec
  erreurs_, seuls les éléments en échec sont repris — pour copier/déplacer, chaque fichier va dans son sous-dossier cible exact, puis les
  dossiers sources vidés disparaissent ; les entrées volontairement ignorées ou remplacées entre-temps restent intactes.
  Les délais d’attente dépassés (SMB, `os error 60`) sont désormais nommés clairement comme tels.
- **Supprimer** : `F8`/`Suppr` (macOS `⌘⌫`) vers la corbeille, `Maj+F8`/`Maj+Suppr` (macOS `⌘⌥⌫`) définitivement avec boîte de dialogue
  rouge (Entrée = Annuler) ; les entrées en lecture seule demandent confirmation. La racine, les lecteurs, le dossier personnel et les dossiers système
  exigent une seconde confirmation.
- **Créer un dossier** (`F7`, y compris `a/b/c` ; suggère `S03` après `S01`, `S02`), **Créer un fichier** (`Maj+F4`),
  **Renommer** (`Maj+F6` en boîte de dialogue, `F2` directement dans la liste ; l’extension n’est pas présélectionnée). Le curseur se place
  ensuite sur le résultat. Toutes les opérations portent sur les entrées marquées, sinon sur l’entrée sous le curseur.
- **Renommage multiple** (`Ctrl+M`/`Ctrl+F6`, macOS `⌘F6`) : motifs avec `[N]` `[E]` `[C]` `[P]` `[Q]` `[R]` `[D]` `[T]`,
  plages (`[N2-5]`), compteur, casse (jusqu’au Chicago Manual of Style), trémas/caractères risqués/espaces,
  quatre lignes de remplacement avec regex et condition « seulement si », macros, préréglages ; aperçu en direct (GuiExpert Table, 10 000 entrées)
  avec validation contre le disque. `README`, les dossiers et `.gitignore` restent intacts, `a.tar.gz` conserve `tar.gz` ; les échanges
  `a↔b` et les chaînes s’exécutent en toute sécurité sans jamais écraser. **Annuler** dans la liste des tâches ou via la palette de commandes
  (« Undo last multi rename »).
- **Regrouper des fichiers** (`Alt+G`, `Ctrl+Alt+G`) : regroupe les entrées marquées (sinon toutes les entrées affichées) par numéro séquentiel,
  séparateur tiret, premier mot, première lettre ou dans un nouveau dossier — table d’aperçu, taille minimale, ignorer les parenthèses ;
  cible `<autre panneau ou dossier source>/<Groupe>/<Nom>` par copie ou déplacement, conflits gérés via
  le dialogue du moteur de tâches.
- **Regrouper des séries par saisons** (`Alt+Maj+G`, macOS `⌥⇧G`, Prompt 045) : rassemble les vidéos du dossier courant
  **et de ses sous-dossiers** (sans liens, sans autre lecteur, sans fichiers cachés) et détecte la
  saison/l’épisode dans le nom (`S01E01`, `s1e1`, `S01.E01`, doubles épisodes, `1x01`, « Staffel 1 Folge 2 », sinon à partir du
  dossier de release) — `x264`, `1080p`, `1920x1080` ne comptent jamais. Dossier de série = les dossiers marqués, sinon le dossier
  affiché. Cible `S01`, `S02` … (modèle `S{nn}`, `Staffel {n}` …) au choix dans le dossier de l’autre panneau (par défaut),
  dans le dossier de série lui-même ou dans _autre panneau + dossier portant le nom de la série_ ; plusieurs séries vers un même
  dossier cible sont bloquées. **Copier** par défaut (`Ctrl/⌘+Entrée`), bouton pour Déplacer ;
  les accessoires (`Sample/`, `*-sample.*`, `*.nfo` …) sont ignorés, les sous-titres peuvent être inclus sur option. Aperçu avec statut
  par fichier, alertes sur les épisodes en double ou manquants et sur la présence de plusieurs séries. Après un déplacement,
  _Nettoyer les dossiers_ s’ouvre sur demande avec les dossiers de release ne contenant plus que des accessoires (corbeille, avec aperçu).
- **Nettoyer les dossiers** (`Ctrl+Alt+R`, macOS `⌘⌥R`, menu contextuel sur les dossiers et sur une sélection ; 008, 077) : prend les
  dossiers marqués (sinon le dossier sous le curseur, sinon **chaque sous-dossier** du dossier du panneau — celui-ci
  n’étant jamais supprimé) et rend **un verdict par dossier** : _Résidu_ (uniquement des dossiers vides et des accessoires — supprimé en bloc, en **une seule** entrée de corbeille),
  _partiel_ (contient du contenu, seuls les sous-dossiers vraiment vides en dessous sont supprimés) ou _conservé_ — avec motif (« 3 fichiers · 1,8 Go
  (.cbr) », « Sample supérieur à 300 MiB »). Profils : _Dossiers vides uniquement_ (par défaut la première fois, plus `.DS_Store`,
  `Thumbs.db`, `desktop.ini`), _Résidus de release_ (en plus `*.nfo`, `*.sfv`, `*.srr`, `*.md5`, `*-proof.jpg/jpeg/png`
  jusqu’à 1 MiB et les samples **uniquement vidéo** — `*-sample.mkv`, `sample.mp4` … — jusqu’à 300 MiB ; limites modifiables, des valeurs
  assouplies déplient les règles et sont signalées), _Personnalisé_ (noms/motifs, « Supprimer des fichiers selon un motif » comme
  `*.bak`). Tout ce qui n’est pas explicitement un accessoire est du contenu ; fichiers et dossiers cachés (`.git` n’est jamais parcouru), paquets (`.app`,
  `.photoslibrary` …), liens, autres systèmes de fichiers et dossiers illisibles protègent leur dossier parent ; un dossier contenant du contenu n’est pas vidé de ses accessoires (option). Les dossiers peuvent
  être désélectionnés avec Espace, les détails montrent ce qui part et ce qui reste. Corbeille par défaut, jamais au-dessus
  d’un dossier de départ, jamais le dossier personnel ni un lecteur en entier ; la tâche réévalue chaque dossier juste
  avant de le supprimer (un fichier ajouté → le dossier reste intégralement en place).
- **Créer plusieurs dossiers** (`Ctrl+F7`, macOS `⌘F7`) : modèle avec compteur (`S[C]` → `S01` … `S05`), lettre `[L]`,
  dossier parent `[P]`, casse.
- **Recherche** (`Alt+F7`, Prompt 009) : nom par glob (`*.mp3;*.flac`), regex ou texte, sensibilité à la casse, nom entier ou partie ;
  fichiers/dossiers/liens, taille, date de modification (N derniers jours, de–à), texte dans le contenu (avec limite de taille), entrées
  cachées, suivi des liens (protégé contre les cycles), profondeur max., exclusions (`.git; node_modules`), nombre max. de résultats ; modèles
  (Films, Images, Audio, Bandes dessinées …), modèles personnalisés et recherches récentes (pour la session). Les résultats s’affichent en flux continu dans un
  **onglet de résultats** (loupe, indicateur de chargement, colonne « Folder ») : marquer, copier, déplacer, supprimer comme dans un dossier,
  « Aller au fichier » (`Ctrl+Maj+G` / `⌘⇧G`) ouvre le dossier dans un nouvel onglet avec le curseur sur le fichier, Entrée sur un dossier
  également ; `Stop`, `Search again` (`Ctrl+Maj+F7`), un double-clic sur l’en-tête modifie la recherche. Les dossiers illisibles
  sont signalés ; les onglets de résultats ne sont pas enregistrés dans la session.
- **Sélecteur de dossiers** (`Alt+F10`, anciennement « Change Dir ») : tous les sous-dossiers jusqu’à une profondeur de 5 (curseur 1–10/∞), filtrage flou et
  en direct, `↑ ↓ Page↑ Page↓`, Entrée s’y rend, Échap annule.
- **Archives** (Prompt 016) : Entrée sur `.zip`, `.tar`, `.tar.gz`/`.tgz` ouvre l’archive comme un dossier (lecture
  seule, mention dans l’en-tête, entrées aux noms dangereux masquées et comptées). `F5` dans une archive extrait la
  sélection, `Alt+F9` extrait les archives marquées (au choix dans un sous-dossier portant leur nom), `Alt+F5` compresse la
  sélection en ZIP, TAR ou TAR.GZ. Les attaques Zip-Slip (`../`, chemins absolus, lecteurs), les liens dans l’archive et les bombes ZIP
  sont rejetés ; les fichiers existants déclenchent la boîte de dialogue de conflit.
- **Comparer des fichiers** (Prompt 037, menu _Fichier_, menu contextuel sur une sélection) : exactement deux fichiers marqués ou
  les fichiers sous le curseur des deux côtés ; côte à côte avec numéros de lignes, ajouts/suppressions/modifications en couleur, lignes
  identiques repliées autour de 3 lignes de contexte (_Fichier entier_ affiche tout), _Ignorer les espaces_, _Ignorer la
  casse_, `F7`/`Maj+F7` sautent à la différence suivante/précédente ; encodage et fin de ligne par côté (UTF-8 et
  Latin-1 de même contenu sont considérés identiques). Fichiers binaires : nombre d’octets divergents, plages, vue hexadécimale autour de la première
  divergence. _Ouvrir dans …_ transmet les deux fichiers à l’outil `diff` (FileMerge, WinMerge, Meld).
- **Sommes de contrôle** (Prompt 039, menu _Fichier_) : _Générer des sommes de contrôle…_ pour la sélection ou le curseur (dossiers récursivement,
  jamais les liens) — SHA-256/SHA-512/SHA-1/MD5 dans une liste unique (`CHECKSUMS.sha256`, format type `sha256sum`, noms
  relatifs) ou par fichier (`x.iso.sha256`) ; _Vérifier les sommes de contrôle_ sur un fichier `.md5/.sha1/.sha256/.sha512` ou
  `*SUMS` (format BSD pris en charge) affiche OK/modifié/manquant/illisible, les noms hors du dossier ne sont pas
  lus, bouton « Marquer les fichiers modifiés » ; _SHA-256 dans le presse-papiers_ pour le fichier sous le curseur.
- **Vue à plat** (Prompt 038, `Ctrl+B` / `⌘B`, menu _Affichage_) : affiche dans le même onglet tous les fichiers situés sous le
  dossier avec la colonne « Chemin » (relatif, « . » = le dossier lui-même, trié dossier par dossier), _Afficher les dossiers_ ajoute
  les dossiers, _Fichiers cachés_ parcourt aussi les dossiers cachés. Les liens symboliques sont affichés sans jamais être suivis (aucun cycle) ;
  limite de 100 000 entrées avec notification, `Échap` interrompt le parcours. Marquer, copier/déplacer (des noms
  identiques issus de sous-dossiers différents déclenchent le dialogue de conflit), supprimer, renommer, renommage multiple (dans le sous-dossier
  respectif), F3, compresser, sommes de contrôle, etc. fonctionnent comme dans un dossier ; la création de dossier est désactivée. Après ses propres opérations, lors de
  modifications dans le dossier racine et avec `Ctrl+R`, le listing est recalculé en arrière-plan (curseur et marquages conservés) ;
  les modifications d’autres programmes dans les sous-dossiers n’apparaissent qu’après `Ctrl+R`. Un nouvel appui sur `Ctrl+B`, _Vue normale_ ou
  `Alt+←` revient à la vue standard (curseur rétabli) ; `Entrée` sur un dossier y entre, `Retour arrière` remonte au dossier parent.
- **Doublons** (`Alt+Maj+F7`) : contenu identique (taille → SHA-256 début/fin → SHA-256 complet) ou même taille uniquement,
  avec même nom en option ; onglet de résultats avec colonne « Group », « Keep: newest / oldest / first » marque tout sauf
  un fichier par groupe, `F8` envoie à la corbeille (avertissement si aucun fichier ne devait subsister dans un groupe).
- **Utilisation du disque** (Prompt 033, `Ctrl+Maj+D` / `⌘⇧D` ; « Utilisation du disque du lecteur… » via la palette et le
  menu) : analyse les dossiers marqués, sinon le dossier sous le curseur ou le lecteur entier, sous forme de tâche en
  arrière-plan (le résultat grossit à vue, Arrêter conserve la partie déjà analysée). Onglet « Utilisation » avec la liste habituelle — triée par taille,
  colonnes _Part_ (barre) et _Objets_ —, à côté dans l’autre panneau des anneaux ou une mosaïque et le panier de collecte.
  Entrée/clic entre dans un dossier, Retour arrière/centre/fil d’Ariane en ressort, _Plus gros fichiers_ affiche les plus gros fichiers
  du sous-arbre. Les marquages s’étendent à tous les niveaux ; `F8` ou _Supprimer…_ les supprime (corbeille, contrôle de danger
  habituel, ce qui a changé depuis l’analyse reste en place), puis les totaux se mettent à jour sans nouvelle analyse. Taille allouée
  (blocs) par défaut, liens matériels comptés une fois, liens symboliques jamais suivis, autres lecteurs simplement signalés.
- **Connexions serveur** (Prompt 034, `Ctrl+K`/`Ctrl+N` / `⌘K`/`⌘N`, menu « Aller », section « Serveurs » du menu des dossiers ▾,
  `sftp://…`/`ftp://…` dans la barre de chemin) : FTP, FTPS (explicite/implicite) et SFTP comme dossiers dans un panneau — onglets,
  historique, favoris et cache identiques aux lecteurs réseau. Boîte de dialogue « Se connecter au serveur » avec liste de profils et formulaire
  (type, serveur, port, utilisateur, anonyme, fichier de clé/agent SSH, dossier initial, délai d’expiration, connexions, keepalive),
  _Tester_, _En favori_. Les mots de passe et phrases secrètes sont demandés à la connexion et enregistrés **uniquement dans le trousseau du
  système** (sans trousseau, uniquement pour la session) ; `connections.json` ne contient jamais aucun secret.
  Les clés d’hôte SSH inconnues et les certificats FTPS non approuvés affichent leur empreinte pour confirmation ; une
  clé d’hôte modifiée est rejetée ; le FTP en clair est marqué en rouge. `F5`/`F6` dans les deux sens et entre
  serveurs (en tant que tâche, fichier `.part`, conflits), `F7`, `F2`, `F8` (définitif — les serveurs n’ont pas de corbeille), `F3`
  et Entrée via une copie dans le cache de l’application, taille de dossier. Après un redémarrage, aucune connexion automatique : les onglets serveur
  affichent « Connecter ». Désactivés sur les serveurs : attributs, shell, terminal/Finder, compression/décompression, recherche,
  utilisation du disque, renommage multiple, glisser vers le système.
- **En cours de suppression** : tant qu’une tâche de suppression, de déplacement ou de nettoyage est en cours, ses entrées apparaissent
  barrées, en italique, atténuées et hachurées dans la liste ; dans la colonne _Taille_, un petit indicateur tourne avec la
  progression de la tâche (`…` pendant la planification ou l’envoi à la corbeille d’une entrée unique). Dans le graphique d’utilisation
  du disque, les segments concernés pulsent avec leur contenu ; dans le panier, ils sont barrés.
- **Marquage après le démarrage** : dès qu’une copie, un déplacement ou une suppression démarre en tâche, les entrées ne sont
  plus marquées — la sélection suivante n’embarque rien sur quoi la file d’attente travaille déjà. Les entrées en échec
  sont signalées et peuvent être relancées dans la liste des tâches ; elles ne sont pas marquées à nouveau.
- Les erreurs de fichiers individuels sont collectées et listées dans la liste des tâches ; quitter avec des tâches en cours demande confirmation.
- Les notifications en bas à droite disparaissent d’elles-mêmes après quelques secondes — de 6 à 20 selon la longueur du texte (ou
  plus tôt avec _Fermer_).
- **Lecteurs** (Prompt 011) : le menu des dossiers ▾ (`Alt+F1`/`Alt+F2`) affiche les lecteurs avec système de fichiers et espace
  libre — points de montage Linux (sans `proc`, `tmpfs`, Snaps …), `/Volumes` sous macOS, lettres de lecteurs sous Windows. Un lecteur
  réseau injoignable apparaît après 1,5 s comme « not reachable », l’interface ne se bloque pas.
- **Menu des dossiers ▾ sur deux colonnes avec filtre** : sur toute la largeur de la fenêtre, à gauche Home, lecteurs, serveurs, onglets de l’autre
  panneau et favoris, à droite les dossiers récemment visités (une seule colonne sous 720 px de largeur). Le focus est dans le
  champ de filtre : saisir filtre toutes les sections (chaque mot, insensible à la casse), `↑`/`↓` parcourent les deux
  colonnes, `→`/`←` changent de colonne, `Entrée` ouvre, `Échap` ferme. Les chemins longs sont tronqués au milieu (la fin
  reste lisible), l’infobulle affiche le chemin complet. Code : `features/workspace/folder-menu.ts`, `folder-menu-logic.ts`.
- **Afficher dans le gestionnaire de fichiers** (`Ctrl/⌘+Maj+F` : Finder `open -R`, Explorer `/select`, Linux via D-Bus
  `FileManager1`, sinon le dossier) et **Ouvrir un terminal ici** (`Ctrl/⌘+Maj+C` : Terminal macOS, Windows Terminal ou
  `cmd`, Linux `$TERMINAL` → `x-terminal-emulator` → konsole/gnome-terminal/… selon le bureau ; terminal personnalisé dans
  `tools.json`, par ex. `"terminal": {"program": "open", "args": ["-a", "iTerm", "{dir}"]}`).
- **Outils externes** : `tools.json` dans le dossier de configuration de l’application (Configuration des outils… → « Open tools.json » le crée avec les
  valeurs par défaut). Pour chaque outil : `program` + `args` (tableau, **sans shell**), variables de substitution par argument `{file}`, `{files}`,
  `{name}`, `{dir}`, `{targetDir}`, `perFile` (max. 50 lancements par appel), `fileLimit`, `shortcut`
  (notation keymap), `workingDir` (absolu après substitution). `program` est un nom nu (recherché dans `PATH`) ou
  un chemin absolu. **Recommandé : `{file}`/`{files}`** (chemins complets) plutôt que `{name}` — `{name}` en début d’argument devient
  `./-name` s’il commence par `-`. Les outils déléguant à l’application par défaut (`xdg-open`, `open` sans `-t`/`-a`, `explorer`, … ou
  `"defaultApp": true`) demandent confirmation pour les exécutables et scripts comme `Entrée`. Les entrées à l’ancien format
  (`cmd`, `para`, `$file`, `$dir`) sont converties au chargement. Les outils figurent dans la palette de commandes, le menu Actions,
  sous **Ouvrir avec un outil…** (`Ctrl/⌘+Maj+X`) et via leur raccourci ; `F4` lance l’outil `edit` (éditeur de texte macOS,
  Bloc-notes Windows, application par défaut sous Linux — pour un éditeur spécifique, saisir par ex.
  `{"id": "edit", "label": "Edit", "program": "gnome-text-editor", "args": ["{files}"]}`).
- **Presse-papiers** : noms (`Ctrl/⌘+Alt+N`) ou chemins complets (`Ctrl/⌘+Alt+C`) des entrées marquées (sinon
  curseur, dossiers inclus) sous forme de lignes ; en JSON via la palette de commandes ou le menu Actions.
- **Coller des fichiers** (`Ctrl/⌘+V`) : copie dans le dossier du panneau actif les fichiers et dossiers copiés depuis le Finder,
  l’Explorateur ou le gestionnaire de fichiers — ouvre la boîte de dialogue Copier normale (cible préremplie), Entrée lance l’opération. Aussi dans le
  menu « Édition » et le menu contextuel de la zone vide. Toujours copier, jamais déplacer ; dans les champs texte,
  `Ctrl/⌘+V` continue de coller du texte.
- **Ligne de shell** (Prompt 021, `Maj+F11`) : ligne de commande au-dessus de la barre de boutons, exécutée dans le dossier du panneau actif (dans un
  onglet de résultats : dossier de recherche ; désactivée dans une archive). Sortie en flux continu (stderr en couleur, code de sortie), Échap ou `Ctrl+C`
  interrompt avec les processus enfants ; `cd`, `cd ..`, `cd ~`, `cd -` font naviguer le panneau, `clear`/`cls` efface. ↑/↓ parcourent
  l’historique (100 commandes, `shell-history.json`), suggestions tirées de l’historique, `Ctrl/⌘+Maj+Entrée` et
  `Ctrl/⌘+Alt+Entrée` insèrent les noms/chemins marqués entre guillemets. Pipes plutôt que terminal : lancer les programmes interactifs (vim, ssh,
  top) via **Ouvrir un terminal ici**. macOS/Linux lisent une fois le `PATH` du shell de connexion (Homebrew, cargo ; zsh lit alors `.zprofile`, pas `.zshrc`), Windows
  propose `cmd.exe` ou PowerShell ; désactivable dans Paramètres › Shell.
- **Affichage** (`F3`) : texte avec numéros de lignes, recherche (`Ctrl/⌘+F`, Entrée/`F3` = occurrence suivante), retour à la ligne, encodage
  (Auto, UTF-8, UTF-16 LE/BE, Windows-1252, Latin-1), vue hexadécimale pour les binaires, images avec ajustement/zoom ;
  `←`/`→` parcourent les fichiers du panneau (le curseur suit), `Échap` ferme. Le type est détecté d’après le **contenu**
  (`bild.txt` qui est un PNG s’affiche comme image, avec avis) ; les gros fichiers n’affichent que le début (1 MiB de texte,
  4 KiB d’hexadécimal) — même un fichier de 2 Go s’ouvre instantanément.
- **Aperçu rapide** (`Ctrl+Q`, macOS `⌃Q`) : l’autre panneau affiche le fichier sous le curseur.
- **Propriétés** (`Alt+Entrée`, macOS aussi `⌘I`) : type, taille (dossier calculé en tâche via un bouton), horodatages, droits `rwxr-xr-x`
  et propriétaire ou attributs Windows, cible de lien ; bouton **Modifier…**. **Modifier les attributs** (024, `Ctrl+Maj+F2`,
  macOS `⌘⇧F2`) : permissions rwx pour propriétaire/groupe/autres, bits Set-ID/Sticky (avec avertissement), notation octale ; Windows
  Lecture seule/Caché/Système/Archive, macOS « caché » ; date de modification/d’accès (date de création sous
  Windows/macOS) à une date donnée ou « maintenant » — en sélection multiple, cases à trois états (seul ce qui est touché change),
  en option avec le contenu des dossiers (fichiers seuls / dossiers seuls / les deux). Les liens ne sont jamais suivis. S’exécute comme tâche.
  **Modifier** (`F4`) lance l’outil `edit` (par défaut : application par défaut, voir Outils externes).
- **Éditeur intégré** (090, `Ctrl+F4`, macOS `⌘F4`) : le fichier texte sous le curseur dans sa propre fenêtre (8 au plus ;
  le même fichier ramène sa fenêtre au premier plan) — coloration syntaxique, rechercher et remplacer, plusieurs curseurs,
  annulation, aux couleurs du thème. Lit et écrit UTF-8, UTF-16 LE/BE, Windows-1252 et Latin-1 ; l’indicateur d’ordre des
  octets, les fins de ligne, les permissions, les attributs et les liens sont conservés, l’enregistrement remplace le
  fichier en une seule étape (`Ctrl/⌘+S`). En bas : relire ou enregistrer dans un autre encodage, changer les fins de
  ligne, renvoyer à la ligne. Si le fichier a changé entre-temps, l’éditeur demande avant d’écraser ; fermer ou quitter
  avec du texte non enregistré demande aussi. Jusqu’à 32 Mo, pas de fichiers dans des archives ni sur des serveurs. Dans la
  version navigateur (`F4`), chaque fichier a son onglet. La barre de recherche n’existe qu’en anglais et en allemand.
- **Actualisation automatique** (012) : les dossiers visibles des deux panneaux sont surveillés (`notify`, non
  récursif) ; les fichiers créés, modifiés, renommés ou supprimés par d’autres programmes apparaissent en < 1 s — curseur,
  marquage et position de défilement sont conservés, une entrée supprimée sous le curseur passe le curseur à la suivante.
  Les modifications massives (par ex. 50 000 fichiers extraits) ne rechargent au plus que toutes les 1,5 s ; un dossier supprimé ramène au
  dossier parent existant le plus proche. Les lecteurs réseau ne sont pas surveillés (avis dans la barre d’état, `Ctrl/⌘+R`).
- **Glisser-déposer** (012) : glisser la sélection (ou la ligne) vers l’autre panneau ou sur une ligne de dossier ouvre la
  boîte de dialogue Copier (avec `Maj`, macOS `⌘` : Déplacer) ; `Échap` annule. Glisser des fichiers depuis le Finder/l’Explorateur/un gestionnaire de fichiers sur
  un panneau ou une ligne de dossier ouvre la boîte de dialogue Copier. Glisser hors de l’application vers le système : pas encore.
- **Menu contextuel** (clic droit, `Maj+F10`, touche Menu contextuel) : adapté au fichier, au dossier, à la sélection, à la zone
  vide ou à l’onglet de résultats, avec raccourcis et sous-menus (**Ouvrir avec un outil** listant les outils, **Copier dans le presse-papiers**) ;
  les entrées indisponibles sont grisées. Le clic droit place le curseur sans perdre le marquage — s’il y a des éléments marqués,
  le menu agit sur la sélection (en-tête « N marked entries »).
- **Barre de menus** File · Edit · View · Go · Tools · Window · Help avec toutes les actions et leurs raccourcis : native sous macOS
  (menu App avec À propos, Paramètres `⌘,`, Services, Masquer, Quitter ; Édition avec Copier/Coller pour les champs texte), intégrée
  dans l’application sous Windows/Linux (`Alt+M` lui donne le focus). Les raccourcis proviennent de la keymap, surcharges comprises.
- La commande Rust `list_directory(path: Option<String>)` retourne nom, chemin, type (fichier/dossier/lien symbolique
  y compris le type de cible), taille, date de modification et indicateur de fichier caché (fichiers commençant par un point ainsi que le
  drapeau caché natif sous Windows/macOS).
- Liste de fichiers avec [GuiExpert Table](https://gui.expert) (défilement virtuel, 100 000 entrées fluides) :
  colonnes Nom, Extension, Taille (`<DIR>` pour les dossiers), Modifié ; largeurs de colonnes redimensionnables et conservées lors
  des changements de dossier.
- Tri par **double-clic** sur l’en-tête de colonne ; les dossiers restent en haut dans les deux sens, noms triés naturellement
  (`file2` avant `file10`), valeurs vides en bas.
- Curseur de ligne (actif/inactif), entrées marquées en rouge avec une coche, entrées cachées atténuées.
- États de chargement, vide et d’erreur (par ex. « Access denied ») sans plantage ; la vue précédente reste intacte en cas d’erreur.
- Unicode, accents/trémas, espaces ; logique des chemins exclusivement via `std::path`.
- **Thèmes de couleurs** (Prompt 013, 019) : les huit thèmes de l’ancienne version (**Light** — par défaut au premier démarrage —,
  Paper, Bitbucket, Cypress, Blackboard, Coffee, Combat, Norton) plus « Modern light/dark », Crimson et des thèmes inspirés
  d’éditeurs (One Dark, One Dark Vivid, True Dark/Black/Light, Matrix, Amber, Solarized Light, Mystico – C64, Rainglow Bold/Earthsong/Legacy/Heroku/Piggy ; origine : [themes.md](themes.md)) ; « Suivre le système » (suit
  `prefers-color-scheme` en direct, paire Light/Coffee) ou thème fixe — via 🎨 dans la barre de boutons, la palette de commandes
  (« Colour scheme: … ») ou `Ctrl+Alt+Maj+T` / `⌘⌃⌥T` (thème suivant). La boîte de dialogue **Thèmes de couleurs…** est un
  éditeur en direct : chaque couleur (liste, curseur actif/inactif, marqué, caché, lien symbolique, en-tête, onglets, barre d’état,
  boutons, dialogues, barre de défilement, infobulle) avec sélecteur de couleur et champ texte, aperçu instantané, vérification du contraste (WCAG AA) avec
  liste des paires non conformes ; « Enregistrer sous »/« Enregistrer »/« Supprimer »/« Réinitialiser ». **Importer** lit le fichier sous le curseur
  (y compris les anciens fichiers `{name, colors}` — produit le même thème que celui intégré), **Exporter** écrit
  `<Nom>.theme.json` dans le dossier du panneau actif, **Exporter (ancien format)** au format `--fnf-*` historique. Tous les
  thèmes respectent WCAG AA ; lorsque les anciennes couleurs ne suffisaient pas, elles ont été minimalement ajustées
  ([rapport de contraste](../legacy-themes-contrast.md)).
  Enregistré dans `themes.json` dans le dossier de configuration de l’application.
- **Éditeur de couleurs en direct** (Prompts 084–087, _Affichage ▸ Thème de couleurs ▸ Modifier les couleurs en
  direct…_) : une seconde fenêtre modifie une copie du thème actif, l’application à côté montre aussitôt chaque
  changement. **Pointeur de couleurs** (`Ctrl+Maj+E` / `⌘⇧E`, ou dans 3 secondes, le temps d’ouvrir un menu) : un clic sur
  une zone, et une fiche nomme ses couleurs (texte, couches d’arrière-plan, ligne) en lignes cliquables ; `Alt`/`⌥`
  conserve l’état sous la souris. Éditeur avec zone saturation/luminosité, teinte et opacité, HEX/RGB/HSL, avant/après,
  couleurs utilisées, liens entre couleurs et contraste (WCAG). **Trouver les autres éléments de cette couleur** liste tout ce qui a le même aspect ; les éléments cochés changent ensemble en une étape, les liens restent. **Pipette** depuis la fenêtre principale (molette ou `↑` `↓` pour choisir la couche) et, sous macOS et
  Windows, depuis tout l’écran. Les 136 couleurs avec recherche et filtres, annulation par glissement, _Enregistrer une
  copie_ : les thèmes intégrés ne changent jamais ; fermer ou quitter avec des modifications non enregistrées demande
  confirmation.
- **Paramètres** (`Ctrl+,` / `⌘,`, Prompt 015) : boîte de dialogue avec recherche sur toutes les rubriques ; chaque modification s’applique immédiatement
  (ou indique « prend effet au prochain démarrage »). Affichage (tailles binaires/décimales/octets, date selon la langue ou ISO,
  hauteur de ligne, `[Dossier]`, noms sans extension, barre de menus), Comportement (corbeille, confirmation, double-clic,
  barre d’espace, dossier de démarrage), Clavier (conflits, modifier/réinitialiser les raccourcis), Outils, Couleurs, Données (exporter/importer
  l’ensemble dans un seul fichier). Enregistré dans `settings.json` ; fichier corrompu → valeurs par défaut + avertissement (`.bad`).
- **Menu Actions ▴** dans la barre de boutons (Prompt 020) : quatre colonnes comme dans l’ancienne version (Navigation/Affichage,
  Sélection/Panneaux/Onglets, Opérations sur fichiers, Configuration + Outils) avec séparateurs, noms courts et raccourcis sous forme de badges sombres
  (`^` `⌘` `alt` `⇧`, accords en deux badges) ; touches fléchées, `Origine`/`Fin`, `Entrée`, `Échap`.
- **Six langues (allemand, anglais, français, espagnol, polonais, russe)** : interface, menus, messages d’erreur,
  format des dates, des pluriels et des nombres (`de`, `en`, `fr`, `es`, `pl`, `ru` ainsi que `system` par défaut selon la langue système) ;
  changement sans redémarrage.

### Raccourcis clavier (État Prompt 002)

Chaque fonction est une action dotée d’un identifiant stable ; les raccourcis proviennent d’une keymap par système d’exploitation
(`src/app/core/actions/keymaps/`) et peuvent être modifiés dans la boîte de dialogue **Raccourcis clavier** (⌨ dans la barre de boutons,
`Ctrl+Maj+K` / `⌘⇧K`) — enregistrés dans `keymap.json` dans le dossier de configuration de l’application. Toutes les actions sont accessibles depuis la
palette de commandes (`Ctrl+Maj+P` / `⌘⇧P`). Les actions de prompts ultérieurs y sont déjà listées et grisées.
Les touches simples (Espace, Entrée, Tab, lettres) n’agissent que lorsque la liste de fichiers a le focus ; la
navigation (`↑ ↓ Page↑ Page↓ Origine Fin`) reste gérée par la table.

| Action                                              | Windows / Linux                                                            | macOS                    |
| --------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------ |
| Ouvrir                                              | `Enter`                                                                    | `Enter`                  |
| Dossier parent                                      | `Backspace`                                                                | `Backspace`              |
| Ouvrir le dossier dans un nouvel onglet             | `Ctrl+Enter`                                                               | `⌘Enter`                 |
| Recharger                                           | `Ctrl+R`                                                                   | `⌘R`                     |
| Historique précédent                                | `Alt+ArrowLeft`                                                            | `⌘[`                     |
| Historique suivant                                  | `Alt+ArrowRight`                                                           | `⌘]`                     |
| Aller au chemin…                                    | `Ctrl+L`, `Ctrl+Alt+D`                                                     | `⌘L`, `⌃⌥D`              |
| Sélecteur de dossiers (changer de dossier)…         | `Alt+F10`                                                                  | `⌥F10`                   |
| Aller au fichier (résultat de recherche)            | `Ctrl+Shift+G`                                                             | `⌘⇧G`                    |
| Vue à plat (tous les fichiers en dessous)           | `Ctrl+B`                                                                   | `⌘B`                     |
| Menu des dossiers, panneau gauche                   | `Alt+F1`                                                                   | `⌥F1`                    |
| Menu des dossiers, panneau droit                    | `Alt+F2`                                                                   | `⌥F2`                    |
| Calculer la taille des dossiers                     | `Alt+Shift+Enter`                                                          | `⌥⇧Enter`                |
| Menu contextuel                                     | `Shift+F10`, touche Menu contextuel                                        | `⇧F10`                   |
| Barre de menus                                      | `Alt+M`                                                                    | – (natif)                |
| Paramètres…                                         | `Ctrl+,`                                                                   | `⌘,`                     |
| Afficher/masquer le filtre                          | `Ctrl+Alt+F`                                                               | `⌘⌥F`                    |
| Afficher/masquer les fichiers cachés                | `Ctrl+H`                                                                   | `⌘⇧.`                    |
| Afficher/masquer le shell                           | `Shift+F11`                                                                | `⇧F11`                   |
| Insérer les noms dans le shell                      | `Ctrl+Shift+Enter`                                                         | `⌘⇧Enter`                |
| Insérer les chemins complets dans le shell          | `Ctrl+Alt+Enter`                                                           | `⌘⌥Enter`                |
| Copier les noms dans le presse-papiers              | `Ctrl+Alt+N`                                                               | `⌘⌥N`                    |
| Copier les chemins complets dans le presse-papiers  | `Ctrl+Alt+C`                                                               | `⌘⌥C`                    |
| Coller les fichiers depuis le presse-papiers        | `Ctrl+V`                                                                   | `⌘V`                     |
| Afficher dans le gestionnaire de fichiers           | `Ctrl+Shift+F`                                                             | `⌘⇧F`                    |
| Ouvrir un terminal ici                              | `Ctrl+Shift+C`                                                             | `⌘⇧C`                    |
| Palette de commandes…                               | `Ctrl+Shift+P`                                                             | `⌘⇧P`, `⌘⌃G`             |
| Aller n’importe où… / Tout exécuter…                | – (palette uniquement avec fichiers/dossiers ou avec `>` uniquement actions) | –                        |
| Menu Actions ▴                                      | `Ctrl+F12`                                                                 | `⌃K ⌃M`                  |
| Basculer le marquage et monter / sur place          | `Shift+Space` / `Ctrl+Shift+Space`                                         | `⇧Space` / `⌘⇧Space`     |
| Lancer une action…                                  | `F10`                                                                      | `F10`                    |
| Basculer le marquage et descendre                   | `Space`, `Insert`                                                          | `Space`, `⌃0`            |
| Marquer et descendre                                | `Shift+ArrowDown`                                                          | `⇧ArrowDown`             |
| Marquer et monter                                   | `Shift+ArrowUp`                                                            | `⇧ArrowUp`               |
| Marquer jusqu’à la première entrée                  | `Shift+Home`                                                               | `⇧Home`                  |
| Marquer jusqu’à la dernière entrée                  | `Shift+End`                                                                | `⇧End`                   |
| Tout sélectionner                                   | `Ctrl+A`, `Ctrl+NumpadAdd`                                                 | `⌘A`, `⌘NumpadAdd`       |
| Tout désélectionner                                 | `Ctrl+Shift+A`, `Ctrl+NumpadSubtract`                                      | `⌘⇧A`, `⌘NumpadSubtract` |
| Inverser la sélection                               | `NumpadMultiply`                                                           | `NumpadMultiply`         |
| Étendre la sélection par motif…                     | `NumpadAdd`                                                                | `NumpadAdd`              |
| Réduire la sélection par motif…                     | `NumpadSubtract`                                                           | `NumpadSubtract`         |
| Changer de panneau                                  | `Tab`                                                                      | `Tab`                    |
| Panneau gauche                                      | `Alt+1`                                                                    | `⌥1`                     |
| Panneau droit                                       | `Alt+2`                                                                    | `⌥2`                     |
| Inverser les panneaux / avec tous les onglets (040) | `Ctrl+U` / `Ctrl+Shift+U`                                                  | `⌘U` / `⌘⇧U`             |
| Cible = Source (040)                                | `Ctrl+Alt+O`                                                               | `⌘⌥O`                    |
| Ouvrir dans le panneau gauche / droit (040)         | `Ctrl+←` / `Ctrl+→`                                                        | `⌘⌥←` / `⌘⌥→`            |
| Onglet suivant                                      | `Ctrl+Tab`                                                                 | `⌃Tab`                   |
| Onglet précédent                                    | `Ctrl+Shift+Tab`                                                           | `⌃⇧Tab`                  |
| Dupliquer l’onglet                                  | `Ctrl+T`                                                                   | `⌘⌥T`                    |
| Fermer l’onglet                                     | `Ctrl+W`                                                                   | `⌘⌥W`                    |
| Ajouter/retirer des favoris                         | `Ctrl+D`                                                                   | `⌘D`                     |
| Rechercher…                                         | `Alt+F7`, `Ctrl+F`                                                         | `⌥F7`, `⌘F`              |
| Relancer la recherche                               | `Ctrl+Shift+F7`                                                            | `⌘⇧F7`                   |
| Afficher (aperçu)                                   | `F3`                                                                       | `F3`                     |
| Aperçu rapide dans l’autre panneau                  | `Ctrl+Q`                                                                   | `⌃Q`                     |
| Modifier (application par défaut jusqu’à 011)       | `F4`                                                                       | `F4`                     |
| Modifier dans l’éditeur intégré (090)               | `Ctrl+F4`                                                                  | `⌘F4`, `⌃F4`             |
| Créer un fichier…                                   | `Shift+F4`                                                                 | `⇧F4`                    |
| Copier…                                             | `F5`                                                                       | `F5`                     |
| Déplacer…                                           | `F6`                                                                       | `F6`                     |
| Renommer…                                           | `Shift+F6`                                                                 | `⇧F6`                    |
| Créer un dossier…                                   | `F7`, `Shift+F7`                                                           | `F7`, `⇧F7`              |
| Supprimer…                                          | `F8`, `Delete`                                                             | `F8`, `⌘Backspace`       |
| Renommage multiple…                                 | `Ctrl+F6`, `Ctrl+Alt+M`, `Ctrl+M`                                          | `⌘F6`                    |
| Créer plusieurs dossiers…                           | `Ctrl+F7`                                                                  | `⌘F7`                    |
| Regrouper des fichiers…                             | `Alt+G`, `Ctrl+Alt+G`                                                      | `⌥G`, `⌘⌥G`              |
| Nettoyer les dossiers…                              | `Ctrl+Alt+R`, `Ctrl+Alt+Shift+D`                                           | `⌘⌥R`, `⌘⌥⇧D`            |
| Propriétés…                                         | `Alt+Enter`                                                                | `⌥Enter`, `⌘I`           |
| Modifier les attributs…                             | `Ctrl+Shift+F2`                                                            | `⌘⇧F2`                   |
| Compresser…                                         | `Alt+F5`                                                                   | `⌥F5`                    |
| Décompresser…                                       | `Alt+F9`                                                                   | `⌥F9`                    |
| Rechercher des doublons…                            | `Alt+Shift+F7`                                                             | `⌥⇧F7`                   |
| Utilisation du disque…                              | `Ctrl+Shift+D`                                                             | `⌘⇧D`                    |
| Raccourcis clavier…                                 | `Ctrl+Shift+K`                                                             | `⌘⇧K`                    |
| Ouvrir avec un outil…                               | `Ctrl+Shift+X`                                                             | `⌘⇧X`                    |
| Tâches…                                             | `Ctrl+F11`                                                                 | `⌃K F6`                  |
| Thème de couleurs suivant                           | `Ctrl+Alt+Shift+T`                                                         | `⌘⌃⌥T`                   |
| Pointeur de couleurs (éditeur en direct)            | `Ctrl+Shift+E`                                                             | `⌘⇧E`                    |

Souris : double-clic ouvre, `Ctrl/⌘+clic` bascule le marquage, `Maj+clic` marque une plage,
double-clic sur un en-tête de colonne trie. Barre d’onglets : `←` `→` `Origine` `Fin`, `Suppr`, `Maj+F10` ; séparateur : glisser,
`←` `→` `Origine` `Fin`, double-clic/`Entrée` = 50 / 50. Lorsque Maj, Alt, ⌘ ou Ctrl est maintenue enfoncée, la
barre de boutons affiche le jeu correspondant (principe de Total Commander).

## Installation pour les utilisateurs

Il n’existe **pas encore de version publiée**. Les paquets sont générés par le workflow de publication (modèle
[`docs/ci/release.yml`](../ci/release.yml), procédure : [release.md](release.md)) en tant que brouillon d’une
release GitHub :

| OS                                  | Paquet                                                         | Installation                                                                                                                 |
| ----------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| macOS 12+ (Apple Silicon et Intel)  | `Files and Folders_<v>_universal.dmg`                          | Ouvrir le DMG, glisser l’application dans « Applications »                                                                   |
| Windows 10/11                       | `Files and Folders_<v>_x64-setup.exe` (sans admin) ou `.msi`   | Lancer l’installeur ; WebView2 est téléchargé automatiquement si nécessaire                                                  |
| Linux (x86_64)                      | `.deb` (Debian/Ubuntu), `.rpm` (Fedora/openSUSE), `.AppImage`  | `sudo apt install ./files-and-folders_<v>_amd64.deb` ou `sudo dnf install ./….rpm` ; AppImage : `chmod +x` puis exécuter     |

**Limitations connues par plateforme**

- **Paquets non signés** (tant qu’aucun certificat n’est configuré) : macOS signale un « développeur non
  vérifié » → dans le Finder, clic droit → _Ouvrir_ (ou Réglages Système → Confidentialité et sécurité → _Ouvrir
  quand même_) ; Windows SmartScreen → _Informations complémentaires_ → _Exécuter quand même_.
- **macOS :** l’accès au Bureau, à Documents, à Téléchargements et aux volumes externes/réseau fait l’objet d’une demande système lors du premier
  accès. Envoi à la corbeille via le Finder (autorisation unique « Contrôler le Finder »). Encore peu testé en conditions réelles.
- **Windows :** sur les lecteurs sans corbeille (réseau, certaines clés USB), « Supprimer vers la
  corbeille » peut supprimer définitivement (contrôle dédié encore ouvert, Design 006 E1). Encore peu testé en conditions réelles (la CI
  compile et teste, voir `docs/ci/`).
- **Linux :** requiert WebKitGTK 4.1 (Ubuntu 22.04+, Debian 12+, Fedora 36+). AppImage nécessite FUSE
  (`libfuse2`) ou `--appimage-extract-and-run`.
- **Rechercher des mises à jour** (075) : menu Aide ou menu applicatif macOS « Rechercher des mises à jour… », bouton dans la boîte de dialogue À propos ou
  palette de commandes — une seule requête vers GitHub (URL fixe, sans données personnelles), avis avec lien vers la page de release,
  « Ignorer cette version ». Vérification automatique une fois par jour uniquement si activée dans les Paramètres (Général).
  Le téléchargement et l’installation restent manuels (pas de mise à jour automatique, voir `docs/release.md`).

La version figure dans la boîte de dialogue **À propos** (menu Aide ou « À propos de Files and Folders » sous macOS, ou via la palette de commandes).

## Prérequis (développement)

| Outil   | Version                                                                              |
| ------- | ------------------------------------------------------------------------------------ |
| Node.js | `^22.22.3`, `^24.15.0` ou `>=26` (exigence d’Angular 22)                             |
| pnpm    | 10.x (voir `packageManager` dans `package.json` ; par ex. `corepack enable`)         |
| Rust    | stable ≥ 1.90 (`rustup`)                                                             |
| Système | [Prérequis Tauri](https://v2.tauri.app/start/prerequisites/) par système             |

- **macOS :** Xcode Command Line Tools (`xcode-select --install`).
- **Windows :** Microsoft C++ Build Tools et WebView2 (généralement présents sous Windows 10/11).
- **Linux (Debian/Ubuntu) :**
  `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`

## Installation et démarrage

```bash
pnpm install
pnpm tauri dev        # démarre le serveur de dev Angular (port 1420) + l’application de bureau
```

`pnpm start` seul ne démarre que le frontend dans le navigateur ; aucun backend n’y est disponible et l’application
affiche l’avis « The desktop backend is not available ».

## Vérifications

```bash
pnpm format:check     # Prettier
pnpm lint             # ESLint (angular-eslint)
pnpm test             # tests unitaires Angular (Vitest, jsdom)
pnpm build            # build de production du frontend
pnpm rust:fmt         # cargo fmt --check
pnpm rust:lint        # cargo clippy -D warnings
pnpm rust:test        # cargo test
pnpm version:check    # même version dans package.json, tauri.conf.json, Cargo.toml/.lock
pnpm scripts:test     # tests des scripts (version, notes de version, rapport de licences)
pnpm check            # exécute toutes les vérifications ci-dessus à la suite
```

Build Release : `pnpm tauri build` (paquets dans `src-tauri/target/release/bundle/` ; Linux : deb, rpm, AppImage).
Définir la version : `pnpm version:set X.Y.Z` ; notes de version : `pnpm release:notes` ; rapport de licences :
`pnpm licenses:report > docs/licenses.md`. La signature et la notarisation sont préparées mais non configurées —
[release.md](release.md), modèles CI : [docs/ci/](../ci/README.md). Icône de l’application : source
`src-tauri/icons/source/app-icon.png` (1024 px, = `docs/icons/icon-new.png`) → `pnpm tauri icon
src-tauri/icons/source/app-icon.png -o src-tauri/icons` (supprimer ensuite les dossiers `android/`, `ios/` et `64x64.png`) ;
dialogue À propos `public/app-icon.png` (192 px) et `public/favicon.ico` (16/32/48, sans bordure) ainsi que `site/favicon.png`
(64 px, sans bordure) à partir du même fichier.

## Structure du projet

```
src/                       Frontend Angular
  app/core/fs/             Types DTO, mappage d’erreurs, FsApi (seul endroit utilisant invoke())
  app/features/browser/    FileBrowserStore (Signals), FileBrowser
    file-list/             FileList (GuiExpert Table), Controller, Bridge, colonnes, renderers
  app/shared/              Formatage (taille, date)
  styles.css               Design tokens (CSS Custom Properties)
src-tauri/                 Backend Rust (Tauri 2)
  src/commands.rs          Commandes Tauri (couche mince)
  src/listing.rs           Listing de dossiers (std pur, testé)
  src/paths.rs             Validation des chemins, logique parents/fil d’Ariane
  src/model.rs, error.rs   DTO et erreurs structurées
docs/                      Architecture, feuille de route, parité fonctionnelle, analyse de l’ancien code
prompts/                   Prompts de fonctionnalités pour les étapes suivantes (index : prompts/README.md)
CLAUDE.md                  Guide de travail sur le dépôt (règles, commandes, GuiExpert Table)
```

## Références et licences

Références fonctionnelles (périmètre fonctionnel uniquement, aucun code repris) :

- npm [`files-and-folders`](https://www.npmjs.com/package/files-and-folders) — MIT (selon package.json)
- [krocon/node-files-and-folders](https://github.com/krocon/node-files-and-folders) — MIT (selon package.json)
- [krocon/files-and-folders](https://github.com/krocon/files-and-folders) — « ISC » dans package.json, aucun fichier LICENSE
- [krocon/files-and-folders-mr](https://github.com/krocon/files-and-folders-mr) — Custom Source-Available License (CSAL) v1.0 (titulaire des droits : GUI Expert GmbH) ; utilisée comme référence, reprise de code uniquement après autorisation expresse de Marc
- [GuiExpert Table](https://github.com/guiexperttable/mono) — MIT (versions actuelles)

Ce projet est publié sous [licence MIT](../../LICENSE). Licences des dépendances : [licenses.md](../licenses.md).
