import type { Translation } from '../../core/i18n/i18n';
import type { GF_EN } from './groupfiles-texts';

const entries = (n: number) => `${n} ${n === 0 || n === 1 ? 'entrée' : 'entrées'}`;
const groupsOf = (n: number) => `${n} ${n === 0 || n === 1 ? 'groupe' : 'groupes'}`;

/** Textes français de la boîte de dialogue « Regrouper des fichiers » (design 015). */
export const GF_FR: Translation<typeof GF_EN> = {
  title: (n, groups) => `Regrouper des fichiers – ${entries(n)} → ${groupsOf(groups)}`,
  mode: 'Mode',
  modes: {
    runningNumber: 'Numérotation continue',
    newFolder: 'Nouveau dossier (manuel)',
    minusSeparator: 'Tiret comme séparateur',
    firstWord: 'Premier mot',
    firstLetter: 'Première lettre',
    firstLetterLower: 'Première lettre en minuscule',
    firstLetterUpper: 'Première lettre en majuscule',
    twoLetters: 'Deux lettres',
    twoLettersLower: 'Deux lettres en minuscule',
    twoLettersUpper: 'Deux lettres en majuscule',
  },
  newFolder: 'Nouveau dossier',
  minSize: 'Taille min. du groupe',
  minSizeNone: 'aucune',
  ignoreBrackets: 'Ignorer [ ] et ( )',
  useSourceDir: 'Dossier source comme racine',
  root: 'Racine',
  noOtherPanel: '(l’autre côté n’affiche aucun dossier)',
  preview: 'Aperçu',
  colNr: 'N°',
  colName: 'Source',
  colGroup: 'Groupe',
  colInfo: 'Info',
  infoOk: 'OK',
  infoNone: 'aucun groupe',
  infoSmall: (min) => `groupe plus petit que ${min}`,
  summary: (groups, ok, rest) => `${groupsOf(groups)} · ${ok} à regrouper · ${rest} sans groupe`,
  cancel: 'Annuler',
  copy: 'Copier',
  move: 'Déplacer',
  noFolder: 'Ce côté n’affiche aucun dossier',
  nothingSelected: 'Rien à regrouper dans ce dossier',
  failed: (msg) => `Échec du regroupement : ${msg}`,
  withErrors: (n) => `Regroupement terminé – échec pour ${entries(n)}`,
  done: (n) => `${entries(n)} regroupée${n === 0 || n === 1 ? '' : 's'}`,
  nameInvalid: 'nom de dossier invalide',
  nameChars: 'contient / \\ : * ? " < > | ou des caractères de contrôle',
  nameEnd: 'se termine par un point ou un espace',
  nameLong: 'trop long',
};
