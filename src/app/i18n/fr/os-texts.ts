import type { PartialTranslation } from '../../core/i18n/i18n';
import type { OS_EN } from '../../features/osintegration/os-texts';

/** Textes français de l'intégration système (design 015). */
export const os: PartialTranslation<typeof OS_EN> = {
  drives: 'Lecteurs',
  readingDrives: 'Lecture des lecteurs…',
  noDrives: '(aucun trouvé)',
  notReachable: 'inaccessible',
  nothingSelected:
    'Rien n’est sélectionné – marquez des entrées ou placez le curseur sur l’une d’elles.',
  noFolder: 'Ce panneau n’affiche aucun dossier.',
  noEditTool: 'Aucun outil « edit » n’est configuré (tools.json).',
  copied: (n, what, json) =>
    `${n} ${what === 'names' ? (Math.abs(n) <= 1 ? 'nom' : 'noms') : Math.abs(n) <= 1 ? 'chemin' : 'chemins'} ${Math.abs(n) <= 1 ? 'copié' : 'copiés'}${json ? ' en JSON' : ''}.`,
  pasteNoFiles:
    'Le presse-papiers ne contient aucun fichier – copiez-les d’abord dans le gestionnaire de fichiers.',
  pasteGone: 'Les fichiers du presse-papiers n’existent (plus).',
  pasteSameFolder: 'Les fichiers du presse-papiers se trouvent déjà dans ce dossier.',
  pasteMissing: (n) =>
    `${n} ${Math.abs(n) <= 1 ? 'élément' : 'éléments'} du presse-papiers ${Math.abs(n) <= 1 ? 'n’existe plus et a été ignoré' : 'n’existent plus et ont été ignorés'}.`,
  toolStarted: (label, n) => (n === 1 ? `${label} lancé.` : `${label} lancé ${n} fois.`),
  toolsHeading: 'Outils',
  toolsPalette: 'Ouvrir avec un outil',
  configTitle: 'Configuration des outils',
  configIntro:
    'Les outils sont configurés dans un fichier JSON (programme + liste d’arguments, variables {file}, {files}, {name}, {stem}, {ext}, {dir}, {targetDir} par argument ; rien ne passe par un shell). Les entrées dans l’ancien format files-and-folders (cmd, para, $file, $dir) sont converties au chargement.',
  configFile: 'Fichier',
  configNoFile: '(dossier de configuration de l’application indisponible)',
  openFile: 'Ouvrir tools.json',
  reload: 'Recharger',
  close: 'Fermer',
  warnings: 'Problèmes',
  perFile: (limit) => `un lancement par entrée, max. ${limit}`,
  allFiles: (limit) => `toutes les entrées en un lancement, max. ${limit}`,
  noFiles: 'aucune entrée requise',
  reloaded: (n) => `${n} ${Math.abs(n) <= 1 ? 'outil chargé' : 'outils chargés'}.`,
  freeOf: (free, total) => `${free} libres sur ${total}`,
};
