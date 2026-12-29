import type { PartialTranslation } from '../../core/i18n/i18n';
import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';

const CANCEL_ES: Readonly<Record<CancelKind, string>> = {
  copy: 'la copia',
  move: 'el movimiento',
  delete: 'la eliminación',
  extract: 'la extracción',
  pack: 'la compresión',
};

const es = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const entries = (n: number) => es(n, 'elemento', 'elementos');

/** Textos en español de la interfaz de tareas (design 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tareas',
  jobsTitle: 'Tareas',
  noJobs: 'No hay tareas.',
  pause: 'Pausar',
  resume: 'Reanudar',
  cancel: 'Cancelar',
  answer: 'Responder…',
  clearFinished: 'Quitar finalizadas',
  details: 'Detalles',
  colStatus: 'Estado',
  colProgress: 'Progreso',
  colBar: 'Hecho',
  colAction: 'Tarea',
  colButtons: 'Acciones',
  detailsOf: (title) => `Detalles: ${title}`,
  selectHint: 'Haz clic en una tarea para ver sus detalles.',
  close: 'Cerrar',
  errors: (n) => es(n, 'error', 'errores'),
  moreErrors: (n) => `… y ${n} más`,
  copyError: 'Haz clic para copiar el error',
  errorCopied: 'Error copiado al portapapeles',
  conflictTitle: 'El archivo ya existe',
  conflictIntro: 'La carpeta de destino ya contiene un archivo con este nombre.',
  readOnlyTitle: 'Protegido contra escritura',
  readOnlyIntro: 'Este elemento está protegido contra escritura. ¿Eliminarlo de todos modos?',
  entry: 'Elemento',
  source: 'Nuevo',
  target: 'Existente',
  overwrite: 'Sobrescribir',
  skip: 'Omitir',
  rename: 'Renombrar',
  newer: 'Sobrescribir si es más reciente',
  cancelJob: 'Cancelar la copia',
  applyToAll: 'Aplicar a todos los conflictos siguientes',
  newName: 'Nuevo nombre',
  later: 'Más tarde',
  diskFullHint: 'Libera algo de espacio y luego elige Reanudar – o cancela.',
  copyTitle: 'Copiar',
  copyMessage: (n) => `Copiar ${entries(n)} a`,
  copyConfirm: 'Copiar',
  nothingToCopy: 'Nada que copiar – marca elementos o coloca el cursor sobre uno.',
  noTarget: 'El otro panel no muestra ninguna carpeta.',
  quitTitle: 'Hay tareas en curso',
  quitMessage: (n) =>
    n === 1
      ? '1 tarea sigue en curso. ¿Cancelarla y salir?'
      : `${n} tareas siguen en curso. ¿Cancelarlas y salir?`,
  quitConfirm: 'Cancelar tareas y salir',
  startNow: 'Iniciar ahora',
  startNowTitle: '¿Iniciar ahora?',
  startNowMessage: (n) =>
    n === 1
      ? 'Esta tarea trabaja sobre los mismos archivos o carpetas que otra tarea sin terminar:'
      : `Esta tarea trabaja sobre los mismos archivos o carpetas que otras ${n} tareas sin terminar:`,
  startNowDetail:
    'Ejecutar ambas al mismo tiempo puede interferir entre sí – por ejemplo, un archivo podría moverse mientras se copia.',
  startNowConfirm: 'Iniciar de todos modos',
  undo: 'Deshacer',
  undoLabel: (title) => `Deshacer: ${title}`,
  retry: 'Reintentar',
  retryLabel: (title) => `Reintentar: ${title}`,
  retryFailed: 'Reintentar fallidos',
  retryFailedLabel: (title) => `Reintentar elementos fallidos: ${title}`,
  retryRefused: (reason) => `No se pudo reintentar la tarea: ${reason}`,
  of: (done, total) => `${done} de ${total}`,
  conflictHint: 'Alt+letra elige · Esc:',
  conflictKeys: {
    overwrite: ['', 'S', 'obrescribir'],
    skip: ['', 'O', 'mitir'],
    rename: ['', 'R', 'enombrar…'],
    newer: ['Sobrescribir si es ', 'm', 'ás reciente'],
    deleteAnyway: ['', 'E', 'liminar de todos modos'],
    cancel: (kind) => ['', 'C', `ancelar ${CANCEL_ES[kind]}`],
  },
  summary: (done, skipped, failed) =>
    `${done} completados · ${skipped} omitidos · ${failed} fallidos`,
  left: (time) => `faltan ${time}`,
  urlOf: (n, total) => `URL ${n} de ${total}`,
  processing: 'procesando (ffmpeg)',
  doneCount: (done) => `${done} completados`,
  skippedFailed: (skipped, failed) => `${skipped} omitidos · ${failed} fallidos`,
  states: {
    queued: 'En espera',
    planning: 'Preparando',
    running: 'En curso',
    paused: 'En pausa',
    waitingForDecision: 'Esperando tu respuesta',
    done: 'Completada',
    doneWithErrors: 'Completada con errores',
    failed: 'Fallida',
    cancelled: 'Cancelada',
  },
  titles: {
    entries,
    folders: (n) => es(n, 'carpeta', 'carpetas'),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Copiar' : 'Mover'} ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    delete: (what, trash) =>
      trash ? `Mover ${what} a la papelera` : `Eliminar ${what} permanentemente`,
    rename: (what, undo) => (undo ? `Deshacer cambio de nombre de ${what}` : `Renombrar ${what}`),
    group: (transfer, what, root) =>
      `Agrupar archivos: ${transfer === 'copy' ? 'Copiar' : 'Mover'} ${what} → ${root}`,
    clean: (where, n, trash) =>
      `Limpiar ${where}: ${entries(n)} ${trash ? 'a la papelera' : 'permanentemente'}`,
    search: (name, where) => `Buscar «${name}» en ${where}`,
    extract: (what, target) => `Extraer ${what} → ${target}`,
    entriesOf: (n, archive) => `${entries(n)} de ${archive}`,
    pack: (what, target, name) => `Comprimir ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Enlazar ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    duplicates: (where) => `Buscar duplicados en ${where}`,
    dedupe: (n, action, target) =>
      `${action === 'move' ? 'Mover' : 'Eliminar'} ${es(n, 'duplicado', 'duplicados')} ${
        action === 'trash'
          ? 'a la papelera'
          : action === 'permanent'
            ? 'permanentemente'
            : `→ ${target}`
      }`,
    checksum: (what, algo) => `Sumas de verificación ${algo} de ${what}`,
    verifyChecksums: (file) => `Verificar sumas de ${file}`,
    compare: (left, right) => `Comparar ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Sincronizar ${left} ↔ ${right} (${es(n, 'operación', 'operaciones')})`,
    count: (what) => `Contar ${what}`,
    dirSize: (path) => `Tamaño de la carpeta ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? 'Uso del disco: analizar de nuevo' : `Uso del disco: ${what}`,
    volumeOf: (path) => `unidad de ${path}`,
    simulate: (n) => `Tarea de prueba (${es(n, 'paso', 'pasos')})`,
    shell: (command, cwd) => `Shell: ${command} (en ${cwd})`,
    viewEntry: (path) => `Abrir desde el archivo comprimido: ${path}`,
    archiveAdd: (what, target, move) => `${move ? 'Mover' : 'Copiar'} ${what} a ${target}`,
    archiveDelete: (what) => `Quitar ${what} del archivo comprimido`,
    archiveMkdir: (name, parent) => `Crear carpeta ${name} en ${parent}`,
    attributes: (what, recursive) =>
      `Cambiar atributos de ${what}${recursive ? ' y su contenido' : ''}`,
    download: (n, target) => `Descargar ${n} URL → ${target}`,
    fetchImage: (target) => `Guardar la imagen del navegador → ${target}`,
    metadata: (what) => `Leer metadatos: ${what}`,
    molePreview: 'Mole: vista previa',
    moleClean: 'Mole: limpieza',
    moleInstall: 'Instalar Mole (Homebrew)',
    metadataInstall: 'Instalar ExifTool (Homebrew)',
  },
};
