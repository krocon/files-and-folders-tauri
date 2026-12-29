// Made from ../sr/menu-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Datoteka',
  edit: 'Uređivanje',
  view: 'Prikaz',
  go: 'Idi',
  commands: 'Komande',
  tools: 'Konfiguracija',
  checksums: 'Kontrolne sume',
  colourScheme: 'Šema boja',
  terminal: 'Terminal',
  shellBar: 'Traka ljuske',
  columns: 'Kolone',
  columnsMenu: 'Kolone i prikaz',
  start: 'Start',
  window: 'Prozor',
  help: 'Pomoć',
  menuBar: 'Traka menija',
  copyAs: 'Kopiraj u ostavu',
  openWithTool: 'Otvori pomoću alatke',
  duplicates: 'Duplikati',
  contextMenu: 'Kontekstualni meni',
  starterMenu: 'Startni meni',
  starterEmpty: 'Još nema stavki',
  marked: (n: number) =>
    `${n} ${form(n, {
      one: 'označena stavka',
      few: 'označene stavke',
      other: 'označenih stavki',
    })}`,
  comingIn: (prompt: string) => `Stiže u promptu ${prompt}`,
};
