import type { Translation } from '../../core/i18n/i18n';
import type { GF_EN } from './groupfiles-texts';

const entries = (n: number) => (n === 1 ? '1 elemento' : `${n} elementos`);
const groupsOf = (n: number) => (n === 1 ? '1 grupo' : `${n} grupos`);

/** Textos en español del diálogo «Agrupar archivos» (design 015). */
export const GF_ES: Translation<typeof GF_EN> = {
  title: (n, groups) => `Agrupar archivos – ${entries(n)} → ${groupsOf(groups)}`,
  mode: 'Modo',
  modes: {
    runningNumber: 'Número correlativo',
    newFolder: 'Nueva carpeta (manual)',
    minusSeparator: 'Guion como separador',
    firstWord: 'Primera palabra',
    firstLetter: 'Primera letra',
    firstLetterLower: 'Primera letra en minúscula',
    firstLetterUpper: 'Primera letra en mayúscula',
    twoLetters: 'Dos letras',
    twoLettersLower: 'Dos letras en minúscula',
    twoLettersUpper: 'Dos letras en mayúscula',
  },
  newFolder: 'Nueva carpeta',
  minSize: 'Tamaño mín. de grupo',
  minSizeNone: 'ninguno',
  ignoreBrackets: 'Ignorar [ ] y ( )',
  useSourceDir: 'Carpeta de origen como raíz',
  root: 'Raíz',
  noOtherPanel: '(el otro lado no muestra ninguna carpeta)',
  preview: 'Vista previa',
  colNr: 'N.º',
  colName: 'Origen',
  colGroup: 'Grupo',
  colInfo: 'Info',
  infoOk: 'OK',
  infoNone: 'sin grupo',
  infoSmall: (min) => `grupo menor que ${min}`,
  summary: (groups, ok, rest) => `${groupsOf(groups)} · ${ok} para agrupar · ${rest} sin grupo`,
  cancel: 'Cancelar',
  copy: 'Copiar',
  move: 'Mover',
  noFolder: 'Este lado no muestra ninguna carpeta',
  nothingSelected: 'Nada que agrupar en esta carpeta',
  failed: (msg) => `Error al agrupar: ${msg}`,
  withErrors: (n) =>
    `Agrupación finalizada – ${n === 1 ? 'falló 1 elemento' : `fallaron ${n} elementos`}`,
  done: (n) => `${n === 1 ? '1 elemento agrupado' : `${n} elementos agrupados`}`,
  nameInvalid: 'nombre de carpeta no válido',
  nameChars: 'contiene / \\ : * ? " < > | o caracteres de control',
  nameEnd: 'termina en punto o espacio',
  nameLong: 'demasiado largo',
};
