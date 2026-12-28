import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Терминал',
  fallbackTab: 'Терминал',
  tabs: 'Терминали',
  newTab: 'Нови терминал',
  newTabWith: 'Нови терминал са…',
  closeTab: (name: string) => `Затвори ${name}`,
  split: 'Подели',
  find: 'Пронађи у излазу',
  cdHere: 'Иди у фасциклу активног панела',
  hide: 'Сакриј терминал',
  resize: 'Висина терминала',
  screen: (name: string) => `Терминал ${name}`,
  empty: 'Ниједан терминал није покренут.',
  start: 'Покрени терминал',
  starting: 'Покретање…',
  exited: (code: number | null) =>
    code === null ? 'Љуска је завршила рад.' : `Љуска је завршила рад (излазни код ${code}).`,
  closePane: 'Затвори',
  restart: 'Покрени поново',
  failed: (reason: string) => `Терминал није било могуће покренути. ${reason}`,
  findLabel: 'Пронађи',
  findPlaceholder: 'Пронађи у излазу',
  findNext: 'Следеће подударање',
  findPrev: 'Претходно подударање',
  findClose: 'Затвори претрагу',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Нема подударања' : `${index} од ${count}`,
  tooMany: 'Отворено је превише терминала – најпре затворите неки.',
  cdBusy: 'У овом терминалу ради програм преко целог екрана.',
  pasteAsk: (lines: number) =>
    `Налепити ${lines} ${form(lines, { one: 'ред', few: 'реда', other: 'редова' })}? Ова љуска одмах извршава сваки ред.`,
  paste: 'Налепи',
  pasteCancel: 'Откажи',
  noFolder: 'Овај панел не приказује локалну фасциклу.',
  announceOpen: 'Терминал је приказан',
  announceHidden: 'Терминал је сакривен',
};
