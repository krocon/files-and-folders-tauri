import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { noun } from './words';

const marked = noun(
  'iontráil mharcáilte',
  'iontráil mharcáilte',
  'n-iontráil mharcáilte',
  'iontráil mharcáilte',
);

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Comhad',
  edit: 'Eagar',
  view: 'Amharc',
  go: 'Téigh',
  commands: 'Orduithe',
  tools: 'Cumraíocht',
  checksums: 'Suimeanna seiceála',
  colourScheme: 'Scéim dathanna',
  terminal: 'Teirminéal',
  shellBar: 'Barra na blaoisce',
  columns: 'Colúin',
  columnsMenu: 'Colúin agus amharc',
  start: 'Tosaigh',
  window: 'Fuinneog',
  help: 'Cabhair',
  menuBar: 'Barra roghchláir',
  copyAs: 'Cóipeáil chuig an ngearrthaisce',
  openWithTool: 'Oscail le huirlis',
  duplicates: 'Dúblaigh',
  contextMenu: 'Roghchlár comhthéacs',
  starterMenu: 'Roghchlár tosaithe',
  starterEmpty: 'Níl aon iontráil ann fós',
  marked: (n: number) => marked(n),
  comingIn: (prompt: string) => `Le teacht i leid ${prompt}`,
};
