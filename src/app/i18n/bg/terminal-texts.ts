import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Терминал',
  fallbackTab: 'Терминал',
  tabs: 'Терминали',
  newTab: 'Нов терминал',
  newTabWith: 'Нов терминал с…',
  closeTab: (name: string) => `Затваряне на ${name}`,
  split: 'Разделяне',
  find: 'Търсене в изхода',
  cdHere: 'Отиване в папката на активния панел',
  hide: 'Скриване на терминала',
  resize: 'Височина на терминала',
  screen: (name: string) => `Терминал ${name}`,
  empty: 'Няма работещ терминал.',
  start: 'Стартиране на терминал',
  starting: 'Стартиране…',
  exited: (code: number | null) =>
    code === null ? 'Обвивката приключи.' : `Обвивката приключи (код на изход ${code}).`,
  closePane: 'Затваряне',
  restart: 'Ново стартиране',
  failed: (reason: string) => `Терминалът не можа да се стартира. ${reason}`,
  findLabel: 'Търсене',
  findPlaceholder: 'Търсене в изхода',
  findNext: 'Следващо съвпадение',
  findPrev: 'Предишно съвпадение',
  findClose: 'Затваряне на търсенето',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Няма съвпадения' : `${index} от ${count}`,
  tooMany: 'Отворени са твърде много терминали – първо затворете някой.',
  cdBusy: 'В този терминал работи програма на цял екран.',
  pasteAsk: (lines: number) =>
    `Да се ${form(lines, { one: 'постави ли', other: 'поставят ли' })} ${lines} ${form(lines, { one: 'ред', other: 'реда' })}? Тази обвивка изпълнява всеки ред веднага.`,
  paste: 'Поставяне',
  pasteCancel: 'Отказ',
  noFolder: 'Този панел не показва локална папка.',
  announceOpen: 'Терминалът е показан',
  announceHidden: 'Терминалът е скрит',
};
