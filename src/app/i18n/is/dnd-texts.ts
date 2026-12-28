import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Afrita',
  move: 'Færa',
  what: (count: number, first: string) => (count === 1 ? first : `${count} atriði`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Afrita' : kind === 'move' ? 'Færa' : 'Tengill á'} ${count === 1 ? first : `${count} atriði`}` +
    (target ? ` → ${target.name}` : ' – ekki hægt að sleppa hér'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: færa · ⌘⌥: tengja' : 'Shift: færa · Ctrl+Shift: tengja'} · Esc: hætta við · út úr glugganum: önnur forrit`,
  notFromArchive:
    'Ekki er hægt að draga atriði inni í safnskrá yfir í önnur forrit – afpakkaðu þeim fyrst.',
  dropFromSystem: (count: number) => `Afrita ${count} atriði hingað`,
  nothingDropped: 'Atriðin sem var sleppt hér eru ekki (lengur) til.',
  missingDropped: (n: number) =>
    `${n} atriði sem var sleppt hér ${form(n, { one: 'er ekki til og var ekki tekið með', other: 'eru ekki til og voru ekki tekin með' })}.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Vista mynd hér',
  imageLocalOnly: 'Aðeins er hægt að vista mynd úr vafra í staðbundinni möppu.',
  imageFailed: (reason: string) => `Myndin var ekki vistuð: ${reason}`,
};
