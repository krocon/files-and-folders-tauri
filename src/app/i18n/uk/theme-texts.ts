import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const contrastProblems = counted(
  'проблема з контрастом',
  'проблеми з контрастом',
  'проблем із контрастом',
);

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Колірні схеми',
  followSystem: 'Як у системі',
  lightScheme: 'Світла система',
  darkScheme: 'Темна система',
  schemes: 'Схеми',
  builtIn: 'вбудована',
  name: 'Назва',
  dark: 'Темна схема',
  more: 'Інше (невідоме цій версії)',
  pickColor: (label: string) => `${label}: вибрати колір`,
  valueOf: (label: string) => `${label}: значення`,
  invalidValue: 'Недійсне значення – його не застосовано.',
  contrastOk: 'Усі перевірки контрасту пройдено (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: колір не вдалося визначити`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (мін. ${min}:1)`,
  lowContrast: 'Низький контраст – див. список угорі',
  save: 'Зберегти',
  saveAs: 'Зберегти як нову',
  delete: 'Видалити',
  reset: 'Скинути',
  import: 'Імпортувати',
  export: 'Експортувати',
  exportLegacy: 'Експортувати (старий формат)',
  close: 'Закрити',
  importHelp:
    'Імпорт читає файл під курсором (також старі схеми *.json); експорт записує в папку активної панелі.',
  unsavedFirst: 'Спочатку збережіть або скиньте свої зміни.',
  builtInReadOnly: 'Вбудовані схеми змінювати не можна – скористайтеся кнопкою «Зберегти як нову».',
  saved: (name: string) => `Збережено «${name}».`,
  deleted: (name: string) => `Видалено «${name}».`,
  noFile: 'Щоб імпортувати схему, поставте курсор на її файл (*.json).',
  noFolder: 'На активній панелі немає папки, куди можна експортувати.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Імпортовано «${name}».` +
    (unknown ? ` Змінних, невідомих цій версії (збережено): ${unknown}.` : '') +
    (dropped ? ` Відхилено значень: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `Для контрасту (WCAG AA) трохи скориговано ${counted('колір', 'кольори', 'кольорів')(n)}.`,
  notSelected: (n: number) =>
    `Схему не вибрано: ${contrastProblems(n)} – виправте значення та збережіть («Зберегти» також вибирає її).`,
  noPicker: 'Прозорий – введіть колір, щоб його замінити',
  exported: (path: string) => `Експортовано до ${path}`,
  menuLabel: 'Колірна схема',
  menuEdit: 'Редагувати колірні схеми…',
  menuEditLive: 'Змінювати наживо…',
  menuFollow: 'Як у системі',
  paletteEntry: (name: string) => `Колірна схема: ${name}`,
  // picker (design 070)
  pickerTitle: 'Колірна схема',
  pickerOpen: 'Колірна схема…',
  pickerFilter: 'Фільтр',
  pickerFilterPlaceholder: 'Назва, світла, темна …',
  pickerList: 'Колірні схеми',
  pickerHint: 'Клавіші зі стрілками пробують схему, Enter залишає її, Esc повертає попередню.',
  pickerCountOf: (n: number, total: number) => `Схем: ${n} з ${total}`,
  pickerClear: 'Очистити фільтр',
  pickerNone: 'Жодна схема не відповідає фільтру.',
  groupOwn: 'Власні схеми',
  groupBuiltIn: 'Вбудовані',
  groupClassic: 'Дизайни старої версії',
  wordLight: 'світла',
  wordDark: 'темна',
  ok: 'OK',
  cancel: 'Скасувати',
};
