import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Копирај',
  move: 'Премести',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Копирај' : kind === 'move' ? 'Премести' : 'Направи везу за'} ${count === 1 ? first : entriesAcc(count)}` +
    (target ? ` → ${target.name}` : ' – овде нема одредишта'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: премести · ⌘⌥: веза' : 'Shift: премести · Ctrl+Shift: веза'} · Esc: откажи · ван прозора: друге апликације`,
  notFromArchive:
    'Ставке унутар архиве не могу да се превуку у друге апликације – најпре их распакујте.',
  dropFromSystem: (count: number) => `Копирај ${entriesAcc(count)} овде`,
  nothingDropped: 'Превучене ставке (више) не постоје.',
  missingDropped: (n: number) =>
    form(n, {
      one: `${n} превучена ставка не постоји и изостављена је.`,
      few: `${n} превучене ставке не постоје и изостављене су.`,
      other: `${n} превучених ставки не постоји и изостављено је.`,
    }),
  saveImageHere: 'Сачувај слику овде',
  imageLocalOnly: 'Слика из прегледача може да се сачува само у локалној фасцикли.',
  imageFailed: (reason: string) => `Слика није сачувана: ${reason}`,
};
