import type { PartialTranslation } from '../../core/i18n/i18n';
import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';

function pl(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  if (a === 1) return one;
  const m10 = a % 10;
  const m100 = a % 100;
  return m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
}

/** Polskie teksty panelu terminala (design 080). */
export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Terminal',
  fallbackTab: 'Terminal',
  tabs: 'Terminale',
  newTab: 'Nowy terminal',
  newTabWith: 'Nowy terminal z…',
  closeTab: (name) => `Zamknij ${name}`,
  split: 'Podziel',
  find: 'Znajdź w wyjściu',
  cdHere: 'Przejdź do folderu aktywnego panelu',
  hide: 'Ukryj terminal',
  resize: 'Wysokość terminala',
  screen: (name) => `Terminal ${name}`,
  empty: 'Żaden terminal nie działa.',
  start: 'Uruchom terminal',
  starting: 'Uruchamianie…',
  exited: (code) =>
    code === null
      ? 'Powłoka zakończyła działanie.'
      : `Powłoka zakończyła działanie (kod wyjścia ${code}).`,
  closePane: 'Zamknij',
  restart: 'Uruchom ponownie',
  failed: (reason) => `Nie udało się uruchomić terminala. ${reason}`,
  findLabel: 'Znajdź',
  findPlaceholder: 'Znajdź w wyjściu',
  findNext: 'Następne dopasowanie',
  findPrev: 'Poprzednie dopasowanie',
  findClose: 'Zamknij wyszukiwanie',
  findCount: (index, count) => (count === 0 ? 'Brak dopasowań' : `${index} z ${count}`),
  tooMany: 'Otwarto zbyt wiele terminali – najpierw zamknij jeden.',
  cdBusy: 'W tym terminalu działa program pełnoekranowy.',
  pasteAsk: (lines) =>
    `Wkleić ${lines} ${pl(lines, 'wiersz', 'wiersze', 'wierszy')}? Ta powłoka wykonuje każdy wiersz od razu.`,
  paste: 'Wklej',
  pasteCancel: 'Anuluj',
  noFolder: 'Ten panel nie pokazuje lokalnego folderu.',
  announceOpen: 'Terminal pokazany',
  announceHidden: 'Terminal ukryty',
};
