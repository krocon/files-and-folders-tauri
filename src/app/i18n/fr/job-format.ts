import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';

const CANCEL_FR: Readonly<Record<CancelKind, string>> = {
  copy: 'la copie',
  move: 'le déplacement',
  delete: 'la suppression',
  extract: 'l’extraction',
  pack: 'la compression',
};

const fr = (n: number, one: string, many: string) => `${n} ${n === 0 || n === 1 ? one : many}`;
const entries = (n: number) => fr(n, 'entrée', 'entrées');

/** Textes français de l'interface des tâches (design 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tâches',
  jobsTitle: 'Tâches',
  noJobs: 'Aucune tâche.',
  pause: 'Pause',
  resume: 'Reprendre',
  cancel: 'Annuler',
  answer: 'Répondre…',
  clearFinished: 'Retirer les terminées',
  details: 'Détails',
  colStatus: 'État',
  colProgress: 'Progression',
  colBar: 'Fait',
  colAction: 'Tâche',
  colButtons: 'Actions',
  detailsOf: (title) => `Détails : ${title}`,
  selectHint: 'Cliquez sur une tâche pour voir ses détails.',
  close: 'Fermer',
  errors: (n) => fr(n, 'erreur', 'erreurs'),
  moreErrors: (n) => `… et ${n} de plus`,
  copyError: 'Cliquer pour copier l’erreur',
  errorCopied: 'Erreur copiée dans le presse-papiers',
  conflictTitle: 'Le fichier existe déjà',
  conflictIntro: 'Le dossier cible contient déjà un fichier portant ce nom.',
  readOnlyTitle: 'Protégé en écriture',
  readOnlyIntro: 'Cette entrée est protégée en écriture. La supprimer quand même ?',
  entry: 'Entrée',
  source: 'Nouveau',
  target: 'Existant',
  overwrite: 'Remplacer',
  skip: 'Ignorer',
  rename: 'Renommer',
  newer: 'Remplacer si plus récent',
  cancelJob: 'Annuler la copie',
  applyToAll: 'Appliquer à tous les conflits suivants',
  newName: 'Nouveau nom',
  later: 'Plus tard',
  diskFullHint: 'Libérez de l’espace, puis choisissez Reprendre – ou annulez.',
  copyTitle: 'Copier',
  copyMessage: (n) => `Copier ${entries(n)} vers`,
  copyConfirm: 'Copier',
  nothingToCopy: 'Rien à copier – marquez des entrées ou placez le curseur sur une.',
  noTarget: 'L’autre panneau n’affiche aucun dossier.',
  quitTitle: 'Des tâches sont en cours',
  quitMessage: (n) =>
    n === 1
      ? '1 tâche est encore en cours. L’annuler et quitter ?'
      : `${n} tâches sont encore en cours. Les annuler et quitter ?`,
  quitConfirm: 'Annuler les tâches et quitter',
  startNow: 'Démarrer maintenant',
  startNowTitle: 'Démarrer maintenant ?',
  startNowMessage: (n) =>
    n === 1
      ? 'Cette tâche agit sur les mêmes fichiers ou dossiers qu’une autre tâche inachevée :'
      : `Cette tâche agit sur les mêmes fichiers ou dossiers que ${n} autres tâches inachevées :`,
  startNowDetail:
    'Les exécuter en même temps peut les faire se gêner – par exemple, un fichier peut être déplacé pendant sa copie.',
  startNowConfirm: 'Démarrer quand même',
  undo: 'Annuler',
  undoLabel: (title) => `Annuler : ${title}`,
  retry: 'Réessayer',
  retryLabel: (title) => `Réessayer : ${title}`,
  retryFailed: 'Réessayer les échecs',
  retryFailedLabel: (title) => `Réessayer les entrées en échec : ${title}`,
  retryRefused: (reason) => `Impossible de relancer la tâche : ${reason}`,
  of: (done, total) => `${done} sur ${total}`,
  conflictHint: 'Alt+lettre choisit · Échap :',
  conflictKeys: {
    overwrite: ['', 'R', 'emplacer'],
    skip: ['', 'I', 'gnorer'],
    rename: ['Re', 'n', 'ommer…'],
    newer: ['Remplacer si ', 'p', 'lus récent'],
    deleteAnyway: ['', 'S', 'upprimer quand même'],
    cancel: (kind) => ['', 'A', `nnuler ${CANCEL_FR[kind]}`],
  },
  summary: (done, skipped, failed) => `${done} terminés · ${skipped} ignorés · ${failed} en échec`,
  left: (time) => `${time} restantes`,
  urlOf: (n, total) => `URL ${n} sur ${total}`,
  processing: 'traitement (ffmpeg)',
  doneCount: (done) => `${done} terminés`,
  skippedFailed: (skipped, failed) => `${skipped} ignorés · ${failed} en échec`,
  states: {
    queued: 'En attente',
    planning: 'Préparation',
    running: 'En cours',
    paused: 'En pause',
    waitingForDecision: 'En attente de votre réponse',
    done: 'Terminée',
    doneWithErrors: 'Terminée avec erreurs',
    failed: 'Échec',
    cancelled: 'Annulée',
  },
  titles: {
    entries,
    folders: (n) => fr(n, 'dossier', 'dossiers'),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Copier' : 'Déplacer'} ${what} → ${target}${renameTo ? ` sous ${renameTo}` : ''}`,
    delete: (what, trash) =>
      trash ? `Mettre ${what} à la corbeille` : `Supprimer ${what} définitivement`,
    rename: (what, undo) => (undo ? `Annuler le renommage de ${what}` : `Renommer ${what}`),
    group: (transfer, what, root) =>
      `Regrouper des fichiers : ${transfer === 'copy' ? 'Copier' : 'Déplacer'} ${what} → ${root}`,
    clean: (where, n, trash) =>
      `Nettoyer ${where} : ${entries(n)} ${trash ? 'à la corbeille' : 'définitivement'}`,
    search: (name, where) => `Rechercher « ${name} » dans ${where}`,
    extract: (what, target) => `Extraire ${what} → ${target}`,
    entriesOf: (n, archive) => `${entries(n)} de ${archive}`,
    pack: (what, target, name) => `Compresser ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Créer un lien pour ${what} → ${target}${renameTo ? ` sous ${renameTo}` : ''}`,
    duplicates: (where) => `Rechercher des doublons dans ${where}`,
    dedupe: (n, action, target) =>
      `${action === 'move' ? 'Déplacer' : 'Supprimer'} ${fr(n, 'doublon', 'doublons')} ${
        action === 'trash'
          ? 'à la corbeille'
          : action === 'permanent'
            ? 'définitivement'
            : `→ ${target}`
      }`,
    checksum: (what, algo) => `Sommes de contrôle ${algo} de ${what}`,
    verifyChecksums: (file) => `Vérifier les sommes de contrôle de ${file}`,
    compare: (left, right) => `Comparer ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Synchroniser ${left} ↔ ${right} (${fr(n, 'opération', 'opérations')})`,
    count: (what) => `Compter ${what}`,
    dirSize: (path) => `Taille du dossier ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? 'Utilisation du disque : analyser à nouveau' : `Utilisation du disque : ${what}`,
    volumeOf: (path) => `lecteur de ${path}`,
    simulate: (n) => `Tâche de test (${fr(n, 'étape', 'étapes')})`,
    shell: (command, cwd) => `Shell : ${command} (dans ${cwd})`,
    viewEntry: (path) => `Ouvrir depuis l’archive : ${path}`,
    archiveAdd: (what, target, move) => `${move ? 'Déplacer' : 'Copier'} ${what} dans ${target}`,
    archiveDelete: (what) => `Retirer ${what} de l’archive`,
    archiveMkdir: (name, parent) => `Créer le dossier ${name} dans ${parent}`,
    attributes: (what, recursive) =>
      `Modifier les attributs de ${what}${recursive ? ' et leur contenu' : ''}`,
    download: (n, target) => `Télécharger ${n} URL → ${target}`,
    fetchImage: (target) => `Enregistrer l’image du navigateur → ${target}`,
    metadata: (what) => `Lire les métadonnées : ${what}`,
    molePreview: 'Mole : aperçu',
    moleClean: 'Mole : nettoyage',
    moleInstall: 'Installer Mole (Homebrew)',
    metadataInstall: 'Installer ExifTool (Homebrew)',
  },
};
