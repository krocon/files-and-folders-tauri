import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Тэрмінал',
  fallbackTab: 'Тэрмінал',
  tabs: 'Тэрміналы',
  newTab: 'Новы тэрмінал',
  newTabWith: 'Новы тэрмінал з…',
  closeTab: (name: string) => `Закрыць ${name}`,
  split: 'Падзяліць',
  find: 'Знайсці ў вывадзе',
  cdHere: 'Перайсці ў папку актыўнай панэлі',
  hide: 'Схаваць тэрмінал',
  resize: 'Вышыня тэрмінала',
  screen: (name: string) => `Тэрмінал ${name}`,
  empty: 'Ніводзін тэрмінал не запушчаны.',
  start: 'Запусціць тэрмінал',
  starting: 'Запуск…',
  exited: (code: number | null) =>
    code === null ? 'Абалонка завершана.' : `Абалонка завершана (код выхаду ${code}).`,
  closePane: 'Закрыць',
  restart: 'Запусціць зноў',
  failed: (reason: string) => `Не ўдалося запусціць тэрмінал. ${reason}`,
  findLabel: 'Знайсці',
  findPlaceholder: 'Знайсці ў вывадзе',
  findNext: 'Наступнае супадзенне',
  findPrev: 'Папярэдняе супадзенне',
  findClose: 'Закрыць пошук',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Супадзенняў няма' : `${index} з ${count}`,
  tooMany: 'Адкрыта занадта шмат тэрміналаў – спачатку закрыйце адзін.',
  cdBusy: 'У гэтым тэрмінале працуе поўнаэкранная праграма.',
  pasteAsk: (lines: number) =>
    `Уставіць ${counted('радок', 'радкі', 'радкоў')(lines)}? Гэтая абалонка адразу выконвае кожны радок.`,
  paste: 'Уставіць',
  pasteCancel: 'Скасаваць',
  noFolder: 'На гэтай панэлі няма лакальнай папкі.',
  announceOpen: 'Тэрмінал паказаны',
  announceHidden: 'Тэрмінал схаваны',
};
