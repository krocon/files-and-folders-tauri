import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Ficheiro',
  edit: 'Editar',
  view: 'Ver',
  go: 'Ir',
  commands: 'Comandos',
  tools: 'Configuração',
  checksums: 'Somas de verificação',
  colourScheme: 'Esquema de cores',
  terminal: 'Terminal',
  shellBar: 'Barra da shell',
  columns: 'Colunas',
  columnsMenu: 'Colunas e vista',
  start: 'Iniciar',
  window: 'Janela',
  help: 'Ajuda',
  menuBar: 'Barra de menus',
  copyAs: 'Copiar para a área de transferência',
  openWithTool: 'Abrir com ferramenta',
  duplicates: 'Duplicados',
  contextMenu: 'Menu de contexto',
  starterMenu: 'Menu Iniciar',
  starterEmpty: 'Ainda não há entradas',
  marked: (n: number) => count(n, 'item marcado', 'itens marcados'),
  comingIn: (prompt: string) => `Previsto no prompt ${prompt}`,
};
