import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminál',
  fallbackTab: 'Terminál',
  tabs: 'Terminály',
  newTab: 'Nový terminál',
  newTabWith: 'Nový terminál s…',
  closeTab: (name: string) => `Zavrieť ${name}`,
  split: 'Rozdeliť',
  find: 'Hľadať vo výstupe',
  cdHere: 'Prejsť do priečinka aktívneho panela',
  hide: 'Skryť terminál',
  resize: 'Výška terminálu',
  screen: (name: string) => `Terminál ${name}`,
  empty: 'Nebeží žiadny terminál.',
  start: 'Spustiť terminál',
  starting: 'Spúšťa sa…',
  exited: (code: number | null) =>
    code === null ? 'Shell sa skončil.' : `Shell sa skončil (návratový kód ${code}).`,
  closePane: 'Zavrieť',
  restart: 'Spustiť znova',
  failed: (reason: string) => `Terminál sa nepodarilo spustiť. ${reason}`,
  findLabel: 'Hľadať',
  findPlaceholder: 'Hľadať vo výstupe',
  findNext: 'Nasledujúci výskyt',
  findPrev: 'Predchádzajúci výskyt',
  findClose: 'Zavrieť hľadanie',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Žiadne výskyty' : `${index} z ${count}`,
  tooMany: 'Je otvorených príliš veľa terminálov – najprv niektorý zavrite.',
  cdBusy: 'V tomto termináli beží program na celú obrazovku.',
  pasteAsk: (lines: number) =>
    `Prilepiť ${lines} ${form(lines, { one: 'riadok', few: 'riadky', other: 'riadkov' })}? Tento shell každý riadok ihneď spustí.`,
  paste: 'Prilepiť',
  pasteCancel: 'Zrušiť',
  noFolder: 'Tento panel nezobrazuje žiadny lokálny priečinok.',
  announceOpen: 'Terminál zobrazený',
  announceHidden: 'Terminál skrytý',
};
