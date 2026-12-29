import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const problems = (n: number) => (n === 1 ? '1 Kontrastproblem' : `${n} Kontrastproblemer`);

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Faarfschemaen',
  followSystem: 'Wéi de System',
  lightScheme: 'Helle System',
  darkScheme: 'Däischtere System',
  schemes: 'Schemaen',
  builtIn: 'agebaut',
  name: 'Numm',
  dark: 'Däischtert Schema',
  more: 'Méi (an dëser Versioun onbekannt)',
  pickColor: (label: string) => `${label}: Faarf wielen`,
  valueOf: (label: string) => `${label}: Wäert`,
  invalidValue: 'Kee valabele Wäert – e gëtt net ugewannt.',
  contrastOk: 'D’Kontraster sinn iwwerall an der Rei (WCAG AA).',
  contrastProblems: (n: number) => `${problems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: d’Faarf kann net bestëmmt ginn`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Niddrege Kontrast – kuckt d’Lëscht uewen',
  save: 'Späicheren',
  saveAs: 'Als neit Schema späicheren',
  delete: 'Läschen',
  reset: 'Zerécksetzen',
  import: 'Importéieren',
  export: 'Exportéieren',
  exportLegacy: 'Exportéieren (aalt Format)',
  close: 'Zoumaachen',
  importHelp:
    '„Importéieren“ liest de Fichier ënnert dem Cursor (och al *.json-Schemaen); „Exportéieren“ schreift an den Dossier vun der aktiver Säit.',
  unsavedFirst: 'Späichert Är Ännerunge fir d’éischt oder setzt se zeréck.',
  builtInReadOnly:
    'Agebaut Schemae kënnen net geännert ginn – benotzt „Als neit Schema späicheren“.',
  saved: (name: string) => `„${name}“ gespäichert.`,
  deleted: (name: string) => `„${name}“ geläscht.`,
  noFile: 'Setzt de Cursor op e Fichier mat engem Schema (*.json), fir en z’importéieren.',
  noFolder: 'Déi aktiv Säit weist keen Dossier, an deen exportéiert ka ginn.',
  imported: (name: string, unknown: number, dropped: number) =>
    `„${name}“ importéiert.` +
    (unknown
      ? ` ${unknown === 1 ? '1 Variabel ass an dëser Versioun onbekannt a gëtt' : `${unknown} Variabele sinn an dëser Versioun onbekannt a ginn`} behalen.`
      : '') +
    (dropped ? ` ${dropped === 1 ? '1 Wäert gouf' : `${dropped} Wäerter goufen`} refuséiert.` : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 Faarf gouf' : `${n} Faarwe goufen`} fir de Kontrast liicht ugepasst (WCAG AA).`,
  notSelected: (n: number) =>
    `Et ass net ausgewielt: ${problems(n)} – verbessert d’Wäerter a späichert („Späicheren“ wielt et och aus).`,
  noPicker: 'Duerchsiichteg – gitt eng Faarf an, fir dat z’ersetzen',
  exported: (path: string) => `Exportéiert op ${path}`,
  menuLabel: 'Faarfschema',
  menuEdit: 'Faarfschemae beaarbechten…',
  menuEditLive: 'Live beaarbechten…',
  menuFollow: 'Wéi de System',
  paletteEntry: (name: string) => `Faarfschema: ${name}`,
  // picker (design 070)
  pickerTitle: 'Faarfschema',
  pickerOpen: 'Faarfschema…',
  pickerFilter: 'Filter',
  pickerFilterPlaceholder: 'Numm, hell, däischter …',
  pickerList: 'Faarfschemaen',
  pickerHint: 'D’Feiltaste probéieren e Schema aus, Enter behält et, Esc geet zeréck.',
  pickerCountOf: (n: number, total: number) => `${n} vun ${total} Schemaen`,
  pickerClear: 'Filter eidel maachen',
  pickerNone: 'Kee Schema passt op de Filter.',
  groupOwn: 'Eege Schemaen',
  groupBuiltIn: 'Agebaut',
  groupClassic: 'Designe vun der aler Versioun',
  wordLight: 'hell',
  wordDark: 'däischter',
  ok: 'OK',
  cancel: 'Ofbriechen',
};
