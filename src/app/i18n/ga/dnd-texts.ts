import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, items } from './words';

const droppedMissing = (n: number) =>
  n === 1
    ? `Níl ${items(n)} a scaoileadh ann agus fágadh ar lár í.`
    : `Níl ${items(n)} a scaoileadh ann agus fágadh ar lár iad.`;

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Cóipeáil',
  move: 'Bog',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Cóipeáil' : kind === 'move' ? 'Bog' : 'Nasc chuig'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – níl aon sprioc anseo'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: bog · ⌘⌥: nasc' : 'Shift: bog · Ctrl+Shift: nasc'} · Esc: cealaigh · amach as an bhfuinneog: aipeanna eile`,
  notFromArchive:
    'Ní féidir iontrálacha i gcartlann a tharraingt go haipeanna eile – díphacáil iad ar dtús.',
  dropFromSystem: (count: number) => `Cóipeáil ${items(count)} anseo`,
  nothingDropped: 'Níl na míreanna a scaoileadh ann (a thuilleadh).',
  missingDropped: (n: number) => droppedMissing(n),
  saveImageHere: 'Sábháil an íomhá anseo',
  imageLocalOnly: 'Ní féidir pictiúr ó bhrabhsálaí a shábháil ach i bhfillteán logánta.',
  imageFailed: (reason: string) => `Níor sábháladh an pictiúr: ${reason}`,
};
