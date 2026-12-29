import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Копіювати',
  move: 'Перемістити',
  what: (count: number, first: string) => (count === 1 ? first : entries(count)),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Копіювати' : kind === 'move' ? 'Перемістити' : 'Створити посилання на'} ${count === 1 ? first : entries(count)}` +
    (target ? ` → ${target.name}` : ' – тут не можна скинути'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: перемістити · ⌘⌥: посилання' : 'Shift: перемістити · Ctrl+Shift: посилання'} · Esc: скасувати · за межі вікна: інші програми`,
  notFromArchive:
    'Елементи всередині архіву не можна перетягувати в інші програми – спочатку розпакуйте їх.',
  dropFromSystem: (count: number) => `Копіювати ${entries(count)} сюди`,
  nothingDropped: 'Перетягнутих елементів не існує (або вже не існує).',
  missingDropped: (n: number) =>
    `${counted('перетягнутого елемента', 'перетягнутих елементів', 'перетягнутих елементів')(n)} не існує, ${n === 1 ? 'його' : 'їх'} пропущено.`,
  /** A picture dragged out of a browser (design 088). */
  saveImageHere: 'Зберегти зображення тут',
  imageLocalOnly: 'Зображення з браузера можна зберегти лише в локальній папці.',
  imageFailed: (reason: string) => `Зображення не збережено: ${reason}`,
};
