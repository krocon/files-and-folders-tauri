import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiatzeari',
  move: 'eramateari',
  delete: 'ezabatzeari',
  extract: 'erauzteari',
  pack: 'paketatzeari',
};

const entries = (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Atazak',
  jobsTitle: 'Atazak',
  noJobs: 'Ez dago atazarik.',
  pause: 'Pausatu',
  resume: 'Jarraitu',
  cancel: 'Utzi',
  answer: 'Erantzun…',
  clearFinished: 'Kendu amaitutakoak',
  details: 'Xehetasunak',
  colStatus: 'Egoera',
  colProgress: 'Aurrerapena',
  colBar: 'Eginda',
  colAction: 'Ataza',
  colButtons: 'Ekintzak',
  detailsOf: (title: string) => `Xehetasunak: ${title}`,
  selectHint: 'Egin klik ataza batean haren xehetasunak ikusteko.',
  close: 'Itxi',
  errors: (n: number) => (n === 1 ? 'errore 1' : `${n} errore`),
  moreErrors: (n: number) => `… eta beste ${n}`,
  copyError: 'Egin klik errorea kopiatzeko',
  errorCopied: 'Errorea arbelera kopiatu da',
  conflictTitle: 'Fitxategia badago lehendik',
  conflictIntro: 'Helburu-karpetak badu lehendik izen hau duen fitxategi bat.',
  readOnlyTitle: 'Idazketaren aurka babestuta',
  readOnlyIntro: 'Sarrera hau idazketaren aurka babestuta dago. Hala ere ezabatu?',
  entry: 'Sarrera',
  source: 'Berria',
  target: 'Lehendik dagoena',
  overwrite: 'Gainidatzi',
  skip: 'Saltatu',
  rename: 'Berrizendatu',
  newer: 'Gainidatzi berriagoa bada',
  cancelJob: 'Utzi kopiatzeari',
  applyToAll: 'Aplikatu hurrengo gatazka guztiei',
  newName: 'Izen berria',
  later: 'Geroago',
  diskFullHint: 'Egin lekua diskoan eta aukeratu Jarraitu – edo utzi bertan behera.',
  copyTitle: 'Kopiatu',
  copyMessage: (n: number) => `Kopiatu ${entries(n)} hona`,
  copyConfirm: 'Kopiatu',
  nothingToCopy: 'Ez dago ezer kopiatzeko – markatu sarrerak edo jarri kurtsorea batean.',
  noTarget: 'Beste panelak ez du karpetarik erakusten.',
  quitTitle: 'Atazak exekutatzen ari dira',
  quitMessage: (n: number) =>
    n === 1
      ? 'Ataza 1 exekutatzen ari da oraindik. Bertan behera utzi eta irten?'
      : `${n} ataza exekutatzen ari dira oraindik. Bertan behera utzi eta irten?`,
  quitConfirm: 'Utzi atazak bertan behera eta irten',
  startNow: 'Hasi orain',
  startNowTitle: 'Orain hasi?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Ataza honek amaitu gabeko beste ataza baten fitxategi edo karpeta berak erabiltzen ditu:'
      : `Ataza honek amaitu gabeko beste ${n} atazaren fitxategi edo karpeta berak erabiltzen ditu:`,
  startNowDetail:
    'Aldi berean exekutatzen badira, elkar oztopa dezakete – adibidez, fitxategi bat eraman daiteke kopiatzen ari den bitartean.',
  startNowConfirm: 'Hasi hala ere',
  undo: 'Desegin',
  undoLabel: (title: string) => `Desegin: ${title}`,
  retry: 'Saiatu berriro',
  retryLabel: (title: string) => `Saiatu berriro: ${title}`,
  retryFailed: 'Saiatu berriro huts egindakoak',
  retryFailedLabel: (title: string) => `Saiatu berriro huts egindako sarrerak: ${title}`,
  retryRefused: (reason: string) => `Ezin izan da ataza berriro saiatu: ${reason}`,
  of: (done: string, total: string) => `${done} / ${total}`,
  conflictHint: 'Alt+letra: aukeratu · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'G', 'ainidatzi'],
    skip: ['', 'S', 'altatu'],
    rename: ['', 'B', 'errizendatu…'],
    newer: ['Gainidatzi be', 'r', 'riagoa bada'],
    deleteAnyway: ['', 'E', 'zabatu hala ere'],
    cancel: (kind: CancelKind) => ['', 'U', `tzi ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `eginda: ${done} · saltatuta: ${skipped} · huts eginda: ${failed}`,
  left: (time: string) => `${time} falta dira`,
  urlOf: (n: number, total: number) => `URLa ${n} / ${total}`,
  processing: 'prozesatzen (ffmpeg)',
  doneCount: (done: number) => `eginda: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `saltatuta: ${skipped} · huts eginda: ${failed}`,
  states: {
    queued: 'Zain',
    planning: 'Prestatzen',
    running: 'Exekutatzen',
    paused: 'Pausatuta',
    waitingForDecision: 'Zure erantzunaren zain',
    done: 'Eginda',
    doneWithErrors: 'Eginda, erroreekin',
    failed: 'Huts egin du',
    cancelled: 'Bertan behera utzita',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => `${n} karpeta`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiatu' : 'Eraman'}: ${what} → ${target}${renameTo ? ` (izen berria: ${renameTo})` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Eraman zakarrontzira: ${what}` : `Ezabatu betiko: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Desegin berrizendatzea: ${what}` : `Berrizendatu: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Taldekatu fitxategiak: ${transfer === 'copy' ? 'kopiatu' : 'eraman'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Garbitu ${where}: ${entries(n)} ${trash ? 'zakarrontzira' : 'betiko ezabatu'}`,
    search: (name: string, where: string) => `Bilatu “${name}” hemen: ${where}`,
    extract: (what: string, target: string) => `Erauzi: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${archive} artxiboko ${n} sarrera`,
    pack: (what: string, target: string, name: string) => `Paketatu: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Estekatu: ${what} → ${target}${renameTo ? ` (izen berria: ${renameTo})` : ''}`,
    duplicates: (where: string) => `Bilatu bikoiztuak hemen: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Kendu ${n === 1 ? 'bikoiztu 1' : `${n} bikoiztu`} ${
        action === 'trash'
          ? '(zakarrontzira)'
          : action === 'permanent'
            ? '(betiko ezabatu)'
            : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo} kontrol-baturak: ${what}`,
    verifyChecksums: (file: string) => `Egiaztatu kontrol-baturak: ${file}`,
    compare: (left: string, right: string) => `Konparatu ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinkronizatu ${left} ↔ ${right} (${n === 1 ? 'eragiketa 1' : `${n} eragiketa`})`,
    count: (what: string) => `Zenbatu: ${what}`,
    dirSize: (path: string) => `Karpetaren tamaina: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Disko-erabilera: eskaneatu berriro` : `Disko-erabilera: ${what}`,
    volumeOf: (path: string) => `${path} duen unitatea`,
    simulate: (n: number) => `Probako ataza (${n} urrats)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (hemen: ${cwd})`,
    viewEntry: (path: string) => `Ireki artxibotik: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Eraman' : 'Kopiatu'} artxibora: ${what} → ${target}`,
    archiveDelete: (what: string) => `Kendu artxibotik: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Sortu ${name} karpeta hemen: ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Aldatu atributuak: ${what}${recursive ? ', edukia barne' : ''}`,
    download: (n: number, target: string) =>
      `Deskargatu ${n === 1 ? 'URL 1' : `${n} URL`} → ${target}`,
    fetchImage: (target: string) => `Gorde nabigatzaileko irudia → ${target}`,
    metadata: (what: string) => `Irakurri metadatuak: ${what}`,
    molePreview: 'Mole: aurrebista',
    moleClean: 'Mole: garbitu',
    moleInstall: 'Instalatu Mole (Homebrew)',
    metadataInstall: 'Instalatu ExifTool (Homebrew)',
  },
};
