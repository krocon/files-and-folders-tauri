import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Copïo',
  move: 'Symud',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Copïo' : kind === 'move' ? 'Symud' : 'Creu dolen i'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – dim targed yma'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: symud · ⌘⌥: dolen' : 'Shift: symud · Ctrl+Shift: dolen'} · Esc: canslo · allan o’r ffenestr: apiau eraill`,
  notFromArchive:
    'Nid oes modd llusgo cofnodion y tu mewn i archif i apiau eraill – dadbaciwch nhw yn gyntaf.',
  dropFromSystem: (count: number) => `Copïo ${count} eitem yma`,
  nothingDropped: 'Nid yw’r eitemau a ollyngwyd yn bodoli (mwyach).',
  missingDropped: (n: number) =>
    `Nid yw ${n} o’r eitemau a ollyngwyd yn bodoli, felly ${n === 1 ? 'fe’i hepgorwyd' : 'fe’u hepgorwyd'}.`,
  saveImageHere: 'Cadw’r ddelwedd yma',
  imageLocalOnly: 'Dim ond mewn ffolder leol y gellir cadw llun o borwr.',
  imageFailed: (reason: string) => `Ni chadwyd y llun: ${reason}`,
};
