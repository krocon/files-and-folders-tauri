import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, {
    one: 'проблем са контрастом',
    few: 'проблема са контрастом',
    other: 'проблема са контрастом',
  })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Шеме боја',
  followSystem: 'Прати систем',
  lightScheme: 'Светли систем',
  darkScheme: 'Тамни систем',
  schemes: 'Шеме',
  builtIn: 'уграђено',
  name: 'Име',
  dark: 'Тамна шема',
  more: 'Још (непознато овој верзији)',
  pickColor: (label: string) => `${label}: изабери боју`,
  valueOf: (label: string) => `${label}: вредност`,
  invalidValue: 'Вредност није исправна – не примењује се.',
  contrastOk: 'Све провере контраста су задовољене (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: боја не може да се одреди`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (мин. ${min}:1)`,
  lowContrast: 'Низак контраст – погледајте списак на врху',
  save: 'Сачувај',
  saveAs: 'Сачувај као нову',
  delete: 'Избриши',
  reset: 'Ресетуј',
  import: 'Увези',
  export: 'Извези',
  exportLegacy: 'Извези (стари формат)',
  close: 'Затвори',
  importHelp:
    'Увоз чита датотеку под курсором (и старе шеме *.json); извоз уписује у фасциклу активног панела.',
  unsavedFirst: 'Најпре сачувајте или ресетујте своје измене.',
  builtInReadOnly: 'Уграђене шеме су само за читање – користите „Сачувај као нову“.',
  saved: (name: string) => `Шема „${name}“ је сачувана.`,
  deleted: (name: string) => `Шема „${name}“ је избрисана.`,
  noFile: 'Поставите курсор на датотеку шеме (*.json) да бисте је увезли.',
  noFolder: 'Активни панел не приказује фасциклу у коју би се извезло.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Шема „${name}“ је увезена.` +
    (unknown ? ` Променљиве непознате овој верзији, које су задржане: ${unknown}.` : '') +
    (dropped ? ` Одбијене вредности: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `${form(n, {
      one: `${n} боја је мало прилагођена`,
      few: `${n} боје су мало прилагођене`,
      other: `${n} боја је мало прилагођено`,
    })} ради контраста (WCAG AA).`,
  notSelected: (n: number) =>
    `Шема није изабрана: ${contrastProblems(n)} – исправите вредности и сачувајте („Сачувај“ је уједно и бира).`,
  noPicker: 'Провидно – унесите боју да бисте је заменили',
  exported: (path: string) => `Извезено у ${path}`,
  menuLabel: 'Шема боја',
  menuEdit: 'Уреди шеме боја…',
  menuEditLive: 'Уреди уживо…',
  menuFollow: 'Прати систем',
  paletteEntry: (name: string) => `Шема боја: ${name}`,
  pickerTitle: 'Шема боја',
  pickerOpen: 'Шема боја…',
  pickerFilter: 'Филтер',
  pickerFilterPlaceholder: 'Име, светла, тамна …',
  pickerList: 'Шеме боја',
  pickerHint: 'Тастери са стрелицама испробавају шему, Enter је задржава, Esc враћа претходну.',
  pickerCountOf: (n: number, total: number) =>
    `${n} од ${total} ${form(total, { one: 'шеме', few: 'шеме', other: 'шема' })}`,
  pickerClear: 'Обриши филтер',
  pickerNone: 'Ниједна шема не одговара филтеру.',
  groupOwn: 'Сопствене шеме',
  groupBuiltIn: 'Уграђене',
  groupClassic: 'Изгледи старе верзије',
  wordLight: 'светла',
  wordDark: 'тамна',
  ok: 'У реду',
  cancel: 'Откажи',
};
