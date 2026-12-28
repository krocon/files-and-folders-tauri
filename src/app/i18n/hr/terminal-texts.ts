import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the terminal field (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminali',
  newTab: 'Novi terminal',
  newTabWith: 'Novi terminal s ljuskom…',
  closeTab: (name) => `Zatvori ${name}`,
  split: 'Podijeli',
  find: 'Traži u ispisu',
  cdHere: 'Idi u mapu aktivnog panela',
  hide: 'Sakrij terminal',
  resize: 'Visina terminala',
  screen: (name) => `Terminal ${name}`,
  empty: 'Nijedan terminal nije pokrenut.',
  start: 'Pokreni terminal',
  starting: 'Pokretanje…',
  exited: (code) =>
    code === null ? 'Ljuska je završila.' : `Ljuska je završila (izlazni kôd ${code}).`,
  closePane: 'Zatvori',
  restart: 'Pokreni ponovno',
  failed: (reason) => `Terminal se nije mogao pokrenuti. ${reason}`,
  findLabel: 'Traži',
  findPlaceholder: 'Traži u ispisu',
  findNext: 'Sljedeće podudaranje',
  findPrev: 'Prethodno podudaranje',
  findClose: 'Zatvori pretraživanje',
  findCount: (index, count) => (count === 0 ? 'Nema podudaranja' : `${index} od ${count}`),
  tooMany: 'Otvoreno je previše terminala – najprije zatvorite jedan.',
  cdBusy: 'U ovom terminalu radi program preko cijelog zaslona.',
  pasteAsk: (lines) =>
    `Zalijepiti ${lines} ${form(lines, { one: 'redak', few: 'retka', other: 'redaka' })}? Ova ljuska svaki redak odmah izvršava.`,
  paste: 'Zalijepi',
  pasteCancel: 'Odustani',
  noFolder: 'Ovaj panel ne prikazuje lokalnu mapu.',
  announceOpen: 'Terminal prikazan',
  announceHidden: 'Terminal skriven',
};
