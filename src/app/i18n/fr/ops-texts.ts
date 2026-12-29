import type { PartialTranslation } from '../../core/i18n/i18n';
import { num, type OPS_EN } from '../../features/ops/ops-texts';

/** Textes français des opérations sur les fichiers (design 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copier',
  move: 'Déplacer',
  entries: (n) => `${n} ${Math.abs(n) <= 1 ? 'entrée' : 'entrées'}`,
  counting: 'comptage…',
  counted: (files, dirs, size) =>
    `${files} ${Math.abs(files) <= 1 ? 'fichier' : 'fichiers'}, ${dirs} ${Math.abs(dirs) <= 1 ? 'dossier' : 'dossiers'}, ${size}`,
  unreadable: (n) => ` (${n} ${Math.abs(n) <= 1 ? 'illisible' : 'illisibles'})`,
  to: 'Vers le dossier',
  suggestions: 'Suggestions',
  newName: 'Nom dans le dossier cible',
  ifExists: 'Si un fichier existe déjà',
  conflictDefaults: {
    ask: 'Demander',
    overwrite: 'Écraser',
    skip: 'Ignorer',
    overwriteIfNewer: 'Écraser si plus récent',
    rename: 'Conserver les deux (nouveau nom)',
  },
  background: 'Exécuter en arrière-plan (avec les autres tâches)',
  sameNames: (names) =>
    `Des entrées provenant de différents dossiers portent le même nom (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – elles se rejoindront dans le dossier cible.`,
  sameNamesOverwrite:
    'Avec « Écraser », une entrée ultérieure remplace une entrée antérieure du même nom sans demander.',
  cancel: 'Annuler',
  ctrlEnter: 'Ctrl/⌘+Entrée lance · Échap annule',
  targetIsFile: 'La cible est un fichier – choisissez un dossier.',
  sameFolder:
    'Les dossiers source et cible sont identiques – choisissez un autre dossier ou un nouveau nom.',
  sameFolderMulti: 'Les dossiers source et cible sont identiques – choisissez un autre dossier.',
  emptyTarget: 'Saisissez un dossier cible.',
  deleteTitle: 'Supprimer',
  deletePermanentTitle: 'Supprimer définitivement',
  deleteTrashMessage: (n) =>
    `Déplacer ${n} ${Math.abs(n) <= 1 ? 'entrée' : 'entrées'} dans la corbeille ?`,
  deletePermanentMessage: (n, detail = '') =>
    `Supprimer définitivement ${n === 1 ? '1 entrée' : `${num(n)} entrées`}${detail ? ` (${detail})` : ''} ? Cette action est irréversible.`,
  filesAndSize: (files, size) =>
    `${num(files)} ${Math.abs(files) <= 1 ? 'fichier' : 'fichiers'}, ${size}`,
  sizeUnknown: 'inconnu – comptage impossible',
  noCountInArchive: 'non compté dans les archives',
  trashHint: (n) =>
    n === 1
      ? 'Vous pouvez la restaurer depuis la corbeille.'
      : 'Vous pouvez les restaurer depuis la corbeille.',
  moreEntries: (n) => `… et ${n} de plus`,
  deleteSize: 'Taille',
  sizeAtLeast: (size) => `au moins ${size}`,
  countedSoFar: (n) =>
    `${n} ${Math.abs(n) <= 1 ? 'entrée comptée' : 'entrées comptées'} jusqu’ici – comptage en cours, vous pouvez supprimer quand même`,
  filesAndDirs: (files, dirs) =>
    `${num(files)} ${Math.abs(files) <= 1 ? 'fichier' : 'fichiers'}, ${num(dirs)} ${Math.abs(dirs) <= 1 ? 'dossier' : 'dossiers'}`,
  toTrash: 'Mettre à la corbeille',
  deletePermanent: 'Supprimer définitivement',
  dangerTitle: 'Attention',
  danger: (d) =>
    d === 'root'
      ? 'racine d’un lecteur ou d’un volume'
      : d === 'home'
        ? 'votre dossier personnel'
        : 'dossier système',
  dangerConfirm: 'Je sais ce que je fais – inclure ces chemins',
  mkdirTitle: 'Créer un dossier',
  mkdirLabel: 'Nom du dossier',
  mkdirHelp: 'a/b/c crée des dossiers imbriqués.',
  mkdirConfirm: 'Créer',
  createFileTitle: 'Créer un fichier',
  createFileLabel: 'Nom du fichier',
  createFileConfirm: 'Créer',
  renameTitle: 'Renommer',
  renameLabel: 'Nouveau nom',
  renameConfirm: 'Renommer',
  renameAnyway: 'Renommer quand même',
  currentName: 'Nom actuel',
  emptyName: 'Saisissez un nom.',
  nothingSelected:
    'Rien n’est sélectionné – marquez des entrées ou placez le curseur sur l’une d’elles.',
  noFolder: 'Ce panneau n’affiche aucun dossier.',
  oneEntry: 'Le renommage nécessite exactement une entrée.',
  finishedWithErrors: (title, n) =>
    `${title} : ${n} ${Math.abs(n) <= 1 ? 'erreur' : 'erreurs'} – détails dans Tâches.`,
  failed: (title, message) => `Échec de ${title} : ${message}`,
  otherPanel: 'Autre panneau',
  thisPanel: 'Ce panneau',
  tabGroup: 'Onglet',
  favouriteGroup: 'Favori',
  recentGroup: 'Récent',
  link: 'Créer un lien',
  linkConfirm: 'Créer un lien',
  linkName: 'Nom du lien',
  relative: 'Lien relatif (reste valide si la source et le lien sont déplacés ensemble)',
  ifLinkExists: 'Si le nom existe déjà',
  linkExists: {
    fail: 'Signaler une erreur (ne jamais remplacer)',
    keepBoth: 'Conserver les deux (nouveau nom)',
  },
  linkFromArchive: 'Impossible de créer un lien depuis une archive – extrayez les entrées d’abord.',
};
