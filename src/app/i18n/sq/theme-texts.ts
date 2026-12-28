import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Skemat e ngjyrave',
  followSystem: 'Ndiq sistemin',
  lightScheme: 'Sistemi i çelët',
  darkScheme: 'Sistemi i errët',
  schemes: 'Skemat',
  builtIn: 'e integruar',
  name: 'Emri',
  dark: 'Skemë e errët',
  more: 'Të tjera (të panjohura për këtë version)',
  pickColor: (label: string) => `${label}: zgjidhni një ngjyrë`,
  valueOf: (label: string) => `${label}: vlera`,
  invalidValue: 'Nuk është vlerë e vlefshme – nuk zbatohet.',
  contrastOk: 'Të gjitha kontrollet e kontrastit plotësohen (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 problem kontrasti (WCAG AA):' : `${n} probleme kontrasti (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: ngjyra nuk mund të përcaktohet`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Kontrast i ulët – shihni listën në krye',
  save: 'Ruaj',
  saveAs: 'Ruaj si të re',
  delete: 'Fshi',
  reset: 'Rivendos',
  import: 'Importo',
  export: 'Eksporto',
  exportLegacy: 'Eksporto (formati i vjetër)',
  close: 'Mbyll',
  importHelp:
    'Importimi lexon skedarin nën kursor (edhe skema të vjetra *.json); eksportimi shkruan në dosjen e panelit aktiv.',
  unsavedFirst: 'Më parë ruani ose rivendosni ndryshimet tuaja.',
  builtInReadOnly: 'Skemat e integruara janë vetëm për lexim – përdorni „Ruaj si të re“.',
  saved: (name: string) => `U ruajt „${name}“.`,
  deleted: (name: string) => `U fshi „${name}“.`,
  noFile: 'Vendosni kursorin te një skedar skeme (*.json) për ta importuar.',
  noFolder: 'Paneli aktiv nuk shfaq asnjë dosje ku të eksportohet.',
  imported: (name: string, unknown: number, dropped: number) =>
    `U importua „${name}“.` +
    (unknown
      ? unknown === 1
        ? ' 1 variabël është e panjohur për këtë version dhe u ruajt.'
        : ` ${unknown} variabla janë të panjohura për këtë version dhe u ruajtën.`
      : '') +
    (dropped ? (dropped === 1 ? ' 1 vlerë u refuzua.' : ` ${dropped} vlera u refuzuan.`) : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 ngjyrë u përshtat' : `${n} ngjyra u përshtatën`} pak për kontrastin (WCAG AA).`,
  notSelected: (n: number) =>
    `Nuk është zgjedhur: ${n === 1 ? '1 problem kontrasti' : `${n} probleme kontrasti`} – korrigjoni vlerat dhe ruajeni (ruajtja edhe e zgjedh).`,
  noPicker: 'E tejdukshme – shkruani një ngjyrë për ta zëvendësuar',
  exported: (path: string) => `U eksportua në ${path}`,
  menuLabel: 'Skema e ngjyrave',
  menuEdit: 'Redakto skemat e ngjyrave…',
  menuEditLive: 'Redakto drejtpërdrejt…',
  menuFollow: 'Ndiq sistemin',
  paletteEntry: (name: string) => `Skema e ngjyrave: ${name}`,
  pickerTitle: 'Skema e ngjyrave',
  pickerOpen: 'Skema e ngjyrave…',
  pickerFilter: 'Filtri',
  pickerFilterPlaceholder: 'Emri, e çelët, e errët …',
  pickerList: 'Skemat e ngjyrave',
  pickerHint: 'Tastet me shigjeta provojnë një skemë, Enter e mban, Esc kthehet prapa.',
  pickerCountOf: (n: number, total: number) => `${n} nga ${total} skema`,
  pickerClear: 'Pastro filtrin',
  pickerNone: 'Asnjë skemë nuk përputhet me filtrin.',
  groupOwn: 'Skemat tuaja',
  groupBuiltIn: 'Të integruara',
  groupClassic: 'Dizajnet e versionit të vjetër',
  wordLight: 'e çelët',
  wordDark: 'e errët',
  ok: 'OK',
  cancel: 'Anulo',
};
