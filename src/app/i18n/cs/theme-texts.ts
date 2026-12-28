import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, { one: 'problém s kontrastem', few: 'problémy s kontrastem', other: 'problémů s kontrastem' })}`;

/** Texty barevných schémat. */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Barevná schémata',
  followSystem: 'Podle systému',
  lightScheme: 'Světlý systém',
  darkScheme: 'Tmavý systém',
  schemes: 'Schémata',
  builtIn: 'vestavěné',
  name: 'Název',
  dark: 'Tmavé schéma',
  more: 'Další (této verzi neznámé)',
  pickColor: (label: string) => `${label}: vybrat barvu`,
  valueOf: (label: string) => `${label}: hodnota`,
  invalidValue: 'Neplatná hodnota – nepoužije se.',
  contrastOk: 'Všechny kontroly kontrastu vyhovují (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: barvu nelze určit`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Nízký kontrast – viz seznam nahoře',
  save: 'Uložit',
  saveAs: 'Uložit jako nové',
  delete: 'Smazat',
  reset: 'Obnovit',
  import: 'Importovat',
  export: 'Exportovat',
  exportLegacy: 'Exportovat (starý formát)',
  close: 'Zavřít',
  importHelp:
    'Import přečte soubor pod kurzorem (i stará schémata *.json); export zapíše do složky aktivního panelu.',
  unsavedFirst: 'Nejprve své změny uložte nebo obnovte původní stav.',
  builtInReadOnly: 'Vestavěná schémata jsou jen pro čtení – použijte „Uložit jako nové“.',
  saved: (name: string) => `Schéma „${name}“ uloženo.`,
  deleted: (name: string) => `Schéma „${name}“ smazáno.`,
  noFile: 'K importu umístěte kurzor na soubor schématu (*.json).',
  noFolder: 'Aktivní panel nezobrazuje žádnou složku, do které by šlo exportovat.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Schéma „${name}“ importováno.` +
    (unknown
      ? ` ${unknown} ${form(unknown, { one: 'proměnnou tato verze nezná; zůstala zachována', few: 'proměnné tato verze nezná; zůstaly zachovány', other: 'proměnných tato verze nezná; zůstaly zachovány' })}.`
      : '') +
    (dropped
      ? ` ${dropped} ${form(dropped, { one: 'hodnota byla odmítnuta', few: 'hodnoty byly odmítnuty', other: 'hodnot bylo odmítnuto' })}.`
      : ''),
  adjusted: (n: number) =>
    `${n} ${form(n, { one: 'barva byla mírně upravena', few: 'barvy byly mírně upraveny', other: 'barev bylo mírně upraveno' })} kvůli kontrastu (WCAG AA).`,
  notSelected: (n: number) =>
    `Schéma není vybráno: ${contrastProblems(n)} – opravte hodnoty a uložte ho (uložením se i vybere).`,
  noPicker: 'Průhledná – nahradíte ji zadáním barvy',
  exported: (path: string) => `Exportováno do ${path}`,
  menuLabel: 'Barevné schéma',
  menuEdit: 'Upravit barevná schémata…',
  menuEditLive: 'Upravit živě…',
  menuFollow: 'Podle systému',
  paletteEntry: (name: string) => `Barevné schéma: ${name}`,
  // picker (design 070)
  pickerTitle: 'Barevné schéma',
  pickerOpen: 'Barevné schéma…',
  pickerFilter: 'Filtr',
  pickerFilterPlaceholder: 'Název, světlé, tmavé …',
  pickerList: 'Barevná schémata',
  pickerHint: 'Šipkami schéma vyzkoušíte, Enter ho ponechá, Esc se vrátí k původnímu.',
  pickerCountOf: (n: number, total: number) =>
    `${n} z ${total} ${form(total, { one: 'schématu', other: 'schémat' })}`,
  pickerClear: 'Vymazat filtr',
  pickerNone: 'Filtru neodpovídá žádné schéma.',
  groupOwn: 'Vlastní schémata',
  groupBuiltIn: 'Vestavěná',
  groupClassic: 'Vzhledy staré verze',
  wordLight: 'světlé',
  wordDark: 'tmavé',
  ok: 'OK',
  cancel: 'Zrušit',
};
