import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, markedM } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Ffeil',
  edit: 'Golygu',
  view: 'Golwg',
  go: 'Mynd',
  commands: 'Gorchmynion',
  tools: 'Ffurfweddu',
  checksums: 'Symiau gwirio',
  colourScheme: 'Cynllun lliw',
  terminal: 'Terfynell',
  shellBar: 'Bar cragen',
  columns: 'Colofnau',
  columnsMenu: 'Colofnau a golwg',
  start: 'Cychwyn',
  window: 'Ffenestr',
  help: 'Cymorth',
  menuBar: 'Bar dewislen',
  copyAs: 'Copïo i’r clipfwrdd',
  openWithTool: 'Agor gydag offeryn',
  duplicates: 'Dyblygion',
  contextMenu: 'Dewislen cyd-destun',
  starterMenu: 'Dewislen gychwyn',
  starterEmpty: 'Dim cofnodion eto',
  marked: (n: number) => `${entries(n)} ${markedM(n)}`,
  comingIn: (prompt: string) => `Yn dod ym mhrompt ${prompt}`,
};
