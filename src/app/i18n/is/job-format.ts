import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entryWordDat, errorWord, folderWord, form } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'afrita',
  move: 'færa',
  delete: 'eyða',
  extract: 'afpakka',
  pack: 'pakka',
};

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Verk',
  jobsTitle: 'Verk',
  noJobs: 'Engin verk.',
  pause: 'Gera hlé',
  resume: 'Halda áfram',
  cancel: 'Hætta við',
  answer: 'Svara…',
  clearFinished: 'Fjarlægja lokin verk',
  details: 'Nánar',
  colStatus: 'Staða',
  colProgress: 'Framvinda',
  colBar: 'Lokið',
  colAction: 'Verk',
  colButtons: 'Aðgerðir',
  detailsOf: (title: string) => `Nánar: ${title}`,
  selectHint: 'Smelltu á verk til að sjá nánari upplýsingar.',
  close: 'Loka',
  errors: (n: number) => `${n} ${errorWord(n)}`,
  moreErrors: (n: number) => `… og ${n} í viðbót`,
  copyError: 'Smelltu til að afrita villuna',
  errorCopied: 'Villan var afrituð á klippispjaldið',
  conflictTitle: 'Skráin er þegar til',
  conflictIntro: 'Í áfangamöppunni er þegar skrá með þessu nafni.',
  readOnlyTitle: 'Skrifvarið',
  readOnlyIntro: 'Þetta atriði er skrifvarið. Eyða því samt?',
  entry: 'Atriði',
  source: 'Ný',
  target: 'Fyrirliggjandi',
  overwrite: 'Skrifa yfir',
  skip: 'Sleppa',
  rename: 'Endurnefna',
  newer: 'Skrifa yfir ef nýrri',
  cancelJob: 'Hætta við að afrita',
  applyToAll: 'Nota fyrir alla árekstra sem eftir eru',
  newName: 'Nýtt nafn',
  later: 'Seinna',
  diskFullHint: 'Losaðu um pláss og veldu svo Halda áfram – eða hættu við.',
  copyTitle: 'Afrita',
  copyMessage: (n: number) => `Afrita ${n} atriði í`,
  copyConfirm: 'Afrita',
  nothingToCopy: 'Ekkert til að afrita – merktu atriði eða settu bendilinn á eitt.',
  noTarget: 'Hitt spjaldið sýnir enga möppu.',
  quitTitle: 'Verk eru í gangi',
  quitMessage: (n: number) =>
    n === 1
      ? '1 verk er enn í gangi. Hætta við það og loka forritinu?'
      : `${n} verk ${form(n, { one: 'er', other: 'eru' })} enn í gangi. Hætta við þau og loka forritinu?`,
  quitConfirm: 'Hætta við verk og loka forritinu',
  startNow: 'Ræsa núna',
  startNowTitle: 'Ræsa núna?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Þetta verk vinnur með sömu skrár eða möppur og annað ólokið verk:'
      : `Þetta verk vinnur með sömu skrár eða möppur og ${n} önnur ólokin verk:`,
  startNowDetail:
    'Ef þau eru keyrð samtímis geta þau truflað hvort annað – til dæmis gæti skrá verið færð á meðan verið er að afrita hana.',
  startNowConfirm: 'Ræsa samt',
  undo: 'Afturkalla',
  undoLabel: (title: string) => `Afturkalla: ${title}`,
  retry: 'Reyna aftur',
  retryLabel: (title: string) => `Reyna aftur: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Reyna aftur það sem mistókst',
  retryFailedLabel: (title: string) => `Reyna aftur atriðin sem mistókust: ${title}`,
  retryRefused: (reason: string) => `Ekki var hægt að reyna verkið aftur: ${reason}`,
  of: (done: string, total: string) => `${done} af ${total}`,
  conflictHint: 'Alt+bókstafur velur · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'S', 'krifa yfir'],
    skip: ['S', 'l', 'eppa'],
    rename: ['', 'E', 'ndurnefna…'],
    newer: ['Skrifa yfir ef ', 'n', 'ýrri'],
    deleteAnyway: ['E', 'y', 'ða samt'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'H', `ætta við að ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} lokið · ${skipped} sleppt · ${failed} mistókst`,
  left: (time: string) => `${time} eftir`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `Vefslóð ${n} af ${total}`,
  processing: 'vinnsla (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `${done} lokið`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} sleppt · ${failed} mistókst`,
  states: {
    queued: 'Bíður',
    planning: 'Í undirbúningi',
    running: 'Í gangi',
    paused: 'Í hléi',
    waitingForDecision: 'Bíður eftir svari þínu',
    done: 'Lokið',
    doneWithErrors: 'Lokið með villum',
    failed: 'Mistókst',
    cancelled: 'Hætt við',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => `${n} atriði`,
    folders: (n: number) => `${n} ${folderWord(n)}`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Afrita' : 'Færa'} ${what} → ${target}${renameTo ? ` sem ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Færa ${what} í ruslakörfuna` : `Eyða varanlega: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Afturkalla endurnefningu: ${what}` : `Endurnefna ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Hópa skrár: ${transfer === 'copy' ? 'Afrita' : 'Færa'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Taka til: ${where} – ${trash ? `færa ${n} atriði í ruslakörfuna` : `eyða ${n} ${entryWordDat(n)} varanlega`}`,
    search: (name: string, where: string) => `Leita að „${name}“ – ${where}`,
    extract: (what: string, target: string) => `Afpakka: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${n} atriði úr ${archive}`,
    pack: (what: string, target: string, name: string) => `Pakka: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Tengill á ${what} → ${target}${renameTo ? ` sem ${renameTo}` : ''}`,
    duplicates: (where: string) => `Finna tvítök – ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${form(n, { one: 'tvítak', other: 'tvítök' })}`;
      return action === 'trash'
        ? `Færa ${what} í ruslakörfuna`
        : action === 'permanent'
          ? `Eyða varanlega: ${what}`
          : `Færa ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo}-gátsummur: ${what}`,
    verifyChecksums: (file: string) => `Sannreyna gátsummur: ${file}`,
    compare: (left: string, right: string) => `Bera saman ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Samstilla ${left} ↔ ${right} (${n} ${form(n, { one: 'aðgerð', other: 'aðgerðir' })})`,
    count: (what: string) => `Telja ${what}`,
    dirSize: (path: string) => `Möppustærð: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Disknotkun: skanna aftur` : `Disknotkun: ${what}`,
    volumeOf: (path: string) => `drifið með ${path}`,
    simulate: (n: number) => `Prófunarverk (${n} skref)`,
    shell: (command: string, cwd: string) => `Skel: ${command} (í ${cwd})`,
    viewEntry: (path: string) => `Opna úr safnskránni: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Færa' : 'Afrita'} ${what} inn í ${target}`,
    archiveDelete: (what: string) => `Fjarlægja ${what} úr safnskránni`,
    archiveMkdir: (name: string, parent: string) => `Búa til möppuna ${name} í ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Breyta eigindum: ${what}${recursive ? ' ásamt innihaldi' : ''}`,
    download: (n: number, target: string) =>
      `Sækja ${n} ${form(n, { one: 'vefslóð', other: 'vefslóðir' })} → ${target}`,
    fetchImage: (target: string) => `Vista mynd úr vafranum → ${target}`,
    metadata: (what: string) => `Lesa lýsigögn: ${what}`,
    molePreview: 'Mole: forskoðun',
    moleClean: 'Mole: taka til',
    moleInstall: 'Setja upp Mole (Homebrew)',
    metadataInstall: 'Setja upp ExifTool (Homebrew)',
  },
};
