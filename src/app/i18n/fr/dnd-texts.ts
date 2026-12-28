import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DND_EN } from '../../features/dnd/dnd-logic';

const entries = (count: number) => `${count} ${count === 0 || count === 1 ? 'entrée' : 'entrées'}`;

/** Textes français du glisser-déposer (design 015). */
export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copier',
  move: 'Déplacer',
  what: (count, first) => (count === 1 ? first : entries(count)),
  label: (kind, count, first, target) =>
    `${kind === 'copy' ? 'Copier' : kind === 'move' ? 'Déplacer' : 'Créer un lien vers'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – aucune cible ici'),
  hint: (isMac) =>
    `${isMac ? '⌘ : déplacer · ⌘⌥ : lien' : 'Maj : déplacer · Ctrl+Maj : lien'} · Échap : annuler · hors de la fenêtre : autres apps`,
  notFromArchive:
    'Les entrées d’une archive ne peuvent pas être glissées vers d’autres apps – décompressez-les d’abord.',
  dropFromSystem: (count) =>
    `Copier ${count} ${count === 0 || count === 1 ? 'élément' : 'éléments'} ici`,
  nothingDropped: 'Les éléments déposés n’existent (plus).',
  missingDropped: (n) =>
    n === 1
      ? '1 élément déposé n’existe pas et a été ignoré.'
      : `${n} éléments déposés n’existent pas et ont été ignorés.`,
  saveImageHere: 'Enregistrer l’image ici',
  imageLocalOnly:
    'Une image provenant d’un navigateur ne peut être enregistrée que dans un dossier local.',
  imageFailed: (reason) => `L’image n’a pas été enregistrée : ${reason}`,
};
