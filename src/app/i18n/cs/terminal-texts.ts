import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty terminálu. */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminál',
  fallbackTab: 'Terminál',
  tabs: 'Terminály',
  newTab: 'Nový terminál',
  newTabWith: 'Nový terminál s…',
  closeTab: (name: string) => `Zavřít ${name}`,
  split: 'Rozdělit',
  find: 'Najít ve výstupu',
  cdHere: 'Přejít do složky aktivního panelu',
  hide: 'Skrýt terminál',
  resize: 'Výška terminálu',
  screen: (name: string) => `Terminál ${name}`,
  empty: 'Neběží žádný terminál.',
  start: 'Spustit terminál',
  starting: 'Spouštění…',
  exited: (code: number | null) =>
    code === null ? 'Shell skončil.' : `Shell skončil (návratový kód ${code}).`,
  closePane: 'Zavřít',
  restart: 'Spustit znovu',
  failed: (reason: string) => `Terminál se nepodařilo spustit. ${reason}`,
  findLabel: 'Najít',
  findPlaceholder: 'Najít ve výstupu',
  findNext: 'Další shoda',
  findPrev: 'Předchozí shoda',
  findClose: 'Zavřít hledání',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Žádné shody' : `${index} z ${count}`,
  tooMany: 'Je otevřeno příliš mnoho terminálů – nejprve některý zavřete.',
  cdBusy: 'V tomto terminálu běží celoobrazovkový program.',
  pasteAsk: (lines: number) =>
    `Vložit ${lines} ${form(lines, { one: 'řádek', few: 'řádky', other: 'řádků' })}? Tento shell spustí každý řádek okamžitě.`,
  paste: 'Vložit',
  pasteCancel: 'Zrušit',
  noFolder: 'Tento panel nezobrazuje žádnou místní složku.',
  announceOpen: 'Terminál zobrazen',
  announceHidden: 'Terminál skryt',
};
