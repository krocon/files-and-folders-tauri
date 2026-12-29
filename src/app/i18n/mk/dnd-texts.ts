import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Копирај',
  move: 'Премести',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Копирај' : kind === 'move' ? 'Премести' : 'Врска кон'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – тука нема цел'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: премести · ⌘⌥: врска' : 'Shift: премести · Ctrl+Shift: врска'} · Esc: откажи · надвор од прозорецот: други апликации`,
  notFromArchive:
    'Ставките во архива не може да се влечат во други апликации – прво отпакувајте ги.',
  dropFromSystem: (count: number) => `Копирај ${entries(count)} тука`,
  nothingDropped: 'Пуштените ставки (веќе) не постојат.',
  missingDropped: (n: number) =>
    `${n} ${form(n, {
      one: 'пуштена ставка не постои и е изоставена',
      other: 'пуштени ставки не постојат и се изоставени',
    })}.`,
  saveImageHere: 'Зачувај ја сликата тука',
  imageLocalOnly: 'Слика од прелистувач може да се зачува само во локална папка.',
  imageFailed: (reason: string) => `Сликата не е зачувана: ${reason}`,
};
