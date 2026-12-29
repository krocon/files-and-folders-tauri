import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopéieren',
  move: 'Réckelen',
  what: (count: number, first: string) => (count === 1 ? first : `${count} Elementer`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Kopéieren' : kind === 'move' ? 'Réckelen' : 'Link uleeën'}: ${count === 1 ? first : `${count} Elementer`}` +
    (target ? ` → ${target.name}` : ' – keen Zil hei'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: réckelen · ⌘⌥: Link' : 'Shift: réckelen · Ctrl+Shift: Link'} · Esc: ofbriechen · aus der Fënster eraus: aner Programmer`,
  notFromArchive:
    'Elementer an engem Archiv kënnen net an aner Programmer gezu ginn – paakt se fir d’éischt aus.',
  dropFromSystem: (count: number) => `${entries(count)} heihinner kopéieren`,
  nothingDropped: 'Déi ofgeluecht Elementer existéieren net (méi).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 ofgeluecht Element existéiert net a gouf ewechgelooss.'
      : `${n} ofgeluecht Elementer existéieren net a goufen ewechgelooss.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Bild hei späicheren',
  imageLocalOnly: 'E Bild aus engem Browser kann nëmmen an engem lokalen Dossier gespäichert ginn.',
  imageFailed: (reason: string) => `D’Bild gouf net gespäichert: ${reason}`,
};
