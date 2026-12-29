import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesAcc, errors, folders, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopēšanu',
  move: 'pārvietošanu',
  delete: 'dzēšanu',
  extract: 'izvilkšanu',
  pack: 'pakošanu',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Uzdevumi',
  jobsTitle: 'Uzdevumi',
  noJobs: 'Nav uzdevumu.',
  pause: 'Pauzēt',
  resume: 'Turpināt',
  cancel: 'Atcelt',
  answer: 'Atbildēt…',
  clearFinished: 'Noņemt pabeigtos',
  details: 'Detaļas',
  colStatus: 'Stāvoklis',
  colProgress: 'Norise',
  colBar: 'Paveikts',
  colAction: 'Uzdevums',
  colButtons: 'Darbības',
  detailsOf: (title: string) => `Detaļas: ${title}`,
  selectHint: 'Noklikšķiniet uz uzdevuma, lai redzētu tā detaļas.',
  close: 'Aizvērt',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… un vēl ${n}`,
  copyError: 'Noklikšķiniet, lai nokopētu kļūdu',
  errorCopied: 'Kļūda nokopēta starpliktuvē',
  conflictTitle: 'Fails jau pastāv',
  conflictIntro: 'Mērķa mapē jau ir fails ar šādu nosaukumu.',
  readOnlyTitle: 'Aizsargāts pret rakstīšanu',
  readOnlyIntro: 'Šis vienums ir aizsargāts pret rakstīšanu. Vai tik un tā dzēst?',
  entry: 'Vienums',
  source: 'Jaunais',
  target: 'Esošais',
  overwrite: 'Pārrakstīt',
  skip: 'Izlaist',
  rename: 'Pārdēvēt',
  newer: 'Pārrakstīt, ja jaunāks',
  cancelJob: 'Atcelt kopēšanu',
  applyToAll: 'Lietot visiem turpmākajiem konfliktiem',
  newName: 'Jaunais nosaukums',
  later: 'Vēlāk',
  diskFullHint: 'Atbrīvojiet vietu un izvēlieties „Turpināt” – vai atceliet.',
  copyTitle: 'Kopēt',
  copyMessage: (n: number) => `Kopēt ${entriesAcc(n)} uz`,
  copyConfirm: 'Kopēt',
  nothingToCopy: 'Nav ko kopēt – atzīmējiet vienumus vai novietojiet kursoru uz kāda no tiem.',
  noTarget: 'Otrā panelī nav parādīta mape.',
  quitTitle: 'Vēl darbojas uzdevumi',
  quitMessage: (n: number) =>
    form(n, {
      one: `Vēl darbojas ${n} uzdevums. Vai to atcelt un iziet?`,
      other: `Vēl darbojas ${n} uzdevumi. Vai tos atcelt un iziet?`,
    }),
  quitConfirm: 'Atcelt uzdevumus un iziet',
  startNow: 'Sākt tūlīt',
  startNowTitle: 'Vai sākt tūlīt?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Šis uzdevums izmanto tos pašus failus vai mapes, ko cits nepabeigts uzdevums:'
      : `Šis uzdevums izmanto tos pašus failus vai mapes, ko ${n} ${form(n, {
          one: 'cits nepabeigts uzdevums',
          other: 'citi nepabeigti uzdevumi',
        })}:`,
  startNowDetail:
    'Ja abi darbojas vienlaikus, tie var traucēt viens otram – piemēram, fails var tikt pārvietots, kamēr tas vēl tiek kopēts.',
  startNowConfirm: 'Tik un tā sākt',
  undo: 'Atsaukt',
  undoLabel: (title: string) => `Atsaukt: ${title}`,
  retry: 'Atkārtot',
  retryLabel: (title: string) => `Atkārtot: ${title}`,
  retryFailed: 'Atkārtot neizdevušos',
  retryFailedLabel: (title: string) => `Atkārtot neizdevušos vienumus: ${title}`,
  retryRefused: (reason: string) => `Uzdevumu nevarēja atkārtot: ${reason}`,
  of: (done: string, total: string) => `${done} no ${total}`,
  conflictHint: 'Alt+burts izvēlas · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'P', 'ārrakstīt'],
    skip: ['', 'I', 'zlaist'],
    rename: ['Pār', 'd', 'ēvēt…'],
    newer: ['Pārrakstīt, ja ', 'j', 'aunāks'],
    deleteAnyway: ['', 'T', 'ik un tā dzēst'],
    cancel: (kind: CancelKind) => ['', 'A', `tcelt ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `paveikts: ${done} · izlaists: ${skipped} · neizdevās: ${failed}`,
  left: (time: string) => `atlicis ${time}`,
  urlOf: (n: number, total: number) => `${n}. URL no ${total}`,
  processing: 'apstrādā (ffmpeg)',
  doneCount: (done: number) => `paveikts: ${done}`,
  skippedFailed: (skipped: number, failed: number) => `izlaists: ${skipped} · neizdevās: ${failed}`,
  states: {
    queued: 'Gaida',
    planning: 'Sagatavo',
    running: 'Darbojas',
    paused: 'Pauzēts',
    waitingForDecision: 'Gaida jūsu atbildi',
    done: 'Pabeigts',
    doneWithErrors: 'Pabeigts ar kļūdām',
    failed: 'Neizdevās',
    cancelled: 'Atcelts',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => folders(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopēt' : 'Pārvietot'}: ${what} → ${target}${renameTo ? ` kā ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Pārvietot uz atkritni: ${what}` : `Dzēst neatgriezeniski: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Atsaukt pārdēvēšanu: ${what}` : `Pārdēvēt: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupēt failus (${transfer === 'copy' ? 'kopēt' : 'pārvietot'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      trash
        ? `Sakopt ${where}: ${entries(n)} uz atkritni`
        : `Sakopt ${where}: neatgriezeniski dzēst ${entriesAcc(n)}`,
    search: (name: string, where: string) => `Meklēt „${name}”, vieta: ${where}`,
    extract: (what: string, target: string) => `Izvilkt: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} no ${archive}`,
    pack: (what: string, target: string, name: string) => `Pakot: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Izveidot saiti: ${what} → ${target}${renameTo ? ` kā ${renameTo}` : ''}`,
    duplicates: (where: string) => `Atrast dublikātus: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = `${n} ${form(n, { zero: 'dublikātu', one: 'dublikātu', other: 'dublikātus' })}`;
      return action === 'trash'
        ? `Pārvietot ${what} uz atkritni`
        : action === 'permanent'
          ? `Dzēst ${what} neatgriezeniski`
          : `Pārvietot ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo} kontrolsummas: ${what}`,
    verifyChecksums: (file: string) => `Pārbaudīt kontrolsummas: ${file}`,
    compare: (left: string, right: string) => `Salīdzināt ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinhronizēt ${left} ↔ ${right} (${n} ${form(n, {
        zero: 'darbību',
        one: 'darbība',
        other: 'darbības',
      })})`,
    count: (what: string) => `Saskaitīt: ${what}`,
    dirSize: (path: string) => `Mapes lielums: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Diska lietojums: skenēt vēlreiz` : `Diska lietojums: ${what}`,
    volumeOf: (path: string) => `disks, kurā ir ${path}`,
    simulate: (n: number) =>
      `Testa uzdevums (${n} ${form(n, { zero: 'soļu', one: 'solis', other: 'soļi' })})`,
    shell: (command: string, cwd: string) => `Čaula: ${command} (mapē ${cwd})`,
    viewEntry: (path: string) => `Atvērt no arhīva: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Pārvietot' : 'Kopēt'} arhīvā: ${what} → ${target}`,
    archiveDelete: (what: string) => `Dzēst no arhīva: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Izveidot mapi ${name} vietā ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Mainīt atribūtus: ${what}${recursive ? ' kopā ar saturu' : ''}`,
    download: (n: number, target: string) => `Lejupielādēt ${n} URL → ${target}`,
    fetchImage: (target: string) => `Saglabāt attēlu no pārlūka → ${target}`,
    metadata: (what: string) => `Lasīt metadatus: ${what}`,
    molePreview: 'Mole: priekšskatījums',
    moleClean: 'Mole: sakopšana',
    moleInstall: 'Instalēt Mole (Homebrew)',
    metadataInstall: 'Instalēt ExifTool (Homebrew)',
  },
};
