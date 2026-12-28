import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminali',
  newTab: 'Nov terminal',
  newTabWith: 'Nov terminal z lupino…',
  closeTab: (name) => `Zapri ${name}`,
  split: 'Razdeli',
  find: 'Najdi v izpisu',
  cdHere: 'Pojdi v mapo aktivnega podokna',
  hide: 'Skrij terminal',
  resize: 'Višina terminala',
  screen: (name) => `Terminal ${name}`,
  empty: 'Noben terminal ni zagnan.',
  start: 'Zaženi terminal',
  starting: 'Zaganjanje…',
  exited: (code) =>
    code === null ? 'Lupina se je končala.' : `Lupina se je končala (izhodna koda ${code}).`,
  closePane: 'Zapri',
  restart: 'Zaženi znova',
  failed: (reason) => `Terminala ni bilo mogoče zagnati. ${reason}`,
  findLabel: 'Najdi',
  findPlaceholder: 'Najdi v izpisu',
  findNext: 'Naslednji zadetek',
  findPrev: 'Prejšnji zadetek',
  findClose: 'Zapri iskanje',
  findCount: (index, count) => (count === 0 ? 'Ni zadetkov' : `${index} od ${count}`),
  tooMany: 'Odprtih je preveč terminalov – najprej enega zaprite.',
  cdBusy: 'V tem terminalu teče celozaslonski program.',
  pasteAsk: (lines) =>
    `Želite prilepiti ${lines} ${form(lines, { one: 'vrstico', two: 'vrstici', few: 'vrstice', other: 'vrstic' })}? Ta lupina vsako vrstico takoj izvede.`,
  paste: 'Prilepi',
  pasteCancel: 'Prekliči',
  noFolder: 'To podokno ne prikazuje lokalne mape.',
  announceOpen: 'Terminal je prikazan',
  announceHidden: 'Terminal je skrit',
};
