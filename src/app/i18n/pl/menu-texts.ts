import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MENU_EN } from '../../features/menus/menu-texts';

const plForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (abs === 1) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Polskie teksty menu (design 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Plik',
  edit: 'Edycja',
  view: 'Widok',
  go: 'Przejdź',
  commands: 'Polecenia',
  tools: 'Konfiguracja',
  checksums: 'Sumy kontrolne',
  colourScheme: 'Schemat kolorów',
  terminal: 'Terminal',
  shellBar: 'Pasek powłoki',
  columns: 'Kolumny',
  columnsMenu: 'Kolumny i widok',
  start: 'Start',
  window: 'Okno',
  help: 'Pomoc',
  menuBar: 'Pasek menu',
  copyAs: 'Kopiuj do schowka',
  openWithTool: 'Otwórz narzędziem',
  duplicates: 'Duplikaty',
  contextMenu: 'Menu kontekstowe',
  starterMenu: 'Menu startowe',
  starterEmpty: 'Brak wpisów',
  marked: (n) => `${n} ${plForm(n, 'zaznaczony wpis', 'zaznaczone wpisy', 'zaznaczonych wpisów')}`,
  comingIn: (prompt) => `Pojawi się w prompcie ${prompt}`,
};
