import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Failas',
  edit: 'Redaguoti',
  view: 'Rodinys',
  go: 'Eiti',
  commands: 'Komandos',
  tools: 'Konfigūracija',
  checksums: 'Kontrolinės sumos',
  colourScheme: 'Spalvų schema',
  terminal: 'Terminalas',
  shellBar: 'Apvalkalo juosta',
  columns: 'Stulpeliai',
  columnsMenu: 'Stulpeliai ir rodinys',
  start: 'Paleisti',
  window: 'Langas',
  help: 'Pagalba',
  menuBar: 'Meniu juosta',
  copyAs: 'Kopijuoti į iškarpinę',
  openWithTool: 'Atidaryti įrankiu',
  duplicates: 'Dublikatai',
  contextMenu: 'Kontekstinis meniu',
  starterMenu: 'Paleidimo meniu',
  starterEmpty: 'Įrašų dar nėra',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'pažymėtas elementas', few: 'pažymėti elementai', other: 'pažymėtų elementų' })}`,
  comingIn: (prompt: string) => `Dar neįgyvendinta (planas ${prompt})`,
};
