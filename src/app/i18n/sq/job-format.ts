import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopjimin',
  move: 'zhvendosjen',
  delete: 'fshirjen',
  extract: 'nxjerrjen',
  pack: 'paketimin',
};

const entries = (n: number) => (n === 1 ? '1 element' : `${n} elemente`);

const duplicates = (n: number) => (n === 1 ? '1 dublikatë' : `${n} dublikata`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Detyrat',
  jobsTitle: 'Detyrat',
  noJobs: 'Nuk ka detyra.',
  pause: 'Pauzë',
  resume: 'Vazhdo',
  cancel: 'Anulo',
  answer: 'Përgjigju…',
  clearFinished: 'Hiq të përfunduarat',
  details: 'Detajet',
  colStatus: 'Gjendja',
  colProgress: 'Ecuria',
  colBar: 'Kryer',
  colAction: 'Detyra',
  colButtons: 'Veprime',
  detailsOf: (title: string) => `Detajet: ${title}`,
  selectHint: 'Klikoni mbi një detyrë për të parë detajet e saj.',
  close: 'Mbyll',
  errors: (n: number) => (n === 1 ? '1 gabim' : `${n} gabime`),
  moreErrors: (n: number) => (n === 1 ? '… dhe 1 tjetër' : `… dhe ${n} të tjera`),
  copyError: 'Klikoni për të kopjuar gabimin',
  errorCopied: 'Gabimi u kopjua në kujtesën e fragmenteve',
  conflictTitle: 'Skedari ekziston tashmë',
  conflictIntro: 'Dosja e destinacionit përmban tashmë një skedar me këtë emër.',
  readOnlyTitle: 'I mbrojtur nga shkrimi',
  readOnlyIntro: 'Ky element është i mbrojtur nga shkrimi. Ta fshij gjithsesi?',
  entry: 'Elementi',
  source: 'I ri',
  target: 'Ekzistues',
  overwrite: 'Mbishkruaj',
  skip: 'Kapërce',
  rename: 'Riemërto',
  newer: 'Mbishkruaj nëse është më i ri',
  cancelJob: 'Anulo kopjimin',
  applyToAll: 'Zbato për të gjitha konfliktet e tjera',
  newName: 'Emri i ri',
  later: 'Më vonë',
  diskFullHint: 'Lironi pak hapësirë, pastaj zgjidhni „Vazhdo“ – ose anuloni.',
  copyTitle: 'Kopjo',
  copyMessage: (n: number) => (n === 1 ? 'Kopjo 1 element në' : `Kopjo ${n} elemente në`),
  copyConfirm: 'Kopjo',
  nothingToCopy: 'Nuk ka asgjë për të kopjuar – shënoni elemente ose vendosni kursorin te një.',
  noTarget: 'Paneli tjetër nuk shfaq asnjë dosje.',
  quitTitle: 'Ka detyra që po kryhen',
  quitMessage: (n: number) =>
    n === 1
      ? '1 detyrë po kryhet ende. Të anulohet dhe të mbyllet aplikacioni?'
      : `${n} detyra po kryhen ende. Të anulohen dhe të mbyllet aplikacioni?`,
  quitConfirm: 'Anulo detyrat dhe dil',
  startNow: 'Nis tani',
  startNowTitle: 'Të niset tani?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Kjo detyrë punon me të njëjtët skedarë ose dosje si një detyrë tjetër e papërfunduar:'
      : `Kjo detyrë punon me të njëjtët skedarë ose dosje si ${n} detyra të tjera të papërfunduara:`,
  startNowDetail:
    'Nëse kryhen njëkohësisht, mund ta pengojnë njëra-tjetrën – për shembull, një skedar mund të zhvendoset ndërkohë që po kopjohet.',
  startNowConfirm: 'Nis gjithsesi',
  undo: 'Zhbëj',
  undoLabel: (title: string) => `Zhbëj: ${title}`,
  retry: 'Provo përsëri',
  retryLabel: (title: string) => `Provo përsëri: ${title}`,
  retryFailed: 'Provo përsëri të dështuarat',
  retryFailedLabel: (title: string) => `Provo përsëri elementet e dështuara: ${title}`,
  retryRefused: (reason: string) => `Detyra nuk u provua dot përsëri: ${reason}`,
  of: (done: string, total: string) => `${done} nga ${total}`,
  conflictHint: 'Alt+shkronja zgjedh · Esc:',
  conflictKeys: {
    overwrite: ['', 'M', 'bishkruaj'],
    skip: ['', 'K', 'apërce'],
    rename: ['', 'R', 'iemërto…'],
    newer: ['Mbishkruaj ', 'n', 'ëse është më i ri'],
    deleteAnyway: ['', 'F', 'shi gjithsesi'],
    cancel: (kind: CancelKind) => ['', 'A', `nulo ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `kryer: ${done} · kapërcyer: ${skipped} · dështuar: ${failed}`,
  left: (time: string) => `edhe ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} nga ${total}`,
  processing: 'po përpunohet (ffmpeg)',
  doneCount: (done: number) => `kryer: ${done}`,
  skippedFailed: (skipped: number, failed: number) => `kapërcyer: ${skipped} · dështuar: ${failed}`,
  states: {
    queued: 'Në pritje',
    planning: 'Po përgatitet',
    running: 'Po kryhet',
    paused: 'Në pauzë',
    waitingForDecision: 'Pret përgjigjen tuaj',
    done: 'Kryer',
    doneWithErrors: 'Kryer me gabime',
    failed: 'Dështoi',
    cancelled: 'Anuluar',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => `${n} dosje`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopjo' : 'Zhvendos'} ${what} → ${target}${renameTo ? ` me emrin ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Zhvendos ${what} në kosh` : `Fshi ${what} përgjithmonë`,
    rename: (what: string, undo: boolean) =>
      undo ? `Zhbëj riemërtimin: ${what}` : `Riemërto ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupo skedarët: ${transfer === 'copy' ? 'Kopjo' : 'Zhvendos'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Pastro ${where}: ${entries(n)} ${trash ? 'në kosh' : 'përgjithmonë'}`,
    search: (name: string, where: string) => `Kërko „${name}“ në ${where}`,
    extract: (what: string, target: string) => `Nxirr ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} nga ${archive}`,
    pack: (what: string, target: string, name: string) => `Paketo ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Krijo lidhje për ${what} → ${target}${renameTo ? ` me emrin ${renameTo}` : ''}`,
    duplicates: (where: string) => `Gjej dublikatat në ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Zhvendos ${duplicates(n)} në kosh`
        : action === 'permanent'
          ? `Fshi ${duplicates(n)} përgjithmonë`
          : `Zhvendos ${duplicates(n)} → ${target}`,
    checksum: (what: string, algo: string) => `Shumat e kontrollit ${algo} për ${what}`,
    verifyChecksums: (file: string) => `Verifiko shumat e kontrollit nga ${file}`,
    compare: (left: string, right: string) => `Krahaso ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinkronizo ${left} ↔ ${right} (${n === 1 ? '1 veprim' : `${n} veprime`})`,
    count: (what: string) => `Numëro ${what}`,
    dirSize: (path: string) => `Madhësia e dosjes ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Përdorimi i diskut: skano përsëri` : `Përdorimi i diskut: ${what}`,
    volumeOf: (path: string) => `disku me ${path}`,
    simulate: (n: number) => `Detyrë prove (${n} hapa)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (në ${cwd})`,
    viewEntry: (path: string) => `Hap nga arkivi: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Zhvendos' : 'Kopjo'} ${what} në ${target}`,
    archiveDelete: (what: string) => `Hiq ${what} nga arkivi`,
    archiveMkdir: (name: string, parent: string) => `Krijo dosjen ${name} në ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Ndrysho atributet për ${what}${recursive ? ' dhe përmbajtjen' : ''}`,
    download: (n: number, target: string) => `Shkarko ${n} URL → ${target}`,
    fetchImage: (target: string) => `Ruaj imazhin nga shfletuesi → ${target}`,
    metadata: (what: string) => `Lexo metadatat për ${what}`,
    molePreview: 'Mole: pamja paraprake',
    moleClean: 'Mole: pastrimi',
    moleInstall: 'Instalo Mole (Homebrew)',
    metadataInstall: 'Instalo ExifTool (Homebrew)',
  },
};
