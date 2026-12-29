import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, errors, folders, urls } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'l-ikkopjar',
  move: 't-trasferiment',
  delete: 't-tħassir',
  extract: 'l-estrazzjoni',
  pack: 'l-ippakkjar',
};
const tasks = counted('kompitu', 'kompiti');
const duplicates = counted('duplikat', 'duplikati');
const operations = counted('operazzjoni', 'operazzjonijiet');
const steps = counted('pass', 'passi');

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Kompiti',
  jobsTitle: 'Kompiti',
  noJobs: 'M’hemmx kompiti.',
  pause: 'Ippawża',
  resume: 'Kompli',
  cancel: 'Ikkanċella',
  answer: 'Wieġeb…',
  clearFinished: 'Neħħi dawk lesti',
  details: 'Dettalji',
  colStatus: 'Stat',
  colProgress: 'Progress',
  colBar: 'Lest',
  colAction: 'Kompitu',
  colButtons: 'Azzjonijiet',
  detailsOf: (title: string) => `Dettalji: ${title}`,
  selectHint: 'Ikklikkja fuq kompitu biex tara d-dettalji tiegħu.',
  close: 'Agħlaq',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => (n === 1 ? '… u 1 ieħor' : `… u ${n} oħra`),
  copyError: 'Ikklikkja biex tikkopja l-iżball',
  errorCopied: 'L-iżball ġie kkopjat fil-clipboard',
  conflictTitle: 'Il-fajl diġà jeżisti',
  conflictIntro: 'Il-folder tad-destinazzjoni diġà fih fajl b’dan l-isem.',
  readOnlyTitle: 'Protett kontra l-kitba',
  readOnlyIntro: 'Dan l-element huwa protett kontra l-kitba. Tħassru xorta waħda?',
  entry: 'Element',
  source: 'Ġdid',
  target: 'Eżistenti',
  overwrite: 'Ikteb fuqu',
  skip: 'Aqbeż',
  rename: 'Biddel l-isem',
  newer: 'Ikteb fuqu jekk aktar riċenti',
  cancelJob: 'Ikkanċella l-ikkopjar',
  applyToAll: 'Applika għall-kunflitti l-oħra kollha',
  newName: 'Isem ġdid',
  later: 'Aktar tard',
  diskFullHint: 'Eħles ftit spazju, imbagħad agħżel Kompli – jew ikkanċella.',
  copyTitle: 'Ikkopja',
  copyMessage: (n: number) => `Ikkopja ${entries(n)} fi`,
  copyConfirm: 'Ikkopja',
  nothingToCopy: 'M’hemm xejn x’tikkopja – immarka elementi jew poġġi l-kursur fuq wieħed.',
  noTarget: 'Il-pannell l-ieħor ma juri l-ebda folder.',
  quitTitle: 'Hemm kompiti għaddejjin',
  quitMessage: (n: number) =>
    n === 1
      ? '1 kompitu għadu għaddej. Tikkanċellah u toħroġ?'
      : `${tasks(n)} għadhom għaddejjin. Tikkanċellahom u toħroġ?`,
  quitConfirm: 'Ikkanċella l-kompiti u oħroġ',
  startNow: 'Ibda issa',
  startNowTitle: 'Tibda issa?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Dan il-kompitu jaħdem fuq l-istess fajls jew folders bħal kompitu ieħor li għadu mhux lest:'
      : `Dan il-kompitu jaħdem fuq l-istess fajls jew folders bħal ${tasks(n)} oħra li għadhom mhux lesti:`,
  startNowDetail:
    'Jekk it-tnejn jaħdmu fl-istess ħin, jistgħu jfixklu lil xulxin – pereżempju, fajl jista’ jitmexxa waqt li jkun qed jiġi kkopjat.',
  startNowConfirm: 'Ibda xorta waħda',
  undo: 'Reġġa’ lura',
  undoLabel: (title: string) => `Reġġa’ lura: ${title}`,
  retry: 'Erġa’ pprova',
  retryLabel: (title: string) => `Erġa’ pprova: ${title}`,
  retryFailed: 'Erġa’ pprova dawk li fallew',
  retryFailedLabel: (title: string) => `Erġa’ pprova l-elementi li fallew: ${title}`,
  retryRefused: (reason: string) => `Il-kompitu ma setax jerġa’ jiġi ppruvat: ${reason}`,
  of: (done: string, total: string) => `${done} minn ${total}`,
  conflictHint: 'Alt+ittra jagħżel · Esc:',
  conflictKeys: {
    overwrite: ['', 'I', 'kteb fuqu'],
    skip: ['', 'A', 'qbeż'],
    rename: ['', 'B', 'iddel l-isem…'],
    newer: ['Ikteb fuqu jekk aktar ', 'r', 'iċenti'],
    deleteAnyway: ['Ħassar ', 'x', 'orta waħda'],
    cancel: (kind: CancelKind) => ['I', 'k', `kanċella ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} lesti · ${skipped} maqbuża · ${failed} fallew`,
  left: (time: string) => `fadal ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} minn ${total}`,
  processing: 'qed jiġi pproċessat (ffmpeg)',
  doneCount: (done: number) => `${done} lesti`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} maqbuża · ${failed} fallew`,
  states: {
    queued: 'Qed jistenna',
    planning: 'Qed jitħejja',
    running: 'Għaddej',
    paused: 'Ippawżat',
    waitingForDecision: 'Qed jistenna r-risposta tiegħek',
    done: 'Lest',
    doneWithErrors: 'Lest bi żbalji',
    failed: 'Falla',
    cancelled: 'Ikkanċellat',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Ikkopja' : 'Mexxi'} ${what} → ${target}${renameTo ? ` bħala ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Mexxi ${what} fil-landa taż-żibel` : `Ħassar ${what} b’mod permanenti`,
    rename: (what: string, undo: boolean) =>
      undo ? `Reġġa’ lura l-bdil tal-isem: ${what}` : `Biddel l-isem: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Iggruppa l-fajls: ${transfer === 'copy' ? 'Ikkopja' : 'Mexxi'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Naddaf ${where}: ${entries(n)} ${trash ? 'fil-landa taż-żibel' : 'b’mod permanenti'}`,
    search: (name: string, where: string) => `Fittex “${name}” fi ${where}`,
    extract: (what: string, target: string) => `Estratta ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} ta’ ${archive}`,
    pack: (what: string, target: string, name: string) => `Ippakkja ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Link għal ${what} → ${target}${renameTo ? ` bħala ${renameTo}` : ''}`,
    duplicates: (where: string) => `Sib id-duplikati fi ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Mexxi ${duplicates(n)} fil-landa taż-żibel`
        : action === 'permanent'
          ? `Ħassar ${duplicates(n)} b’mod permanenti`
          : `Mexxi ${duplicates(n)} → ${target}`,
    checksum: (what: string, algo: string) => `Checksums ${algo} ta’ ${what}`,
    verifyChecksums: (file: string) => `Ivverifika ċ-checksums ta’ ${file}`,
    compare: (left: string, right: string) => `Qabbel ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Issinkronizza ${left} ↔ ${right} (${operations(n)})`,
    count: (what: string) => `Għodd ${what}`,
    dirSize: (path: string) => `Daqs tal-folder ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? 'Użu tad-disk: erġa’ skennja' : `Użu tad-disk ta’ ${what}`,
    volumeOf: (path: string) => `id-drive ta’ ${path}`,
    simulate: (n: number) => `Kompitu tat-test (${steps(n)})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (fi ${cwd})`,
    viewEntry: (path: string) => `Iftaħ mill-arkivju: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Mexxi' : 'Ikkopja'} ${what} fi ${target}`,
    archiveDelete: (what: string) => `Neħħi ${what} mill-arkivju`,
    archiveMkdir: (name: string, parent: string) => `Oħloq il-folder ${name} fi ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Biddel l-attributi ta’ ${what}${recursive ? ' u tal-kontenut tagħhom' : ''}`,
    download: (n: number, target: string) => `Niżżel ${urls(n)} → ${target}`,
    fetchImage: (target: string) => `Issejvja l-immaġni mill-brawżer → ${target}`,
    metadata: (what: string) => `Aqra l-metadata ta’ ${what}`,
    molePreview: 'Mole: dehra proviżorja',
    moleClean: 'Mole: naddaf',
    moleInstall: 'Installa Mole (Homebrew)',
    metadataInstall: 'Installa ExifTool (Homebrew)',
  },
};
