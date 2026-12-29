import type { PartialTranslation } from '../../core/i18n/i18n';
import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты области терминала (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Терминал',
  fallbackTab: 'Терминал',
  tabs: 'Терминалы',
  newTab: 'Новый терминал',
  newTabWith: 'Новый терминал с…',
  closeTab: (name) => `Закрыть ${name}`,
  split: 'Разделить',
  find: 'Найти в выводе',
  cdHere: 'Перейти в папку активной панели',
  hide: 'Скрыть терминал',
  resize: 'Высота терминала',
  screen: (name) => `Терминал ${name}`,
  empty: 'Нет запущенных терминалов.',
  start: 'Запустить терминал',
  starting: 'Запуск…',
  exited: (code) =>
    code === null
      ? 'Оболочка завершила работу.'
      : `Оболочка завершила работу (код выхода ${code}).`,
  closePane: 'Закрыть',
  restart: 'Запустить снова',
  failed: (reason) => `Не удалось запустить терминал. ${reason}`,
  findLabel: 'Найти',
  findPlaceholder: 'Найти в выводе',
  findNext: 'Следующее совпадение',
  findPrev: 'Предыдущее совпадение',
  findClose: 'Закрыть поиск',
  findCount: (index, count) => (count === 0 ? 'Нет совпадений' : `${index} из ${count}`),
  tooMany: 'Открыто слишком много терминалов – сначала закройте один.',
  cdBusy: 'В этом терминале работает полноэкранная программа.',
  pasteAsk: (lines) =>
    `Вставить ${lines} ${ru(lines, 'строку', 'строки', 'строк')}? Эта оболочка выполняет каждую строку сразу.`,
  paste: 'Вставить',
  pasteCancel: 'Отмена',
  noFolder: 'В этой панели не открыта локальная папка.',
  announceOpen: 'Терминал показан',
  announceHidden: 'Терминал скрыт',
};
