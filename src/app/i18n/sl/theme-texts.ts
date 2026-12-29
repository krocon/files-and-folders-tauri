import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { contrastProblems, counted } from './words';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Barvne sheme',
  followSystem: 'Kot v sistemu',
  lightScheme: 'Svetel sistem',
  darkScheme: 'Temen sistem',
  schemes: 'Sheme',
  builtIn: 'vgrajena',
  name: 'Ime',
  dark: 'Temna shema',
  more: 'Drugo (neznano tej različici)',
  pickColor: (label) => `${label}: izberite barvo`,
  valueOf: (label) => `${label}: vrednost`,
  invalidValue: 'Ni veljavna vrednost – ne bo uporabljena.',
  contrastOk: 'Vsa preverjanja kontrasta so uspešna (WCAG AA).',
  contrastProblems: (n) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label, ratio, min) =>
    ratio === null
      ? `${label}: barve ni mogoče določiti`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (najm. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Nizek kontrast – glejte seznam na vrhu',
  save: 'Shrani',
  saveAs: 'Shrani kot novo',
  delete: 'Izbriši',
  reset: 'Ponastavi',
  import: 'Uvozi',
  export: 'Izvozi',
  exportLegacy: 'Izvozi (stara oblika)',
  close: 'Zapri',
  importHelp:
    'Uvoz prebere datoteko pod kazalcem (tudi stare sheme *.json); izvoz zapiše v mapo aktivnega podokna.',
  unsavedFirst: 'Najprej shranite ali ponastavite svoje spremembe.',
  builtInReadOnly: 'Vgrajene sheme so samo za branje – uporabite »Shrani kot novo«.',
  saved: (name) => `Shema »${name}« je shranjena.`,
  deleted: (name) => `Shema »${name}« je izbrisana.`,
  noFile: 'Za uvoz postavite kazalec na datoteko s shemo (*.json).',
  noFolder: 'Aktivno podokno ne prikazuje mape za izvoz.',
  imported: (name, unknown, dropped) =>
    `Shema »${name}« je uvožena.` +
    (unknown ? ` Spremenljivke, ki jih ta različica ne pozna in so ohranjene: ${unknown}.` : '') +
    (dropped ? ` Zavrnjene vrednosti: ${dropped}.` : ''),
  adjusted: (n) =>
    `${counted({
      one: 'barva je bila rahlo prilagojena',
      two: 'barvi sta bili rahlo prilagojeni',
      few: 'barve so bile rahlo prilagojene',
      other: 'barv je bilo rahlo prilagojenih',
    })(n)} zaradi kontrasta (WCAG AA).`,
  notSelected: (n) =>
    `Shema ni izbrana: ${contrastProblems(n)} – popravite vrednosti in shranite (s shranjevanjem jo tudi izberete).`,
  noPicker: 'Prozorno – za zamenjavo vnesite barvo',
  exported: (path) => `Izvoženo v ${path}`,
  menuLabel: 'Barvna shema',
  menuEdit: 'Uredi barvne sheme…',
  menuEditLive: 'Uredi v živo…',
  menuFollow: 'Kot v sistemu',
  paletteEntry: (name) => `Barvna shema: ${name}`,
  pickerTitle: 'Barvna shema',
  pickerOpen: 'Barvna shema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Ime, svetla, temna …',
  pickerList: 'Barvne sheme',
  pickerHint: 'Smerne tipke preizkusijo shemo, Enter jo obdrži, Esc se vrne na prejšnjo.',
  pickerCountOf: (n, total) => `${n} od ${counted({ one: 'sheme', other: 'shem' })(total)}`,
  pickerClear: 'Počisti filter',
  pickerNone: 'Filtru ne ustreza nobena shema.',
  groupOwn: 'Lastne sheme',
  groupBuiltIn: 'Vgrajene',
  groupClassic: 'Videzi stare različice',
  wordLight: 'svetla',
  wordDark: 'temna',
  ok: 'V redu',
  cancel: 'Prekliči',
};
