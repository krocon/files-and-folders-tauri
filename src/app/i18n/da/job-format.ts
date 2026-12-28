import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiering',
  move: 'flytning',
  delete: 'sletning',
  extract: 'udpakning',
  pack: 'pakning',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Opgaver',
  jobsTitle: 'Opgaver',
  noJobs: 'Ingen opgaver.',
  pause: 'Pause',
  resume: 'Fortsæt',
  cancel: 'Annullér',
  answer: 'Svar…',
  clearFinished: 'Fjern færdige',
  details: 'Detaljer',
  colStatus: 'Status',
  colProgress: 'Fremdrift',
  colBar: 'Udført',
  colAction: 'Opgave',
  colButtons: 'Handlinger',
  detailsOf: (title: string) => `Detaljer: ${title}`,
  selectHint: 'Klik på en opgave for at se detaljerne.',
  close: 'Luk',
  errors: (n: number) => (n === 1 ? '1 fejl' : `${n} fejl`),
  moreErrors: (n: number) => `… og ${n} mere`,
  copyError: 'Klik for at kopiere fejlen',
  errorCopied: 'Fejlen er kopieret til udklipsholderen',
  conflictTitle: 'Filen findes allerede',
  conflictIntro: 'Målmappen indeholder allerede en fil med dette navn.',
  readOnlyTitle: 'Skrivebeskyttet',
  readOnlyIntro: 'Dette element er skrivebeskyttet. Vil du slette det alligevel?',
  entry: 'Element',
  source: 'Ny',
  target: 'Eksisterende',
  overwrite: 'Overskriv',
  skip: 'Spring over',
  rename: 'Omdøb',
  newer: 'Overskriv hvis nyere',
  cancelJob: 'Annullér kopiering',
  applyToAll: 'Anvend på alle følgende konflikter',
  newName: 'Nyt navn',
  later: 'Senere',
  diskFullHint: 'Frigør noget plads, og vælg derefter Fortsæt – eller annullér.',
  copyTitle: 'Kopiér',
  copyMessage: (n: number) => (n === 1 ? 'Kopiér 1 element til' : `Kopiér ${n} elementer til`),
  copyConfirm: 'Kopiér',
  nothingToCopy: 'Intet at kopiere – markér elementer, eller sæt markøren på et.',
  noTarget: 'Det andet panel viser ingen mappe.',
  quitTitle: 'Der kører opgaver',
  quitMessage: (n: number) =>
    n === 1
      ? '1 opgave kører stadig. Vil du annullere den og afslutte?'
      : `${n} opgaver kører stadig. Vil du annullere dem og afslutte?`,
  quitConfirm: 'Annullér opgaver og afslut',
  startNow: 'Start nu',
  startNowTitle: 'Start nu?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Denne opgave arbejder på de samme filer eller mapper som en anden opgave, der ikke er færdig:'
      : `Denne opgave arbejder på de samme filer eller mapper som ${n} andre opgaver, der ikke er færdige:`,
  startNowDetail:
    'Kører de samtidig, kan de komme i vejen for hinanden – for eksempel kan en fil blive flyttet, mens den kopieres.',
  startNowConfirm: 'Start alligevel',
  undo: 'Fortryd',
  undoLabel: (title: string) => `Fortryd: ${title}`,
  retry: 'Prøv igen',
  retryLabel: (title: string) => `Prøv igen: ${title}`,
  retryFailed: 'Prøv mislykkede igen',
  retryFailedLabel: (title: string) => `Prøv de mislykkede elementer igen: ${title}`,
  retryRefused: (reason: string) => `Opgaven kunne ikke prøves igen: ${reason}`,
  of: (done: string, total: string) => `${done} af ${total}`,
  conflictHint: 'Alt+bogstav vælger · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'O', 'verskriv'],
    skip: ['', 'S', 'pring over'],
    rename: ['O', 'm', 'døb…'],
    newer: ['Overskriv hvis ', 'n', 'yere'],
    deleteAnyway: ['S', 'l', 'et alligevel'],
    cancel: (kind: CancelKind) => ['', 'A', `nnullér ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} udført · ${skipped} sprunget over · ${failed} mislykket`,
  left: (time: string) => `${time} tilbage`,
  urlOf: (n: number, total: number) => `URL ${n} af ${total}`,
  processing: 'behandler (ffmpeg)',
  doneCount: (done: number) => `${done} udført`,
  skippedFailed: (skipped: number, failed: number) =>
    `${skipped} sprunget over · ${failed} mislykket`,
  states: {
    queued: 'Venter',
    planning: 'Forbereder',
    running: 'Kører',
    paused: 'På pause',
    waitingForDecision: 'Venter på dit svar',
    done: 'Færdig',
    doneWithErrors: 'Færdig med fejl',
    failed: 'Mislykket',
    cancelled: 'Annulleret',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
    folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiér' : 'Flyt'} ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Flyt ${what} til papirkurven` : `Slet ${what} permanent`,
    rename: (what: string, undo: boolean) =>
      undo ? `Fortryd omdøbning af ${what}` : `Omdøb ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Gruppér filer: ${transfer === 'copy' ? 'Kopiér' : 'Flyt'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Ryd op i ${where}: ${n === 1 ? '1 element' : `${n} elementer`} ${trash ? 'til papirkurven' : 'slettes permanent'}`,
    search: (name: string, where: string) => `Søg efter ”${name}” i ${where}`,
    extract: (what: string, target: string) => `Udpak ${what} → ${target}`,
    entriesOf: (n: number, archive: string) =>
      `${n === 1 ? '1 element' : `${n} elementer`} fra ${archive}`,
    pack: (what: string, target: string, name: string) => `Pak ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Link ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    duplicates: (where: string) => `Find dubletter i ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = n === 1 ? '1 dublet' : `${n} dubletter`;
      return action === 'trash'
        ? `Flyt ${what} til papirkurven`
        : action === 'permanent'
          ? `Slet ${what} permanent`
          : `Flyt ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo}-kontrolsummer for ${what}`,
    verifyChecksums: (file: string) => `Verificér kontrolsummerne i ${file}`,
    compare: (left: string, right: string) => `Sammenlign ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synkronisér ${left} ↔ ${right} (${n === 1 ? '1 handling' : `${n} handlinger`})`,
    count: (what: string) => `Tæl ${what}`,
    dirSize: (path: string) => `Mappestørrelse for ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Diskforbrug: scan igen` : `Diskforbrug for ${what}`,
    volumeOf: (path: string) => `drevet med ${path}`,
    simulate: (n: number) => `Testjob (${n} trin)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (i ${cwd})`,
    viewEntry: (path: string) => `Åbn fra arkivet: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Flyt' : 'Kopiér'} ${what} ind i ${target}`,
    archiveDelete: (what: string) => `Fjern ${what} fra arkivet`,
    archiveMkdir: (name: string, parent: string) => `Opret mappen ${name} i ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Ændr attributter for ${what}${recursive ? ' og indholdet' : ''}`,
    download: (n: number, target: string) =>
      `Download ${n === 1 ? '1 URL' : `${n} URL’er`} → ${target}`,
    fetchImage: (target: string) => `Gem billede fra browseren → ${target}`,
    metadata: (what: string) => `Læs metadata for ${what}`,
    molePreview: 'Mole: forhåndsvisning',
    moleClean: 'Mole: oprydning',
    moleInstall: 'Installér Mole (Homebrew)',
    metadataInstall: 'Installér ExifTool (Homebrew)',
  },
};
