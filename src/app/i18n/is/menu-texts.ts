import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Skrá',
  edit: 'Breyta',
  view: 'Skoða',
  go: 'Fara',
  commands: 'Skipanir',
  tools: 'Uppsetning',
  checksums: 'Gátsummur',
  colourScheme: 'Litastef',
  terminal: 'Útstöð',
  shellBar: 'Skeljarstika',
  columns: 'Dálkar',
  columnsMenu: 'Dálkar og sýn',
  start: 'Ræsa',
  window: 'Gluggi',
  help: 'Hjálp',
  menuBar: 'Valmyndastika',
  copyAs: 'Afrita á klippispjald',
  openWithTool: 'Opna með verkfæri',
  duplicates: 'Tvítök',
  contextMenu: 'Samhengisvalmynd',
  starterMenu: 'Ræsivalmynd',
  starterEmpty: 'Engin atriði enn',
  marked: (n: number) => `${n} merkt atriði`,
  comingIn: (prompt: string) => `Væntanlegt í áfanga ${prompt}`,
};
