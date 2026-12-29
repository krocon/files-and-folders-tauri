import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Термінал',
  fallbackTab: 'Термінал',
  tabs: 'Термінали',
  newTab: 'Новий термінал',
  newTabWith: 'Новий термінал з…',
  closeTab: (name: string) => `Закрити ${name}`,
  split: 'Розділити',
  find: 'Знайти у виводі',
  cdHere: 'Перейти до папки активної панелі',
  hide: 'Сховати термінал',
  resize: 'Висота термінала',
  screen: (name: string) => `Термінал ${name}`,
  empty: 'Жоден термінал не працює.',
  start: 'Запустити термінал',
  starting: 'Запуск…',
  exited: (code: number | null) =>
    code === null
      ? 'Оболонка завершила роботу.'
      : `Оболонка завершила роботу (код виходу ${code}).`,
  closePane: 'Закрити',
  restart: 'Запустити знову',
  failed: (reason: string) => `Не вдалося запустити термінал. ${reason}`,
  findLabel: 'Знайти',
  findPlaceholder: 'Знайти у виводі',
  findNext: 'Наступний збіг',
  findPrev: 'Попередній збіг',
  findClose: 'Закрити пошук',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Немає збігів' : `${index} з ${count}`,
  tooMany: 'Відкрито забагато терміналів – спочатку закрийте один із них.',
  cdBusy: 'У цьому терміналі працює повноекранна програма.',
  pasteAsk: (lines: number) =>
    `Вставити ${counted('рядок', 'рядки', 'рядків')(lines)}? Ця оболонка виконує кожен рядок одразу.`,
  paste: 'Вставити',
  pasteCancel: 'Скасувати',
  noFolder: 'На цій панелі немає відкритої локальної папки.',
  announceOpen: 'Термінал показано',
  announceHidden: 'Термінал приховано',
};
