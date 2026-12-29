import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';

const folders = (n: number) => `${n} ${Math.abs(n) <= 1 ? 'dossier' : 'dossiers'}`;

/** Textes français du dialogue « Créer plusieurs dossiers » (design 015). */
export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n) => `Créer plusieurs dossiers – ${folders(n)}`,
  template: 'Nom du dossier',
  templateHelp: '[C] compteur · [L] lettre (a, b, …) · [P] [Q] [R] dossiers parents',
  start: 'De',
  end: 'À',
  step: 'Pas',
  digits: 'Chiffres',
  letterCase: 'Casse',
  cases: { none: 'inchangée', upper: 'MAJUSCULES', lower: 'minuscules' },
  preview: 'Aperçu',
  colNr: 'N°',
  colName: 'Nom',
  colInfo: 'Info',
  ok: 'OK',
  inFolder: 'Dans',
  cancel: 'Annuler',
  create: 'Créer',
  noFolder: 'Ce panneau n’affiche aucun dossier',
  notCreated: (list) => `Non créés : ${list}`,
  created: (n) => `${folders(n)} ${Math.abs(n) <= 1 ? 'créé' : 'créés'}`,
  errWhole: 'Début, fin, pas et chiffres doivent être des nombres entiers, pas > 0',
  errEnd: 'La fin est inférieure au début',
  errMax: (max) => `Au plus ${folders(max)} à la fois`,
  errToken: 'Le modèle a besoin de [C] ou [L] pour créer plus d’un dossier',
  errEmpty: 'nom vide',
  errTwice: 'en double dans la liste',
};
