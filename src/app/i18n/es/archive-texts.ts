import type { ArchiveFormat } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ARCHIVE_EN } from '../../features/archive/archive-texts';

/** Textos en español para comprimir/descomprimir (design 016, 015). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Comprimir',
  unpackTitle: 'Descomprimir',
  extractTitle: 'Extraer del archivo',
  entries: (n) => (n === 1 ? '1 elemento' : `${n} elementos`),
  archives: (n) => (n === 1 ? '1 archivo' : `${n} archivos`),
  name: 'Nombre del archivo',
  format: 'Formato',
  formats: { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' },
  level: 'Compresión',
  levelHint: (n) =>
    n === 0
      ? '0 (solo almacenar)'
      : n === 1
        ? '1 (más rápido)'
        : n === 9
          ? '9 (más pequeño)'
          : `${n}`,
  to: 'En la carpeta',
  suggestions: 'Sugerencias',
  intoSubfolder: (name) => `En una subcarpeta «${name}»`,
  intoSubfolderMany: 'Cada archivo en una subcarpeta con su nombre',
  ifExists: 'Si un archivo ya existe',
  linksHint: 'Los enlaces no se comprimen (se informan).',
  unpackHint:
    'Los enlaces y los elementos con nombres inseguros (.., rutas absolutas) nunca se extraen.',
  pack: 'Comprimir',
  unpack: 'Descomprimir',
  cancel: 'Cancelar',
  emptyName: 'Introduce un nombre.',
  emptyTarget: 'Introduce una carpeta de destino.',
  targetIsFile: 'El destino es un archivo – elige una carpeta.',
  noArchive:
    'No hay ningún archivo comprimido seleccionado – coloca el cursor sobre un archivo .zip, .7z, .rar, .tar o .tar.gz.',
  readOnly: 'No es posible dentro de un archivo comprimido – extrae primero los elementos (F5).',
  intoArchive:
    'No se puede copiar en un archivo 7z o RAR – solo se pueden modificar ZIP, TAR y TAR.GZ.',
  readOnlyFormat:
    'Los archivos 7z y RAR son de solo lectura – solo se pueden modificar ZIP, TAR y TAR.GZ.',
  noRenameInto: 'No es posible asignar un nombre nuevo al copiar dentro de un archivo comprimido.',
  linkIntoArchive: 'No se pueden crear enlaces dentro de un archivo comprimido.',
  deleteNoTrash:
    'Los elementos dentro de un archivo comprimido se eliminan permanentemente – no tiene papelera.',
  unsafeHidden: (n) =>
    n === 1 ? '1 elemento inseguro oculto' : `${n} elementos inseguros ocultos`,
  archiveBadge: (format: ArchiveFormat) => {
    const name = { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' }[format];
    return format === 'sevenZ' || format === 'rar' ? `${name} · solo lectura` : name;
  },
  encryptedBadge: 'cifrado',
  password: 'Contraseña',
  passwordOptional: 'Contraseña (si está cifrado)',
  packPassword: 'Contraseña (opcional)',
  passwordRepeat: 'Repetir contraseña',
  passwordTitle: 'Archivo cifrado',
  passwordIntro: (path) => `«${path}» está cifrado. Introduce su contraseña:`,
  passwordWrongBefore: 'La contraseña no coincide – inténtalo de nuevo.',
  passwordKept: 'Se conserva en memoria hasta cerrar la app – nunca se guarda.',
  open: 'Abrir',
  emptyPassword: 'Introduce la contraseña.',
  passwordsDiffer: 'Las dos contraseñas no coinciden.',
  passwordTooLongRar: (n) => `Las contraseñas RAR tienen como máximo ${n} caracteres.`,
  passwordNeeded: (path) =>
    `«${path}» está cifrado – inténtalo de nuevo para introducir su contraseña.`,
  zipAesHint:
    'ZIP con contraseña usa AES-256: el Explorador de Windows y la Utilidad de Compresión de macOS no pueden abrirlo (7-Zip, WinZip y Keka sí).',
  sevenZHint: '7z con contraseña también cifra los nombres de los archivos.',
};
