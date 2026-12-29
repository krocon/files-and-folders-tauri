import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Файл',
  edit: 'Редагування',
  view: 'Вигляд',
  go: 'Перехід',
  commands: 'Команди',
  tools: 'Конфігурація',
  checksums: 'Контрольні суми',
  colourScheme: 'Колірна схема',
  terminal: 'Термінал',
  shellBar: 'Рядок оболонки',
  columns: 'Стовпці',
  columnsMenu: 'Стовпці та вигляд',
  start: 'Запуск',
  window: 'Вікно',
  help: 'Довідка',
  menuBar: 'Рядок меню',
  copyAs: 'Копіювати в буфер обміну',
  openWithTool: 'Відкрити інструментом',
  duplicates: 'Дублікати',
  contextMenu: 'Контекстне меню',
  starterMenu: 'Меню запуску',
  starterEmpty: 'Ще немає елементів',
  marked: (n: number) =>
    counted('позначений елемент', 'позначені елементи', 'позначених елементів')(n),
  comingIn: (prompt: string) => `З’явиться в промпті ${prompt}`,
};
