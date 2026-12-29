import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Kolore-eskemak',
  followSystem: 'Jarraitu sistemari',
  lightScheme: 'Sistema argia',
  darkScheme: 'Sistema iluna',
  schemes: 'Eskemak',
  builtIn: 'integratua',
  name: 'Izena',
  dark: 'Eskema iluna',
  more: 'Gehiago (bertsio honentzat ezezagunak)',
  pickColor: (label: string) => `${label}: aukeratu kolore bat`,
  valueOf: (label: string) => `${label}: balioa`,
  invalidValue: 'Ez da baliozko balio bat – ez da aplikatzen.',
  contrastOk: 'Kontraste-egiaztapen guztiak ondo (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? 'kontraste-arazo 1 (WCAG AA):' : `${n} kontraste-arazo (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: ezin da kolorea zehaztu`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (gutx. ${min}:1)`,
  lowContrast: 'Kontraste baxua – ikus goiko zerrenda',
  save: 'Gorde',
  saveAs: 'Gorde berri gisa',
  delete: 'Ezabatu',
  reset: 'Berrezarri',
  import: 'Inportatu',
  export: 'Esportatu',
  exportLegacy: 'Esportatu (formatu zaharra)',
  close: 'Itxi',
  importHelp:
    'Inportatzeak kurtsorearen azpiko fitxategia irakurtzen du (*.json eskema zaharrak ere bai); esportatzeak panel aktiboaren karpetan idazten du.',
  unsavedFirst: 'Gorde edo berrezarri zure aldaketak lehenik.',
  builtInReadOnly: 'Eskema integratuak irakurtzeko soilik dira – erabili “Gorde berri gisa”.',
  saved: (name: string) => `“${name}” gorde da.`,
  deleted: (name: string) => `“${name}” ezabatu da.`,
  noFile: 'Jarri kurtsorea eskema-fitxategi batean (*.json) inportatzeko.',
  noFolder: 'Panel aktiboak ez du esportatzeko karpetarik erakusten.',
  imported: (name: string, unknown: number, dropped: number) =>
    `“${name}” inportatu da.` +
    (unknown
      ? unknown === 1
        ? ' Aldagai 1 ezezaguna da bertsio honentzat eta mantendu egin da.'
        : ` ${unknown} aldagai ezezagunak dira bertsio honentzat eta mantendu egin dira.`
      : '') +
    (dropped ? (dropped === 1 ? ' Balio 1 baztertu da.' : ` ${dropped} balio baztertu dira.`) : ''),
  adjusted: (n: number) =>
    `${n === 1 ? 'Kolore 1 apur bat egokitu da' : `${n} kolore apur bat egokitu dira`} kontrasterako (WCAG AA).`,
  notSelected: (n: number) =>
    `Ez dago hautatuta: ${n === 1 ? 'kontraste-arazo 1' : `${n} kontraste-arazo`} – zuzendu balioak eta gorde (gordetzean hautatu ere egiten da).`,
  noPicker: 'Gardena – idatzi kolore bat ordezteko',
  exported: (path: string) => `Hona esportatu da: ${path}`,
  menuLabel: 'Kolore-eskema',
  menuEdit: 'Editatu kolore-eskemak…',
  menuEditLive: 'Editatu zuzenean…',
  menuFollow: 'Jarraitu sistemari',
  paletteEntry: (name: string) => `Kolore-eskema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Kolore-eskema',
  pickerOpen: 'Kolore-eskema…',
  pickerFilter: 'Iragazkia',
  pickerFilterPlaceholder: 'Izena, argia, iluna …',
  pickerList: 'Kolore-eskemak',
  pickerHint:
    'Gezi-teklek eskema bat probatzen dute, Enter teklak mantentzen du, Esc teklak atzera egiten du.',
  pickerCountOf: (n: number, total: number) => `${n} / ${total} eskema`,
  pickerClear: 'Garbitu iragazkia',
  pickerNone: 'Ez dago iragazkiarekin bat datorren eskemarik.',
  groupOwn: 'Eskema propioak',
  groupBuiltIn: 'Integratuak',
  groupClassic: 'Bertsio zaharreko diseinuak',
  wordLight: 'argia',
  wordDark: 'iluna',
  ok: 'Ados',
  cancel: 'Utzi',
};
