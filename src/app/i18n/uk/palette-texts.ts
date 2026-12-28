import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries, hits } from './words';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Файли, папки, дії… (> лише дії, ~/ шлях, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Файли й папки… (~/ шлях, ext:pdf, in:, size>, modified:)',
  groupActions: 'Дії',
  groupFolders: 'Папки',
  groupFiles: 'Файли',
  groupEntries: 'У цій папці',
  more: (n: number) => `Ще ${n}…`,
  goTo: (path: string) => `Перейти до ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} з ${total.toLocaleString()}` : `${shown}`,
  searching: 'Пошук…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} мс`,
  noHits: 'Нічого не знайдено',
  marked: (n: number) => `Позначено: ${n}`,
  hitActions: 'Дії з результатом',
  hitActionsFor: (name: string) => `Дії з «${name}»`,
  hitActionsHint: 'Tab або → показує, що можна зробити з результатом',
  previewTitle: 'Попередній перегляд',
  previewNone: 'Немає попереднього перегляду для цього елемента',
  previewHint: 'F3: попередній перегляд',
  index: {
    off: 'Індекс вимкнено',
    waiting: 'Індексування скоро почнеться',
    building: 'Індекс створюється – пошук безпосередньо в папках',
    ready: (entries: number) => `Індекс: ${countEntries(entries, entries.toLocaleString())}`,
    truncated: 'Індекс заповнено (обмеження пам’яті) – решта шукається безпосередньо',
  },
  sources: {
    index: 'Індекс',
    live: 'Папка',
    system: 'Системний пошук',
    path: 'Шлях',
  } as Readonly<Record<string, string>>,
  noFolder: 'Цей елемент не лежить у папці, яку можна показати',
  oneOnly: 'Лише для одного результату',
  resultLabel: (text: string) => `Палітра: ${text}`,
  similarLabel: (name: string) => `Схожі на ${name}`,
};
