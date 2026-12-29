import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MENU_EN } from '../../features/menus/menu-texts';

/** Textos en español de los menús (design 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Archivo',
  edit: 'Editar',
  view: 'Ver',
  go: 'Ir',
  commands: 'Comandos',
  tools: 'Configuración',
  checksums: 'Sumas de comprobación',
  colourScheme: 'Esquema de colores',
  terminal: 'Terminal',
  shellBar: 'Barra de shell',
  columns: 'Columnas',
  columnsMenu: 'Columnas y vista',
  start: 'Inicio',
  window: 'Ventana',
  help: 'Ayuda',
  menuBar: 'Barra de menús',
  copyAs: 'Copiar al portapapeles',
  openWithTool: 'Abrir con herramienta',
  duplicates: 'Duplicados',
  contextMenu: 'Menú contextual',
  starterMenu: 'Menú de inicio rápido',
  starterEmpty: 'Aún no hay entradas',
  marked: (n) => `${n} ${n === 1 ? 'elemento marcado' : 'elementos marcados'}`,
  comingIn: (prompt) => `Disponible en el prompt ${prompt}`,
};
