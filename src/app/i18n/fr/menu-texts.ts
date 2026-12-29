import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MENU_EN } from '../../features/menus/menu-texts';

/** Textes français des menus (design 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Fichier',
  edit: 'Édition',
  view: 'Affichage',
  go: 'Aller',
  commands: 'Commandes',
  tools: 'Configuration',
  checksums: 'Sommes de contrôle',
  colourScheme: 'Thème de couleurs',
  terminal: 'Terminal',
  shellBar: 'Barre shell',
  columns: 'Colonnes',
  columnsMenu: 'Colonnes et affichage',
  start: 'Démarrer',
  window: 'Fenêtre',
  help: 'Aide',
  menuBar: 'Barre de menus',
  copyAs: 'Copier dans le presse-papiers',
  openWithTool: 'Ouvrir avec un outil',
  duplicates: 'Doublons',
  contextMenu: 'Menu contextuel',
  starterMenu: 'Menu de démarrage',
  starterEmpty: 'Aucune entrée pour le moment',
  marked: (n) => `${n} ${Math.abs(n) <= 1 ? 'entrée marquée' : 'entrées marquées'}`,
  comingIn: (prompt) => `Disponible dans le prompt ${prompt}`,
};
