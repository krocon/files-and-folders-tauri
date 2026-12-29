import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopeerimine',
  move: 'teisaldamine',
  delete: 'kustutamine',
  extract: 'lahtipakkimine',
  pack: 'pakkimine',
};

const entries = (n: number) => (n === 1 ? '1 kirje' : `${n} kirjet`);

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Tegumid',
  jobsTitle: 'Tegumid',
  noJobs: 'Tegumeid pole.',
  pause: 'Peata',
  resume: 'Jätka',
  cancel: 'Katkesta',
  answer: 'Vasta…',
  clearFinished: 'Eemalda lõpetatud',
  details: 'Üksikasjad',
  colStatus: 'Olek',
  colProgress: 'Edenemine',
  colBar: 'Tehtud',
  colAction: 'Tegum',
  colButtons: 'Toimingud',
  detailsOf: (title: string) => `Üksikasjad – ${title}`,
  selectHint: 'Üksikasjade nägemiseks klõpsake tegumit.',
  close: 'Sule',
  errors: (n: number) => `${n} viga`,
  moreErrors: (n: number) => `… ja veel ${n}`,
  copyError: 'Klõpsake vea kopeerimiseks',
  errorCopied: 'Viga kopeeriti lõikelauale',
  conflictTitle: 'Fail on juba olemas',
  conflictIntro: 'Sihtkaustas on juba selle nimega fail.',
  readOnlyTitle: 'Kirjutuskaitstud',
  readOnlyIntro: 'See kirje on kirjutuskaitstud. Kas kustutada see ikkagi?',
  entry: 'Kirje',
  source: 'Uus',
  target: 'Olemasolev',
  overwrite: 'Kirjuta üle',
  skip: 'Jäta vahele',
  rename: 'Nimeta ümber',
  newer: 'Kirjuta üle, kui uuem',
  cancelJob: 'Katkesta kopeerimine',
  applyToAll: 'Rakenda kõigile järgmistele konfliktidele',
  newName: 'Uus nimi',
  later: 'Hiljem',
  diskFullHint: 'Vabastage ruumi ja valige „Jätka” – või katkestage.',
  copyTitle: 'Kopeerimine',
  copyMessage: (n: number) => `Kopeeri ${entries(n)} kausta`,
  copyConfirm: 'Kopeeri',
  nothingToCopy: 'Pole midagi kopeerida – märkige kirjed või viige kursor mõnele kirjele.',
  noTarget: 'Teine paneel ei näita ühtegi kausta.',
  quitTitle: 'Tegumid töötavad',
  quitMessage: (n: number) =>
    n === 1
      ? '1 tegum töötab veel. Kas katkestada see ja väljuda?'
      : `${n} tegumit töötab veel. Kas katkestada need ja väljuda?`,
  quitConfirm: 'Katkesta tegumid ja välju',
  startNow: 'Alusta kohe',
  startNowTitle: 'Kas alustada kohe?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'See tegum kasutab samu faile või kaustu nagu teine lõpetamata tegum:'
      : `See tegum kasutab samu faile või kaustu nagu veel ${n} lõpetamata tegumit:`,
  startNowDetail:
    'Korraga töötades võivad need üksteist segada – näiteks võidakse fail teisaldada ajal, mil seda alles kopeeritakse.',
  startNowConfirm: 'Alusta ikkagi',
  undo: 'Võta tagasi',
  undoLabel: (title: string) => `Võta tagasi – ${title}`,
  retry: 'Proovi uuesti',
  retryLabel: (title: string) => `Proovi uuesti – ${title}`,
  retryFailed: 'Proovi nurjunuid uuesti',
  retryFailedLabel: (title: string) => `Proovi nurjunud kirjeid uuesti – ${title}`,
  retryRefused: (reason: string) => `Tegumit ei saanud uuesti proovida: ${reason}`,
  of: (done: string, total: string) => `${done} / ${total}`,
  conflictHint: 'Alt+täht valib · Esc:',
  conflictKeys: {
    overwrite: ['', 'K', 'irjuta üle'],
    skip: ['', 'J', 'äta vahele'],
    rename: ['', 'N', 'imeta ümber…'],
    newer: ['Kirjuta üle, kui ', 'u', 'uem'],
    deleteAnyway: ['Kustuta ', 'i', 'kkagi'],
    cancel: (kind: CancelKind) => ['K', 'a', `tkesta ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `valmis: ${done} · vahele jäetud: ${skipped} · nurjunud: ${failed}`,
  left: (time: string) => `jäänud ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} / ${total}`,
  processing: 'töötlemine (ffmpeg)',
  doneCount: (done: number) => `valmis: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `vahele jäetud: ${skipped} · nurjunud: ${failed}`,
  states: {
    queued: 'Ootel',
    planning: 'Ettevalmistamine',
    running: 'Töötab',
    paused: 'Peatatud',
    waitingForDecision: 'Ootab teie vastust',
    done: 'Valmis',
    doneWithErrors: 'Valmis, esines vigu',
    failed: 'Nurjus',
    cancelled: 'Katkestatud',
  } satisfies Record<JobState, string>,
  titles: {
    entries,
    folders: (n: number) => `${n} ${n === 1 ? 'kaust' : 'kausta'}`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopeerimine' : 'Teisaldamine'}: ${what} → ${target}${renameTo ? ` (uus nimi: ${renameTo})` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Teisaldamine prügikasti: ${what}` : `Jäädav kustutamine: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Ümbernimetamise tagasivõtmine: ${what}` : `Ümbernimetamine: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Failide rühmitamine (${transfer === 'copy' ? 'kopeerimine' : 'teisaldamine'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Korrastamine: ${where} – ${trash ? 'teisaldamine prügikasti' : 'jäädav kustutamine'}: ${entries(n)}`,
    search: (name: string, where: string) => `Otsing: „${name}” – ${where}`,
    extract: (what: string, target: string) => `Lahtipakkimine: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} arhiivist ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Pakkimine: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Lingi loomine: ${what} → ${target}${renameTo ? ` (nimi: ${renameTo})` : ''}`,
    duplicates: (where: string) => `Duplikaatide otsing: ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `${
        action === 'trash'
          ? 'Teisaldamine prügikasti'
          : action === 'permanent'
            ? 'Jäädav kustutamine'
            : 'Teisaldamine'
      }: ${n === 1 ? '1 duplikaat' : `${n} duplikaati`}${action === 'trash' || action === 'permanent' ? '' : ` → ${target}`}`,
    checksum: (what: string, algo: string) => `Kontrollsummad (${algo}): ${what}`,
    verifyChecksums: (file: string) => `Kontrollsummade kontrollimine: ${file}`,
    compare: (left: string, right: string) => `Võrdlemine: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sünkroonimine: ${left} ↔ ${right} (${n === 1 ? '1 toiming' : `${n} toimingut`})`,
    count: (what: string) => `Loendamine: ${what}`,
    dirSize: (path: string) => `Kausta suurus: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? 'Kettakasutus: uus skannimine' : `Kettakasutus: ${what}`,
    volumeOf: (path: string) => `draiv, millel asub ${path}`,
    simulate: (n: number) => `Testtegum (${n} ${n === 1 ? 'samm' : 'sammu'})`,
    shell: (command: string, cwd: string) => `Kest: ${command} (kaustas ${cwd})`,
    viewEntry: (path: string) => `Avamine arhiivist: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Teisaldamine' : 'Kopeerimine'} arhiivi: ${what} → ${target}`,
    archiveDelete: (what: string) => `Eemaldamine arhiivist: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Kausta loomine: ${name} (asukoht: ${parent})`,
    attributes: (what: string, recursive: boolean) =>
      `Atribuutide muutmine: ${what}${recursive ? ' koos sisuga' : ''}`,
    download: (n: number, target: string) =>
      `Allalaadimine: ${n === 1 ? '1 URL' : `${n} URL-i`} → ${target}`,
    fetchImage: (target: string) => `Pildi salvestamine brauserist → ${target}`,
    metadata: (what: string) => `Metaandmete lugemine: ${what}`,
    molePreview: 'Mole: eelvaade',
    moleClean: 'Mole: puhastamine',
    moleInstall: 'Mole’i installimine (Homebrew)',
    metadataInstall: 'ExifTooli installimine (Homebrew)',
  },
};
