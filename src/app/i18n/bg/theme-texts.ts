import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, { one: 'проблем с контраста', other: 'проблема с контраста' })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Цветови схеми',
  followSystem: 'Според системата',
  lightScheme: 'При светла система',
  darkScheme: 'При тъмна система',
  schemes: 'Схеми',
  builtIn: 'вградена',
  name: 'Име',
  dark: 'Тъмна схема',
  more: 'Други (непознати за тази версия)',
  pickColor: (label: string) => `${label}: избор на цвят`,
  valueOf: (label: string) => `${label}: стойност`,
  invalidValue: 'Не е валидна стойност – не се прилага.',
  contrastOk: 'Всички проверки на контраста са успешни (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: цветът не може да се определи`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (мин. ${min}:1)`,
  lowContrast: 'Нисък контраст – вижте списъка най-горе',
  save: 'Записване',
  saveAs: 'Записване като нова',
  delete: 'Изтриване',
  reset: 'Нулиране',
  import: 'Импортиране',
  export: 'Експортиране',
  exportLegacy: 'Експортиране (стар формат)',
  close: 'Затваряне',
  importHelp:
    'Импортирането чете файла под курсора (също стари схеми *.json); експортирането записва в папката на активния панел.',
  unsavedFirst: 'Първо запишете или нулирайте промените си.',
  builtInReadOnly: 'Вградените схеми са само за четене – използвайте „Записване като нова“.',
  saved: (name: string) => `Схемата „${name}“ е записана.`,
  deleted: (name: string) => `Схемата „${name}“ е изтрита.`,
  noFile: 'Поставете курсора върху файл със схема (*.json), за да я импортирате.',
  noFolder: 'Активният панел не показва папка, в която да се експортира.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Схемата „${name}“ е импортирана.` +
    (unknown
      ? ` ${unknown} ${form(unknown, { one: 'променлива е непозната за тази версия и се запазва', other: 'променливи са непознати за тази версия и се запазват' })}.`
      : '') +
    (dropped
      ? ` ${dropped} ${form(dropped, { one: 'стойност беше отхвърлена', other: 'стойности бяха отхвърлени' })}.`
      : ''),
  adjusted: (n: number) =>
    `${n} ${form(n, { one: 'цвят беше леко коригиран', other: 'цвята бяха леко коригирани' })} за контраст (WCAG AA).`,
  notSelected: (n: number) =>
    `Схемата не е избрана: ${contrastProblems(n)} – поправете стойностите и запишете („Записване“ също я избира).`,
  noPicker: 'Прозрачно – въведете цвят, за да го замените',
  exported: (path: string) => `Експортирано в ${path}`,
  menuLabel: 'Цветова схема',
  menuEdit: 'Редактиране на цветовите схеми…',
  menuEditLive: 'Редактиране на живо…',
  menuFollow: 'Според системата',
  paletteEntry: (name: string) => `Цветова схема: ${name}`,
  // picker (design 070)
  pickerTitle: 'Цветова схема',
  pickerOpen: 'Цветова схема…',
  pickerFilter: 'Филтър',
  pickerFilterPlaceholder: 'Име, светла, тъмна …',
  pickerList: 'Цветови схеми',
  pickerHint: 'Стрелките пробват схема, Enter я запазва, Esc връща предишната.',
  pickerCountOf: (n: number, total: number) =>
    `${n} от ${total} ${form(total, { one: 'схема', other: 'схеми' })}`,
  pickerClear: 'Изчистване на филтъра',
  pickerNone: 'Няма схема, която да отговаря на филтъра.',
  groupOwn: 'Собствени схеми',
  groupBuiltIn: 'Вградени',
  groupClassic: 'Дизайни на старата версия',
  wordLight: 'светла',
  wordDark: 'тъмна',
  ok: 'OK',
  cancel: 'Отказ',
};
