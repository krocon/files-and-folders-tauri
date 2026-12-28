import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Файл',
  edit: 'Редактиране',
  view: 'Изглед',
  go: 'Отиване',
  commands: 'Команди',
  tools: 'Конфигурация',
  checksums: 'Контролни суми',
  colourScheme: 'Цветова схема',
  terminal: 'Терминал',
  shellBar: 'Лента на обвивката',
  columns: 'Колони',
  columnsMenu: 'Колони и изглед',
  start: 'Старт',
  window: 'Прозорец',
  help: 'Помощ',
  menuBar: 'Лента с менюта',
  copyAs: 'Копиране в клипборда',
  openWithTool: 'Отваряне с инструмент',
  duplicates: 'Дубликати',
  contextMenu: 'Контекстно меню',
  starterMenu: 'Стартово меню',
  starterEmpty: 'Още няма елементи',
  marked: (n: number) =>
    `${n} ${form(n, { one: 'маркиран елемент', other: 'маркирани елемента' })}`,
  comingIn: (prompt: string) => `Предстои с prompt ${prompt}`,
};
