import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Arkiv',
  edit: 'Redigera',
  view: 'Visa',
  go: 'Gå',
  commands: 'Kommandon',
  tools: 'Konfiguration',
  checksums: 'Kontrollsummor',
  colourScheme: 'Färgschema',
  terminal: 'Terminal',
  shellBar: 'Skalrad',
  columns: 'Kolumner',
  columnsMenu: 'Kolumner och vy',
  start: 'Start',
  window: 'Fönster',
  help: 'Hjälp',
  menuBar: 'Menyrad',
  copyAs: 'Kopiera till Urklipp',
  openWithTool: 'Öppna med verktyg',
  duplicates: 'Dubbletter',
  contextMenu: 'Snabbmeny',
  starterMenu: 'Startmeny',
  starterEmpty: 'Inga poster än',
  marked: (n: number) => `${n} ${n === 1 ? 'markerat' : 'markerade'} objekt`,
  comingIn: (prompt: string) => `Kommer i prompt ${prompt}`,
};
