import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, {
    one: 'kontrasto problema',
    few: 'kontrasto problemos',
    other: 'kontrasto problemų',
  })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Spalvų schemos',
  followSystem: 'Kaip sistemos',
  lightScheme: 'Kai sistema šviesi',
  darkScheme: 'Kai sistema tamsi',
  schemes: 'Schemos',
  builtIn: 'įtaisytoji',
  name: 'Pavadinimas',
  dark: 'Tamsi schema',
  more: 'Kita (šiai versijai nežinoma)',
  pickColor: (label: string) => `${label}: parinkti spalvą`,
  valueOf: (label: string) => `${label}: reikšmė`,
  invalidValue: 'Netinkama reikšmė – ji nepritaikyta.',
  contrastOk: 'Visi kontrasto patikrinimai sėkmingi (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: spalvos nustatyti negalima`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (maž. ${min}:1)`,
  lowContrast: 'Mažas kontrastas – žr. sąrašą viršuje',
  save: 'Įrašyti',
  saveAs: 'Įrašyti kaip naują',
  delete: 'Ištrinti',
  reset: 'Atkurti',
  import: 'Importuoti',
  export: 'Eksportuoti',
  exportLegacy: 'Eksportuoti (senuoju formatu)',
  close: 'Uždaryti',
  importHelp:
    'Importuojant skaitomas failas, ant kurio yra žymeklis (tinka ir senos *.json schemos); eksportuojama į aktyviojo skydelio aplanką.',
  unsavedFirst: 'Pirma įrašykite pakeitimus arba atkurkite ankstesnes reikšmes.',
  builtInReadOnly: 'Įtaisytųjų schemų keisti negalima – naudokite „Įrašyti kaip naują“.',
  saved: (name: string) => `Schema „${name}“ įrašyta.`,
  deleted: (name: string) => `Schema „${name}“ ištrinta.`,
  noFile: 'Norėdami importuoti, pastatykite žymeklį ant schemos failo (*.json).',
  noFolder: 'Aktyviajame skydelyje nerodomas aplankas, į kurį būtų galima eksportuoti.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Schema „${name}“ importuota.` +
    (unknown ? ` Šiai versijai nežinomi kintamieji palikti: ${unknown}.` : '') +
    (dropped ? ` Atmestos reikšmės: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `Dėl kontrasto (WCAG AA) šiek tiek ${form(n, {
      one: `pakoreguota ${n} spalva`,
      few: `pakoreguotos ${n} spalvos`,
      other: `pakoreguota ${n} spalvų`,
    })}.`,
  notSelected: (n: number) =>
    `Schema nepasirinkta: ${contrastProblems(n)} – pataisykite reikšmes ir įrašykite (įrašant schema ir pasirenkama).`,
  noPicker: 'Skaidru – įveskite spalvą, kad ją pakeistumėte',
  exported: (path: string) => `Eksportuota į ${path}`,
  menuLabel: 'Spalvų schema',
  menuEdit: 'Redaguoti spalvų schemas…',
  menuEditLive: 'Redaguoti tiesiogiai…',
  menuFollow: 'Kaip sistemos',
  paletteEntry: (name: string) => `Spalvų schema: ${name}`,
  pickerTitle: 'Spalvų schema',
  pickerOpen: 'Spalvų schema…',
  pickerFilter: 'Filtras',
  pickerFilterPlaceholder: 'Pavadinimas, šviesi, tamsi …',
  pickerList: 'Spalvų schemos',
  pickerHint: 'Rodyklių klavišai išbando schemą, Enter ją palieka, Esc grąžina ankstesnę.',
  pickerCountOf: (n: number, total: number) =>
    `${n} iš ${total} ${form(total, { one: 'schemos', other: 'schemų' })}`,
  pickerClear: 'Išvalyti filtrą',
  pickerNone: 'Filtro neatitinka jokia schema.',
  groupOwn: 'Savos schemos',
  groupBuiltIn: 'Įtaisytosios',
  groupClassic: 'Senosios versijos dizainai',
  wordLight: 'šviesi',
  wordDark: 'tamsi',
  ok: 'Gerai',
  cancel: 'Atšaukti',
};
