import { translatable } from '../../core/i18n/i18n';
import { THEME_DE } from './theme-texts.de';
import { THEME_ES } from './theme-texts.es';
import { THEME_FR } from './theme-texts.fr';
import { THEME_PL } from './theme-texts.pl';
import { THEME_RU } from './theme-texts.ru';
/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const THEME_EN = {
  heading: 'Colour schemes',
  followSystem: 'Follow the system',
  lightScheme: 'Light system',
  darkScheme: 'Dark system',
  schemes: 'Schemes',
  builtIn: 'built-in',
  name: 'Name',
  dark: 'Dark scheme',
  more: 'More (unknown to this version)',
  pickColor: (label: string) => `${label}: pick a colour`,
  valueOf: (label: string) => `${label}: value`,
  invalidValue: 'Not a valid value – it is not applied.',
  contrastOk: 'All contrast checks pass (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 contrast problem (WCAG AA):' : `${n} contrast problems (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: colour not resolvable`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Low contrast – see the list at the top',
  save: 'Save',
  saveAs: 'Save as new',
  delete: 'Delete',
  reset: 'Reset',
  import: 'Import',
  export: 'Export',
  exportLegacy: 'Export (old format)',
  close: 'Close',
  importHelp:
    'Import reads the file under the cursor (also old *.json schemes); export writes into the active panel’s folder.',
  unsavedFirst: 'Save or reset your changes first.',
  builtInReadOnly: 'Built-in schemes are read-only – use “Save as new”.',
  saved: (name: string) => `Saved “${name}”.`,
  deleted: (name: string) => `Deleted “${name}”.`,
  noFile: 'Put the cursor on a scheme file (*.json) to import it.',
  noFolder: 'The active panel shows no folder to export into.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Imported “${name}”.` +
    (unknown ? ` ${unknown} variable(s) are unknown to this version and kept.` : '') +
    (dropped ? ` ${dropped} value(s) were rejected.` : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 colour was' : `${n} colours were`} slightly adjusted for contrast (WCAG AA).`,
  notSelected: (n: number) =>
    `It is not selected: ${n === 1 ? '1 contrast problem' : `${n} contrast problems`} – fix the values and save (Save also selects it).`,
  noPicker: 'Transparent – type a colour to replace it',
  exported: (path: string) => `Exported to ${path}`,
  menuLabel: 'Colour scheme',
  menuEdit: 'Edit colour schemes…',
  menuEditLive: 'Edit live…',
  menuFollow: 'Follow the system',
  paletteEntry: (name: string) => `Colour scheme: ${name}`,
  // picker (design 070)
  pickerTitle: 'Colour scheme',
  pickerOpen: 'Colour scheme…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Name, light, dark …',
  pickerList: 'Colour schemes',
  pickerHint: 'Arrow keys try a scheme, Enter keeps it, Esc goes back.',
  pickerCountOf: (n: number, total: number) => `${n} of ${total} schemes`,
  pickerClear: 'Clear the filter',
  pickerNone: 'No scheme matches the filter.',
  groupOwn: 'Own schemes',
  groupBuiltIn: 'Built-in',
  groupClassic: 'Designs of the old version',
  wordLight: 'light',
  wordDark: 'dark',
  ok: 'OK',
  cancel: 'Cancel',
} as const;

export const THEME_TEXTS = translatable('themes', THEME_EN, {
  de: THEME_DE,
  fr: THEME_FR,
  es: THEME_ES,
  pl: THEME_PL,
  ru: THEME_RU,
});
