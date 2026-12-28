import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

const contrastProblems = (n: number) =>
  `${n} ${form(n, {
    one: 'problém s kontrastom',
    few: 'problémy s kontrastom',
    other: 'problémov s kontrastom',
  })}`;

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Farebné schémy',
  followSystem: 'Podľa systému',
  lightScheme: 'Svetlý systém',
  darkScheme: 'Tmavý systém',
  schemes: 'Schémy',
  builtIn: 'vstavaná',
  name: 'Názov',
  dark: 'Tmavá schéma',
  more: 'Ďalšie (táto verzia ich nepozná)',
  pickColor: (label: string) => `${label}: vybrať farbu`,
  valueOf: (label: string) => `${label}: hodnota`,
  invalidValue: 'Neplatná hodnota – nepoužije sa.',
  contrastOk: 'Všetky kontroly kontrastu vyhovujú (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: farbu nemožno určiť`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Nízky kontrast – pozrite zoznam hore',
  save: 'Uložiť',
  saveAs: 'Uložiť ako novú',
  delete: 'Odstrániť',
  reset: 'Obnoviť',
  import: 'Importovať',
  export: 'Exportovať',
  exportLegacy: 'Exportovať (starý formát)',
  close: 'Zavrieť',
  importHelp:
    'Import načíta súbor pod kurzorom (aj staré schémy *.json); export zapíše do priečinka aktívneho panela.',
  unsavedFirst: 'Najprv uložte zmeny alebo obnovte pôvodné hodnoty.',
  builtInReadOnly: 'Vstavané schémy sú iba na čítanie – použite „Uložiť ako novú“.',
  saved: (name: string) => `Schéma „${name}“ uložená.`,
  deleted: (name: string) => `Schéma „${name}“ odstránená.`,
  noFile: 'Ak chcete schému importovať, umiestnite kurzor na jej súbor (*.json).',
  noFolder: 'Aktívny panel nezobrazuje žiadny priečinok, do ktorého by sa dalo exportovať.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Schéma „${name}“ importovaná.` +
    (unknown
      ? ` ${form(unknown, {
          one: `${unknown} premennú táto verzia nepozná, zostane zachovaná.`,
          few: `${unknown} premenné táto verzia nepozná, zostanú zachované.`,
          other: `${unknown} premenných táto verzia nepozná, zostanú zachované.`,
        })}`
      : '') +
    (dropped
      ? ` ${form(dropped, {
          one: `${dropped} hodnota bola odmietnutá.`,
          few: `${dropped} hodnoty boli odmietnuté.`,
          other: `${dropped} hodnôt bolo odmietnutých.`,
        })}`
      : ''),
  adjusted: (n: number) =>
    `${form(n, {
      one: `${n} farba bola mierne upravená`,
      few: `${n} farby boli mierne upravené`,
      other: `${n} farieb bolo mierne upravených`,
    })} kvôli kontrastu (WCAG AA).`,
  notSelected: (n: number) =>
    `Nie je vybraná: ${contrastProblems(n)} – opravte hodnoty a uložte (uložením sa aj vyberie).`,
  noPicker: 'Priehľadná – ak ju chcete nahradiť, napíšte farbu',
  exported: (path: string) => `Exportované do ${path}`,
  menuLabel: 'Farebná schéma',
  menuEdit: 'Upraviť farebné schémy…',
  menuEditLive: 'Upraviť naživo…',
  menuFollow: 'Podľa systému',
  paletteEntry: (name: string) => `Farebná schéma: ${name}`,
  // picker (design 070)
  pickerTitle: 'Farebná schéma',
  pickerOpen: 'Farebná schéma…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Názov, svetlá, tmavá …',
  pickerList: 'Farebné schémy',
  pickerHint: 'Šípky schému vyskúšajú, Enter ju ponechá, Esc sa vráti späť.',
  pickerCountOf: (n: number, total: number) =>
    `${n} z ${total} ${form(total, { one: 'schémy', other: 'schém' })}`,
  pickerClear: 'Vymazať filter',
  pickerNone: 'Filtru nezodpovedá žiadna schéma.',
  groupOwn: 'Vlastné schémy',
  groupBuiltIn: 'Vstavané',
  groupClassic: 'Vzhľady starej verzie',
  wordLight: 'svetlá',
  wordDark: 'tmavá',
  ok: 'OK',
  cancel: 'Zrušiť',
};
