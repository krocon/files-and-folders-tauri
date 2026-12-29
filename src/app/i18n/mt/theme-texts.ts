import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { contrastProblems, counted } from './words';

const colours = counted('kulur', 'kuluri');
const schemesOf = counted('skema', 'skemi');
const variables = counted('varjabbli', 'varjabbli');
const values = counted('valur', 'valuri');

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Skemi tal-kuluri',
  followSystem: 'Segwi s-sistema',
  lightScheme: 'Sistema ċara',
  darkScheme: 'Sistema skura',
  schemes: 'Skemi',
  builtIn: 'integrata',
  name: 'Isem',
  dark: 'Skema skura',
  more: 'Aktar (mhux magħrufa f’din il-verżjoni)',
  pickColor: (label: string) => `${label}: agħżel kulur`,
  valueOf: (label: string) => `${label}: valur`,
  invalidValue: 'Mhux valur validu – ma jiġix applikat.',
  contrastOk: 'Il-kontrolli kollha tal-kuntrast jgħaddu (WCAG AA).',
  contrastProblems: (n: number) => `${contrastProblems(n)} (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: il-kulur ma jistax jiġi stabbilit`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (min. ${min}:1)`,
  lowContrast: 'Kuntrast baxx – ara l-lista fuq nett',
  save: 'Issejvja',
  saveAs: 'Issejvja bħala ġdida',
  delete: 'Ħassar',
  reset: 'Irrisettja',
  import: 'Importa',
  export: 'Esporta',
  exportLegacy: 'Esporta (format qadim)',
  close: 'Agħlaq',
  importHelp:
    'L-importazzjoni taqra l-fajl taħt il-kursur (anke skemi *.json qodma); l-esportazzjoni tikteb fil-folder tal-pannell attiv.',
  unsavedFirst: 'L-ewwel issejvja jew irrisettja l-bidliet tiegħek.',
  builtInReadOnly: 'L-iskemi integrati huma għall-qari biss – uża “Issejvja bħala ġdida”.',
  saved: (name: string) => `“${name}” ġiet issejvjata.`,
  deleted: (name: string) => `“${name}” tħassret.`,
  noFile: 'Biex timporta, poġġi l-kursur fuq fajl ta’ skema (*.json).',
  noFolder: 'Il-pannell attiv ma juri l-ebda folder fejn tesporta.',
  imported: (name: string, unknown: number, dropped: number) =>
    `“${name}” ġiet importata.` +
    (unknown
      ? unknown === 1
        ? ' 1 varjabbli mhix magħrufa f’din il-verżjoni u nżammet.'
        : ` ${variables(unknown)} mhumiex magħrufa f’din il-verżjoni u nżammu.`
      : '') +
    (dropped
      ? dropped === 1
        ? ' 1 valur ġie rrifjutat.'
        : ` ${values(dropped)} ġew irrifjutati.`
      : ''),
  adjusted: (n: number) =>
    n === 1
      ? '1 kulur ġie aġġustat ftit għall-kuntrast (WCAG AA).'
      : `${colours(n)} ġew aġġustati ftit għall-kuntrast (WCAG AA).`,
  notSelected: (n: number) =>
    `Mhijiex magħżula: ${contrastProblems(n)} – irranġa l-valuri u ssejvja (Issejvja tagħżilha wkoll).`,
  noPicker: 'Trasparenti – ittajpja kulur biex tissostitwih',
  exported: (path: string) => `Esportata fi ${path}`,
  menuLabel: 'Skema tal-kuluri',
  menuEdit: 'Editja l-iskemi tal-kuluri…',
  menuEditLive: 'Editja dal-ħin…',
  menuFollow: 'Segwi s-sistema',
  paletteEntry: (name: string) => `Skema tal-kuluri: ${name}`,
  // picker (design 070)
  pickerTitle: 'Skema tal-kuluri',
  pickerOpen: 'Skema tal-kuluri…',
  pickerFilter: 'Filtru',
  pickerFilterPlaceholder: 'Isem, ċara, skura …',
  pickerList: 'Skemi tal-kuluri',
  pickerHint: 'It-tasti tal-vleġeġ jippruvaw skema, Enter iżommha, Esc jerġa’ lura.',
  pickerCountOf: (n: number, total: number) => `${n} minn ${schemesOf(total)}`,
  pickerClear: 'Neħħi l-filtru',
  pickerNone: 'L-ebda skema ma taqbel mal-filtru.',
  groupOwn: 'Skemi tiegħek',
  groupBuiltIn: 'Integrati',
  groupClassic: 'Disinni tal-verżjoni l-qadima',
  wordLight: 'ċara',
  wordDark: 'skura',
  ok: 'OK',
  cancel: 'Ikkanċella',
};
