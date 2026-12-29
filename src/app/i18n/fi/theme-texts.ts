import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

const problems = (n: number) => count(n, 'kontrastiongelma', 'kontrastiongelmaa');

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Väriteemat',
  followSystem: 'Seuraa järjestelmää',
  lightScheme: 'Vaalea järjestelmä',
  darkScheme: 'Tumma järjestelmä',
  schemes: 'Teemat',
  builtIn: 'sisäinen',
  name: 'Nimi',
  dark: 'Tumma teema',
  more: 'Lisää (tälle versiolle tuntemattomia)',
  pickColor: (label: string) => `${label}: valitse väri`,
  valueOf: (label: string) => `${label}: arvo`,
  invalidValue: 'Ei kelvollinen arvo – sitä ei oteta käyttöön.',
  contrastOk: 'Kaikki kontrastitarkistukset läpäisty (WCAG AA).',
  contrastProblems: (n: number) => `${problems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: väriä ei voi selvittää`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (väh. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Pieni kontrasti – katso ylhäällä olevaa luetteloa',
  save: 'Tallenna',
  saveAs: 'Tallenna uutena',
  delete: 'Poista',
  reset: 'Palauta',
  import: 'Tuo',
  export: 'Vie',
  exportLegacy: 'Vie (vanha muoto)',
  close: 'Sulje',
  importHelp:
    'Tuonti lukee kohdistimen tiedoston (myös vanhat *.json-teemat); vienti kirjoittaa aktiivisen paneelin kansioon.',
  unsavedFirst: 'Tallenna tai palauta ensin muutoksesi.',
  builtInReadOnly: 'Sisäisiä teemoja voi vain lukea – käytä painiketta ”Tallenna uutena”.',
  saved: (name: string) => `Teema ”${name}” tallennettu.`,
  deleted: (name: string) => `Teema ”${name}” poistettu.`,
  noFile: 'Siirrä kohdistin teematiedostoon (*.json), jos haluat tuoda sen.',
  noFolder: 'Aktiivisessa paneelissa ei ole kansiota, johon viedä.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Teema ”${name}” tuotu.` +
    (unknown ? ` Tälle versiolle tuntemattomia muuttujia: ${unknown} (säilytetään).` : '') +
    (dropped ? ` ${count(dropped, 'arvo', 'arvoa')} hylättiin.` : ''),
  adjusted: (n: number) =>
    `${count(n, 'väri', 'väriä')} säädettiin hieman kontrastin vuoksi (WCAG AA).`,
  notSelected: (n: number) =>
    `Sitä ei ole otettu käyttöön: ${problems(n)} – korjaa arvot ja tallenna (tallennus myös ottaa sen käyttöön).`,
  noPicker: 'Läpinäkyvä – korvaa kirjoittamalla väri',
  exported: (path: string) => `Viety tiedostoon ${path}`,
  menuLabel: 'Väriteema',
  menuEdit: 'Muokkaa väriteemoja…',
  menuEditLive: 'Muokkaa reaaliajassa…',
  menuFollow: 'Seuraa järjestelmää',
  paletteEntry: (name: string) => `Väriteema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Väriteema',
  pickerOpen: 'Väriteema…',
  pickerFilter: 'Suodatin',
  pickerFilterPlaceholder: 'Nimi, vaalea, tumma …',
  pickerList: 'Väriteemat',
  pickerHint: 'Nuolinäppäimet kokeilevat teemaa, Enter säilyttää sen, Esc palaa entiseen.',
  pickerCountOf: (n: number, total: number) => `${n} / ${total} teemaa`,
  pickerClear: 'Tyhjennä suodatin',
  pickerNone: 'Mikään teema ei vastaa suodatinta.',
  groupOwn: 'Omat teemat',
  groupBuiltIn: 'Sisäiset',
  groupClassic: 'Vanhan version teemat',
  wordLight: 'vaalea',
  wordDark: 'tumma',
  ok: 'OK',
  cancel: 'Peruuta',
};
