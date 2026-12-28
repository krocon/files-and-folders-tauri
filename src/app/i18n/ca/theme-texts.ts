import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Esquemes de colors',
  followSystem: 'Segueix el sistema',
  lightScheme: 'Sistema clar',
  darkScheme: 'Sistema fosc',
  schemes: 'Esquemes',
  builtIn: 'integrat',
  name: 'Nom',
  dark: 'Esquema fosc',
  more: 'Més (desconegut per a aquesta versió)',
  pickColor: (label: string) => `${label}: trieu un color`,
  valueOf: (label: string) => `${label}: valor`,
  invalidValue: 'No és un valor vàlid: no s’aplica.',
  contrastOk: 'Es compleixen totes les comprovacions de contrast (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 problema de contrast (WCAG AA):' : `${n} problemes de contrast (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: no es pot determinar el color`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (mín. ${min}:1)`,
  lowContrast: 'Contrast baix – vegeu la llista de dalt',
  save: 'Desa',
  saveAs: 'Desa com a nou',
  delete: 'Suprimeix',
  reset: 'Restableix',
  import: 'Importa',
  export: 'Exporta',
  exportLegacy: 'Exporta (format antic)',
  close: 'Tanca',
  importHelp:
    'Importa llegeix el fitxer sota el cursor (també els esquemes *.json antics); Exporta escriu a la carpeta del panell actiu.',
  unsavedFirst: 'Deseu o restabliu primer els vostres canvis.',
  builtInReadOnly: 'Els esquemes integrats són només de lectura: feu servir «Desa com a nou».',
  saved: (name: string) => `S’ha desat «${name}».`,
  deleted: (name: string) => `S’ha suprimit «${name}».`,
  noFile: 'Situeu el cursor en un fitxer d’esquema (*.json) per a importar-lo.',
  noFolder: 'El panell actiu no mostra cap carpeta on exportar.',
  imported: (name: string, unknown: number, dropped: number) =>
    `S’ha importat «${name}».` +
    (unknown
      ? unknown === 1
        ? ' Aquesta versió no coneix 1 variable, que es conserva.'
        : ` Aquesta versió no coneix ${unknown} variables, que es conserven.`
      : '') +
    (dropped
      ? dropped === 1
        ? ' S’ha rebutjat 1 valor.'
        : ` S’han rebutjat ${dropped} valors.`
      : ''),
  adjusted: (n: number) =>
    n === 1
      ? 'S’ha ajustat lleugerament 1 color per al contrast (WCAG AA).'
      : `S’han ajustat lleugerament ${n} colors per al contrast (WCAG AA).`,
  notSelected: (n: number) =>
    `No està seleccionat: ${n === 1 ? '1 problema de contrast' : `${n} problemes de contrast`}. Corregiu els valors i deseu-lo (en desar-lo també se selecciona).`,
  noPicker: 'Transparent – escriviu un color per a substituir-lo',
  exported: (path: string) => `S’ha exportat a ${path}`,
  menuLabel: 'Esquema de colors',
  menuEdit: 'Edita els esquemes de colors…',
  menuEditLive: 'Edita en directe…',
  menuFollow: 'Segueix el sistema',
  paletteEntry: (name: string) => `Esquema de colors: ${name}`,
  pickerTitle: 'Esquema de colors',
  pickerOpen: 'Esquema de colors…',
  pickerFilter: 'Filtre',
  pickerFilterPlaceholder: 'Nom, clar, fosc …',
  pickerList: 'Esquemes de colors',
  pickerHint: 'Les fletxes proven un esquema, Enter el conserva, Esc torna enrere.',
  pickerCountOf: (n: number, total: number) => `${n} de ${total} esquemes`,
  pickerClear: 'Esborra el filtre',
  pickerNone: 'Cap esquema no coincideix amb el filtre.',
  groupOwn: 'Esquemes propis',
  groupBuiltIn: 'Integrats',
  groupClassic: 'Dissenys de la versió antiga',
  wordLight: 'clar',
  wordDark: 'fosc',
  ok: 'D’acord',
  cancel: 'Cancel·la',
};
