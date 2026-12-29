import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CS_EN } from '../../features/checksum/checksum-texts';

const files = (n: number) => (n === 1 ? '1 archivo' : `${n} archivos`);

/** Textos en español de las sumas de comprobación (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n) => `Crear sumas de comprobación – ${n === 1 ? '1 elemento' : `${n} elementos`}`,
  algo: 'Algoritmo',
  output: 'Escribir',
  outputList: 'Un archivo de sumas de comprobación para todos',
  outputPerFile: 'Un archivo de suma de comprobación junto a cada archivo',
  name: 'Nombre del archivo',
  inFolder: 'En',
  exists: 'El archivo ya existe – reemplazarlo',
  perFileHelp: 'Los archivos de sumas de comprobación existentes se conservan.',
  foldersHelp: 'Las carpetas se incluyen con todos sus archivos; los enlaces se omiten.',
  cancel: 'Cancelar',
  create: 'Crear',
  close: 'Cerrar',
  noFolder: 'Este panel no muestra ninguna carpeta',
  nothingSelected: 'Nada seleccionado',
  noFile: 'El cursor no está sobre un archivo',
  noChecksumFile:
    'El cursor no está sobre un archivo de sumas de comprobación (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n, file) => `Sumas de comprobación de ${files(n)} escritas en ${file}`,
  writtenPerFile: (n, skipped) =>
    `${n === 1 ? '1 archivo de suma de comprobación escrito' : `${n} archivos de suma de comprobación escritos`}` +
    (skipped > 0 ? `, ${skipped} ${skipped === 1 ? 'conservado' : 'conservados'}` : ''),
  copied: (algo, name) => `${algo} de ${name} copiada`,
  failed: (reason) => `Error en las sumas de comprobación: ${reason}`,
  resultTitle: (name) => `Sumas de comprobación de ${name}`,
  resultOk: (n) => `${files(n)} OK`,
  resultAllOk: (n) =>
    n === 1 ? 'El archivo está correcto.' : `Los ${n} archivos están correctos.`,
  resultProblems: (n) => (n === 1 ? '1 problema' : `${n} problemas`),
  moreProblems: (n) => `… y ${n} más (sin listar)`,
  colName: 'Nombre',
  colStatus: 'Estado',
  status: {
    mismatch: 'modificado',
    missing: 'falta',
    unreadable: 'no legible',
    invalid: 'no es una línea de suma de comprobación',
    refused: 'fuera de la carpeta – no leído',
  },
  markChanged: 'Marcar archivos modificados',
  marked: (n) => (n === 1 ? '1 archivo marcado' : `${n} archivos marcados`),
  cancelled: 'Se canceló la comprobación de las sumas de comprobación',
};
