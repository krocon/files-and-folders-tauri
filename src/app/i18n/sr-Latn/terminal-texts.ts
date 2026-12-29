// Made from ../sr/terminal-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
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
  split: 'Podeli',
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
  findNext: 'Sledeće podudaranje',
  findPrev: 'Prethodno podudaranje',
  findClose: 'Zatvori pretragu',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Nema podudaranja' : `${index} od ${count}`,
  tooMany: 'Otvoreno je previše terminala – najpre zatvorite neki.',
  cdBusy: 'U ovom terminalu radi program preko celog ekrana.',
  pasteAsk: (lines: number) =>
    `Nalepiti ${lines} ${form(lines, { one: 'red', few: 'reda', other: 'redova' })}? Ova ljuska odmah izvršava svaki red.`,
  paste: 'Nalepi',
  pasteCancel: 'Otkaži',
  noFolder: 'Ovaj panel ne prikazuje lokalnu fasciklu.',
  announceOpen: 'Terminal je prikazan',
  announceHidden: 'Terminal je sakriven',
};
