import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminali',
  newTab: 'Novi terminal',
  newTabWith: 'Novi terminal sa…',
  closeTab: (name: string) => `Zatvori ${name}`,
  split: 'Podijeli',
  find: 'Pronađi u izlazu',
  cdHere: 'Idi u fasciklu aktivnog panela',
  hide: 'Sakrij terminal',
  resize: 'Visina terminala',
  screen: (name: string) => `Terminal ${name}`,
  empty: 'Nijedan terminal nije pokrenut.',
  start: 'Pokreni terminal',
  starting: 'Pokretanje…',
  exited: (code: number | null) =>
    code === null ? 'Ljuska je završila rad.' : `Ljuska je završila rad (izlazni kod ${code}).`,
  closePane: 'Zatvori',
  restart: 'Pokreni ponovo',
  failed: (reason: string) => `Terminal nije bilo moguće pokrenuti. ${reason}`,
  findLabel: 'Pronađi',
  findPlaceholder: 'Pronađi u izlazu',
  findNext: 'Sljedeće podudaranje',
  findPrev: 'Prethodno podudaranje',
  findClose: 'Zatvori pretragu',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Nema podudaranja' : `${index} od ${count}`,
  tooMany: 'Otvoreno je previše terminala – najprije zatvorite neki.',
  cdBusy: 'U ovom terminalu radi program preko cijelog ekrana.',
  pasteAsk: (lines: number) =>
    `Nalijepiti ${lines} ${form(lines, { one: 'red', few: 'reda', other: 'redova' })}? Ova ljuska odmah izvršava svaki red.`,
  paste: 'Nalijepi',
  pasteCancel: 'Otkaži',
  noFolder: 'Ovaj panel ne prikazuje lokalnu fasciklu.',
  announceOpen: 'Terminal je prikazan',
  announceHidden: 'Terminal je sakriven',
};
