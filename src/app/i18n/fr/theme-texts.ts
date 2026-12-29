import type { PartialTranslation } from '../../core/i18n/i18n';
import type { THEME_EN } from '../../features/themes/theme-texts';

/** Textes français du dialogue de jeux de couleurs (design 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Jeux de couleurs',
  followSystem: 'Suivre le système',
  lightScheme: 'Système clair',
  darkScheme: 'Système sombre',
  schemes: 'Jeux',
  builtIn: 'intégré',
  name: 'Nom',
  dark: 'Jeu sombre',
  more: 'Autres (inconnus de cette version)',
  pickColor: (label) => `${label} : choisir une couleur`,
  valueOf: (label) => `${label} : valeur`,
  invalidValue: 'Valeur invalide – non appliquée.',
  contrastOk: 'Tous les contrôles de contraste réussissent (WCAG AA).',
  contrastProblems: (n) =>
    n <= 1 ? `${n} problème de contraste (WCAG AA) :` : `${n} problèmes de contraste (WCAG AA) :`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label} : couleur impossible à résoudre`
      : `${label} : ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (min. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Contraste faible – voir la liste en haut',
  save: 'Enregistrer',
  saveAs: 'Enregistrer comme nouveau',
  delete: 'Supprimer',
  reset: 'Réinitialiser',
  import: 'Importer',
  export: 'Exporter',
  exportLegacy: 'Exporter (ancien format)',
  close: 'Fermer',
  importHelp:
    'Importer lit le fichier sous le curseur (y compris les anciens jeux *.json) ; Exporter écrit dans le dossier du panneau actif.',
  unsavedFirst: 'Enregistrez ou réinitialisez d’abord vos modifications.',
  builtInReadOnly:
    'Les jeux intégrés sont en lecture seule – utilisez « Enregistrer comme nouveau ».',
  saved: (name) => `« ${name} » enregistré.`,
  deleted: (name) => `« ${name} » supprimé.`,
  noFile: 'Placez le curseur sur un fichier de jeu de couleurs (*.json) pour l’importer.',
  noFolder: 'Le panneau actif n’affiche aucun dossier pour l’exportation.',
  imported: (name, unknown, dropped) =>
    `« ${name} » importé.` +
    (unknown
      ? ` ${unknown} ${unknown <= 1 ? 'variable est inconnue de cette version et conservée.' : 'variables sont inconnues de cette version et conservées.'}`
      : '') +
    (dropped
      ? ` ${dropped} ${dropped <= 1 ? 'valeur a été rejetée.' : 'valeurs ont été rejetées.'}`
      : ''),
  adjusted: (n) =>
    `${n <= 1 ? `${n} couleur a été légèrement ajustée` : `${n} couleurs ont été légèrement ajustées`} pour le contraste (WCAG AA).`,
  notSelected: (n) =>
    `Non sélectionné : ${n <= 1 ? `${n} problème de contraste` : `${n} problèmes de contraste`} – corrigez les valeurs et enregistrez (Enregistrer le sélectionne aussi).`,
  noPicker: 'Transparent – saisissez une couleur pour le remplacer',
  exported: (path) => `Exporté vers ${path}`,
  menuLabel: 'Jeu de couleurs',
  menuEdit: 'Modifier les jeux de couleurs…',
  menuEditLive: 'Modifier en direct…',
  menuFollow: 'Suivre le système',
  paletteEntry: (name) => `Jeu de couleurs : ${name}`,
  pickerTitle: 'Jeu de couleurs',
  pickerOpen: 'Jeu de couleurs…',
  pickerFilter: 'Filtre',
  pickerFilterPlaceholder: 'Nom, clair, sombre …',
  pickerList: 'Jeux de couleurs',
  pickerHint: 'Les flèches essaient un jeu, Entrée le conserve, Échap revient en arrière.',
  pickerCountOf: (n, total) => `${n} sur ${total} ${total <= 1 ? 'jeu' : 'jeux'}`,
  pickerClear: 'Effacer le filtre',
  pickerNone: 'Aucun jeu ne correspond au filtre.',
  groupOwn: 'Jeux personnels',
  groupBuiltIn: 'Intégrés',
  groupClassic: 'Thèmes de l’ancienne version',
  wordLight: 'clair',
  wordDark: 'sombre',
  ok: 'OK',
  cancel: 'Annuler',
};
