import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWord, form } from './words';

/** Texty nabídek. */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Soubor',
  edit: 'Úpravy',
  view: 'Zobrazení',
  go: 'Přejít',
  commands: 'Příkazy',
  tools: 'Konfigurace',
  checksums: 'Kontrolní součty',
  colourScheme: 'Barevné schéma',
  terminal: 'Terminál',
  shellBar: 'Lišta shellu',
  columns: 'Sloupce',
  columnsMenu: 'Sloupce a zobrazení',
  start: 'Start',
  window: 'Okno',
  help: 'Nápověda',
  menuBar: 'Řádek nabídek',
  copyAs: 'Kopírovat do schránky',
  openWithTool: 'Otevřít nástrojem',
  duplicates: 'Duplikáty',
  contextMenu: 'Místní nabídka',
  starterMenu: 'Nabídka Start',
  starterEmpty: 'Zatím žádné položky',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'označená', few: 'označené', other: 'označených' })} ${entryWord(n)}`,
  comingIn: (prompt: string) => `Přibude v promptu ${prompt}`,
};
