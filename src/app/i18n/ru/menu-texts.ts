import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MENU_EN } from '../../features/menus/menu-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты меню (design 015). */
export const menus: PartialTranslation<typeof MENU_EN> = {
  appName: 'Files and Folders',
  file: 'Файл',
  edit: 'Правка',
  view: 'Вид',
  go: 'Переход',
  commands: 'Команды',
  tools: 'Конфигурация',
  checksums: 'Контрольные суммы',
  colourScheme: 'Цветовая схема',
  terminal: 'Терминал',
  shellBar: 'Панель оболочки',
  columns: 'Столбцы',
  columnsMenu: 'Столбцы и вид',
  start: 'Старт',
  window: 'Окно',
  help: 'Справка',
  menuBar: 'Строка меню',
  copyAs: 'Копировать в буфер обмена',
  openWithTool: 'Открыть инструментом',
  duplicates: 'Дубликаты',
  contextMenu: 'Контекстное меню',
  starterMenu: 'Стартовое меню',
  starterEmpty: 'Записей пока нет',
  marked: (n) =>
    `${n} ${ruForm(n, 'отмеченный элемент', 'отмеченных элемента', 'отмеченных элементов')}`,
  comingIn: (prompt) => `Появится в промпте ${prompt}`,
};
