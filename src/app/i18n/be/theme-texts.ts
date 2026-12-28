import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, form } from './words';

const contrastProblems = counted(
  'праблема з кантрастам',
  'праблемы з кантрастам',
  'праблем з кантрастам',
);

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Каляровыя схемы',
  followSystem: 'Як у сістэме',
  lightScheme: 'Светлая сістэма',
  darkScheme: 'Цёмная сістэма',
  schemes: 'Схемы',
  builtIn: 'убудаваная',
  name: 'Назва',
  dark: 'Цёмная схема',
  more: 'Іншае (невядома гэтай версіі)',
  pickColor: (label: string) => `${label}: выбраць колер`,
  valueOf: (label: string) => `${label}: значэнне`,
  invalidValue: 'Несапраўднае значэнне – яно не ўжываецца.',
  contrastOk: 'Усе праверкі кантрасту пройдзены (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: не ўдалося вызначыць колер`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (мін. ${min}:1)`,
  lowContrast: 'Нізкі кантраст – гл. спіс уверсе',
  save: 'Захаваць',
  saveAs: 'Захаваць як новую',
  delete: 'Выдаліць',
  reset: 'Скінуць',
  import: 'Імпартаваць',
  export: 'Экспартаваць',
  exportLegacy: 'Экспартаваць (стары фармат)',
  close: 'Закрыць',
  importHelp:
    'Імпарт чытае файл пад курсорам (таксама старыя схемы *.json); экспарт запісвае ў папку актыўнай панэлі.',
  unsavedFirst: 'Спачатку захавайце або скіньце змены.',
  builtInReadOnly: 'Убудаваныя схемы нельга змяняць – скарыстайцеся «Захаваць як новую».',
  saved: (name: string) => `Схема «${name}» захавана.`,
  deleted: (name: string) => `Схема «${name}» выдалена.`,
  noFile: 'Каб імпартаваць, пастаўце курсор на файл схемы (*.json).',
  noFolder: 'На актыўнай панэлі няма папкі, куды можна экспартаваць.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Схема «${name}» імпартавана.` +
    (unknown ? ` Зменныя, невядомыя гэтай версіі, захаваны: ${unknown}.` : '') +
    (dropped ? ` Адхілена значэнняў: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `${counted('колер', 'колеры', 'колераў')(n)} злёгку ${form(n, { one: 'падкарэктаваны', few: 'падкарэктаваны', other: 'падкарэктавана' })} дзеля кантрасту (WCAG AA).`,
  notSelected: (n: number) =>
    `Схема не выбрана: ${contrastProblems(n)} – выпраўце значэнні і захавайце (захаванне таксама выбірае яе).`,
  noPicker: 'Празрысты – увядзіце колер, каб замяніць',
  exported: (path: string) => `Экспартавана ў ${path}`,
  menuLabel: 'Каляровая схема',
  menuEdit: 'Рэдагаваць каляровыя схемы…',
  menuEditLive: 'Рэдагаваць ужывую…',
  menuFollow: 'Як у сістэме',
  paletteEntry: (name: string) => `Каляровая схема: ${name}`,
  // picker (design 070)
  pickerTitle: 'Каляровая схема',
  pickerOpen: 'Каляровая схема…',
  pickerFilter: 'Фільтр',
  pickerFilterPlaceholder: 'Назва, светлая, цёмная …',
  pickerList: 'Каляровыя схемы',
  pickerHint: 'Клавішы са стрэлкамі прымяраюць схему, Enter пакідае яе, Esc вяртае ранейшую.',
  pickerCountOf: (n: number, total: number) => `${n} з ${counted('схемы', 'схем', 'схем')(total)}`,
  pickerClear: 'Ачысціць фільтр',
  pickerNone: 'Фільтру не адпавядае ніводная схема.',
  groupOwn: 'Уласныя схемы',
  groupBuiltIn: 'Убудаваныя',
  groupClassic: 'Афармленне старой версіі',
  wordLight: 'светлая',
  wordDark: 'цёмная',
  ok: 'OK',
  cancel: 'Скасаваць',
};
