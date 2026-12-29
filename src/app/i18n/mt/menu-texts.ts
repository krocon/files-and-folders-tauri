import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const markedEntries = counted('element immarkat', 'elementi mmarkati');

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Fajl',
  edit: 'Editja',
  view: 'Dehra',
  go: 'Mur',
  commands: 'Kmandi',
  tools: 'Konfigurazzjoni',
  checksums: 'Checksums',
  colourScheme: 'Skema tal-kuluri',
  terminal: 'Terminal',
  shellBar: 'Barra tax-shell',
  columns: 'Kolonni',
  columnsMenu: 'Kolonni u dehra',
  start: 'Bidu',
  window: 'Tieqa',
  help: 'Għajnuna',
  menuBar: 'Barra tal-menu',
  copyAs: 'Ikkopja fil-clipboard',
  openWithTool: 'Iftaħ b’għodda',
  duplicates: 'Duplikati',
  contextMenu: 'Menu tal-kuntest',
  starterMenu: 'Menu tal-bidu',
  starterEmpty: 'Għad m’hemmx entrati',
  marked: (n: number) => markedEntries(n),
  comingIn: (prompt: string) => `Ġej fil-prompt ${prompt}`,
};
