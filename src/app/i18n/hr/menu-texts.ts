import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Datoteka',
  edit: 'Uredi',
  view: 'Prikaz',
  go: 'Idi',
  commands: 'Naredbe',
  tools: 'Konfiguracija',
  checksums: 'Kontrolni zbrojevi',
  colourScheme: 'Shema boja',
  terminal: 'Terminal',
  shellBar: 'Traka ljuske',
  columns: 'Stupci',
  columnsMenu: 'Stupci i prikaz',
  start: 'Start',
  window: 'Prozor',
  help: 'Pomoć',
  menuBar: 'Traka izbornika',
  copyAs: 'Kopiraj u međuspremnik',
  openWithTool: 'Otvori alatom',
  duplicates: 'Duplikati',
  contextMenu: 'Kontekstni izbornik',
  starterMenu: 'Izbornik Start',
  starterEmpty: 'Još nema stavki',
  marked: (n) =>
    `${n} ${form(n, { one: 'označena stavka', few: 'označene stavke', other: 'označenih stavki' })}`,
  comingIn: (prompt) => `U pripremi (prompt ${prompt})`,
};
