import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { contrastProblems, counted } from './words';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Scheme de culori',
  followSystem: 'Ca în sistem',
  lightScheme: 'Sistem luminos',
  darkScheme: 'Sistem întunecat',
  schemes: 'Scheme',
  builtIn: 'integrată',
  name: 'Nume',
  dark: 'Schemă întunecată',
  more: 'Altele (necunoscute în această versiune)',
  pickColor: (label: string) => `${label}: alege o culoare`,
  valueOf: (label: string) => `${label}: valoare`,
  invalidValue: 'Valoare nevalidă – nu se aplică.',
  contrastOk: 'Toate verificările de contrast sunt trecute (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: culoarea nu poate fi determinată`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Contrast mic – vedeți lista de sus',
  save: 'Salvează',
  saveAs: 'Salvează ca schemă nouă',
  delete: 'Șterge',
  reset: 'Resetează',
  import: 'Importă',
  export: 'Exportă',
  exportLegacy: 'Exportă (format vechi)',
  close: 'Închide',
  importHelp:
    'Importul citește fișierul de sub cursor (și scheme vechi *.json); exportul scrie în dosarul panoului activ.',
  unsavedFirst: 'Mai întâi salvați sau resetați modificările.',
  builtInReadOnly: 'Schemele integrate nu pot fi modificate – folosiți „Salvează ca schemă nouă”.',
  saved: (name: string) => `Schema „${name}” a fost salvată.`,
  deleted: (name: string) => `Schema „${name}” a fost ștearsă.`,
  noFile: 'Pentru import, puneți cursorul pe un fișier cu o schemă (*.json).',
  noFolder: 'Panoul activ nu afișează niciun dosar în care să se exporte.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Schema „${name}” a fost importată.` +
    (unknown
      ? ` ${counted('variabilă necunoscută în această versiune a fost păstrată', 'variabile necunoscute în această versiune au fost păstrate')(unknown)}.`
      : '') +
    (dropped ? ` ${counted('valoare a fost respinsă', 'valori au fost respinse')(dropped)}.` : ''),
  adjusted: (n: number) =>
    `${counted('culoare a fost ajustată', 'culori au fost ajustate')(n)} ușor pentru contrast (WCAG AA).`,
  notSelected: (n: number) =>
    `Schema nu este aleasă: ${contrastProblems(n)} – corectați valorile și salvați (salvarea o și alege).`,
  noPicker: 'Transparent – introduceți o culoare pentru a-l înlocui',
  exported: (path: string) => `Exportat în ${path}`,
  menuLabel: 'Schemă de culori',
  menuEdit: 'Editează schemele de culori…',
  menuEditLive: 'Editează în direct…',
  menuFollow: 'Ca în sistem',
  paletteEntry: (name: string) => `Schemă de culori: ${name}`,
  pickerTitle: 'Schemă de culori',
  pickerOpen: 'Schemă de culori…',
  pickerFilter: 'Filtru',
  pickerFilterPlaceholder: 'Nume, luminos, întunecat …',
  pickerList: 'Scheme de culori',
  pickerHint: 'Tastele săgeți încearcă o schemă, Enter o păstrează, Esc revine la cea dinainte.',
  pickerCountOf: (n: number, total: number) => `${n} din ${counted('schemă', 'scheme')(total)}`,
  pickerClear: 'Golește filtrul',
  pickerNone: 'Nicio schemă nu corespunde filtrului.',
  groupOwn: 'Scheme proprii',
  groupBuiltIn: 'Integrate',
  groupClassic: 'Designurile versiunii vechi',
  wordLight: 'luminos',
  wordDark: 'întunecat',
  ok: 'OK',
  cancel: 'Anulează',
};
