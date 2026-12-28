import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Fails',
  edit: 'Rediģēt',
  view: 'Skats',
  go: 'Pāriet',
  commands: 'Komandas',
  tools: 'Konfigurācija',
  checksums: 'Kontrolsummas',
  colourScheme: 'Krāsu shēma',
  terminal: 'Terminālis',
  shellBar: 'Čaulas josla',
  columns: 'Kolonnas',
  columnsMenu: 'Kolonnas un skats',
  start: 'Palaišana',
  window: 'Logs',
  help: 'Palīdzība',
  menuBar: 'Izvēļņu josla',
  copyAs: 'Kopēt starpliktuvē',
  openWithTool: 'Atvērt ar rīku',
  duplicates: 'Dublikāti',
  contextMenu: 'Kontekstizvēlne',
  starterMenu: 'Palaišanas izvēlne',
  starterEmpty: 'Vēl nav ierakstu',
  marked: (n: number) =>
    `${n} ${form(n, {
      zero: 'atzīmētu vienumu',
      one: 'atzīmēts vienums',
      other: 'atzīmēti vienumi',
    })}`,
  comingIn: (prompt: string) => `Būs pieejams ar uzvedni ${prompt}`,
};
