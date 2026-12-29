import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { noun } from './words';

const contrastProblems = noun(
  'fhadhb chodarsnachta',
  'fhadhb chodarsnachta',
  'bhfadhb chodarsnachta',
  'fadhb chodarsnachta',
);
const colours = noun('dath', 'dhath', 'ndath', 'dath');
const schemes = noun('scéim', 'scéim', 'scéim', 'scéim');
const variables = noun('athróg', 'athróg', 'n-athróg', 'athróg');
const values = noun('luach', 'luach', 'luach', 'luach');

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Scéimeanna dathanna',
  followSystem: 'Lean an córas',
  lightScheme: 'Córas geal',
  darkScheme: 'Córas dorcha',
  schemes: 'Scéimeanna',
  builtIn: 'ionsuite',
  name: 'Ainm',
  dark: 'Scéim dhorcha',
  more: 'Tuilleadh (anaithnid don leagan seo)',
  pickColor: (label: string) => `${label}: roghnaigh dath`,
  valueOf: (label: string) => `${label}: luach`,
  invalidValue: 'Ní luach bailí é – ní chuirtear i bhfeidhm é.',
  contrastOk: 'D’éirigh le gach seiceáil codarsnachta (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: níorbh fhéidir an dath a dhéanamh amach`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (íos. ${min}:1)`,
  lowContrast: 'Codarsnacht íseal – féach an liosta ag an mbarr',
  save: 'Sábháil',
  saveAs: 'Sábháil mar cheann nua',
  delete: 'Scrios',
  reset: 'Athshocraigh',
  import: 'Iompórtáil',
  export: 'Easpórtáil',
  exportLegacy: 'Easpórtáil (seanfhormáid)',
  close: 'Dún',
  importHelp:
    'Léann “Iompórtáil” an comhad faoin gcúrsóir (seanscéimeanna *.json freisin); scríobhann “Easpórtáil” isteach i bhfillteán an phainéil ghníomhaigh.',
  unsavedFirst: 'Sábháil nó athshocraigh d’athruithe ar dtús.',
  builtInReadOnly: 'Tá scéimeanna ionsuite inléite amháin – úsáid “Sábháil mar cheann nua”.',
  saved: (name: string) => `Sábháladh “${name}”.`,
  deleted: (name: string) => `Scriosadh “${name}”.`,
  noFile: 'Cuir an cúrsóir ar chomhad scéime (*.json) chun é a iompórtáil.',
  noFolder: 'Níl fillteán ar taispeáint sa phainéal gníomhach le heaspórtáil isteach ann.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Iompórtáladh “${name}”.` +
    (unknown ? ` Coinníodh ${variables(unknown)} atá anaithnid don leagan seo.` : '') +
    (dropped ? ` Diúltaíodh do ${values(dropped)}.` : ''),
  adjusted: (n: number) =>
    `Coigeartaíodh ${colours(n)} beagán ar mhaithe le codarsnacht (WCAG AA).`,
  notSelected: (n: number) =>
    `Níl sí roghnaithe: ${contrastProblems(n)} – ceartaigh na luachanna agus sábháil (roghnaíonn “Sábháil” í freisin).`,
  noPicker: 'Trédhearcach – clóscríobh dath chun é a ionadú',
  exported: (path: string) => `Easpórtáladh go ${path}`,
  menuLabel: 'Scéim dathanna',
  menuEdit: 'Cuir scéimeanna dathanna in eagar…',
  menuEditLive: 'Cuir in eagar beo…',
  menuFollow: 'Lean an córas',
  paletteEntry: (name: string) => `Scéim dathanna: ${name}`,
  pickerTitle: 'Scéim dathanna',
  pickerOpen: 'Scéim dathanna…',
  pickerFilter: 'Scagaire',
  pickerFilterPlaceholder: 'Ainm, geal, dorcha …',
  pickerList: 'Scéimeanna dathanna',
  pickerHint: 'Triaileann na saigheadeochracha scéim, coinníonn Enter í, téann Esc siar.',
  pickerCountOf: (n: number, total: number) => `${n} as ${schemes(total)}`,
  pickerClear: 'Glan an scagaire',
  pickerNone: 'Ní mheaitseálann aon scéim an scagaire.',
  groupOwn: 'Do scéimeanna féin',
  groupBuiltIn: 'Ionsuite',
  groupClassic: 'Dearaí an tseanleagain',
  wordLight: 'geal',
  wordDark: 'dorcha',
  ok: 'OK',
  cancel: 'Cealaigh',
};
