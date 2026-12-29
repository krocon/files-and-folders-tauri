import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of the colour scheme dialog and menu (design 013; i18n with prompt 015). */
export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Litastef',
  followSystem: 'Fylgja kerfinu',
  lightScheme: 'Ljóst kerfi',
  darkScheme: 'Dökkt kerfi',
  schemes: 'Stef',
  builtIn: 'innbyggt',
  name: 'Heiti',
  dark: 'Dökkt stef',
  more: 'Fleira (óþekkt í þessari útgáfu)',
  pickColor: (label: string) => `${label}: velja lit`,
  valueOf: (label: string) => `${label}: gildi`,
  invalidValue: 'Ekki gilt gildi – það er ekki notað.',
  contrastOk: 'Öll birtuskil standast (WCAG AA).',
  contrastProblems: (n: number) => `${n} birtuskilavandamál (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: ekki hægt að ákvarða lit`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1).replace('.', ',')}:1 (lágm. ${String(min).replace('.', ',')}:1)`,
  lowContrast: 'Lítil birtuskil – sjá listann efst',
  save: 'Vista',
  saveAs: 'Vista sem nýtt',
  delete: 'Eyða',
  reset: 'Endurstilla',
  import: 'Flytja inn',
  export: 'Flytja út',
  exportLegacy: 'Flytja út (gamalt snið)',
  close: 'Loka',
  importHelp:
    'Innflutningur les skrána undir bendlinum (líka gömul *.json-stef); útflutningur skrifar í möppu virka spjaldsins.',
  unsavedFirst: 'Vistaðu eða endurstilltu breytingarnar þínar fyrst.',
  builtInReadOnly: 'Ekki er hægt að breyta innbyggðum stefjum – notaðu „Vista sem nýtt“.',
  saved: (name: string) => `„${name}“ var vistað.`,
  deleted: (name: string) => `„${name}“ var eytt.`,
  noFile: 'Settu bendilinn á stefskrá (*.json) til að flytja hana inn.',
  noFolder: 'Virka spjaldið sýnir enga möppu til að flytja út í.',
  imported: (name: string, unknown: number, dropped: number) =>
    `„${name}“ var flutt inn.` +
    (unknown
      ? ` ${unknown} ${form(unknown, { one: 'breyta er óþekkt í þessari útgáfu og var haldið', other: 'breytur eru óþekktar í þessari útgáfu og var haldið' })}.`
      : '') +
    (dropped
      ? ` ${dropped} ${form(dropped, { one: 'gildi var hafnað', other: 'gildum var hafnað' })}.`
      : ''),
  adjusted: (n: number) =>
    `${n} ${form(n, { one: 'litur var lagaður', other: 'litir voru lagaðir' })} lítillega til vegna birtuskila (WCAG AA).`,
  notSelected: (n: number) =>
    `Það er ekki valið: ${n} birtuskilavandamál – lagfærðu gildin og vistaðu (Vista velur það líka).`,
  noPicker: 'Gegnsætt – sláðu inn lit í staðinn',
  exported: (path: string) => `Flutt út í ${path}`,
  menuLabel: 'Litastef',
  menuEdit: 'Breyta litastefjum…',
  menuEditLive: 'Breyta í rauntíma…',
  menuFollow: 'Fylgja kerfinu',
  paletteEntry: (name: string) => `Litastef: ${name}`,
  // picker (design 070)
  pickerTitle: 'Litastef',
  pickerOpen: 'Litastef…',
  pickerFilter: 'Sía',
  pickerFilterPlaceholder: 'Heiti, ljóst, dökkt …',
  pickerList: 'Litastef',
  pickerHint: 'Örvalyklar prófa stef, Enter heldur því, Esc fer til baka.',
  pickerCountOf: (n: number, total: number) =>
    `${n} af ${total} ${form(total, { one: 'stefi', other: 'stefjum' })}`,
  pickerClear: 'Hreinsa síuna',
  pickerNone: 'Ekkert stef passar við síuna.',
  groupOwn: 'Eigin stef',
  groupBuiltIn: 'Innbyggð',
  groupClassic: 'Útlit úr eldri útgáfunni',
  wordLight: 'ljóst',
  wordDark: 'dökkt',
  ok: 'Í lagi',
  cancel: 'Hætta við',
};
