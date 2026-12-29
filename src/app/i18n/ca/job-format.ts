import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Noun of the running operation, with article: "Cancel·la la còpia". */
const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'la còpia',
  move: 'el trasllat',
  delete: 'la supressió',
  extract: 'l’extracció',
  pack: 'la compressió',
};

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elements`);

const doneCount = (n: number) => (n === 1 ? '1 fet' : `${n} fets`);

const skippedCount = (n: number) => (n === 1 ? '1 omès' : `${n} omesos`);

const failedCount = (n: number) => (n === 1 ? '1 fallit' : `${n} fallits`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tasques',
  jobsTitle: 'Tasques',
  noJobs: 'No hi ha cap tasca.',
  pause: 'Pausa',
  resume: 'Reprèn',
  cancel: 'Cancel·la',
  answer: 'Respon…',
  clearFinished: 'Elimina les acabades',
  details: 'Detalls',
  colStatus: 'Estat',
  colProgress: 'Progrés',
  colBar: 'Fet',
  colAction: 'Tasca',
  colButtons: 'Accions',
  detailsOf: (title: string) => `Detalls: ${title}`,
  selectHint: 'Feu clic en una tasca per a veure’n els detalls.',
  close: 'Tanca',
  errors: (n: number) => (n === 1 ? '1 error' : `${n} errors`),
  moreErrors: (n: number) => `… i ${n} més`,
  copyError: 'Feu clic per a copiar l’error',
  errorCopied: 'S’ha copiat l’error al porta-retalls',
  conflictTitle: 'El fitxer ja existeix',
  conflictIntro: 'La carpeta de destinació ja conté un fitxer amb aquest nom.',
  readOnlyTitle: 'Protegit contra escriptura',
  readOnlyIntro: 'Aquest element està protegit contra escriptura. El voleu suprimir igualment?',
  entry: 'Element',
  source: 'Nou',
  target: 'Existent',
  overwrite: 'Sobreescriu',
  skip: 'Omet',
  rename: 'Canvia el nom',
  newer: 'Sobreescriu si és més recent',
  cancelJob: 'Cancel·la la còpia',
  applyToAll: 'Aplica-ho a tots els conflictes següents',
  newName: 'Nom nou',
  later: 'Més tard',
  diskFullHint: 'Allibereu espai i després trieu Reprèn, o bé cancel·leu.',
  copyTitle: 'Copia',
  copyMessage: (n: number) => `Copia ${entries(n)} a`,
  copyConfirm: 'Copia',
  nothingToCopy: 'No hi ha res per copiar: marqueu elements o situeu el cursor en un.',
  noTarget: 'L’altre panell no mostra cap carpeta.',
  quitTitle: 'Hi ha tasques en curs',
  quitMessage: (n: number) =>
    n === 1
      ? 'Encara hi ha 1 tasca en curs. La voleu cancel·lar i sortir?'
      : `Encara hi ha ${n} tasques en curs. Les voleu cancel·lar i sortir?`,
  quitConfirm: 'Cancel·la les tasques i surt',
  startNow: 'Inicia ara',
  startNowTitle: 'Voleu iniciar-la ara?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Aquesta tasca treballa amb els mateixos fitxers o carpetes que una altra tasca sense acabar:'
      : `Aquesta tasca treballa amb els mateixos fitxers o carpetes que ${n} altres tasques sense acabar:`,
  startNowDetail:
    'Si s’executen alhora, es poden destorbar mútuament: per exemple, es pot moure un fitxer mentre s’està copiant.',
  startNowConfirm: 'Inicia igualment',
  undo: 'Desfés',
  undoLabel: (title: string) => `Desfés: ${title}`,
  retry: 'Torna-ho a provar',
  retryLabel: (title: string) => `Torna-ho a provar: ${title}`,
  retryFailed: 'Repeteix els fallits',
  retryFailedLabel: (title: string) => `Repeteix els elements fallits: ${title}`,
  retryRefused: (reason: string) => `No s’ha pogut repetir la tasca: ${reason}`,
  of: (done: string, total: string) => `${done} de ${total}`,
  conflictHint: 'Alt+lletra tria · Esc:',
  conflictKeys: {
    overwrite: ['', 'S', 'obreescriu'],
    skip: ['', 'O', 'met'],
    rename: ['Canvia el ', 'n', 'om…'],
    newer: ['Sobreescriu si és ', 'm', 'és recent'],
    deleteAnyway: ['Su', 'p', 'rimeix igualment'],
    cancel: (kind: CancelKind) => ['', 'C', `ancel·la ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${doneCount(done)} · ${skippedCount(skipped)} · ${failedCount(failed)}`,
  left: (time: string) => `falten ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} de ${total}`,
  processing: 's’està processant (ffmpeg)',
  doneCount: (done: number) => doneCount(done),
  skippedFailed: (skipped: number, failed: number) =>
    `${skippedCount(skipped)} · ${failedCount(failed)}`,
  states: {
    queued: 'En espera',
    planning: 'En preparació',
    running: 'En curs',
    paused: 'En pausa',
    waitingForDecision: 'Espera la vostra resposta',
    done: 'Acabada',
    doneWithErrors: 'Acabada amb errors',
    failed: 'Ha fallat',
    cancelled: 'Cancel·lada',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => (n === 1 ? '1 carpeta' : `${n} carpetes`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copia' : 'Mou'} ${what} → ${target}${renameTo ? ` com a ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Mou ${what} a la paperera` : `Suprimeix ${what} permanentment`,
    rename: (what: string, undo: boolean) =>
      undo ? `Desfés el canvi de nom de ${what}` : `Canvia el nom de ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Agrupa els fitxers: ${transfer === 'copy' ? 'copia' : 'mou'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Neteja ${where}: ${trash ? `mou ${entries(n)} a la paperera` : `suprimeix ${entries(n)} permanentment`}`,
    search: (name: string, where: string) => `Cerca «${name}» a ${where}`,
    extract: (what: string, target: string) => `Extreu ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} de ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Comprimeix ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Enllaça ${what} → ${target}${renameTo ? ` com a ${renameTo}` : ''}`,
    duplicates: (where: string) => `Cerca duplicats a ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = n === 1 ? '1 duplicat' : `${n} duplicats`;
      return action === 'trash'
        ? `Mou ${what} a la paperera`
        : action === 'permanent'
          ? `Suprimeix ${what} permanentment`
          : `Mou ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Sumes de verificació ${algo} de ${what}`,
    verifyChecksums: (file: string) => `Comprova les sumes de verificació de ${file}`,
    compare: (left: string, right: string) => `Compara ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sincronitza ${left} ↔ ${right} (${n === 1 ? '1 operació' : `${n} operacions`})`,
    count: (what: string) => `Compta ${what}`,
    dirSize: (path: string) => `Mida de la carpeta ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Ús del disc: torna a analitzar` : `Ús del disc de ${what}`,
    volumeOf: (path: string) => `la unitat de ${path}`,
    simulate: (n: number) => `Tasca de prova (${n === 1 ? '1 pas' : `${n} passos`})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (a ${cwd})`,
    viewEntry: (path: string) => `Obre des de l’arxiu: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Mou' : 'Copia'} ${what} dins de ${target}`,
    archiveDelete: (what: string) => `Elimina ${what} de l’arxiu`,
    archiveMkdir: (name: string, parent: string) => `Crea la carpeta ${name} a ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Canvia els atributs de ${what}${recursive ? ' i del seu contingut' : ''}`,
    download: (n: number, target: string) => `Baixa ${n === 1 ? '1 URL' : `${n} URL`} → ${target}`,
    fetchImage: (target: string) => `Desa la imatge del navegador → ${target}`,
    metadata: (what: string) => `Llegeix les metadades de ${what}`,
    molePreview: 'Mole: previsualització',
    moleClean: 'Mole: neteja',
    moleInstall: 'Instal·la Mole (Homebrew)',
    metadataInstall: 'Instal·la ExifTool (Homebrew)',
  },
};
