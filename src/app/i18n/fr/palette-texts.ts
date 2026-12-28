import type { PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

/** Textes français de la palette universelle (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fichiers, dossiers, actions… (> actions seules, ~/ chemin, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fichiers et dossiers… (~/ chemin, ext:pdf, in:, size>, modified:)',
  groupActions: 'Actions',
  groupFolders: 'Dossiers',
  groupFiles: 'Fichiers',
  groupEntries: 'Dans ce dossier',
  more: (n) => `${n} de plus…`,
  goTo: (path) => `Aller à ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} sur ${total.toLocaleString('fr-FR')}` : `${shown}`,
  searching: 'Recherche…',
  results: (n) => `${n} ${Math.abs(n) <= 1 ? 'résultat' : 'résultats'}`,
  took: (ms) => `${ms} ms`,
  noHits: 'Rien trouvé',
  marked: (n) => `${n} ${Math.abs(n) <= 1 ? 'marqué' : 'marqués'}`,
  hitActions: 'Actions pour le résultat',
  hitActionsFor: (name) => `Actions pour ${name}`,
  hitActionsHint: 'Tab ou → affiche ce que vous pouvez faire avec le résultat',
  previewTitle: 'Aperçu',
  previewNone: 'Aucun aperçu pour cette entrée',
  previewHint: 'F3 : aperçu',
  index: {
    off: 'Index désactivé',
    waiting: 'L’index démarre bientôt',
    building: 'Construction de l’index en cours – recherche directe dans les dossiers',
    ready: (entries) =>
      `Index : ${entries.toLocaleString('fr-FR')} ${Math.abs(entries) <= 1 ? 'entrée' : 'entrées'}`,
    truncated: 'L’index est plein (limite mémoire) – le reste est recherché directement',
  },
  sources: {
    index: 'Index',
    live: 'Dossier',
    system: 'Recherche système',
    path: 'Chemin',
  },
  noFolder: 'Cette entrée ne se trouve pas dans un dossier affichable',
  oneOnly: 'Uniquement pour un seul résultat',
  resultLabel: (text) => `Palette : ${text}`,
  similarLabel: (name) => `Comme ${name}`,
};
