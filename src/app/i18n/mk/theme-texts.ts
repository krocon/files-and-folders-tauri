import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const problems = (n: number) =>
  `${n} ${form(n, { one: 'проблем со контрастот', other: 'проблеми со контрастот' })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Шеми на бои',
  followSystem: 'Следи го системот',
  lightScheme: 'Светол систем',
  darkScheme: 'Темен систем',
  schemes: 'Шеми',
  builtIn: 'вградена',
  name: 'Име',
  dark: 'Темна шема',
  more: 'Повеќе (непознато за оваа верзија)',
  pickColor: (label: string) => `${label}: избери боја`,
  valueOf: (label: string) => `${label}: вредност`,
  invalidValue: 'Не е важечка вредност – не се применува.',
  contrastOk: 'Сите проверки на контрастот се исполнети (WCAG AA).',
  contrastProblems: (n: number) => `${problems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: бојата не може да се утврди`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (мин. ${min}:1)`,
  lowContrast: 'Низок контраст – видете го списокот најгоре',
  save: 'Зачувај',
  saveAs: 'Зачувај како нова',
  delete: 'Избриши',
  reset: 'Ресетирај',
  import: 'Увези',
  export: 'Извези',
  exportLegacy: 'Извези (стар формат)',
  close: 'Затвори',
  importHelp:
    'Увозот ја чита датотеката под курсорот (и стари шеми *.json); извозот запишува во папката на активниот панел.',
  unsavedFirst: 'Прво зачувајте ги или ресетирајте ги вашите промени.',
  builtInReadOnly: 'Вградените шеми се само за читање – користете „Зачувај како нова“.',
  saved: (name: string) => `Шемата „${name}“ е зачувана.`,
  deleted: (name: string) => `Шемата „${name}“ е избришана.`,
  noFile: 'Поставете го курсорот на датотека со шема (*.json) за да ја увезете.',
  noFolder: 'Активниот панел не прикажува папка во која може да се извезе.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Шемата „${name}“ е увезена.` +
    (unknown
      ? ` ${unknown} ${form(unknown, {
          one: 'променлива е непозната за оваа верзија и е задржана',
          other: 'променливи се непознати за оваа верзија и се задржани',
        })}.`
      : '') +
    (dropped
      ? ` ${dropped} ${form(dropped, { one: 'вредност е одбиена', other: 'вредности се одбиени' })}.`
      : ''),
  adjusted: (n: number) =>
    `${n} ${form(n, { one: 'боја е малку прилагодена', other: 'бои се малку прилагодени' })} заради контрастот (WCAG AA).`,
  notSelected: (n: number) =>
    `Таа не е избрана: ${problems(n)} – поправете ги вредностите и зачувајте (зачувувањето и ја избира).`,
  noPicker: 'Проѕирно – напишете боја за да ја замените',
  exported: (path: string) => `Извезено во ${path}`,
  menuLabel: 'Шема на бои',
  menuEdit: 'Уреди шеми на бои…',
  menuEditLive: 'Уредувај во живо…',
  menuFollow: 'Следи го системот',
  paletteEntry: (name: string) => `Шема на бои: ${name}`,
  pickerTitle: 'Шема на бои',
  pickerOpen: 'Шема на бои…',
  pickerFilter: 'Филтер',
  pickerFilterPlaceholder: 'Име, светла, темна …',
  pickerList: 'Шеми на бои',
  pickerHint: 'Стрелките пробуваат шема, Enter ја задржува, Esc враќа назад.',
  pickerCountOf: (n: number, total: number) =>
    `${n} од ${total} ${form(total, { one: 'шема', other: 'шеми' })}`,
  pickerClear: 'Исчисти го филтерот',
  pickerNone: 'Ниту една шема не одговара на филтерот.',
  groupOwn: 'Сопствени шеми',
  groupBuiltIn: 'Вградени',
  groupClassic: 'Дизајни од старата верзија',
  wordLight: 'светла',
  wordDark: 'темна',
  ok: 'Во ред',
  cancel: 'Откажи',
};
