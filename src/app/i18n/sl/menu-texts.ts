import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Datoteka',
  edit: 'Urejanje',
  view: 'Pogled',
  go: 'Pojdi',
  commands: 'Ukazi',
  tools: 'Konfiguracija',
  checksums: 'Kontrolne vsote',
  colourScheme: 'Barvna shema',
  terminal: 'Terminal',
  shellBar: 'Vrstica lupine',
  columns: 'Stolpci',
  columnsMenu: 'Stolpci in pogled',
  start: 'Zagon',
  window: 'Okno',
  help: 'Pomoč',
  menuBar: 'Menijska vrstica',
  copyAs: 'Kopiraj v odložišče',
  openWithTool: 'Odpri z orodjem',
  duplicates: 'Dvojniki',
  contextMenu: 'Priročni meni',
  starterMenu: 'Zagonski meni',
  starterEmpty: 'Vnosov še ni',
  marked: (n) =>
    counted({
      one: 'označen element',
      two: 'označena elementa',
      few: 'označeni elementi',
      other: 'označenih elementov',
    })(n),
  comingIn: (prompt) => `V pripravi (prompt ${prompt})`,
};
