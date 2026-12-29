import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Farveskemaer',
  followSystem: 'Følg systemet',
  lightScheme: 'Lyst system',
  darkScheme: 'Mørkt system',
  schemes: 'Skemaer',
  builtIn: 'indbygget',
  name: 'Navn',
  dark: 'Mørkt skema',
  more: 'Mere (ukendt i denne version)',
  pickColor: (label: string) => `${label}: vælg en farve`,
  valueOf: (label: string) => `${label}: værdi`,
  invalidValue: 'Ikke en gyldig værdi – den anvendes ikke.',
  contrastOk: 'Alle kontrastkontroller er bestået (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 kontrastproblem (WCAG AA):' : `${n} kontrastproblemer (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: farven kan ikke bestemmes`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (min. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Lav kontrast – se listen øverst',
  save: 'Gem',
  saveAs: 'Gem som nyt',
  delete: 'Slet',
  reset: 'Nulstil',
  import: 'Importér',
  export: 'Eksportér',
  exportLegacy: 'Eksportér (gammelt format)',
  close: 'Luk',
  importHelp:
    'Import læser filen under markøren (også gamle *.json-skemaer); eksport skriver i det aktive panels mappe.',
  unsavedFirst: 'Gem eller nulstil først dine ændringer.',
  builtInReadOnly: 'Indbyggede skemaer er skrivebeskyttede – brug ”Gem som nyt”.',
  saved: (name: string) => `”${name}” er gemt.`,
  deleted: (name: string) => `”${name}” er slettet.`,
  noFile: 'Sæt markøren på en skemafil (*.json) for at importere den.',
  noFolder: 'Det aktive panel viser ingen mappe at eksportere til.',
  imported: (name: string, unknown: number, dropped: number) =>
    `”${name}” er importeret.` +
    (unknown
      ? ` ${unknown} ${unknown === 1 ? 'variabel er ukendt' : 'variabler er ukendte'} i denne version og bevares.`
      : '') +
    (dropped ? ` ${dropped} ${dropped === 1 ? 'værdi' : 'værdier'} blev afvist.` : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 farve' : `${n} farver`} er justeret en smule for kontrastens skyld (WCAG AA).`,
  notSelected: (n: number) =>
    `Det er ikke valgt: ${n === 1 ? '1 kontrastproblem' : `${n} kontrastproblemer`} – ret værdierne, og gem (Gem vælger det også).`,
  noPicker: 'Gennemsigtig – skriv en farve for at erstatte den',
  exported: (path: string) => `Eksporteret til ${path}`,
  menuLabel: 'Farveskema',
  menuEdit: 'Redigér farveskemaer…',
  menuEditLive: 'Redigér live…',
  menuFollow: 'Følg systemet',
  paletteEntry: (name: string) => `Farveskema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Farveskema',
  pickerOpen: 'Farveskema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Navn, lyst, mørkt …',
  pickerList: 'Farveskemaer',
  pickerHint: 'Piletaster prøver et skema, Enter beholder det, Esc går tilbage.',
  pickerCountOf: (n: number, total: number) => `${n} af ${total} skemaer`,
  pickerClear: 'Ryd filteret',
  pickerNone: 'Intet skema passer til filteret.',
  groupOwn: 'Egne skemaer',
  groupBuiltIn: 'Indbyggede',
  groupClassic: 'Den gamle versions designs',
  wordLight: 'lyst',
  wordDark: 'mørkt',
  ok: 'OK',
  cancel: 'Annullér',
};
