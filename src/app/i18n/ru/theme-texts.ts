import type { PartialTranslation } from '../../core/i18n/i18n';
import type { THEME_EN } from '../../features/themes/theme-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

/** Русские тексты диалога цветовых схем (design 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Цветовые схемы',
  followSystem: 'Как в системе',
  lightScheme: 'Светлая система',
  darkScheme: 'Тёмная система',
  schemes: 'Схемы',
  builtIn: 'встроенная',
  name: 'Название',
  dark: 'Тёмная схема',
  more: 'Прочие (неизвестные этой версии)',
  pickColor: (label) => `${label}: выбрать цвет`,
  valueOf: (label) => `${label}: значение`,
  invalidValue: 'Недопустимое значение – не применено.',
  contrastOk: 'Все проверки контрастности пройдены (WCAG AA).',
  contrastProblems: (n) =>
    `${n} ${ru(n, 'проблема с контрастностью', 'проблемы с контрастностью', 'проблем с контрастностью')} (WCAG AA):`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label}: не удалось определить цвет`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (мин. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Низкий контраст – см. список выше',
  save: 'Сохранить',
  saveAs: 'Сохранить как новую',
  delete: 'Удалить',
  reset: 'Сбросить',
  import: 'Импорт',
  export: 'Экспорт',
  exportLegacy: 'Экспорт (старый формат)',
  close: 'Закрыть',
  importHelp:
    'Импорт читает файл под курсором (включая старые схемы *.json); экспорт сохраняет в папку активной панели.',
  unsavedFirst: 'Сначала сохраните или сбросьте изменения.',
  builtInReadOnly:
    'Встроенные схемы доступны только для чтения – используйте «Сохранить как новую».',
  saved: (name) => `Схема «${name}» сохранена.`,
  deleted: (name) => `Схема «${name}» удалена.`,
  noFile: 'Установите курсор на файл схемы (*.json), чтобы импортировать его.',
  noFolder: 'В активной панели нет папки для экспорта.',
  imported: (name, unknown, dropped) =>
    `Схема «${name}» импортирована.` +
    (unknown
      ? ` ${unknown} ${ru(unknown, 'переменная неизвестна этой версии и сохранена.', 'переменные неизвестны этой версии и сохранены.', 'переменных неизвестны этой версии и сохранены.')}`
      : '') +
    (dropped
      ? ` ${dropped} ${ru(dropped, 'значение отклонено.', 'значения отклонены.', 'значений отклонено.')}`
      : ''),
  adjusted: (n) =>
    `${n} ${ru(n, 'цвет был слегка скорректирован', 'цвета были слегка скорректированы', 'цветов были слегка скорректированы')} для контрастности (WCAG AA).`,
  notSelected: (n) =>
    `Схема не выбрана: ${n} ${ru(n, 'проблема с контрастностью', 'проблемы с контрастностью', 'проблем с контрастностью')} – исправьте значения и сохраните («Сохранить» также выбирает её).`,
  noPicker: 'Прозрачный – введите цвет для замены',
  exported: (path) => `Экспортировано в ${path}`,
  menuLabel: 'Цветовая схема',
  menuEdit: 'Редактировать цветовые схемы…',
  menuEditLive: 'Изменить вживую…',
  menuFollow: 'Как в системе',
  paletteEntry: (name) => `Цветовая схема: ${name}`,
  pickerTitle: 'Цветовая схема',
  pickerOpen: 'Цветовая схема…',
  pickerFilter: 'Фильтр',
  pickerFilterPlaceholder: 'Название, светлая, тёмная …',
  pickerList: 'Цветовые схемы',
  pickerHint: 'Стрелки позволяют примерить схему, Enter сохраняет выбор, Esc возвращает назад.',
  pickerCountOf: (n, total) => `${n} из ${total} ${ru(total, 'схемы', 'схем', 'схем')}`,
  pickerClear: 'Очистить фильтр',
  pickerNone: 'Ни одна схема не подходит под фильтр.',
  groupOwn: 'Свои схемы',
  groupBuiltIn: 'Встроенные',
  groupClassic: 'Оформление старой версии',
  wordLight: 'светлая',
  wordDark: 'тёмная',
  ok: 'OK',
  cancel: 'Отмена',
};
