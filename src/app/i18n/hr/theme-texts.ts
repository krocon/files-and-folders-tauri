import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { contrastProblems as problemCount } from './words';

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Sheme boja',
  followSystem: 'Prati sustav',
  lightScheme: 'Svijetli sustav',
  darkScheme: 'Tamni sustav',
  schemes: 'Sheme',
  builtIn: 'ugrađeno',
  name: 'Naziv',
  dark: 'Tamna shema',
  more: 'Ostalo (nepoznato ovoj verziji)',
  pickColor: (label) => `${label}: odaberite boju`,
  valueOf: (label) => `${label}: vrijednost`,
  invalidValue: 'Vrijednost nije valjana – neće se primijeniti.',
  contrastOk: 'Sve provjere kontrasta su uspješne (WCAG AA).',
  contrastProblems: (n) => `${problemCount(n)} (WCAG AA):`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label}: boja se ne može odrediti`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (najm. ${min}:1)`,
  lowContrast: 'Slab kontrast – pogledajte popis na vrhu',
  save: 'Spremi',
  saveAs: 'Spremi kao novu',
  delete: 'Izbriši',
  reset: 'Vrati izvorno',
  import: 'Uvezi',
  export: 'Izvezi',
  exportLegacy: 'Izvezi (stari format)',
  close: 'Zatvori',
  importHelp:
    'Uvoz čita datoteku pod kursorom (i stare sheme *.json); izvoz zapisuje u mapu aktivnog panela.',
  unsavedFirst: 'Najprije spremite promjene ili vratite izvorno stanje.',
  builtInReadOnly: 'Ugrađene su sheme samo za čitanje – upotrijebite „Spremi kao novu”.',
  saved: (name) => `Spremljeno: „${name}”.`,
  deleted: (name) => `Izbrisano: „${name}”.`,
  noFile: 'Za uvoz postavite kursor na datoteku sheme (*.json).',
  noFolder: 'Aktivni panel ne prikazuje mapu u koju bi se moglo izvesti.',
  imported: (name, unknown, dropped) =>
    `Uvezeno: „${name}”.` +
    (unknown ? ` Varijable nepoznate ovoj verziji (zadržane): ${unknown}.` : '') +
    (dropped ? ` Odbijene vrijednosti: ${dropped}.` : ''),
  adjusted: (n) => `Broj boja malo prilagođenih radi kontrasta (WCAG AA): ${n}.`,
  notSelected: (n) =>
    `Shema nije odabrana: ${problemCount(n)} – ispravite vrijednosti i spremite (spremanjem se shema i odabire).`,
  noPicker: 'Prozirno – upišite boju da biste je zamijenili',
  exported: (path) => `Izvezeno u ${path}`,
  menuLabel: 'Shema boja',
  menuEdit: 'Uredi sheme boja…',
  menuEditLive: 'Uređuj uživo…',
  menuFollow: 'Prati sustav',
  paletteEntry: (name) => `Shema boja: ${name}`,
  // picker (design 070)
  pickerTitle: 'Shema boja',
  pickerOpen: 'Shema boja…',
  pickerFilter: 'Filtar',
  pickerFilterPlaceholder: 'Naziv, svijetla, tamna …',
  pickerList: 'Sheme boja',
  pickerHint: 'Tipke sa strelicama isprobavaju shemu, Enter je zadržava, Esc vraća prethodnu.',
  pickerCountOf: (n, total) => `${n} od ${total} shema`,
  pickerClear: 'Očisti filtar',
  pickerNone: 'Nijedna shema ne odgovara filtru.',
  groupOwn: 'Vlastite sheme',
  groupBuiltIn: 'Ugrađene',
  groupClassic: 'Dizajni stare verzije',
  wordLight: 'svijetla',
  wordDark: 'tamna',
  ok: 'U redu',
  cancel: 'Odustani',
};
