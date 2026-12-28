import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Ikkopja',
  move: 'Mexxi',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Ikkopja' : kind === 'move' ? 'Mexxi' : 'Link għal'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – l-ebda destinazzjoni hawn'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: mexxi · ⌘⌥: link' : 'Shift: mexxi · Ctrl+Shift: link'} · Esc: ikkanċella · barra mit-tieqa: apps oħra`,
  notFromArchive:
    'L-elementi ġewwa arkivju ma jistgħux jitkaxkru f’apps oħra – l-ewwel estrattahom.',
  dropFromSystem: (count: number) => `Ikkopja ${entries(count)} hawn`,
  nothingDropped: 'L-elementi mitluqa ma jeżistux (jew m’għadhomx jeżistu).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 element mitluq ma jeżistix u tħalla barra.'
      : `${entries(n)} mitluqa ma jeżistux u tħallew barra.`,
  saveImageHere: 'Issejvja l-immaġni hawn',
  imageLocalOnly: 'Immaġni minn brawżer tista’ tiġi ssejvjata biss f’folder lokali.',
  imageFailed: (reason: string) => `L-immaġni ma ġietx issejvjata: ${reason}`,
};
