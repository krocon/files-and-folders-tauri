import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Färgscheman',
  followSystem: 'Följ systemet',
  lightScheme: 'Ljust system',
  darkScheme: 'Mörkt system',
  schemes: 'Scheman',
  builtIn: 'inbyggt',
  name: 'Namn',
  dark: 'Mörkt schema',
  more: 'Fler (okända för den här versionen)',
  pickColor: (label: string) => `${label}: välj en färg`,
  valueOf: (label: string) => `${label}: värde`,
  invalidValue: 'Inget giltigt värde – det används inte.',
  contrastOk: 'Alla kontrastkontroller är godkända (WCAG AA).',
  contrastProblems: (n: number) => `${n} kontrastproblem (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: färgen kan inte tolkas`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (minst ${min}:1)`,
  lowContrast: 'Låg kontrast – se listan högst upp',
  save: 'Spara',
  saveAs: 'Spara som nytt',
  delete: 'Ta bort',
  reset: 'Återställ',
  import: 'Importera',
  export: 'Exportera',
  exportLegacy: 'Exportera (gammalt format)',
  close: 'Stäng',
  importHelp:
    'Importera läser filen vid markören (även gamla *.json-scheman); Exportera skriver till den aktiva panelens mapp.',
  unsavedFirst: 'Spara eller återställ dina ändringar först.',
  builtInReadOnly: 'Inbyggda scheman är skrivskyddade – använd ”Spara som nytt”.',
  saved: (name: string) => `”${name}” har sparats.`,
  deleted: (name: string) => `”${name}” har tagits bort.`,
  noFile: 'Placera markören på en schemafil (*.json) för att importera den.',
  noFolder: 'Den aktiva panelen visar ingen mapp att exportera till.',
  imported: (name: string, unknown: number, dropped: number) =>
    `”${name}” har importerats.` +
    (unknown
      ? unknown === 1
        ? ' 1 variabel är okänd för den här versionen och har behållits.'
        : ` ${unknown} variabler är okända för den här versionen och har behållits.`
      : '') +
    (dropped ? (dropped === 1 ? ' 1 värde avvisades.' : ` ${dropped} värden avvisades.`) : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 färg har' : `${n} färger har`} justerats något för kontrasten (WCAG AA).`,
  notSelected: (n: number) =>
    `Det har inte valts: ${n} kontrastproblem – rätta värdena och spara (när du sparar väljs det också).`,
  noPicker: 'Genomskinlig – skriv en färg för att ersätta den',
  exported: (path: string) => `Har exporterats till ${path}`,
  menuLabel: 'Färgschema',
  menuEdit: 'Redigera färgscheman…',
  menuEditLive: 'Redigera live…',
  menuFollow: 'Följ systemet',
  paletteEntry: (name: string) => `Färgschema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Färgschema',
  pickerOpen: 'Färgschema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Namn, ljust, mörkt …',
  pickerList: 'Färgscheman',
  pickerHint: 'Piltangenterna provar ett schema, Enter behåller det, Esc går tillbaka.',
  pickerCountOf: (n: number, total: number) => `${n} av ${total} scheman`,
  pickerClear: 'Rensa filtret',
  pickerNone: 'Inget schema matchar filtret.',
  groupOwn: 'Egna scheman',
  groupBuiltIn: 'Inbyggda',
  groupClassic: 'Den gamla versionens utseenden',
  wordLight: 'ljust',
  wordDark: 'mörkt',
  ok: 'OK',
  cancel: 'Avbryt',
};
