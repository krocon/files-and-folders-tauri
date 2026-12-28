import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Fargetemaer',
  followSystem: 'Følg systemet',
  lightScheme: 'Lyst system',
  darkScheme: 'Mørkt system',
  schemes: 'Temaer',
  builtIn: 'innebygd',
  name: 'Navn',
  dark: 'Mørkt tema',
  more: 'Flere (ukjente for denne versjonen)',
  pickColor: (label: string) => `${label}: velg en farge`,
  valueOf: (label: string) => `${label}: verdi`,
  invalidValue: 'Ikke en gyldig verdi – den brukes ikke.',
  contrastOk: 'Alle kontrastkontroller er bestått (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 kontrastproblem (WCAG AA):' : `${n} kontrastproblemer (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: fargen kan ikke bestemmes`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Lav kontrast – se listen øverst',
  save: 'Lagre',
  saveAs: 'Lagre som nytt',
  delete: 'Slett',
  reset: 'Tilbakestill',
  import: 'Importer',
  export: 'Eksporter',
  exportLegacy: 'Eksporter (gammelt format)',
  close: 'Lukk',
  importHelp:
    'Import leser filen under markøren (også gamle *.json-temaer); eksport skriver til mappen i det aktive panelet.',
  unsavedFirst: 'Lagre eller tilbakestill endringene dine først.',
  builtInReadOnly: 'Innebygde temaer er skrivebeskyttet – bruk «Lagre som nytt».',
  saved: (name: string) => `«${name}» er lagret.`,
  deleted: (name: string) => `«${name}» er slettet.`,
  noFile: 'Sett markøren på en temafil (*.json) for å importere den.',
  noFolder: 'Det aktive panelet viser ingen mappe å eksportere til.',
  imported: (name: string, unknown: number, dropped: number) =>
    `«${name}» er importert.` +
    (unknown
      ? unknown === 1
        ? ' 1 variabel er ukjent for denne versjonen og beholdes.'
        : ` ${unknown} variabler er ukjente for denne versjonen og beholdes.`
      : '') +
    (dropped ? (dropped === 1 ? ' 1 verdi ble avvist.' : ` ${dropped} verdier ble avvist.`) : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 farge er' : `${n} farger er`} justert litt av hensyn til kontrasten (WCAG AA).`,
  notSelected: (n: number) =>
    `Det er ikke valgt: ${n === 1 ? '1 kontrastproblem' : `${n} kontrastproblemer`} – rett opp verdiene og lagre (Lagre velger det også).`,
  noPicker: 'Gjennomsiktig – skriv inn en farge for å erstatte den',
  exported: (path: string) => `Eksportert til ${path}`,
  menuLabel: 'Fargetema',
  menuEdit: 'Rediger fargetemaer…',
  menuEditLive: 'Rediger direkte…',
  menuFollow: 'Følg systemet',
  paletteEntry: (name: string) => `Fargetema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Fargetema',
  pickerOpen: 'Fargetema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Navn, lyst, mørkt …',
  pickerList: 'Fargetemaer',
  pickerHint: 'Piltastene prøver et tema, Enter beholder det, Esc går tilbake.',
  pickerCountOf: (n: number, total: number) =>
    `${n} av ${total} ${total === 1 ? 'tema' : 'temaer'}`,
  pickerClear: 'Tøm filteret',
  pickerNone: 'Ingen temaer passer til filteret.',
  groupOwn: 'Egne temaer',
  groupBuiltIn: 'Innebygde',
  groupClassic: 'Design fra den gamle versjonen',
  wordLight: 'lyst',
  wordDark: 'mørkt',
  ok: 'OK',
  cancel: 'Avbryt',
};
