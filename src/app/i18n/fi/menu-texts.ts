import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Tiedosto',
  edit: 'Muokkaa',
  view: 'Näytä',
  go: 'Siirry',
  commands: 'Komennot',
  tools: 'Määritykset',
  checksums: 'Tarkistussummat',
  colourScheme: 'Väriteema',
  terminal: 'Pääte',
  shellBar: 'Komentorivi',
  columns: 'Sarakkeet',
  columnsMenu: 'Sarakkeet ja näkymä',
  start: 'Käynnistä',
  window: 'Ikkuna',
  help: 'Ohje',
  menuBar: 'Valikkopalkki',
  copyAs: 'Kopioi leikepöydälle',
  openWithTool: 'Avaa työkalulla',
  duplicates: 'Kaksoiskappaleet',
  contextMenu: 'Pikavalikko',
  starterMenu: 'Käynnistysvalikko',
  starterEmpty: 'Ei vielä kohtia',
  marked: (n: number) => count(n, 'valittu kohde', 'valittua kohdetta'),
  comingIn: (prompt: string) => `Tulossa vaiheessa ${prompt}`,
};
