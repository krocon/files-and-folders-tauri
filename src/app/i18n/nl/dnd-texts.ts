import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Kopiëren',
  move: 'Verplaatsen',
  what: (count: number, first: string) => (count === 1 ? first : `${count} items`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${count === 1 ? first : `${count} items`} ${kind === 'copy' ? 'kopiëren' : kind === 'move' ? 'verplaatsen' : 'koppelen'}` +
    (target ? ` → ${target.name}` : ' – hier geen doel'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: verplaatsen · ⌘⌥: koppelen' : 'Shift: verplaatsen · Ctrl+Shift: koppelen'} · Esc: annuleren · uit het venster: andere apps`,
  notFromArchive:
    'Items in een archief kunnen niet naar andere apps worden gesleept – pak ze eerst uit.',
  dropFromSystem: (count: number) =>
    `${count === 1 ? '1 item' : `${count} items`} hierheen kopiëren`,
  nothingDropped: 'De neergezette items bestaan niet (meer).',
  missingDropped: (n: number) =>
    n === 1
      ? '1 neergezet item bestaat niet en is weggelaten.'
      : `${n} neergezette items bestaan niet en zijn weggelaten.`,
  saveImageHere: 'Afbeelding hier opslaan',
  imageLocalOnly: 'Een afbeelding uit een browser kan alleen in een lokale map worden opgeslagen.',
  imageFailed: (reason: string) => `De afbeelding is niet opgeslagen: ${reason}`,
};
