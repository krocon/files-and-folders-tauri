import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'Kopéieren',
  move: 'Réckelen',
  delete: 'Läschen',
  extract: 'Auspaken',
  pack: 'Apaken',
};

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Aufgaben',
  jobsTitle: 'Aufgaben',
  noJobs: 'Keng Aufgaben.',
  pause: 'Paus',
  resume: 'Weidermaachen',
  cancel: 'Ofbriechen',
  answer: 'Äntweren…',
  clearFinished: 'Fäerdeg Aufgaben ewechhuelen',
  details: 'Detailer',
  colStatus: 'Status',
  colProgress: 'Fortschrëtt',
  colBar: 'Fäerdeg',
  colAction: 'Aufgab',
  colButtons: 'Aktiounen',
  detailsOf: (title: string) => `Detailer: ${title}`,
  selectHint: 'Klickt op eng Aufgab, fir hir Detailer ze gesinn.',
  close: 'Zoumaachen',
  errors: (n: number) => (n === 1 ? '1 Feeler' : `${n} Feeler`),
  moreErrors: (n: number) => `… an nach ${n}`,
  copyError: 'Klickt, fir de Feeler ze kopéieren',
  errorCopied: 'Feeler an d’Zwëschenoflag kopéiert',
  conflictTitle: 'De Fichier existéiert schonn',
  conflictIntro: 'Am Zildossier gëtt et schonn e Fichier mat dësem Numm.',
  readOnlyTitle: 'Schreifgeschützt',
  readOnlyIntro: 'Dëst Element ass schreifgeschützt. Trotzdeem läschen?',
  entry: 'Element',
  source: 'Nei',
  target: 'Existéierend',
  overwrite: 'Iwwerschreiwen',
  skip: 'Iwwersprangen',
  rename: 'Ëmbenennen',
  newer: 'Iwwerschreiwen, wa méi nei',
  cancelJob: 'Kopéieren ofbriechen',
  applyToAll: 'Op all weider Konflikter uwenden',
  newName: 'Neien Numm',
  later: 'Méi spéit',
  diskFullHint: 'Maacht Plaz fräi a wielt duerno „Weidermaachen“ – oder briecht of.',
  copyTitle: 'Kopéieren',
  copyMessage: (n: number) => `${entries(n)} kopéieren an`,
  copyConfirm: 'Kopéieren',
  nothingToCopy: 'Näischt ze kopéieren – markéiert Elementer oder setzt de Cursor op eent dovun.',
  noTarget: 'Déi aner Säit weist keen Dossier.',
  quitTitle: 'Et lafen nach Aufgaben',
  quitMessage: (n: number) =>
    n === 1
      ? '1 Aufgab leeft nach. Ofbriechen a beenden?'
      : `${n} Aufgabe lafen nach. Ofbriechen a beenden?`,
  quitConfirm: 'Aufgaben ofbriechen a beenden',
  startNow: 'Elo starten',
  startNowTitle: 'Elo starten?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Dës Aufgab schafft mat deene selwechte Fichieren oder Dossiere wéi eng aner Aufgab, déi nach net fäerdeg ass:'
      : `Dës Aufgab schafft mat deene selwechte Fichieren oder Dossiere wéi ${n} aner Aufgaben, déi nach net fäerdeg sinn:`,
  startNowDetail:
    'Wa béid zur selwechter Zäit lafen, kënne se sech géigesäiteg stéieren – zum Beispill gëtt e Fichier geréckelt, während en nach kopéiert gëtt.',
  startNowConfirm: 'Trotzdeem starten',
  undo: 'Réckgängeg maachen',
  undoLabel: (title: string) => `Réckgängeg maachen: ${title}`,
  retry: 'Widderhuelen',
  retryLabel: (title: string) => `Widderhuelen: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Feelgeschloen Elementer widderhuelen',
  retryFailedLabel: (title: string) => `Déi feelgeschloen Elementer widderhuelen: ${title}`,
  retryRefused: (reason: string) => `D’Aufgab konnt net widderholl ginn: ${reason}`,
  of: (done: string, total: string) => `${done} vun ${total}`,
  conflictHint: 'Alt+Buschtaf wielt · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'I', 'wwerschreiwen'],
    skip: ['Iwwer', 's', 'prangen'],
    rename: ['Ëm', 'b', 'enennen…'],
    newer: ['Iwwerschreiwen, wa méi ', 'n', 'ei'],
    deleteAnyway: ['', 'T', 'rotzdeem läschen'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => [`${CANCEL_VERBS[kind]} `, 'o', 'fbriechen'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} fäerdeg · ${skipped} iwwersprongen · ${failed} feelgeschloen`,
  left: (time: string) => `nach ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} vun ${total}`,
  processing: 'gëtt verschafft (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `${done} fäerdeg`,
  skippedFailed: (skipped: number, failed: number) =>
    `${skipped} iwwersprongen · ${failed} feelgeschloen`,
  states: {
    queued: 'Waart',
    planning: 'Gëtt virbereet',
    running: 'Leeft',
    paused: 'Pauséiert',
    waitingForDecision: 'Waart op Är Äntwert',
    done: 'Fäerdeg',
    doneWithErrors: 'Fäerdeg mat Feeler',
    failed: 'Feelgeschloen',
    cancelled: 'Ofgebrach',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => `${n} Dossieren`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopéieren' : 'Réckelen'}: ${what} → ${target}${renameTo ? ` als ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `An de Pabeierkuerf réckelen: ${what}` : `Definitiv läschen: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Ëmbenennung réckgängeg maachen: ${what}` : `Ëmbenennen: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Fichiere gruppéieren (${transfer === 'copy' ? 'kopéieren' : 'réckelen'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Opraumen: ${where} – ${entries(n)} ${trash ? 'an de Pabeierkuerf' : 'definitiv läschen'}`,
    search: (name: string, where: string) => `„${name}“ sichen an ${where}`,
    extract: (what: string, target: string) => `Auspaken: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${n} Elementer vun ${archive}`,
    pack: (what: string, target: string, name: string) => `Apaken: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Link uleeën: ${what} → ${target}${renameTo ? ` als ${renameTo}` : ''}`,
    duplicates: (where: string) => `Duplikater sichen an ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${n === 1 ? '1 Duplikat' : `${n} Duplikater`} ${
        action === 'trash'
          ? 'an de Pabeierkuerf réckelen'
          : action === 'permanent'
            ? 'definitiv läschen'
            : `réckelen → ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo}-Préifzommen: ${what}`,
    verifyChecksums: (file: string) => `Préifzomme kontrolléieren: ${file}`,
    compare: (left: string, right: string) => `Vergläichen: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synchroniséieren: ${left} ↔ ${right} (${n === 1 ? '1 Operatioun' : `${n} Operatiounen`})`,
    count: (what: string) => `Zielen: ${what}`,
    dirSize: (path: string) => `Gréisst vum Dossier ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? 'Späicherverbrauch: nei scannen' : `Späicherverbrauch: ${what}`,
    volumeOf: (path: string) => `Lafwierk vun ${path}`,
    simulate: (n: number) => `Testaufgab (${n} Schrëtt)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (an ${cwd})`,
    viewEntry: (path: string) => `Aus dem Archiv opmaachen: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'An den Archiv réckelen' : 'An den Archiv kopéieren'}: ${what} → ${target}`,
    archiveDelete: (what: string) => `Aus dem Archiv läschen: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Dossier uleeën: ${name} an ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Attributer änneren: ${what}${recursive ? ' mam ganzen Inhalt' : ''}`,
    download: (n: number, target: string) =>
      `Eroflueden: ${n === 1 ? '1 URL' : `${n} URLen`} → ${target}`,
    fetchImage: (target: string) => `Bild aus dem Browser späicheren → ${target}`,
    metadata: (what: string) => `Metadate liesen: ${what}`,
    molePreview: 'Mole: Virschau',
    moleClean: 'Mole: opraumen',
    moleInstall: 'Mole installéieren (Homebrew)',
    metadataInstall: 'ExifTool installéieren (Homebrew)',
  },
};
