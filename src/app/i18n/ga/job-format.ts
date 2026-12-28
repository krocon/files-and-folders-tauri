import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, errors, noun, urls } from './words';

const CANCEL_GA: Readonly<Record<CancelKind, string>> = {
  copy: 'an chóipeáil',
  move: 'an bogadh',
  delete: 'an scriosadh',
  extract: 'an bhaint amach',
  pack: 'an phacáil',
};

const tasks = noun('tasc', 'thasc', 'dtasc', 'tasc');
const otherTasks = noun(
  'tasc neamhchríochnaithe eile',
  'thasc neamhchríochnaithe eile',
  'dtasc neamhchríochnaithe eile',
  'tasc neamhchríochnaithe eile',
);
const duplicates = noun('dúblach', 'dhúblach', 'ndúblach', 'dúblach');
const operations = noun('oibríocht', 'oibríocht', 'n-oibríocht', 'oibríocht');
const steps = noun('chéim', 'chéim', 'gcéim', 'céim');

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tascanna',
  jobsTitle: 'Tascanna',
  noJobs: 'Níl aon tasc ann.',
  pause: 'Cuir ar sos',
  resume: 'Lean ar aghaidh',
  cancel: 'Cealaigh',
  answer: 'Freagair…',
  clearFinished: 'Bain na cinn chríochnaithe',
  details: 'Sonraí',
  colStatus: 'Stádas',
  colProgress: 'Dul chun cinn',
  colBar: 'Déanta',
  colAction: 'Tasc',
  colButtons: 'Gníomhartha',
  detailsOf: (title: string) => `Sonraí: ${title}`,
  selectHint: 'Cliceáil ar thasc chun a shonraí a fheiceáil.',
  close: 'Dún',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… agus ${n} eile`,
  copyError: 'Cliceáil chun an earráid a chóipeáil',
  errorCopied: 'Cóipeáladh an earráid chuig an ngearrthaisce',
  conflictTitle: 'Tá an comhad ann cheana',
  conflictIntro: 'Tá comhad leis an ainm seo sa sprioc-fhillteán cheana féin.',
  readOnlyTitle: 'Scríobhchosanta',
  readOnlyIntro: 'Tá an iontráil seo scríobhchosanta. Í a scriosadh mar sin féin?',
  entry: 'Iontráil',
  source: 'Nua',
  target: 'Ann cheana',
  overwrite: 'Forscríobh',
  skip: 'Scipeáil',
  rename: 'Athainmnigh',
  newer: 'Forscríobh má tá sé níos nuaí',
  cancelJob: 'Cealaigh an chóipeáil',
  applyToAll: 'Cuir i bhfeidhm ar gach coimhlint eile ina dhiaidh seo',
  newName: 'Ainm nua',
  later: 'Níos déanaí',
  diskFullHint: 'Saor roinnt spáis, ansin roghnaigh “Lean ar aghaidh” – nó cealaigh.',
  copyTitle: 'Cóipeáil',
  copyMessage: (n: number) => `Cóipeáil ${entries(n)} go`,
  copyConfirm: 'Cóipeáil',
  nothingToCopy: 'Níl aon rud le cóipeáil – marcáil iontrálacha nó cuir an cúrsóir ar cheann acu.',
  noTarget: 'Níl fillteán ar taispeáint sa phainéal eile.',
  quitTitle: 'Tá tascanna ar siúl',
  quitMessage: (n: number) =>
    n === 1
      ? `Tá ${tasks(n)} fós ar siúl. É a chealú agus scor?`
      : `Tá ${tasks(n)} fós ar siúl. Iad a chealú agus scor?`,
  quitConfirm: 'Cealaigh na tascanna agus scoir',
  startNow: 'Tosaigh anois',
  startNowTitle: 'Tosú anois?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Oibríonn an tasc seo ar na comhaid nó na fillteáin chéanna le tasc neamhchríochnaithe eile:'
      : `Oibríonn an tasc seo ar na comhaid nó na fillteáin chéanna le ${otherTasks(n)}:`,
  startNowDetail:
    'Má bhíonn an dá cheann ar siúl ag an am céanna, d’fhéadfaidís cur isteach ar a chéile – mar shampla, d’fhéadfaí comhad a bhogadh agus é á chóipeáil.',
  startNowConfirm: 'Tosaigh mar sin féin',
  undo: 'Cuir ar ais mar a bhí',
  undoLabel: (title: string) => `Cuir ar ais mar a bhí: ${title}`,
  retry: 'Atriail',
  retryLabel: (title: string) => `Atriail: ${title}`,
  retryFailed: 'Atriail na cinn ar theip orthu',
  retryFailedLabel: (title: string) => `Atriail na hiontrálacha ar theip orthu: ${title}`,
  retryRefused: (reason: string) => `Níorbh fhéidir an tasc a atriail: ${reason}`,
  of: (done: string, total: string) => `${done} as ${total}`,
  conflictHint: 'Roghnaíonn Alt+litir · Esc:',
  conflictKeys: {
    overwrite: ['', 'F', 'orscríobh'],
    skip: ['', 'S', 'cipeáil'],
    rename: ['', 'A', 'thainmnigh…'],
    newer: ['Forscríobh má tá sé ', 'n', 'íos nuaí'],
    deleteAnyway: ['Sc', 'r', 'ios mar sin féin'],
    cancel: (kind: CancelKind) => ['', 'C', `ealaigh ${CANCEL_GA[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} déanta · ${skipped} scipeáilte · ${failed} teipthe`,
  left: (time: string) => `${time} fágtha`,
  urlOf: (n: number, total: number) => `URL ${n} as ${total}`,
  processing: 'á phróiseáil (ffmpeg)',
  doneCount: (done: number) => `${done} déanta`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} scipeáilte · ${failed} teipthe`,
  states: {
    queued: 'Ag fanacht',
    planning: 'Á ullmhú',
    running: 'Ar siúl',
    paused: 'Ar sos',
    waitingForDecision: 'Ag fanacht le do fhreagra',
    done: 'Críochnaithe',
    doneWithErrors: 'Críochnaithe le hearráidí',
    failed: 'Teipthe',
    cancelled: 'Cealaithe',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Cóipeáil' : 'Bog'} ${what} → ${target}${renameTo ? ` mar ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Bog ${what} go dtí an bruscar` : `Scrios ${what} go buan`,
    rename: (what: string, undo: boolean) =>
      undo ? `Cuir an t-athainmniú ar ceal: ${what}` : `Athainmnigh ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grúpáil comhaid: ${transfer === 'copy' ? 'cóipeáil' : 'bog'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Glan ${where}: ${trash ? `bog ${entries(n)} go dtí an bruscar` : `scrios ${entries(n)} go buan`}`,
    search: (name: string, where: string) => `Cuardaigh “${name}”: ${where}`,
    extract: (what: string, target: string) => `Bain amach ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} as ${archive}`,
    pack: (what: string, target: string, name: string) => `Pacáil ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Cruthaigh nasc: ${what} → ${target}${renameTo ? ` mar ${renameTo}` : ''}`,
    duplicates: (where: string) => `Aimsigh dúblaigh: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Bog ${duplicates(n)} go dtí an bruscar`
        : action === 'permanent'
          ? `Scrios ${duplicates(n)} go buan`
          : `Bog ${duplicates(n)} → ${target}`,
    checksum: (what: string, algo: string) => `Suimeanna seiceála ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Fíoraigh suimeanna seiceála: ${file}`,
    compare: (left: string, right: string) => `Comparáid: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sioncronaigh ${left} ↔ ${right} (${operations(n)})`,
    count: (what: string) => `Comhairigh ${what}`,
    dirSize: (path: string) => `Méid an fhillteáin ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Úsáid diosca: scan arís` : `Úsáid diosca: ${what}`,
    volumeOf: (path: string) => `an tiomántán ar a bhfuil ${path}`,
    simulate: (n: number) => `Tasc tástála (${steps(n)})`,
    shell: (command: string, cwd: string) => `Blaosc: ${command} (${cwd})`,
    viewEntry: (path: string) => `Oscail ón gcartlann: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Bog' : 'Cóipeáil'} ${what} isteach i gcartlann: ${target}`,
    archiveDelete: (what: string) => `Bain ${what} as an gcartlann`,
    archiveMkdir: (name: string, parent: string) => `Cruthaigh fillteán ${name}: ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Athraigh tréithe: ${what}${recursive ? ' agus a n-ábhar' : ''}`,
    download: (n: number, target: string) => `Íoslódáil ${urls(n)} → ${target}`,
    fetchImage: (target: string) => `Sábháil íomhá ón mbrabhsálaí → ${target}`,
    metadata: (what: string) => `Léigh meiteashonraí: ${what}`,
    molePreview: 'Mole: réamhamharc',
    moleClean: 'Mole: glan',
    moleInstall: 'Suiteáil Mole (Homebrew)',
    metadataInstall: 'Suiteáil ExifTool (Homebrew)',
  },
};
