import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { contrastProblems, form } from './words';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Šeme boja',
  followSystem: 'Prati sistem',
  lightScheme: 'Svijetli sistem',
  darkScheme: 'Tamni sistem',
  schemes: 'Šeme',
  builtIn: 'ugrađena',
  name: 'Ime',
  dark: 'Tamna šema',
  more: 'Više (nepoznato ovoj verziji)',
  pickColor: (label: string) => `${label}: izaberi boju`,
  valueOf: (label: string) => `${label}: vrijednost`,
  invalidValue: 'Nije ispravna vrijednost – ne primjenjuje se.',
  contrastOk: 'Sve provjere kontrasta su zadovoljene (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: boju nije moguće odrediti`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (min. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Nizak kontrast – pogledajte listu na vrhu',
  save: 'Sačuvaj',
  saveAs: 'Sačuvaj kao novu',
  delete: 'Izbriši',
  reset: 'Resetiraj',
  import: 'Uvezi',
  export: 'Izvezi',
  exportLegacy: 'Izvezi (stari format)',
  close: 'Zatvori',
  importHelp:
    'Uvoz čita datoteku na kojoj je kursor (i stare *.json šeme); izvoz zapisuje u fasciklu aktivnog panela.',
  unsavedFirst: 'Prvo sačuvajte ili resetirajte svoje promjene.',
  builtInReadOnly: 'Ugrađene šeme su samo za čitanje – upotrijebite „Sačuvaj kao novu”.',
  saved: (name: string) => `Sačuvano: „${name}”.`,
  deleted: (name: string) => `Izbrisano: „${name}”.`,
  noFile: 'Postavite kursor na datoteku sa šemom (*.json) da biste je uvezli.',
  noFolder: 'Aktivni panel ne prikazuje fasciklu u koju bi se izvezlo.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Uvezeno: „${name}”.` +
    (unknown ? ` Varijable nepoznate ovoj verziji, zadržane: ${unknown}.` : '') +
    (dropped ? ` Odbijene vrijednosti: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `${n} ${form(n, {
      one: 'boja je blago prilagođena',
      few: 'boje su blago prilagođene',
      other: 'boja je blago prilagođeno',
    })} radi kontrasta (WCAG AA).`,
  notSelected: (n: number) =>
    `Šema nije izabrana: ${contrastProblems(n)} – ispravite vrijednosti i sačuvajte (čuvanjem se šema i bira).`,
  noPicker: 'Prozirno – upišite boju da je zamijenite',
  exported: (path: string) => `Izvezeno u ${path}`,
  menuLabel: 'Šema boja',
  menuEdit: 'Uredi šeme boja…',
  menuEditLive: 'Uredi uživo…',
  menuFollow: 'Prati sistem',
  paletteEntry: (name: string) => `Šema boja: ${name}`,
  // picker (design 070)
  pickerTitle: 'Šema boja',
  pickerOpen: 'Šema boja…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Ime, svijetla, tamna …',
  pickerList: 'Šeme boja',
  pickerHint: 'Strelice isprobavaju šemu, Enter je zadržava, Esc se vraća.',
  pickerCountOf: (n: number, total: number) =>
    `${n} od ${total} ${form(total, { one: 'šeme', few: 'šeme', other: 'šema' })}`,
  pickerClear: 'Očisti filter',
  pickerNone: 'Nijedna šema ne odgovara filteru.',
  groupOwn: 'Vlastite šeme',
  groupBuiltIn: 'Ugrađene',
  groupClassic: 'Dizajni stare verzije',
  wordLight: 'svijetla',
  wordDark: 'tamna',
  ok: 'U redu',
  cancel: 'Otkaži',
};
