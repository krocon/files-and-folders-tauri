import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { copyWord, entries, errors, folders, form, taskWord } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'copïo',
  move: 'symud',
  delete: 'dileu',
  extract: 'echdynnu',
  pack: 'pacio',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tasgau',
  jobsTitle: 'Tasgau',
  noJobs: 'Dim tasgau.',
  pause: 'Oedi',
  resume: 'Parhau',
  cancel: 'Canslo',
  answer: 'Ateb…',
  clearFinished: 'Tynnu’r rhai gorffenedig',
  details: 'Manylion',
  colStatus: 'Statws',
  colProgress: 'Cynnydd',
  colBar: 'Cwblhawyd',
  colAction: 'Tasg',
  colButtons: 'Gweithredoedd',
  detailsOf: (title: string) => `Manylion: ${title}`,
  selectHint: 'Cliciwch dasg i weld ei manylion.',
  close: 'Cau',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… a ${n} arall`,
  copyError: 'Cliciwch i gopïo’r gwall',
  errorCopied: 'Copïwyd y gwall i’r clipfwrdd',
  conflictTitle: 'Mae’r ffeil yn bodoli eisoes',
  conflictIntro: 'Mae ffeil â’r enw hwn eisoes yn y ffolder darged.',
  readOnlyTitle: 'Wedi’i ddiogelu rhag ysgrifennu',
  readOnlyIntro: 'Mae’r cofnod hwn wedi’i ddiogelu rhag ysgrifennu. Ei ddileu beth bynnag?',
  entry: 'Cofnod',
  source: 'Newydd',
  target: 'Presennol',
  overwrite: 'Trosysgrifo',
  skip: 'Hepgor',
  rename: 'Ailenwi',
  newer: 'Trosysgrifo os yw’n fwy newydd',
  cancelJob: 'Canslo’r copïo',
  applyToAll: 'Cymhwyso i bob gwrthdaro pellach',
  newName: 'Enw newydd',
  later: 'Nes ymlaen',
  diskFullHint: 'Rhyddhewch rywfaint o le, yna dewiswch Parhau – neu canslwch.',
  copyTitle: 'Copïo',
  copyMessage: (n: number) => `Copïo ${entries(n)} i`,
  copyConfirm: 'Copïo',
  nothingToCopy: 'Dim byd i’w gopïo – marciwch gofnodion neu rhowch y cyrchwr ar un.',
  noTarget: 'Nid yw’r panel arall yn dangos ffolder.',
  quitTitle: 'Mae tasgau’n rhedeg',
  quitMessage: (n: number) =>
    `Mae ${n} ${taskWord(n)} yn dal i redeg. ${n === 1 ? 'Ei chanslo' : 'Eu canslo'} a gadael?`,
  quitConfirm: 'Canslo’r tasgau a gadael',
  startNow: 'Cychwyn nawr',
  startNowTitle: 'Cychwyn nawr?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Mae’r dasg hon yn gweithio ar yr un ffeiliau neu ffolderi â thasg arall sydd heb orffen:'
      : `Mae’r dasg hon yn gweithio ar yr un ffeiliau neu ffolderi â ${n} ${taskWord(n)} arall sydd heb orffen:`,
  startNowDetail:
    'Gall rhedeg y ddwy ar yr un pryd beri iddynt darfu ar ei gilydd – er enghraifft, gall ffeil gael ei symud wrth iddi gael ei chopïo.',
  startNowConfirm: 'Cychwyn beth bynnag',
  undo: 'Dadwneud',
  undoLabel: (title: string) => `Dadwneud: ${title}`,
  retry: 'Ailgynnig',
  retryLabel: (title: string) => `Ailgynnig: ${title}`,
  retryFailed: 'Ailgynnig y rhai a fethodd',
  retryFailedLabel: (title: string) => `Ailgynnig y cofnodion a fethodd: ${title}`,
  retryRefused: (reason: string) => `Nid oedd modd ailgynnig y dasg: ${reason}`,
  of: (done: string, total: string) => `${done} o ${total}`,
  conflictHint: 'Alt+llythyren yn dewis · Esc:',
  conflictKeys: {
    overwrite: ['', 'T', 'rosysgrifo'],
    skip: ['', 'H', 'epgor'],
    rename: ['', 'A', 'ilenwi…'],
    newer: ['Trosysgrifo os yw’n fwy ', 'n', 'ewydd'],
    deleteAnyway: ['', 'D', 'ileu beth bynnag'],
    cancel: (kind: CancelKind) => ['', 'C', `anslo’r ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `Cwblhawyd ${done} · hepgorwyd ${skipped} · methodd ${failed}`,
  left: (time: string) => `${time} ar ôl`,
  urlOf: (n: number, total: number) => `URL ${n} o ${total}`,
  processing: 'yn prosesu (ffmpeg)',
  doneCount: (done: number) => `Cwblhawyd ${done}`,
  skippedFailed: (skipped: number, failed: number) => `hepgorwyd ${skipped} · methodd ${failed}`,
  states: {
    queued: 'Yn aros',
    planning: 'Yn paratoi',
    running: 'Yn rhedeg',
    paused: 'Wedi’i hoedi',
    waitingForDecision: 'Yn aros am eich ateb',
    done: 'Wedi gorffen',
    doneWithErrors: 'Wedi gorffen gyda gwallau',
    failed: 'Wedi methu',
    cancelled: 'Wedi’i chanslo',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copïo' : 'Symud'} ${what} → ${target}${renameTo ? ` fel ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Symud ${what} i’r sbwriel` : `Dileu ${what} yn barhaol`,
    rename: (what: string, undo: boolean) =>
      undo ? `Dadwneud ailenwi ${what}` : `Ailenwi ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grwpio ffeiliau: ${transfer === 'copy' ? 'Copïo' : 'Symud'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      trash
        ? `Glanhau ${where}: symud ${entries(n)} i’r sbwriel`
        : `Glanhau ${where}: dileu ${entries(n)} yn barhaol`,
    search: (name: string, where: string) => `Chwilio am “${name}” yn ${where}`,
    extract: (what: string, target: string) => `Echdynnu ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} o ${archive}`,
    pack: (what: string, target: string, name: string) => `Pacio ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Creu dolen i ${what} → ${target}${renameTo ? ` fel ${renameTo}` : ''}`,
    duplicates: (where: string) => `Canfod dyblygion yn ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${copyWord(n)} dyblyg`;
      return action === 'trash'
        ? `Symud ${what} i’r sbwriel`
        : action === 'permanent'
          ? `Dileu ${what} yn barhaol`
          : `Symud ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `Symiau gwirio ${algo} ar gyfer ${what}`,
    verifyChecksums: (file: string) => `Dilysu symiau gwirio ${file}`,
    compare: (left: string, right: string) => `Cymharu ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Cydamseru ${left} ↔ ${right} (${n} ${form(n, { two: 'weithrediad', other: 'gweithrediad' })})`,
    count: (what: string) => `Cyfrif ${what}`,
    dirSize: (path: string) => `Maint ffolder ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Defnydd disg: sganio eto` : `Defnydd disg ${what}`,
    volumeOf: (path: string) => `gyriant ${path}`,
    simulate: (n: number) =>
      `Tasg brawf (${n} ${form(n, { two: 'gam', few: 'cham', many: 'cham', other: 'cam' })})`,
    shell: (command: string, cwd: string) => `Cragen: ${command} (yn ${cwd})`,
    viewEntry: (path: string) => `Agor o’r archif: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Symud' : 'Copïo'} ${what} i ${target}`,
    archiveDelete: (what: string) => `Tynnu ${what} o’r archif`,
    archiveMkdir: (name: string, parent: string) => `Creu ffolder ${name} yn ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Newid priodoleddau ${what}${recursive ? ' a’u cynnwys' : ''}`,
    download: (n: number, target: string) => `Lawrlwytho ${n} URL → ${target}`,
    fetchImage: (target: string) => `Cadw delwedd o’r porwr → ${target}`,
    metadata: (what: string) => `Darllen metadata ${what}`,
    molePreview: 'Mole: rhagolwg',
    moleClean: 'Mole: glanhau',
    moleInstall: 'Gosod Mole (Homebrew)',
    metadataInstall: 'Gosod ExifTool (Homebrew)',
  },
};
