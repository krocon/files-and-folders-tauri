import type { PartialTranslation } from '../../core/i18n/i18n';
import { num, type OPS_EN } from '../../features/ops/ops-texts';

/** Textos en español de las operaciones con archivos (design 015). */
export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Copiar',
  move: 'Mover',
  entries: (n) => (n === 1 ? '1 elemento' : `${n} elementos`),
  counting: 'contando…',
  counted: (files, dirs, size) =>
    `${files} ${files === 1 ? 'archivo' : 'archivos'}, ${dirs} ${dirs === 1 ? 'carpeta' : 'carpetas'}, ${size}`,
  unreadable: (n) => ` (${n} ${n === 1 ? 'ilegible' : 'ilegibles'})`,
  to: 'A la carpeta',
  suggestions: 'Sugerencias',
  newName: 'Nombre en la carpeta de destino',
  ifExists: 'Si un archivo ya existe',
  conflictDefaults: {
    ask: 'Preguntar',
    overwrite: 'Sobrescribir',
    skip: 'Omitir',
    overwriteIfNewer: 'Sobrescribir si es más reciente',
    rename: 'Conservar ambos (nuevo nombre)',
  },
  background: 'Ejecutar en segundo plano (junto con otras tareas)',
  sameNames: (names) =>
    `Hay elementos de distintas carpetas con el mismo nombre (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – coincidirán en la carpeta de destino.`,
  sameNamesOverwrite:
    'Con «Sobrescribir», un elemento posterior reemplaza a uno anterior con el mismo nombre sin preguntar.',
  cancel: 'Cancelar',
  ctrlEnter: 'Ctrl/⌘+Intro inicia · Esc cancela',
  targetIsFile: 'El destino es un archivo – elige una carpeta.',
  sameFolder:
    'La carpeta de origen y la de destino son la misma – elige otra carpeta o un nombre nuevo.',
  sameFolderMulti: 'La carpeta de origen y la de destino son la misma – elige otra carpeta.',
  emptyTarget: 'Introduce una carpeta de destino.',
  deleteTitle: 'Eliminar',
  deletePermanentTitle: 'Eliminar permanentemente',
  deleteTrashMessage: (n) =>
    n === 1 ? '¿Mover 1 elemento a la papelera?' : `¿Mover ${n} elementos a la papelera?`,
  deletePermanentMessage: (n, detail = '') =>
    `¿Eliminar permanentemente ${n === 1 ? '1 elemento' : `${num(n)} elementos`}${detail ? ` (${detail})` : ''}? Esta acción no se puede deshacer.`,
  filesAndSize: (files, size) => `${num(files)} ${files === 1 ? 'archivo' : 'archivos'}, ${size}`,
  sizeUnknown: 'desconocido – no se pudo contar',
  noCountInArchive: 'no se cuenta dentro de archivos comprimidos',
  trashHint: (n) =>
    n === 1 ? 'Puedes restaurarlo desde la papelera.' : 'Puedes restaurarlos desde la papelera.',
  moreEntries: (n) => `… y ${n} más`,
  deleteSize: 'Tamaño',
  sizeAtLeast: (size) => `al menos ${size}`,
  countedSoFar: (n) =>
    `${n} ${n === 1 ? 'elemento contado' : 'elementos contados'} hasta ahora – sigue contando, puedes eliminar de todos modos`,
  filesAndDirs: (files, dirs) =>
    `${num(files)} ${files === 1 ? 'archivo' : 'archivos'}, ${num(dirs)} ${dirs === 1 ? 'carpeta' : 'carpetas'}`,
  toTrash: 'Mover a la papelera',
  deletePermanent: 'Eliminar permanentemente',
  dangerTitle: 'Precaución',
  danger: (d) =>
    d === 'root'
      ? 'raíz de una unidad o volumen'
      : d === 'home'
        ? 'tu carpeta personal'
        : 'carpeta del sistema',
  dangerConfirm: 'Sé lo que hago – incluir estas rutas',
  mkdirTitle: 'Crear carpeta',
  mkdirLabel: 'Nombre de la carpeta',
  mkdirHelp: 'a/b/c crea carpetas anidadas.',
  mkdirConfirm: 'Crear',
  createFileTitle: 'Crear archivo',
  createFileLabel: 'Nombre del archivo',
  createFileConfirm: 'Crear',
  renameTitle: 'Renombrar',
  renameLabel: 'Nuevo nombre',
  renameConfirm: 'Renombrar',
  renameAnyway: 'Renombrar de todos modos',
  currentName: 'Nombre actual',
  emptyName: 'Introduce un nombre.',
  nothingSelected: 'Nada seleccionado – marca elementos o sitúa el cursor sobre uno.',
  noFolder: 'Este panel no muestra ninguna carpeta.',
  oneEntry: 'Renombrar requiere exactamente un elemento.',
  finishedWithErrors: (title, n) =>
    `${title}: ${n === 1 ? '1 error' : `${n} errores`} – detalles en Tareas.`,
  failed: (title, message) => `Error en ${title}: ${message}`,
  otherPanel: 'Otro panel',
  thisPanel: 'Este panel',
  tabGroup: 'Pestaña',
  favouriteGroup: 'Favorito',
  recentGroup: 'Reciente',
  link: 'Crear enlace',
  linkConfirm: 'Crear enlace',
  linkName: 'Nombre del enlace',
  relative: 'Enlace relativo (sigue siendo válido si el origen y el enlace se mueven juntos)',
  ifLinkExists: 'Si el nombre ya existe',
  linkExists: {
    fail: 'Informar de un error (nunca reemplazar)',
    keepBoth: 'Conservar ambos (nuevo nombre)',
  },
  linkFromArchive:
    'No se pueden enlazar elementos dentro de un archivo comprimido – extráelos primero.',
};
