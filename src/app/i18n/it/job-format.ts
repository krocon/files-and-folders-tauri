import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'copia',
  move: 'spostamento',
  delete: 'eliminazione',
  extract: 'estrazione',
  pack: 'compressione',
};

const done = (n: number) => `${n} ${n === 1 ? 'completato' : 'completati'}`;
const skipped = (n: number) => `${n} ${n === 1 ? 'saltato' : 'saltati'}`;
const failed = (n: number) => `${n} non ${n === 1 ? 'riuscito' : 'riusciti'}`;

const entries = (n: number) => (n === 1 ? '1 elemento' : `${n} elementi`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Attività',
  jobsTitle: 'Attività',
  noJobs: 'Nessuna attività.',
  pause: 'Pausa',
  resume: 'Riprendi',
  cancel: 'Annulla',
  answer: 'Rispondi…',
  clearFinished: 'Rimuovi completate',
  details: 'Dettagli',
  colStatus: 'Stato',
  colProgress: 'Avanzamento',
  colBar: 'Completato',
  colAction: 'Attività',
  colButtons: 'Azioni',
  detailsOf: (title: string) => `Dettagli: ${title}`,
  selectHint: 'Fai clic su un’attività per vederne i dettagli.',
  close: 'Chiudi',
  errors: (n: number) => (n === 1 ? '1 errore' : `${n} errori`),
  moreErrors: (n: number) => (n === 1 ? '… e 1 altro' : `… e altri ${n}`),
  copyError: 'Fai clic per copiare l’errore',
  errorCopied: 'Errore copiato negli appunti',
  conflictTitle: 'Il file esiste già',
  conflictIntro: 'La cartella di destinazione contiene già un file con questo nome.',
  readOnlyTitle: 'Protetto da scrittura',
  readOnlyIntro: 'Questo elemento è protetto da scrittura. Eliminarlo comunque?',
  entry: 'Elemento',
  source: 'Nuovo',
  target: 'Esistente',
  overwrite: 'Sovrascrivi',
  skip: 'Salta',
  rename: 'Rinomina',
  newer: 'Sovrascrivi se più recente',
  cancelJob: 'Annulla copia',
  applyToAll: 'Applica a tutti i conflitti successivi',
  newName: 'Nuovo nome',
  later: 'Più tardi',
  diskFullHint: 'Libera dello spazio, poi scegli Riprendi – oppure annulla.',
  copyTitle: 'Copia',
  copyMessage: (n: number) => `Copia ${entries(n)} in`,
  copyConfirm: 'Copia',
  nothingToCopy: 'Niente da copiare – seleziona degli elementi o posiziona il cursore su uno.',
  noTarget: 'L’altro pannello non mostra una cartella.',
  quitTitle: 'Attività in corso',
  quitMessage: (n: number) =>
    n === 1
      ? '1 attività è ancora in corso. Annullarla e uscire?'
      : `${n} attività sono ancora in corso. Annullarle e uscire?`,
  quitConfirm: 'Annulla attività ed esci',
  startNow: 'Avvia ora',
  startNowTitle: 'Avviare ora?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Questa attività riguarda gli stessi file o cartelle di un’altra attività non ancora terminata:'
      : `Questa attività riguarda gli stessi file o cartelle di altre ${n} attività non ancora terminate:`,
  startNowDetail:
    'Eseguite insieme possono ostacolarsi a vicenda – per esempio, un file potrebbe essere spostato mentre viene copiato.',
  startNowConfirm: 'Avvia comunque',
  undo: 'Annulla rinomina',
  undoLabel: (title: string) => `Annulla rinomina: ${title}`,
  retry: 'Riprova',
  retryLabel: (title: string) => `Riprova: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Riprova i non riusciti',
  retryFailedLabel: (title: string) => `Riprova gli elementi non riusciti: ${title}`,
  retryRefused: (reason: string) => `Non è stato possibile ripetere l’attività: ${reason}`,
  of: (done: string, total: string) => `${done} di ${total}`,
  conflictHint: 'Alt+lettera sceglie · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'S', 'ovrascrivi'],
    skip: ['Sa', 'l', 'ta'],
    rename: ['', 'R', 'inomina…'],
    newer: ['Sovrascrivi se ', 'p', 'iù recente'],
    deleteAnyway: ['', 'E', 'limina comunque'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'A', `nnulla ${CANCEL_NOUNS[kind]}`],
  },
  summary: (d: number, s: number, f: number) => `${done(d)} · ${skipped(s)} · ${failed(f)}`,
  left: (time: string) => `${time} rimanenti`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} di ${total}`,
  processing: 'elaborazione (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: done,
  skippedFailed: (s: number, f: number) => `${skipped(s)} · ${failed(f)}`,
  states: {
    queued: 'In attesa',
    planning: 'Preparazione',
    running: 'In corso',
    paused: 'In pausa',
    waitingForDecision: 'In attesa della tua risposta',
    done: 'Completata',
    doneWithErrors: 'Completata con errori',
    failed: 'Non riuscita',
    cancelled: 'Annullata',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => (n === 1 ? '1 cartella' : `${n} cartelle`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copia' : 'Sposta'} ${what} → ${target}${renameTo ? ` come ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Sposta ${what} nel Cestino` : `Elimina definitivamente ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Annulla rinomina di ${what}` : `Rinomina ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Raggruppa file: ${transfer === 'copy' ? 'copia' : 'sposta'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Ripulisci ${where}: ${trash ? `sposta ${entries(n)} nel Cestino` : `elimina definitivamente ${entries(n)}`}`,
    search: (name: string, where: string) => `Cerca «${name}» in ${where}`,
    extract: (what: string, target: string) => `Estrai ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} di ${archive}`,
    pack: (what: string, target: string, name: string) => `Comprimi ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Collega ${what} → ${target}${renameTo ? ` come ${renameTo}` : ''}`,
    duplicates: (where: string) => `Trova duplicati in ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = n === 1 ? '1 duplicato' : `${n} duplicati`;
      return action === 'trash'
        ? `Sposta ${what} nel Cestino`
        : action === 'permanent'
          ? `Elimina definitivamente ${what}`
          : `Sposta ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Checksum ${algo} di ${what}`,
    verifyChecksums: (file: string) => `Verifica i checksum di ${file}`,
    compare: (left: string, right: string) => `Confronta ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sincronizza ${left} ↔ ${right} (${n === 1 ? '1 operazione' : `${n} operazioni`})`,
    count: (what: string) => `Conteggio di ${what}`,
    dirSize: (path: string) => `Dimensione della cartella ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Utilizzo disco: ripeti scansione` : `Utilizzo disco di ${what}`,
    volumeOf: (path: string) => `l’unità di ${path}`,
    simulate: (n: number) =>
      n === 1 ? 'Attività di prova (1 passo)' : `Attività di prova (${n} passi)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (in ${cwd})`,
    viewEntry: (path: string) => `Apri dall’archivio: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Sposta' : 'Copia'} ${what} in ${target}`,
    archiveDelete: (what: string) => `Rimuovi ${what} dall’archivio`,
    archiveMkdir: (name: string, parent: string) => `Crea cartella ${name} in ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Cambia attributi di ${what}${recursive ? ' e del contenuto' : ''}`,
    download: (n: number, target: string) =>
      `Scarica ${n === 1 ? '1 URL' : `${n} URL`} → ${target}`,
    fetchImage: (target: string) => `Salva immagine dal browser → ${target}`,
    metadata: (what: string) => `Leggi i metadati di ${what}`,
    molePreview: 'Mole: anteprima',
    moleClean: 'Mole: pulizia',
    moleInstall: 'Installa Mole (Homebrew)',
    metadataInstall: 'Installa ExifTool (Homebrew)',
  },
};
