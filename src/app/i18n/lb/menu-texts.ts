import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Fichier',
  edit: 'Beaarbechten',
  view: 'Usiicht',
  go: 'Goen',
  commands: 'Kommandoen',
  tools: 'Konfiguratioun',
  checksums: 'Préifzommen',
  colourScheme: 'Faarfschema',
  terminal: 'Terminal',
  shellBar: 'Shell-Leescht',
  columns: 'Kolonnen',
  columnsMenu: 'Kolonnen an Usiicht',
  start: 'Start',
  window: 'Fënster',
  help: 'Hëllef',
  menuBar: 'Menüleescht',
  copyAs: 'An d’Zwëschenoflag kopéieren',
  openWithTool: 'Mat engem Tool opmaachen',
  duplicates: 'Duplikater',
  contextMenu: 'Kontextmenü',
  starterMenu: 'Startmenü',
  starterEmpty: 'Nach keng Elementer',
  marked: (n: number) => (n === 1 ? `${n} markéiert Element` : `${n} markéiert Elementer`),
  comingIn: (prompt: string) => `Kënnt mam Prompt ${prompt}`,
};
