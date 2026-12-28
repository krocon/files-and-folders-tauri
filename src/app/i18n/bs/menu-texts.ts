import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Datoteka',
  edit: 'Uređivanje',
  view: 'Prikaz',
  go: 'Idi',
  commands: 'Naredbe',
  tools: 'Konfiguracija',
  checksums: 'Kontrolne sume',
  colourScheme: 'Šema boja',
  terminal: 'Terminal',
  shellBar: 'Traka shella',
  columns: 'Kolone',
  columnsMenu: 'Kolone i prikaz',
  start: 'Pokretanje',
  window: 'Prozor',
  help: 'Pomoć',
  menuBar: 'Traka menija',
  copyAs: 'Kopiraj u međuspremnik',
  openWithTool: 'Otvori alatom',
  duplicates: 'Duplikati',
  contextMenu: 'Kontekstni meni',
  starterMenu: 'Meni za pokretanje',
  starterEmpty: 'Još nema stavki',
  marked: (n: number) =>
    `${n} ${form(n, {
      one: 'označena stavka',
      few: 'označene stavke',
      other: 'označenih stavki',
    })}`,
  comingIn: (prompt: string) => `Dolazi u promptu ${prompt}`,
};
