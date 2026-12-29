import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Датотека',
  edit: 'Уредување',
  view: 'Приказ',
  go: 'Оди',
  commands: 'Команди',
  tools: 'Конфигурација',
  checksums: 'Контролни суми',
  colourScheme: 'Шема на бои',
  terminal: 'Терминал',
  shellBar: 'Лента со школка',
  columns: 'Колони',
  columnsMenu: 'Колони и приказ',
  start: 'Старт',
  window: 'Прозорец',
  help: 'Помош',
  menuBar: 'Лента со менија',
  copyAs: 'Копирај во таблата со исечоци',
  openWithTool: 'Отвори со алатка',
  duplicates: 'Дупликати',
  contextMenu: 'Контекстно мени',
  starterMenu: 'Мени „Старт“',
  starterEmpty: 'Сѐ уште нема ставки',
  marked: (n: number) => `${n} ${form(n, { one: 'означена ставка', other: 'означени ставки' })}`,
  comingIn: (prompt: string) => `Доаѓа во промпт ${prompt}`,
};
