import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Súbor',
  edit: 'Úpravy',
  view: 'Zobrazenie',
  go: 'Prejsť',
  commands: 'Príkazy',
  tools: 'Konfigurácia',
  checksums: 'Kontrolné súčty',
  colourScheme: 'Farebná schéma',
  terminal: 'Terminál',
  shellBar: 'Riadok shellu',
  columns: 'Stĺpce',
  columnsMenu: 'Stĺpce a zobrazenie',
  start: 'Štart',
  window: 'Okno',
  help: 'Pomocník',
  menuBar: 'Panel s ponukami',
  copyAs: 'Kopírovať do schránky',
  openWithTool: 'Otvoriť nástrojom',
  duplicates: 'Duplikáty',
  contextMenu: 'Kontextová ponuka',
  starterMenu: 'Ponuka Štart',
  starterEmpty: 'Zatiaľ žiadne položky',
  marked: (n: number) =>
    `${n} ${form(n, {
      one: 'označená položka',
      few: 'označené položky',
      other: 'označených položiek',
    })}`,
  comingIn: (prompt: string) => `Pribudne v kroku ${prompt}`,
};
