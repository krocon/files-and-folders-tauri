import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Fișier',
  edit: 'Editare',
  view: 'Vizualizare',
  go: 'Navigare',
  commands: 'Comenzi',
  tools: 'Configurare',
  checksums: 'Sume de control',
  colourScheme: 'Schemă de culori',
  terminal: 'Terminal',
  shellBar: 'Bara shell',
  columns: 'Coloane',
  columnsMenu: 'Coloane și vizualizare',
  start: 'Start',
  window: 'Fereastră',
  help: 'Ajutor',
  menuBar: 'Bara de meniu',
  copyAs: 'Copiază în clipboard',
  openWithTool: 'Deschide cu un instrument',
  duplicates: 'Duplicate',
  contextMenu: 'Meniu contextual',
  starterMenu: 'Meniul Start',
  starterEmpty: 'Nicio intrare încă',
  marked: (n: number) => counted('element selectat', 'elemente selectate')(n),
  comingIn: (prompt: string) => `Disponibil cu promptul ${prompt}`,
};
