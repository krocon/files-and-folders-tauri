import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIFF_EN } from '../../features/diff/diff-texts';

/** Textes français de « Comparer des fichiers » (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Comparer : ${left} ↔ ${right}`,
  loading: 'Comparaison…',
  ignoreWhitespace: 'Ignorer les espaces',
  ignoreCase: 'Ignorer la casse',
  wholeFile: 'Fichier entier',
  previous: 'Précédente',
  next: 'Suivante',
  external: (tool) => `Ouvrir dans ${tool}`,
  close: 'Fermer',
  colLine: 'N°',
  identical: 'Les contenus sont identiques.',
  identicalWith: 'Les contenus sont identiques (avec les options choisies).',
  changes: (n) => (n <= 1 ? `${n} différence` : `${n} différences`),
  position: (i, n) => `différence ${i} sur ${n}`,
  skipped: (n) => (n <= 1 ? `… ${n} ligne identique …` : `… ${n} lignes identiques …`),
  truncated: 'L’affichage est tronqué – utilisez l’outil externe pour voir le reste.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Les fichiers sont identiques (octet par octet).',
  binaryDiffer: (bytes, ranges) =>
    `${bytes <= 1 ? `${bytes} octet diffère` : `${bytes} octets diffèrent`} dans ${
      ranges <= 1 ? `${ranges} plage` : `${ranges} plages`
    }`,
  binarySizes: 'Les tailles diffèrent.',
  firstAt: (offset) => `Première différence au décalage ${offset}`,
  needTwo: 'Marquez exactement deux fichiers ou placez le curseur sur un fichier de chaque côté',
  noOtherFile: 'L’autre panneau n’a aucun fichier sous le curseur',
  notFiles: 'Seuls les fichiers peuvent être comparés',
  same: 'C’est le même fichier',
};
