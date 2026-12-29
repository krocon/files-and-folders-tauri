import type { PartialTranslation } from '../../core/i18n/i18n';
import type { URL_DOWNLOAD_EN } from '../../features/urldownload/urldownload-texts';

/** Textes français de « Télécharger depuis des URL » (078). */
export const urlDownload: PartialTranslation<typeof URL_DOWNLOAD_EN> = {
  title: 'Télécharger depuis des URL',
  searching: 'Recherche de yt-dlp, ffmpeg et d’un moteur JavaScript…',
  target: 'Cible',
  left: 'Gauche',
  right: 'Droite',
  activePanel: 'panneau actif',
  targetEntry: (side, path) => `${side} · ${path}`,
  targetBlocked: (side, reason) => `${side} · ${reason}`,
  blocked: {
    noFolder: 'aucun dossier',
    result: 'un onglet de résultats – pas un dossier',
    archive: 'dans une archive – impossible',
    server: 'sur un serveur – impossible',
  },
  noTarget: 'Aucun des deux panneaux n’affiche de dossier local.',
  urls: 'URL (une par ligne)',
  paste: 'Coller depuis le presse-papiers',
  pasted: (n) =>
    n === 0
      ? 'Le presse-papiers ne contient aucune nouvelle adresse http(s).'
      : n === 1
        ? '1 adresse ajoutée depuis le presse-papiers.'
        : `${n} adresses ajoutées depuis le presse-papiers.`,
  pasteFailed: 'Impossible de lire le presse-papiers – collez directement dans le champ.',
  startHint: (key) => `Entrée commence une nouvelle ligne ici ; ${key} lance le téléchargement.`,
  count: (n) => `${n} URL`,
  invalid: (n) => `${n} ${n <= 1 ? 'invalide' : 'invalides'}`,
  duplicates: (n) => `${n} en double`,
  tooMany: (max) => `plus de ${max} – le reste est ignoré`,
  line: (n, reason) => `ligne ${n} : ${reason}`,
  moreLines: (n) => `et ${n} de plus`,
  urlReason: {
    invalid: 'pas une adresse',
    scheme: 'uniquement http et https',
    noHost: 'aucun nom d’hôte',
    credentials: 'nom d’utilisateur ou mot de passe dans l’adresse',
    tooLong: 'trop longue',
  },
  preset: 'Préréglage',
  presets: {
    best: 'Meilleure vidéo',
    video1080mp4: 'Vidéo jusqu’à 1080p (mp4)',
    audioMp3: 'Audio uniquement (mp3)',
    audioBest: 'Audio uniquement (original, m4a/opus)',
  },
  presetCustom: '(choix personnalisé)',
  ownPreset: (label) => `${label} (url-download.json)`,
  ownPresetNote: 'Ce préréglage définit lui-même le format et la qualité.',
  presetGone: 'Ce préréglage n’est plus dans url-download.json.',
  presetProblems: (n, file) =>
    n <= 1
      ? `${n} préréglage dans ${file} a été refusé :`
      : `${n} préréglages dans ${file} ont été refusés :`,
  presetReason: (id, reason, option) => `${id || '?'} : ${reason}${option ? ` (${option})` : ''}`,
  presetReasons: {
    id: 'identifiant invalide',
    label: 'aucun libellé',
    duplicate: 'identifiant utilisé deux fois',
    tooManyArgs: 'trop d’arguments',
    notAllowed: 'option non autorisée',
    missingValue: 'valeur manquante',
    badValue: 'valeur non autorisée',
    unexpectedValue: 'ne prend pas de valeur',
  },
  presetFileBroken: 'Impossible de lire url-download.json ; le fichier a été mis de côté.',
  content: 'Contenu',
  video: 'Vidéo',
  audioOnly: 'audio uniquement',
  maxHeight: 'Au maximum',
  anyHeight: 'quelconque',
  height: (h) => `${h}p`,
  container: 'Conteneur',
  containerAuto: 'tel que fourni',
  containerPrefer: (name) => `${name} (préféré)`,
  audio: 'Audio',
  audioBest: 'original',
  template: 'Nom de fichier',
  templateFields: 'Champs pour le nom',
  templateHelp:
    'Champs : %(title)s, %(id)s, %(uploader)s, %(upload_date>%Y-%m-%d)s, %(playlist_index)02d, %(ext)s. Coupez un titre long avec %(title).100B.',
  example: (name) => `ex. « ${name} »`,
  templateReason: {
    empty: 'Le modèle est vide.',
    tooLong: 'Le modèle est trop long.',
    separator: 'Pas de « / » ni de « \\ » – les fichiers vont toujours dans le dossier cible.',
    escape:
      'Pas de « .. », « ~ », « $ », « : » ni de « - » au début – le fichier doit rester dans le dossier cible.',
    character: 'Un caractère interdit dans les noms de fichiers.',
    field: 'Un « % » qui n’est pas un champ comme %(title)s.',
    extension: 'Le modèle doit se terminer par .%(ext)s (avec un nom devant).',
  },
  playlist: 'Playlist',
  playlistNo: 'uniquement la vidéo de l’URL',
  playlistYes: 'toute la playlist',
  playlistSubfolder: 'un dossier par playlist',
  extras: 'Options',
  subtitles: 'Sous-titres',
  subLangs: 'Langues des sous-titres',
  subLangsBad: 'Langues comme « en » ou « fr,en ».',
  embedThumbnail: 'Intégrer la miniature',
  embedMetadata: 'Intégrer les métadonnées',
  overwrite: 'Écraser les fichiers existants',
  login: 'Connexion',
  cookies: 'Cookies du navigateur',
  cookiesNone: 'aucun',
  cookiesHint:
    'yt-dlp lit les cookies de ce navigateur pour télécharger ce qui nécessite votre connexion. Le système peut demander l’accès au trousseau.',
  needsFfmpeg: 'nécessite ffmpeg',
  noFfmpeg: 'ffmpeg introuvable : « audio uniquement », mp4/mkv et l’intégration sont désactivés.',
  noJsRuntime: 'Aucun moteur JavaScript (deno ou node) trouvé – YouTube en nécessite un.',
  jsTooOld: (name, version) =>
    `${name} ${version} est trop ancien pour yt-dlp – YouTube nécessite une version plus récente.`,
  outdated: (version) =>
    `yt-dlp ${version} date de plus de 90 jours – les sites évoluent, mettez-le à jour via votre gestionnaire de paquets.`,
  toolState: {
    ok: 'trouvé',
    missing: 'introuvable',
    tooOld: 'trop ancien',
    failed: 'ne démarre pas',
  },
  tool: (name, version, state) =>
    version ? `${name} ${version} – ${state}` : `${name} – ${state}`,
  jsRuntime: 'Moteur JavaScript',
  rescan: 'Rechercher à nouveau',
  copyCommand: 'Copier la commande',
  commandCopied: (shell) => `La commande pour ${shell} a été copiée dans le presse-papiers.`,
  commandNotForShell:
    'cmd.exe ne peut pas exécuter cette commande en toute sécurité (il développe « %…% » même entre guillemets). Choisissez PowerShell dans Paramètres → Shell et copiez à nouveau – rien n’a été copié.',
  yourShell: 'votre shell (sh, zsh, bash)',
  targetByMcp: (client) =>
    `« ${client} » a ouvert ce dossier via MCP – vérifiez la cible avant de télécharger.`,
  missingTitle: 'yt-dlp introuvable',
  missingIntro:
    'Ce dialogue utilise le programme yt-dlp, qui ne fait pas partie de Files and Folders. Installez-le puis choisissez « Rechercher à nouveau » :',
  missingFailed: (path) => `yt-dlp a été trouvé mais ne démarre pas : ${path}`,
  missingConfigured: 'Le chemin défini pour yt-dlp dans les paramètres ne mène à aucun programme.',
  installMac: 'macOS (Homebrew)',
  installWindows: 'Windows (winget)',
  installLinux: 'Linux / tout système (pipx)',
  projectPage: 'Page du projet',
  missingSetting:
    'Installé ailleurs ? Indiquez le chemin complet dans Paramètres → Outils → « yt-dlp (Télécharger depuis des URL) ».',
  rights: 'Il vous incombe de disposer des droits nécessaires pour télécharger ce contenu.',
  cancel: 'Annuler',
  start: 'Télécharger',
  started: (n) => `Téléchargement de ${n} URL démarré.`,
  done: (files, present) =>
    `Téléchargement terminé : ${files} ${files <= 1 ? 'fichier' : 'fichiers'}${
      present > 0 ? ` (${present} déjà ${present === 1 ? 'présent' : 'présents'})` : ''
    }.`,
  doneWithErrors: (failed) =>
    failed === 1
      ? 'Téléchargement terminé – 1 URL en échec (voir Tâches).'
      : `Téléchargement terminé – ${failed} URL en échec (voir Tâches).`,
  failed: (reason) => `Échec du téléchargement : ${reason}`,
  cancelled:
    'Téléchargement annulé – les fichiers commencés restent en .part et reprendront la prochaine fois.',
};
