import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, {
    one: 'problem sa kontrastom',
    few: 'problema sa kontrastom',
    other: 'problema sa kontrastom',
  })}`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Šeme boja',
  followSystem: 'Prati sistem',
  lightScheme: 'Svijetli sistem',
  darkScheme: 'Tamni sistem',
  schemes: 'Šeme',
  builtIn: 'ugrađeno',
  name: 'Ime',
  dark: 'Tamna šema',
  more: 'Još (nepoznato ovoj verziji)',
  pickColor: (label: string) => `${label}: izaberi boju`,
  valueOf: (label: string) => `${label}: vrijednost`,
  invalidValue: 'Vrijednost nije ispravna – ne primjenjuje se.',
  contrastOk: 'Sve provjere kontrasta su zadovoljene (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: boja se ne može odrediti`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Nizak kontrast – pogledajte spisak na vrhu',
  save: 'Sačuvaj',
  saveAs: 'Sačuvaj kao novu',
  delete: 'Izbriši',
  reset: 'Resetuj',
  import: 'Uvezi',
  export: 'Izvezi',
  exportLegacy: 'Izvezi (stari format)',
  close: 'Zatvori',
  importHelp:
    'Uvoz čita datoteku pod kursorom (i stare šeme *.json); izvoz upisuje u fasciklu aktivnog panela.',
  unsavedFirst: 'Najprije sačuvajte ili resetujte svoje izmjene.',
  builtInReadOnly: 'Ugrađene šeme su samo za čitanje – koristite „Sačuvaj kao novu“.',
  saved: (name: string) => `Šema „${name}“ je sačuvana.`,
  deleted: (name: string) => `Šema „${name}“ je izbrisana.`,
  noFile: 'Postavite kursor na datoteku šeme (*.json) da biste je uvezli.',
  noFolder: 'Aktivni panel ne prikazuje fasciklu u koju bi se izvezlo.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Šema „${name}“ je uvezena.` +
    (unknown ? ` Promjenljive nepoznate ovoj verziji, koje su zadržane: ${unknown}.` : '') +
    (dropped ? ` Odbijene vrijednosti: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `${form(n, {
      one: `${n} boja je malo prilagođena`,
      few: `${n} boje su malo prilagođene`,
      other: `${n} boja je malo prilagođeno`,
    })} radi kontrasta (WCAG AA).`,
  notSelected: (n: number) =>
    `Šema nije izabrana: ${contrastProblems(n)} – ispravite vrijednosti i sačuvajte („Sačuvaj“ je ujedno i bira).`,
  noPicker: 'Providno – unesite boju da biste je zamijenili',
  exported: (path: string) => `Izvezeno u ${path}`,
  menuLabel: 'Šema boja',
  menuEdit: 'Uredi šeme boja…',
  menuEditLive: 'Uredi uživo…',
  menuFollow: 'Prati sistem',
  paletteEntry: (name: string) => `Šema boja: ${name}`,
  pickerTitle: 'Šema boja',
  pickerOpen: 'Šema boja…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Ime, svijetla, tamna …',
  pickerList: 'Šeme boja',
  pickerHint: 'Tasteri sa strelicama isprobavaju šemu, Enter je zadržava, Esc vraća prethodnu.',
  pickerCountOf: (n: number, total: number) =>
    `${n} od ${total} ${form(total, { one: 'šeme', few: 'šeme', other: 'šema' })}`,
  pickerClear: 'Obriši filter',
  pickerNone: 'Nijedna šema ne odgovara filteru.',
  groupOwn: 'Sopstvene šeme',
  groupBuiltIn: 'Ugrađene',
  groupClassic: 'Izgledi stare verzije',
  wordLight: 'svijetla',
  wordDark: 'tamna',
  ok: 'U redu',
  cancel: 'Otkaži',
};
