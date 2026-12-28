import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Датотека',
  edit: 'Уређивање',
  view: 'Приказ',
  go: 'Иди',
  commands: 'Команде',
  tools: 'Конфигурација',
  checksums: 'Контролне суме',
  colourScheme: 'Шема боја',
  terminal: 'Терминал',
  shellBar: 'Трака љуске',
  columns: 'Колоне',
  columnsMenu: 'Колоне и приказ',
  start: 'Старт',
  window: 'Прозор',
  help: 'Помоћ',
  menuBar: 'Трака менија',
  copyAs: 'Копирај у оставу',
  openWithTool: 'Отвори помоћу алатке',
  duplicates: 'Дупликати',
  contextMenu: 'Контекстуални мени',
  starterMenu: 'Стартни мени',
  starterEmpty: 'Још нема ставки',
  marked: (n: number) =>
    `${n} ${form(n, {
      one: 'означена ставка',
      few: 'означене ставке',
      other: 'означених ставки',
    })}`,
  comingIn: (prompt: string) => `Стиже у промпту ${prompt}`,
};
