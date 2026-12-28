import type { MENU_EN } from '../../features/menus/menu-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

/** Texts of the menus (design 014; translated in prompt 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Файл',
  edit: 'Праўка',
  view: 'Выгляд',
  go: 'Пераход',
  commands: 'Каманды',
  tools: 'Канфігурацыя',
  checksums: 'Кантрольныя сумы',
  colourScheme: 'Каляровая схема',
  terminal: 'Тэрмінал',
  shellBar: 'Радок абалонкі',
  columns: 'Слупкі',
  columnsMenu: 'Слупкі і выгляд',
  start: 'Запуск',
  window: 'Акно',
  help: 'Даведка',
  menuBar: 'Радок меню',
  copyAs: 'Капіяваць у буфер абмену',
  openWithTool: 'Адкрыць інструментам',
  duplicates: 'Дублікаты',
  contextMenu: 'Кантэкстнае меню',
  starterMenu: 'Меню запуску',
  starterEmpty: 'Элементаў пакуль няма',
  marked: (n: number) =>
    counted('пазначаны элемент', 'пазначаныя элементы', 'пазначаных элементаў')(n),
  comingIn: (prompt: string) => `З’явіцца ў промпце ${prompt}`,
};
