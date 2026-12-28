import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Esquemas de cores',
  followSystem: 'Seguir o do sistema',
  lightScheme: 'Sistema claro',
  darkScheme: 'Sistema escuro',
  schemes: 'Esquemas',
  builtIn: 'integrado',
  name: 'Nome',
  dark: 'Esquema escuro',
  more: 'Máis (descoñecidos para esta versión)',
  pickColor: (label: string) => `${label}: escoller unha cor`,
  valueOf: (label: string) => `${label}: valor`,
  invalidValue: 'Non é un valor válido: non se aplica.',
  contrastOk: 'Supéranse todas as comprobacións de contraste (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 problema de contraste (WCAG AA):' : `${n} problemas de contraste (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: non se pode determinar a cor`
      : `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (mín. ${min}:1)`,
  lowContrast: 'Contraste baixo: vexa a lista de arriba',
  save: 'Gardar',
  saveAs: 'Gardar como novo',
  delete: 'Eliminar',
  reset: 'Restablecer',
  import: 'Importar',
  export: 'Exportar',
  exportLegacy: 'Exportar (formato antigo)',
  close: 'Pechar',
  importHelp:
    'Importar le o ficheiro no cursor (tamén esquemas antigos *.json); exportar escribe no cartafol do panel activo.',
  unsavedFirst: 'Garde ou restableza primeiro os seus cambios.',
  builtInReadOnly: 'Os esquemas integrados son de só lectura: use «Gardar como novo».',
  saved: (name: string) => `Gardouse «${name}».`,
  deleted: (name: string) => `Eliminouse «${name}».`,
  noFile: 'Poña o cursor nun ficheiro de esquema (*.json) para importalo.',
  noFolder: 'O panel activo non mostra ningún cartafol onde exportar.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Importouse «${name}».` +
    (unknown
      ? unknown === 1
        ? ' 1 variable é descoñecida para esta versión e conservouse.'
        : ` ${unknown} variables son descoñecidas para esta versión e conserváronse.`
      : '') +
    (dropped ? (dropped === 1 ? ' Rexeitouse 1 valor.' : ` Rexeitáronse ${dropped} valores.`) : ''),
  adjusted: (n: number) =>
    `${n === 1 ? 'Axustouse lixeiramente 1 cor' : `Axustáronse lixeiramente ${n} cores`} polo contraste (WCAG AA).`,
  notSelected: (n: number) =>
    `Non se seleccionou: ${n === 1 ? '1 problema de contraste' : `${n} problemas de contraste`}. Corrixa os valores e garde (ao gardar tamén se selecciona).`,
  noPicker: 'Transparente: escriba unha cor para substituílo',
  exported: (path: string) => `Exportouse a ${path}`,
  menuLabel: 'Esquema de cores',
  menuEdit: 'Editar os esquemas de cores…',
  menuEditLive: 'Editar en directo…',
  menuFollow: 'Seguir o do sistema',
  paletteEntry: (name: string) => `Esquema de cores: ${name}`,
  pickerTitle: 'Esquema de cores',
  pickerOpen: 'Esquema de cores…',
  pickerFilter: 'Filtro',
  pickerFilterPlaceholder: 'Nome, claro, escuro …',
  pickerList: 'Esquemas de cores',
  pickerHint: 'As frechas proban un esquema, Enter consérvao, Esc volve atrás.',
  pickerCountOf: (n: number, total: number) => `${n} de ${total} esquemas`,
  pickerClear: 'Limpar o filtro',
  pickerNone: 'Ningún esquema coincide co filtro.',
  groupOwn: 'Esquemas propios',
  groupBuiltIn: 'Integrados',
  groupClassic: 'Deseños da versión antiga',
  wordLight: 'claro',
  wordDark: 'escuro',
  ok: 'Aceptar',
  cancel: 'Cancelar',
};
