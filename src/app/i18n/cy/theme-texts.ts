import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form, problemWord } from './words';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Cynlluniau lliw',
  followSystem: 'Dilyn y system',
  lightScheme: 'System olau',
  darkScheme: 'System dywyll',
  schemes: 'Cynlluniau',
  builtIn: 'mewnol',
  name: 'Enw',
  dark: 'Cynllun tywyll',
  more: 'Mwy (anhysbys i’r fersiwn hwn)',
  pickColor: (label: string) => `${label}: dewis lliw`,
  valueOf: (label: string) => `${label}: gwerth`,
  invalidValue: 'Nid gwerth dilys – ni chaiff ei gymhwyso.',
  contrastOk: 'Mae pob gwiriad cyferbyniad yn pasio (WCAG AA).',
  contrastProblems: (n: number) => `${n} ${problemWord(n)} cyferbyniad (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: ni ellir datrys y lliw`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (o leiaf ${min}:1)`,
  lowContrast: 'Cyferbyniad isel – gweler y rhestr ar y brig',
  save: 'Cadw',
  saveAs: 'Cadw fel un newydd',
  delete: 'Dileu',
  reset: 'Ailosod',
  import: 'Mewnforio',
  export: 'Allforio',
  exportLegacy: 'Allforio (hen fformat)',
  close: 'Cau',
  importHelp:
    'Mae mewnforio’n darllen y ffeil dan y cyrchwr (hefyd hen gynlluniau *.json); mae allforio’n ysgrifennu i ffolder y panel gweithredol.',
  unsavedFirst: 'Cadwch neu ailosodwch eich newidiadau yn gyntaf.',
  builtInReadOnly:
    'Dim ond darllen cynlluniau mewnol sy’n bosibl – defnyddiwch “Cadw fel un newydd”.',
  saved: (name: string) => `Cadwyd “${name}”.`,
  deleted: (name: string) => `Dilëwyd “${name}”.`,
  noFile: 'Rhowch y cyrchwr ar ffeil gynllun (*.json) i’w mewnforio.',
  noFolder: 'Nid yw’r panel gweithredol yn dangos ffolder i allforio iddi.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Mewnforiwyd “${name}”.` +
    (unknown ? ` Newidynnau anhysbys i’r fersiwn hwn, a gadwyd: ${unknown}.` : '') +
    (dropped ? ` Gwerthoedd a wrthodwyd: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `Addaswyd ${n} ${form(n, { two: 'liw', other: 'lliw' })} ychydig er mwyn y cyferbyniad (WCAG AA).`,
  notSelected: (n: number) =>
    `Nid yw wedi’i ddewis: ${n} ${problemWord(n)} cyferbyniad – cywirwch y gwerthoedd a chadwch (mae Cadw hefyd yn ei ddewis).`,
  noPicker: 'Tryloyw – teipiwch liw i’w ddisodli',
  exported: (path: string) => `Allforiwyd i ${path}`,
  menuLabel: 'Cynllun lliw',
  menuEdit: 'Golygu cynlluniau lliw…',
  menuEditLive: 'Golygu’n fyw…',
  menuFollow: 'Dilyn y system',
  paletteEntry: (name: string) => `Cynllun lliw: ${name}`,
  // picker (design 070)
  pickerTitle: 'Cynllun lliw',
  pickerOpen: 'Cynllun lliw…',
  pickerFilter: 'Hidlydd',
  pickerFilterPlaceholder: 'Enw, golau, tywyll …',
  pickerList: 'Cynlluniau lliw',
  pickerHint:
    'Mae’r bysellau saeth yn rhoi cynnig ar gynllun, Enter yn ei gadw, Esc yn mynd yn ôl.',
  pickerCountOf: (n: number, total: number) =>
    `${n} o ${total} ${form(total, { two: 'gynllun', few: 'chynllun', many: 'chynllun', other: 'cynllun' })}`,
  pickerClear: 'Clirio’r hidlydd',
  pickerNone: 'Nid oes cynllun yn cyfateb i’r hidlydd.',
  groupOwn: 'Eich cynlluniau eich hun',
  groupBuiltIn: 'Mewnol',
  groupClassic: 'Dyluniadau’r hen fersiwn',
  wordLight: 'golau',
  wordDark: 'tywyll',
  ok: 'Iawn',
  cancel: 'Canslo',
};
