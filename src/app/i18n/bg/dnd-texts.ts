import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Копиране',
  move: 'Преместване',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Копиране на' : kind === 'move' ? 'Преместване на' : 'Връзка към'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – тук няма цел'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: преместване · ⌘⌥: връзка' : 'Shift: преместване · Ctrl+Shift: връзка'} · Esc: отказ · извън прозореца: други програми`,
  notFromArchive:
    'Елементи от архив не могат да се плъзгат в други програми – първо ги разархивирайте.',
  dropFromSystem: (count: number) => `Копиране на ${entries(count)} тук`,
  nothingDropped: 'Пуснатите елементи не съществуват (вече).',
  missingDropped: (n: number) =>
    `${n} от пуснатите елементи ${form(n, { one: 'не съществува и беше пропуснат', other: 'не съществуват и бяха пропуснати' })}.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Записване на изображението тук',
  imageLocalOnly: 'Изображение от браузър може да се запише само в локална папка.',
  imageFailed: (reason: string) => `Изображението не беше записано: ${reason}`,
};
