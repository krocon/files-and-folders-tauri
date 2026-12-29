import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const contrastProblems = (n: number) =>
  n === 1 ? '1 kontrastiprobleem' : `${n} kontrastiprobleemi`;

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Värviskeemid',
  followSystem: 'Järgi süsteemi',
  lightScheme: 'Hele süsteem',
  darkScheme: 'Tume süsteem',
  schemes: 'Skeemid',
  builtIn: 'sisseehitatud',
  name: 'Nimi',
  dark: 'Tume skeem',
  more: 'Muu (sellele versioonile tundmatu)',
  pickColor: (label: string) => `${label}: vali värv`,
  valueOf: (label: string) => `${label}: väärtus`,
  invalidValue: 'Vigane väärtus – seda ei rakendata.',
  contrastOk: 'Kõik kontrastikontrollid on läbitud (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: värvi ei saa kindlaks teha`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (vähemalt ${min}:1)`,
  lowContrast: 'Väike kontrast – vt ülalolevat loendit',
  save: 'Salvesta',
  saveAs: 'Salvesta uuena',
  delete: 'Kustuta',
  reset: 'Lähtesta',
  import: 'Impordi',
  export: 'Ekspordi',
  exportLegacy: 'Ekspordi (vana vorming)',
  close: 'Sule',
  importHelp:
    'Import loeb kursori all oleva faili (ka vanad *.json-skeemid); eksport kirjutab aktiivse paneeli kausta.',
  unsavedFirst: 'Kõigepealt salvestage või lähtestage oma muudatused.',
  builtInReadOnly: 'Sisseehitatud skeeme ei saa muuta – kasutage nuppu „Salvesta uuena”.',
  saved: (name: string) => `Skeem „${name}” on salvestatud.`,
  deleted: (name: string) => `Skeem „${name}” on kustutatud.`,
  noFile: 'Importimiseks viige kursor skeemifailile (*.json).',
  noFolder: 'Aktiivne paneel ei näita kausta, kuhu eksportida.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Skeem „${name}” on imporditud.` +
    (unknown ? ` Sellele versioonile tundmatuid muutujaid, mis jäeti alles: ${unknown}.` : '') +
    (dropped ? ` Tagasi lükatud väärtusi: ${dropped}.` : ''),
  adjusted: (n: number) =>
    `Kontrasti huvides (WCAG AA) kohandati veidi ${n === 1 ? '1 värvi' : `${n} värvi`}.`,
  notSelected: (n: number) =>
    `Skeemi ei valitud: ${contrastProblems(n)} – parandage väärtused ja salvestage (salvestamine ka valib selle).`,
  noPicker: 'Läbipaistev – asendamiseks tippige värv',
  exported: (path: string) => `Eksporditud: ${path}`,
  menuLabel: 'Värviskeem',
  menuEdit: 'Muuda värviskeeme…',
  menuEditLive: 'Muuda reaalajas…',
  menuFollow: 'Järgi süsteemi',
  paletteEntry: (name: string) => `Värviskeem: ${name}`,
  pickerTitle: 'Värviskeem',
  pickerOpen: 'Värviskeem…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Nimi, hele, tume …',
  pickerList: 'Värviskeemid',
  pickerHint: 'Nooleklahvid proovivad skeemi, Enter jätab selle kehtima, Esc läheb tagasi.',
  pickerCountOf: (n: number, total: number) => `${n} / ${total} skeemi`,
  pickerClear: 'Tühjenda filter',
  pickerNone: 'Ükski skeem ei vasta filtrile.',
  groupOwn: 'Oma skeemid',
  groupBuiltIn: 'Sisseehitatud',
  groupClassic: 'Vana versiooni kujundused',
  wordLight: 'hele',
  wordDark: 'tume',
  ok: 'OK',
  cancel: 'Loobu',
};
