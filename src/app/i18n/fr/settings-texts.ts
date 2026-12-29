import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SETTINGS_EN } from '../../features/settings/settings-texts';

/** Textes français du dialogue des paramètres (design 015 E6). */
export const settings: PartialTranslation<typeof SETTINGS_EN> = {
  title: 'Paramètres',
  search: 'Rechercher dans les paramètres',
  searchPlaceholder: 'Rechercher dans les paramètres…',
  categories: 'Catégories',
  results: (n) => (n === 0 || n === 1 ? `${n} paramètre trouvé` : `${n} paramètres trouvés`),
  noResults: 'Aucun paramètre ne correspond.',
  resetSection: 'Réinitialiser la section',
  resetSectionOf: (name) => `Réinitialiser la section ${name}`,
  close: 'Fermer',
  changed: 'modifié',
  restart: 'S’applique au prochain démarrage.',
  newTabs: 'S’applique aux nouveaux onglets.',
  cat: {
    general: 'Général',
    view: 'Affichage',
    behavior: 'Comportement',
    shell: 'Shell',
    palette: 'Palette et index',
    mcp: 'MCP (agents IA)',
    keyboard: 'Clavier',
    tools: 'Outils',
    customize: 'Boutons et types de fichiers',
    data: 'Données',
  },
  items: {
    'general.language': {
      label: 'Langue',
      help: 'Langue de l’interface ; les dates et les nombres la suivent.',
      keywords: 'locale deutsch english français español polski русский langue',
    },
    'general.startFolder': {
      label: 'Au démarrage',
      help: 'Ce que les deux panneaux affichent au démarrage de l’application.',
      keywords: 'demarrage dossier session onglets accueil',
    },
    'general.checkForUpdates': {
      label: 'Vérifier automatiquement les mises à jour',
      help: 'Une fois par jour, envoie une requête à GitHub (sans données personnelles) et affiche une indication lorsqu’une nouvelle version est publiée.',
      keywords: 'mise a jour version nouvelle github internet reseau',
    },
    'general.diskAccessHint': {
      label: 'Indication pour l’accès complet au disque (macOS)',
      help: 'Affiche une indication tant que macOS demande encore l’autorisation pour chaque dossier protégé. Elle mène au réglage correspondant dans Réglages Système.',
      keywords: 'acces complet disque autorisation confidentialite macos documents',
    },
    'view.sizeFormat': {
      label: 'Tailles de fichiers',
      help: 'Binaire (1 Ko = 1024 octets), décimal (1 ko = 1000 octets) ou octets exacts.',
      keywords: 'taille octets bytes ko mo kb mb unites',
    },
    'view.dateFormat': {
      label: 'Format de date',
      help: 'Selon votre langue, ou année-mois-jour avec l’heure (comme dans l’ancienne version).',
      keywords: 'date heure iso format',
    },
    'view.density': {
      label: 'Hauteur des lignes',
      help: 'Compacte 24 px, normale 30 px, espacée 34 px (comme dans l’ancienne version).',
      keywords: 'densite compact ligne hauteur',
    },
    'view.sizeBars': {
      label: 'Barres de taille dans la liste',
      help: 'Une barre discrète derrière chaque taille, qui s’étend depuis la droite : la plus grande entrée affichée remplit la colonne, les autres en proportion. Les dossiers participent dès que leur taille est connue.',
      keywords: 'taille barre graphique proportion plus grand colonne',
    },
    'view.downloadRows': {
      label: 'Afficher les téléchargements sous leur futur nom de fichier',
      help: 'Pendant que « Télécharger depuis des URL » écrit un fichier, la liste affiche une ligne avec son futur nom et la progression – en italique, impossible à marquer ou à utiliser. Désactivé : la liste affiche les fichiers .part et .ytdl de yt-dlp tels quels.',
      keywords: 'telechargement url yt-dlp part ytdl progression barre',
    },
    'view.folderBrackets': {
      label: 'Dossiers entre crochets',
      help: 'Affiche les dossiers sous la forme [Nom] (ancienne version).',
      keywords: 'dossier crochets nom',
    },
    'view.hideExtension': {
      label: 'Noms sans extension',
      help: 'L’extension reste visible dans la colonne Ext.',
      keywords: 'extension suffixe nom',
    },
    'view.showHidden': {
      label: 'Afficher les fichiers cachés',
      help: 'Valeur par défaut pour les nouveaux onglets ; le raccourci (Ctrl+H / ⌘⇧.) change l’onglet actif.',
      keywords: 'caches point fichiers masques',
    },
    'view.menuBar': {
      label: 'Barre de menus',
      help: 'Windows et Linux ; désactivée, la barre de menus apparaît pendant son utilisation (Alt+M).',
      keywords: 'barre menus menu',
    },
    'view.dialogKeys': {
      label: 'Raccourcis sur les boutons des dialogues',
      help: 'Touche : le raccourci après le libellé (⌘D, Entrée, Échap). Lettre soulignée : Alt (⌥ sur Mac) + la lettre soulignée, choisie dans le libellé de la langue active ; Entrée et Échap restent actifs, les boutons irréversibles gardent leur touche.',
      keywords: 'dialogue bouton raccourci touche mnemonique souligne alt',
    },
    'view.columns': {
      label: 'Colonnes de la liste de fichiers',
      help: 'Quelles colonnes la liste affiche et dans quel ordre, pour les deux panneaux et tous les onglets. Aussi : clic droit sur l’en-tête de colonne, menu Affichage → Colonnes. Les largeurs sont conservées par onglet.',
      keywords: 'colonnes creation acces droits attributs type ordre masquer afficher',
    },
    'view.thumbnailSize': {
      label: 'Vue miniatures : taille des vignettes',
      help: 'Largeur d’une vignette en pixels (64–320) dans la vue miniatures d’un onglet (Affichage → Miniatures).',
      keywords: 'miniatures vignettes taille images photos apercu vue',
    },
    'keyboard.layout': {
      label: 'Disposition du clavier',
      help: 'Libellés des touches dans le dialogue « Raccourcis clavier ». Automatique : déterminée d’après les touches que vous tapez. Si le clavier dessiné ne correspond pas au vôtre, choisissez ici votre disposition.',
      keywords: 'clavier disposition qwerty qwertz azerty touches libelles',
    },
    'keyboard.showMap': {
      label: 'Afficher le clavier dans le dialogue des raccourcis',
      help: 'Un clavier dessiné au-dessus de la liste montre ce que fait chaque touche. Il faut une fenêtre d’au moins 1000 × 700 pixels.',
      keywords: 'clavier dessin carte touches raccourcis',
    },
    'folderMenu.recentOrder': {
      label: 'Dossiers récents dans le menu des dossiers ▾',
      help: 'Alphabétique (les dossiers d’un même emplacement restent groupés) ou les plus récents d’abord.',
      keywords: 'menu dossiers recents historique ordre tri',
    },
    'behavior.deleteToTrash': {
      label: 'Supprimer déplace vers la corbeille',
      help: 'Désactivé : Supprimer (F8) efface définitivement – toujours avec confirmation.',
      keywords: 'supprimer effacer corbeille definitif',
    },
    'behavior.confirmTrash': {
      label: 'Demander avant de déplacer vers la corbeille',
      help: 'La suppression définitive demande toujours confirmation.',
      keywords: 'confirmer question supprimer corbeille',
    },
    'behavior.doubleClick': {
      label: 'Double-clic sur un fichier',
      help: 'Les dossiers s’ouvrent toujours.',
      keywords: 'double clic souris ouvrir afficher',
    },
    'behavior.spaceCalcSize': {
      label: 'Espace calcule la taille des dossiers',
      help: 'Marquer un dossier avec Espace calcule aussi sa taille.',
      keywords: 'espace marquer dossier taille',
    },
    'behavior.propertiesAutoCount': {
      label: 'Compter automatiquement dans Propriétés',
      help: 'Les propriétés d’un dossier comptent aussitôt ses fichiers, sous-dossiers et sa taille. Désactivé : seulement après « Calculer ».',
      keywords: 'proprietes dossier taille compter fichiers sous-dossiers calculer automatique',
    },
    'behavior.rememberFolders': {
      label: 'Mémoriser le curseur et les marques par dossier',
      help: 'Chaque onglet mémorise le curseur, les marques et le défilement de ses 50 derniers dossiers, y compris après un redémarrage (folder-memory.json). Désactiver efface ce qui était retenu.',
      keywords: 'memoriser curseur marques selection dossier redemarrage historique',
    },
    'behavior.clearMarksOnNavigate': {
      label: 'Effacer les marques en changeant de dossier',
      help: 'Entrer dans un dossier – un niveau au-dessus ou en dessous, précédent/suivant ou nouveau chemin – commence sans marques, même au retour. Le curseur et le défilement restent mémorisés ; changer d’onglet ou redémarrer conserve les marques.',
      keywords: 'effacer demarquer marques selection deselectionner naviguer dossier',
    },
    'diskUsage.sizeMode': {
      label: 'Espace disque : tailles',
      help: 'Sur disque compte les blocs réellement occupés (les fichiers clairsemés et cloud en prennent peu) ; la taille est celle indiquée par le fichier. S’applique aux nouvelles analyses.',
      keywords: 'espace disque alloue logique taille blocs',
    },
    'diskUsage.crossFilesystems': {
      label: 'Espace disque : analyser les autres lecteurs montés',
      help: 'Désactivé : les lecteurs montés dans le dossier analysé sont affichés mais pas parcourus.',
      keywords: 'espace disque montage lecteur volume reseau systeme fichiers',
    },
    'diskUsage.chart': {
      label: 'Espace disque : graphique',
      help: 'Les anneaux montrent les niveaux de dossiers, les tuiles mettent mieux en évidence les gros fichiers enfouis.',
      keywords: 'espace disque graphique anneaux tuiles sunburst treemap',
    },
    'watch.pollNetwork': {
      label: 'Surveiller les lecteurs réseau par interrogation',
      help: 'Les lecteurs réseau n’envoient pas d’événements de changement ; l’interrogation périodique les actualise toutes les quelques secondes (charge plus élevée).',
      keywords: 'surveiller actualiser reseau nfs smb polling',
    },
    'shell.enabled': {
      label: 'Barre shell',
      help: 'La ligne de commande au-dessus des boutons (Maj+F11). Elle exécute uniquement ce que vous saisissez et validez avec Entrée.',
      keywords: 'shell ligne commande terminal console cmd',
    },
    'shell.loginPath': {
      label: 'Programmes du shell de connexion',
      help: 'Lit PATH et la langue depuis votre shell de connexion afin de trouver les programmes de Homebrew, nvm, pnpm ou cargo. « Avec .zshrc/.bashrc » lit aussi le fichier interactif où beaucoup d’outils complètent PATH ; « Shell de connexion » ne lit que .zprofile/.bash_profile – définissez alors PATH dans ce fichier.',
      keywords: 'path homebrew brew environnement connexion profil zshrc bashrc zprofile',
    },
    'shell.windowsShell': {
      label: 'Shell sous Windows',
      help: 'cmd.exe comme dans Total Commander, ou PowerShell (pwsh s’il est installé).',
      keywords: 'windows cmd powershell pwsh invite commandes',
    },
    'terminal.enabled': {
      label: 'Terminal',
      help: 'Le panneau de terminal en bas de la fenêtre (Mod+J) : de vrais shells avec onglets. Seul ce que vous y tapez atteint un shell. Une importation de paramètres ne modifie jamais ce réglage.',
      keywords: 'terminal console pty shell zsh bash powershell xterm invite',
    },
    'terminal.fontSize': {
      label: 'Taille de police du terminal',
      help: 'En pixels.',
      keywords: 'terminal police taille',
    },
    'terminal.scrollback': {
      label: 'Lignes d’historique du terminal',
      help: 'Nombre de lignes de sortie conservées dans un terminal pour remonter et rechercher.',
      keywords: 'terminal historique lignes tampon scrollback',
    },
    'download.ytDlpPath': {
      label: 'yt-dlp (Télécharger depuis des URL)',
      help: 'Chemin complet du programme yt-dlp. Vide : recherché dans le PATH du shell de connexion et les emplacements habituels (Homebrew…). L’application ne télécharge ni ne met jamais à jour yt-dlp.',
      keywords: 'telechargement url yt-dlp youtube video audio programme chemin',
    },
    'download.ffmpegPath': {
      label: 'ffmpeg (Télécharger depuis des URL)',
      help: 'Chemin complet de ffmpeg (ffprobe est attendu à côté). Vide : recherché. Nécessaire pour l’audio seul, les conteneurs mp4/mkv et l’intégration des métadonnées.',
      keywords: 'telechargement ffmpeg ffprobe fusionner audio mp3 programme chemin',
    },
    'download.jsRuntimePath': {
      label: 'Moteur JavaScript (Télécharger depuis des URL)',
      help: 'Chemin complet de deno ou node. Vide : recherché (deno en premier). YouTube en a besoin.',
      keywords: 'telechargement deno node javascript moteur runtime youtube programme chemin',
    },
    'metadata.exiftoolPath': {
      label: 'Programme ExifTool',
      help: 'Chemin complet du programme exiftool. Vide : recherché dans le PATH du shell de connexion et les emplacements habituels (Homebrew…). Il sert uniquement à lire les métadonnées ; l’application ne le met jamais à jour.',
      keywords: 'metadonnees exif exiftool photo musique programme chemin',
    },
    'search.recent': {
      label: 'Recherches récentes',
      help: 'Les 10 dernières recherches sont conservées d’une session à l’autre.',
      keywords: 'recherche trouver historique recent',
    },
    'search.templates': {
      label: 'Modèles de recherche personnels',
      help: 'Modèles enregistrés dans le dialogue de recherche (jusqu’à 50) ; supprimez-les individuellement là-bas.',
      keywords: 'recherche trouver modele prereglage personnel',
    },
    'selectIf.templates': {
      label: 'Modèles « Sélectionner si » personnels',
      help: 'Modèles enregistrés dans le dialogue « Sélectionner si… » (jusqu’à 50) ; supprimez-les individuellement là-bas.',
      keywords: 'selectionner si marquer fichier associe sidecar modele personnel',
    },
    'dialogs.recent': {
      label: 'Dernières saisies des dialogues d’outils',
      help: 'Sélectionner si, Regrouper les fichiers, Nettoyer les dossiers, Créer plusieurs dossiers et Créer des sommes de contrôle s’ouvrent avec les valeurs de leur dernière exécution.',
      keywords: 'memoriser dernieres saisies dialogue selectionner grouper nettoyer dossiers mkdir',
    },
    'palette.index': {
      label: 'Index des noms pour la palette',
      help: 'Noms, tailles et dates des entrées sous les dossiers de recherche, construits en arrière-plan et tenus à jour – uniquement en mémoire, jamais sur disque, sans contenu de fichier. Désactivé : la palette parcourt directement les dossiers (plus lent).',
      keywords: 'palette index recherche trouver fichiers ouverture rapide',
    },
    'palette.roots': {
      label: 'Dossiers de recherche',
      help: 'Un dossier par ligne ; vide = le dossier personnel. Les dossiers serveur et d’archive ne sont parcourus que s’ils figurent ici (directement, sans index).',
      keywords: 'palette index racines dossiers recherche ou',
    },
    'palette.excludes': {
      label: 'Noms ignorés',
      help: 'Noms ou motifs séparés par « ; » – ces fichiers et dossiers ne sont ni indexés ni parcourus (p. ex. node_modules; .git; *.tmp).',
      keywords: 'palette index exclure ignorer sauter node_modules git',
    },
    'palette.maxMemoryMb': {
      label: 'Mémoire de l’index (Mo)',
      help: 'Limite supérieure de l’index en mémoire (environ 50 Mo par million d’entrées). Une fois plein, le reste est parcouru directement.',
      keywords: 'palette index memoire ram limite taille megaoctets',
    },
    'palette.includeHidden': {
      label: 'Entrées cachées dans la palette',
      help: 'Les fichiers commençant par un point et les dossiers cachés sont aussi indexés et trouvés.',
      keywords: 'palette caches point fichiers index',
    },
    'palette.systemSearch': {
      label: 'Utiliser la recherche système',
      help: 'Interroge aussi Spotlight (macOS) ou plocate/locate (Linux) ; chaque résultat est vérifié. Indisponible sous Windows.',
      keywords: 'palette spotlight mdfind locate plocate recherche systeme',
    },
    'palette.maxHits': {
      label: 'Résultats par requête',
      help: 'Au plus ce nombre de fichiers et de dossiers par requête (la mémoire par requête reste faible).',
      keywords: 'palette resultats limite nombre',
    },
    'mcp.enabled': {
      label: 'Autoriser les agents IA à utiliser cette application (MCP)',
      help: 'Désactivé : rien n’écoute. Activé : un client MCP sur cet ordinateur (Claude Desktop, Claude Code) peut voir les panneaux, chercher dans les dossiers autorisés et proposer des opérations sur les fichiers – chaque nouveau client demande votre accord, et rien n’est modifié sans votre confirmation dans cette fenêtre.',
      keywords: 'mcp model context protocol ia agent claude assistant interface socket',
    },
    'mcp.allowContent': {
      label: 'Autoriser le contenu des fichiers',
      help: 'Les agents peuvent lire les fichiers texte (jusqu’à 256 Kio chacun) et chercher dans les fichiers. Désactivé : noms, tailles et dates uniquement. Les fichiers contenant habituellement des identifiants (.ssh, .env…) ne sont jamais lus.',
      keywords: 'mcp contenu lire texte confidentialite',
    },
    'mcp.roots': {
      label: 'Dossiers visibles par les agents',
      help: 'Un dossier par ligne ; vide = votre dossier personnel. Tout ce qui est en dehors est refusé – même via un lien. Les dossiers de cette application (paramètres, connexions) ne sont jamais visibles.',
      keywords: 'mcp racines dossiers portee autorises',
    },
    'mcp.clients': {
      label: 'Clients toujours autorisés',
      help: 'Noms pour lesquels vous avez choisi « Toujours autoriser », un par ligne. Supprimez une ligne pour révoquer l’accès : le client est déconnecté et une nouvelle autorisation sera demandée.',
      keywords: 'mcp clients appairage toujours revoquer',
    },
    'imageOverview.tileSize': {
      label: 'Aperçu d’images : taille des vignettes',
      help: 'Largeur d’une vignette en pixels (96–640) ; aussi avec le curseur, Mod+= / Mod+- et Mod+molette.',
      keywords: 'apercu images miniatures vignettes taille photos',
    },
    'imageOverview.sort': {
      label: 'Aperçu d’images : ordre',
      help: 'Ordre des images dans l’aperçu d’images (Mod+Maj+I).',
      keywords: 'apercu images tri ordre photos',
    },
    'imageOverview.tree': {
      label: 'Aperçu d’images : arborescence des dossiers',
      help: 'Affiche le dossier et ses sous-dossiers à gauche des images.',
      keywords: 'apercu images arborescence arbre dossiers',
    },
    'imageOverview.treeWidth': {
      label: 'Aperçu d’images : largeur de l’arborescence',
      help: 'En pixels ; aussi en faisant glisser sa bordure.',
      keywords: 'apercu images arborescence largeur',
    },
    'imageOverview.largeMode': {
      label: 'Aperçu d’images : grande vue',
      help: 'Où un double-clic affiche une image ; F permet de basculer pendant l’affichage.',
      keywords: 'apercu images grande vue plein ecran fenetre',
    },
  },
  values: {
    auto: 'Automatique',
    system: 'Système',
    session: 'Restaurer les onglets',
    home: 'Dossier personnel',
    binary: 'Binaire (Ko)',
    decimal: 'Décimal (ko)',
    bytes: 'Octets',
    locale: 'Format de la langue',
    iso: 'aaaa-mm-jj hh:mm',
    condensed: 'Compacte',
    normal: 'Normale',
    spacious: 'Espacée',
    open: 'Ouvrir avec l’application par défaut',
    download: 'Télécharger',
    view: 'Afficher (F3)',
    cmd: 'cmd.exe',
    powershell: 'PowerShell',
    off: 'Désactivé',
    login: 'Shell de connexion (.zprofile)',
    loginInteractive: 'Shell de connexion avec .zshrc/.bashrc',
    allocated: 'Sur disque',
    logical: 'Taille',
    sunburst: 'Anneaux',
    treemap: 'Tuiles',
    alpha: 'Alphabétique',
    recent: 'Plus récents d’abord',
    window: 'Dans la fenêtre',
    screen: 'Plein écran',
    name: 'Nom',
    date: 'Date',
    size: 'Taille',
    keycap: 'Touche',
    underline: 'Lettre soulignée',
    type: 'Type',
  },
  on: 'Activé',
  clearRecent: 'Effacer',
  shellIntro:
    'L’historique du shell est conservé dans shell-history.json dans le dossier de l’application (100 commandes).',
  mcpIntro:
    'MCP permet à un agent IA de travailler avec l’application ouverte : il voit ce que vous voyez et propose ; vous confirmez. Il n’existe aucun outil pour le shell, pour ouvrir des fichiers, pour les mots de passe ou pour se connecter à des serveurs.',
  mcpSetup:
    'Configurez le client avec la commande de cette application et l’argument --mcp (docs/mcp.md). Seuls les programmes de votre compte utilisateur sur cet ordinateur peuvent se connecter.',
  mcpShowLog: 'Connexions et journal…',
  paletteIntro:
    'La palette de commandes (Mod+Maj+P) trouve actions, dossiers et fichiers. L’index vit uniquement en mémoire et disparaît à la fermeture.',
  indexState: {
    off: 'L’index est désactivé.',
    waiting: 'L’index va démarrer dans un instant.',
    building: 'Construction de l’index en cours…',
    ready: 'L’index est prêt.',
  },
  indexInfo: (entries, mb, max, ms) =>
    `${entries.toLocaleString('fr-FR')} ${entries === 0 || entries === 1 ? 'entrée' : 'entrées'}, ${mb} sur ${max} Mo, construit en ${(ms / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} s`,
  indexFull: 'Limite mémoire atteinte : toutes les entrées ne figurent pas dans l’index.',
  indexProblems: (list) => `Ignorés (dossier ou motif inutilisable) : ${list.join(', ')}`,
  indexWakesDisks:
    'La création de l’index lit chaque dossier et réveille les disques en veille. Sans index, la palette cherche en direct et trouve moins.',
  indexNotWatching:
    'Les modifications ne sont pas surveillées (trop de dossiers) – l’index est renouvelé chaque heure.',
  rebuildIndex: 'Reconstruire',
  clearIndex: 'Retirer de la mémoire',
  linesPlaceholder: 'Un par ligne',
  clearShellHistory: 'Effacer l’historique du shell',
  shellHistoryCleared: 'L’historique du shell a été effacé.',
  recentCount: (n) =>
    n === 0 || n === 1 ? `${n} recherche mémorisée` : `${n} recherches mémorisées`,
  templateCount: (n) => (n === 0 || n === 1 ? `${n} modèle personnel` : `${n} modèles personnels`),
  dialogCount: (n) => (n === 0 || n === 1 ? `${n} dialogue mémorisé` : `${n} dialogues mémorisés`),
  keyboardIntro: 'Raccourcis par action ; vos modifications sont enregistrées dans keymap.json.',
  editShortcuts: 'Modifier les raccourcis…',
  resetShortcuts: 'Réinitialiser tous les raccourcis',
  overridden: (n) => (n === 0 || n === 1 ? `${n} action modifiée` : `${n} actions modifiées`),
  conflicts: (n) => (n === 0 ? 'Aucun conflit.' : n === 1 ? '1 conflit :' : `${n} conflits :`),
  toolsIntro:
    'Les outils externes sont configurés dans tools.json (sans shell, listes d’arguments).',
  editTools: 'Configuration des outils…',
  toolCount: (n) => (n === 0 || n === 1 ? `${n} outil` : `${n} outils`),
  customizeIntro:
    'Les boutons de la barre inférieure (buttons.json) et les types de fichiers pour les icônes et le marquage (filetypes.json).',
  editButtons: 'Configuration des boutons…',
  editFileTypes: 'Types de fichiers…',
  editColumns: 'Colonnes…',
  buttonSetsChanged: (n) =>
    n === 0
      ? 'Boutons : intégrés.'
      : n === 1
        ? 'Boutons : 1 jeu modifié.'
        : `Boutons : ${n} jeux modifiés.`,
  fileTypesInfo: (n, own) =>
    `Types de fichiers : ${n} ${n === 0 || n === 1 ? 'catégorie' : 'catégories'}${own ? ' (personnels)' : ' (intégrés)'}.`,
  dataIntro:
    'Tous les paramètres dans un seul fichier : paramètres, raccourcis, schémas de couleurs, préréglages de renommage, outils, boutons, types de fichiers.',
  exportTo: 'Exporter vers le dossier',
  export: 'Exporter',
  exported: (path) => `Exporté vers ${path}`,
  importFrom: 'Importer un fichier',
  import: 'Importer',
  importParts: 'Importer',
  parts: {
    settings: 'Paramètres',
    keymap: 'Raccourcis',
    themes: 'Schémas de couleurs',
    renamePresets: 'Préréglages de renommage',
    tools: 'Outils',
    buttons: 'Boutons',
    fileTypes: 'Types de fichiers',
    starter: 'Menu de lancement',
    fileActions: 'Actions du double-clic',
    urlDownload: 'Préréglages de téléchargement',
    connections: 'Connexions serveur (sans mots de passe)',
  },
  toolsWarning:
    'Les outils, les entrées du menu de lancement et les actions du double-clic lancent des programmes – importez-les uniquement depuis un fichier de confiance.',
  imported: (parts) => `Importé : ${parts}.`,
  importedNothing: 'Rien n’a été importé.',
  skipped: (part) => `${part} : absent ou invalide dans le fichier – ignoré.`,
  failed: (part, path) => `${part} : écriture impossible (${path}).`,
  resetAll: 'Réinitialiser tous les paramètres',
  resetAllConfirm:
    'Réinitialiser tous les paramètres par défaut ? Les raccourcis, schémas de couleurs et outils sont conservés.',
  resetAllTitle: 'Réinitialiser les paramètres',
  resetAllButton: 'Réinitialiser',
  fileHint: 'Le dossier du panneau actif et le fichier sous le curseur sont proposés.',
  warnings: {
    language_not_loaded: (name) =>
      `Impossible de charger ${name} – la langue reste inchangée. Rechargez la page ou redémarrez l’application.`,
    broken: (path) =>
      path
        ? `Le fichier de paramètres était endommagé ; les valeurs par défaut sont utilisées. L’ancien fichier a été conservé sous ${path}.`
        : 'Le fichier de paramètres était endommagé ; les valeurs par défaut sont utilisées et les modifications ne sont pas enregistrées durant cette session.',
    unreadable: (path) =>
      `Impossible de lire le fichier de paramètres (${path ?? 'settings.json'}) ; les modifications ne sont pas enregistrées durant cette session.`,
    newer_version: () =>
      'Le fichier de paramètres provient d’une version plus récente ; il est utilisé mais ne sera pas écrasé.',
    invalid_value: (key) =>
      `Le paramètre ${key ?? ''} avait une valeur invalide – valeur par défaut utilisée.`,
    unknown_dropped: (key) => `Le paramètre inconnu ${key ?? ''} a été ignoré (trop volumineux).`,
    not_saved: () => 'Les paramètres ne sont pas enregistrés durant cette session.',
    other: (code) => `Paramètres : ${code}`,
  },
  saveFailed: (msg) => `Impossible d’enregistrer les paramètres : ${msg}`,
};
