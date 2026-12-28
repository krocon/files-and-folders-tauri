import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** After "Cancelar": what is cancelled. */
const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'a copia',
  move: 'o movemento',
  delete: 'a eliminación',
  extract: 'a extracción',
  pack: 'a compresión',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tarefas',
  jobsTitle: 'Tarefas',
  noJobs: 'Non hai tarefas.',
  pause: 'Pausar',
  resume: 'Continuar',
  cancel: 'Cancelar',
  answer: 'Responder…',
  clearFinished: 'Retirar as rematadas',
  details: 'Detalles',
  colStatus: 'Estado',
  colProgress: 'Progreso',
  colBar: 'Feito',
  colAction: 'Tarefa',
  colButtons: 'Accións',
  detailsOf: (title: string) => `Detalles: ${title}`,
  selectHint: 'Prema nunha tarefa para ver os seus detalles.',
  close: 'Pechar',
  errors: (n: number) => (n === 1 ? '1 erro' : `${n} erros`),
  moreErrors: (n: number) => `… e ${n} máis`,
  copyError: 'Prema para copiar o erro',
  errorCopied: 'O erro copiouse no portapapeis',
  conflictTitle: 'O ficheiro xa existe',
  conflictIntro: 'O cartafol de destino xa contén un ficheiro con este nome.',
  readOnlyTitle: 'Protexido contra escritura',
  readOnlyIntro: 'Esta entrada está protexida contra escritura. Eliminala igualmente?',
  entry: 'Entrada',
  source: 'Novo',
  target: 'Existente',
  overwrite: 'Sobrescribir',
  skip: 'Omitir',
  rename: 'Renomear',
  newer: 'Sobrescribir se é máis recente',
  cancelJob: 'Cancelar a copia',
  applyToAll: 'Aplicar a todos os conflitos seguintes',
  newName: 'Nome novo',
  later: 'Máis tarde',
  diskFullHint: 'Libere espazo e escolla despois Continuar, ou cancele.',
  copyTitle: 'Copiar',
  copyMessage: (n: number) => (n === 1 ? 'Copiar 1 entrada en' : `Copiar ${n} entradas en`),
  copyConfirm: 'Copiar',
  nothingToCopy: 'Non hai nada que copiar: marque entradas ou poña o cursor nunha.',
  noTarget: 'O outro panel non mostra ningún cartafol.',
  quitTitle: 'Hai tarefas en curso',
  quitMessage: (n: number) =>
    n === 1
      ? 'Aínda hai 1 tarefa en curso. Cancelala e saír?'
      : `Aínda hai ${n} tarefas en curso. Cancelalas e saír?`,
  quitConfirm: 'Cancelar as tarefas e saír',
  startNow: 'Iniciar agora',
  startNowTitle: 'Iniciar agora?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Esta tarefa traballa cos mesmos ficheiros ou cartafoles ca outra tarefa sen rematar:'
      : `Esta tarefa traballa cos mesmos ficheiros ou cartafoles ca outras ${n} tarefas sen rematar:`,
  startNowDetail:
    'Se se executan ao mesmo tempo poden estorbarse: por exemplo, pode moverse un ficheiro mentres se está a copiar.',
  startNowConfirm: 'Iniciar igualmente',
  undo: 'Desfacer',
  undoLabel: (title: string) => `Desfacer: ${title}`,
  retry: 'Repetir',
  retryLabel: (title: string) => `Repetir: ${title}`,
  retryFailed: 'Repetir as que fallaron',
  retryFailedLabel: (title: string) => `Repetir as entradas que fallaron: ${title}`,
  retryRefused: (reason: string) => `Non se puido repetir a tarefa: ${reason}`,
  of: (done: string, total: string) => `${done} de ${total}`,
  conflictHint: 'Alt+letra escolle · Esc:',
  conflictKeys: {
    overwrite: ['', 'S', 'obrescribir'],
    skip: ['', 'O', 'mitir'],
    rename: ['', 'R', 'enomear…'],
    newer: ['Sobrescribir se é ', 'm', 'áis recente'],
    deleteAnyway: ['', 'E', 'liminar igualmente'],
    cancel: (kind: CancelKind) => ['', 'C', `ancelar ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `Feitas: ${done} · omitidas: ${skipped} · con erro: ${failed}`,
  left: (time: string) => `faltan ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} de ${total}`,
  processing: 'procesando (ffmpeg)',
  doneCount: (done: number) => `Feitas: ${done}`,
  skippedFailed: (skipped: number, failed: number) => `omitidas: ${skipped} · con erro: ${failed}`,
  states: {
    queued: 'En espera',
    planning: 'Preparando',
    running: 'En curso',
    paused: 'En pausa',
    waitingForDecision: 'Agardando a súa resposta',
    done: 'Rematada',
    doneWithErrors: 'Rematada con erros',
    failed: 'Fallou',
    cancelled: 'Cancelada',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => (n === 1 ? '1 entrada' : `${n} entradas`),
    folders: (n: number) => (n === 1 ? '1 cartafol' : `${n} cartafoles`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copiar' : 'Mover'} ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Mover ${what} á papeleira` : `Eliminar definitivamente ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Desfacer o renomeamento de ${what}` : `Renomear ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Agrupar ficheiros: ${transfer === 'copy' ? 'copiar' : 'mover'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Limpar ${where}: ${n === 1 ? '1 entrada' : `${n} entradas`} ${trash ? 'á papeleira' : 'definitivamente'}`,
    search: (name: string, where: string) => `Buscar «${name}» en ${where}`,
    extract: (what: string, target: string) => `Extraer ${what} → ${target}`,
    entriesOf: (n: number, archive: string) =>
      `${n === 1 ? '1 entrada' : `${n} entradas`} de ${archive}`,
    pack: (what: string, target: string, name: string) => `Comprimir ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Crear ligazón a ${what} → ${target}${renameTo ? ` como ${renameTo}` : ''}`,
    duplicates: (where: string) => `Buscar duplicados en ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Mover ${n === 1 ? '1 duplicado' : `${n} duplicados`} á papeleira`
        : action === 'permanent'
          ? `Eliminar definitivamente ${n === 1 ? '1 duplicado' : `${n} duplicados`}`
          : `Mover ${n === 1 ? '1 duplicado' : `${n} duplicados`} → ${target}`,
    checksum: (what: string, algo: string) => `Sumas de verificación ${algo} de ${what}`,
    verifyChecksums: (file: string) => `Comprobar as sumas de verificación de ${file}`,
    compare: (left: string, right: string) => `Comparar ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sincronizar ${left} ↔ ${right} (${n === 1 ? '1 operación' : `${n} operacións`})`,
    count: (what: string) => `Contar ${what}`,
    dirSize: (path: string) => `Tamaño do cartafol ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Uso do disco: analizar de novo` : `Uso do disco de ${what}`,
    volumeOf: (path: string) => `a unidade de ${path}`,
    simulate: (n: number) =>
      n === 1 ? 'Tarefa de proba (1 paso)' : `Tarefa de proba (${n} pasos)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (en ${cwd})`,
    viewEntry: (path: string) => `Abrir desde o arquivo: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Mover' : 'Copiar'} ${what} a ${target}`,
    archiveDelete: (what: string) => `Eliminar ${what} do arquivo`,
    archiveMkdir: (name: string, parent: string) => `Crear o cartafol ${name} en ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Cambiar os atributos de ${what}${recursive ? ' e do seu contido' : ''}`,
    download: (n: number, target: string) =>
      `Descargar ${n === 1 ? '1 URL' : `${n} URL`} → ${target}`,
    fetchImage: (target: string) => `Gardar a imaxe do navegador → ${target}`,
    metadata: (what: string) => `Ler os metadatos de ${what}`,
    molePreview: 'Mole: vista previa',
    moleClean: 'Mole: limpar',
    moleInstall: 'Instalar Mole (Homebrew)',
    metadataInstall: 'Instalar ExifTool (Homebrew)',
  },
};
