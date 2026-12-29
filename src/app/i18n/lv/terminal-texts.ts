import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminālis',
  fallbackTab: 'Terminālis',
  tabs: 'Termināļi',
  newTab: 'Jauns terminālis',
  newTabWith: 'Jauns terminālis ar…',
  closeTab: (name: string) => `Aizvērt ${name}`,
  split: 'Sadalīt',
  find: 'Meklēt izvadē',
  cdHere: 'Pāriet uz aktīvā paneļa mapi',
  hide: 'Paslēpt termināli',
  resize: 'Termināļa augstums',
  screen: (name: string) => `Terminālis ${name}`,
  empty: 'Nedarbojas neviens terminālis.',
  start: 'Palaist termināli',
  starting: 'Palaiž…',
  exited: (code: number | null) =>
    code === null ? 'Čaula ir beigusi darbu.' : `Čaula ir beigusi darbu (izejas kods ${code}).`,
  closePane: 'Aizvērt',
  restart: 'Palaist vēlreiz',
  failed: (reason: string) => `Termināli nevarēja palaist. ${reason}`,
  findLabel: 'Meklēt',
  findPlaceholder: 'Meklēt izvadē',
  findNext: 'Nākamā atbilstība',
  findPrev: 'Iepriekšējā atbilstība',
  findClose: 'Aizvērt meklēšanu',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Nav atbilstību' : `${index} no ${count}`,
  tooMany: 'Atvērts pārāk daudz termināļu – vispirms aizveriet kādu.',
  cdBusy: 'Šajā terminālī darbojas pilnekrāna programma.',
  pasteAsk: (lines: number) =>
    `Vai ielīmēt ${lines} ${form(lines, { zero: 'rindu', one: 'rindu', other: 'rindas' })}? Šī čaula katru rindu izpilda uzreiz.`,
  paste: 'Ielīmēt',
  pasteCancel: 'Atcelt',
  noFolder: 'Šajā panelī nav parādīta vietēja mape.',
  announceOpen: 'Terminālis ir parādīts',
  announceHidden: 'Terminālis ir paslēpts',
};
