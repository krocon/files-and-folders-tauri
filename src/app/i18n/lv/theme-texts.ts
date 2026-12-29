import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, {
    zero: 'kontrasta problēmu',
    one: 'kontrasta problēma',
    other: 'kontrasta problēmas',
  })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Krāsu shēmas',
  followSystem: 'Atbilstoši sistēmai',
  lightScheme: 'Gaiša sistēma',
  darkScheme: 'Tumša sistēma',
  schemes: 'Shēmas',
  builtIn: 'iebūvēta',
  name: 'Nosaukums',
  dark: 'Tumša shēma',
  more: 'Citi (šai versijai nezināmi)',
  pickColor: (label: string) => `${label}: izvēlēties krāsu`,
  valueOf: (label: string) => `${label}: vērtība`,
  invalidValue: 'Nav derīga vērtība – tā netiek lietota.',
  contrastOk: 'Visas kontrasta pārbaudes ir izturētas (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: krāsu nevar noteikt`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Zems kontrasts – skatiet sarakstu augšā',
  save: 'Saglabāt',
  saveAs: 'Saglabāt kā jaunu',
  delete: 'Dzēst',
  reset: 'Atiestatīt',
  import: 'Importēt',
  export: 'Eksportēt',
  exportLegacy: 'Eksportēt (vecais formāts)',
  close: 'Aizvērt',
  importHelp:
    'Importējot tiek nolasīts fails zem kursora (arī vecās *.json shēmas); eksportējot fails tiek ierakstīts aktīvā paneļa mapē.',
  unsavedFirst: 'Vispirms saglabājiet vai atiestatiet izmaiņas.',
  builtInReadOnly: 'Iebūvētās shēmas nevar mainīt – izmantojiet „Saglabāt kā jaunu”.',
  saved: (name: string) => `Saglabāts: „${name}”.`,
  deleted: (name: string) => `Izdzēsts: „${name}”.`,
  noFile: 'Lai importētu, novietojiet kursoru uz shēmas faila (*.json).',
  noFolder: 'Aktīvajā panelī nav parādīta mape, uz kuru eksportēt.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Importēts: „${name}”.` +
    (unknown ? ` Šai versijai nezināmi mainīgie (paturēti): ${unknown}.` : '') +
    (dropped ? ` Noraidītas vērtības: ${dropped}.` : ''),
  adjusted: (n: number) =>
    form(n, {
      one: `Kontrasta dēļ nedaudz pielāgota ${n} krāsa (WCAG AA).`,
      other: `Kontrasta dēļ nedaudz pielāgotas ${n} krāsas (WCAG AA).`,
    }),
  notSelected: (n: number) =>
    `Shēma nav izvēlēta: ${contrastProblems(n)} – izlabojiet vērtības un saglabājiet („Saglabāt” to arī izvēlas).`,
  noPicker: 'Caurspīdīgs – ierakstiet krāsu, lai to aizstātu',
  exported: (path: string) => `Eksportēts: ${path}`,
  menuLabel: 'Krāsu shēma',
  menuEdit: 'Rediģēt krāsu shēmas…',
  menuEditLive: 'Rediģēt reāllaikā…',
  menuFollow: 'Atbilstoši sistēmai',
  paletteEntry: (name: string) => `Krāsu shēma: ${name}`,
  // picker (design 070)
  pickerTitle: 'Krāsu shēma',
  pickerOpen: 'Krāsu shēma…',
  pickerFilter: 'Filtrs',
  pickerFilterPlaceholder: 'Nosaukums, gaiša, tumša …',
  pickerList: 'Krāsu shēmas',
  pickerHint: 'Bultiņu taustiņi izmēģina shēmu, Enter to patur, Esc atgriež iepriekšējo.',
  pickerCountOf: (n: number, total: number) =>
    `${n} no ${total} ${form(total, { one: 'shēmas', other: 'shēmām' })}`,
  pickerClear: 'Notīrīt filtru',
  pickerNone: 'Filtram neatbilst neviena shēma.',
  groupOwn: 'Savas shēmas',
  groupBuiltIn: 'Iebūvētās',
  groupClassic: 'Vecās versijas dizaini',
  wordLight: 'gaiša',
  wordDark: 'tumša',
  ok: 'Labi',
  cancel: 'Atcelt',
};
