import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiering',
  move: 'flytting',
  delete: 'sletting',
  extract: 'utpakking',
  pack: 'pakking',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Oppgaver',
  jobsTitle: 'Oppgaver',
  noJobs: 'Ingen oppgaver.',
  pause: 'Pause',
  resume: 'Fortsett',
  cancel: 'Avbryt',
  answer: 'Svar…',
  clearFinished: 'Fjern ferdige',
  details: 'Detaljer',
  colStatus: 'Status',
  colProgress: 'Framdrift',
  colBar: 'Fullført',
  colAction: 'Oppgave',
  colButtons: 'Handlinger',
  detailsOf: (title: string) => `Detaljer: ${title}`,
  selectHint: 'Klikk på en oppgave for å se detaljene.',
  close: 'Lukk',
  errors: (n: number) => (n === 1 ? '1 feil' : `${n} feil`),
  moreErrors: (n: number) => `… og ${n} til`,
  copyError: 'Klikk for å kopiere feilen',
  errorCopied: 'Feilen er kopiert til utklippstavlen',
  conflictTitle: 'Filen finnes allerede',
  conflictIntro: 'Målmappen inneholder allerede en fil med dette navnet.',
  readOnlyTitle: 'Skrivebeskyttet',
  readOnlyIntro: 'Dette elementet er skrivebeskyttet. Vil du slette det likevel?',
  entry: 'Element',
  source: 'Ny',
  target: 'Eksisterende',
  overwrite: 'Overskriv',
  skip: 'Hopp over',
  rename: 'Endre navn',
  newer: 'Overskriv hvis nyere',
  cancelJob: 'Avbryt kopiering',
  applyToAll: 'Bruk for alle videre konflikter',
  newName: 'Nytt navn',
  later: 'Senere',
  diskFullHint: 'Frigjør litt plass, og velg deretter Fortsett – eller avbryt.',
  copyTitle: 'Kopier',
  copyMessage: (n: number) => (n === 1 ? 'Kopier 1 element til' : `Kopier ${n} elementer til`),
  copyConfirm: 'Kopier',
  nothingToCopy: 'Ingenting å kopiere – merk elementer eller sett markøren på ett.',
  noTarget: 'Det andre panelet viser ingen mappe.',
  quitTitle: 'Oppgaver kjører',
  quitMessage: (n: number) =>
    n === 1
      ? '1 oppgave kjører fortsatt. Vil du avbryte den og avslutte?'
      : `${n} oppgaver kjører fortsatt. Vil du avbryte dem og avslutte?`,
  quitConfirm: 'Avbryt oppgavene og avslutt',
  startNow: 'Start nå',
  startNowTitle: 'Starte nå?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Denne oppgaven arbeider med de samme filene eller mappene som en annen uferdig oppgave:'
      : `Denne oppgaven arbeider med de samme filene eller mappene som ${n} andre uferdige oppgaver:`,
  startNowDetail:
    'Hvis begge kjører samtidig, kan de komme i veien for hverandre – for eksempel kan en fil bli flyttet mens den kopieres.',
  startNowConfirm: 'Start likevel',
  undo: 'Angre',
  undoLabel: (title: string) => `Angre: ${title}`,
  retry: 'Prøv igjen',
  retryLabel: (title: string) => `Prøv igjen: ${title}`,
  retryFailed: 'Prøv mislykkede igjen',
  retryFailedLabel: (title: string) => `Prøv de mislykkede elementene igjen: ${title}`,
  retryRefused: (reason: string) => `Oppgaven kunne ikke prøves på nytt: ${reason}`,
  of: (done: string, total: string) => `${done} av ${total}`,
  conflictHint: 'Alt+bokstav velger · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'O', 'verskriv'],
    skip: ['', 'H', 'opp over'],
    rename: ['', 'E', 'ndre navn…'],
    newer: ['Overskriv hvis ', 'n', 'yere'],
    deleteAnyway: ['', 'S', 'lett likevel'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'A', `vbryt ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} fullført · ${skipped} hoppet over · ${failed} mislykket`,
  left: (time: string) => `${time} igjen`,
  urlOf: (n: number, total: number) => `URL ${n} av ${total}`,
  processing: 'behandler (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `${done} fullført`,
  skippedFailed: (skipped: number, failed: number) =>
    `${skipped} hoppet over · ${failed} mislykket`,
  states: {
    queued: 'Venter',
    planning: 'Forbereder',
    running: 'Kjører',
    paused: 'På pause',
    waitingForDecision: 'Venter på svaret ditt',
    done: 'Fullført',
    doneWithErrors: 'Fullført med feil',
    failed: 'Mislykket',
    cancelled: 'Avbrutt',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
    folders: (n: number) => (n === 1 ? '1 mappe' : `${n} mapper`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopier' : 'Flytt'} ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Flytt ${what} til papirkurven` : `Slett ${what} permanent`,
    rename: (what: string, undo: boolean) =>
      undo ? `Angre navneendringen av ${what}` : `Endre navn på ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupper filer: ${transfer === 'copy' ? 'Kopier' : 'Flytt'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Rydd i ${where}: ${n === 1 ? '1 element' : `${n} elementer`} ${trash ? 'til papirkurven' : 'slettes permanent'}`,
    search: (name: string, where: string) => `Søk etter «${name}» i ${where}`,
    extract: (what: string, target: string) => `Pakk ut ${what} → ${target}`,
    entriesOf: (n: number, archive: string) =>
      `${n} ${n === 1 ? 'element' : 'elementer'} fra ${archive}`,
    pack: (what: string, target: string, name: string) => `Pakk ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Lenk ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    duplicates: (where: string) => `Finn duplikater i ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Fjern ${n === 1 ? '1 duplikat' : `${n} duplikater`} ${
        action === 'trash'
          ? 'til papirkurven'
          : action === 'permanent'
            ? 'permanent'
            : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo}-kontrollsummer for ${what}`,
    verifyChecksums: (file: string) => `Verifiser kontrollsummene i ${file}`,
    compare: (left: string, right: string) => `Sammenlign ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synkroniser ${left} ↔ ${right} (${n === 1 ? '1 operasjon' : `${n} operasjoner`})`,
    count: (what: string) => `Tell ${what}`,
    dirSize: (path: string) => `Mappestørrelsen til ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Diskbruk: skann på nytt` : `Diskbruk for ${what}`,
    volumeOf: (path: string) => `stasjonen til ${path}`,
    simulate: (n: number) => `Testoppgave (${n} trinn)`,
    shell: (command: string, cwd: string) => `Skall: ${command} (i ${cwd})`,
    viewEntry: (path: string) => `Åpne fra arkivet: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Flytt' : 'Kopier'} ${what} til ${target}`,
    archiveDelete: (what: string) => `Fjern ${what} fra arkivet`,
    archiveMkdir: (name: string, parent: string) => `Opprett mappen ${name} i ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Endre attributtene for ${what}${recursive ? ' med innhold' : ''}`,
    download: (n: number, target: string) =>
      `Last ned ${n === 1 ? '1 URL' : `${n} URL-er`} → ${target}`,
    fetchImage: (target: string) => `Lagre bilde fra nettleseren → ${target}`,
    metadata: (what: string) => `Les metadata for ${what}`,
    molePreview: 'Mole: forhåndsvisning',
    moleClean: 'Mole: rydd opp',
    moleInstall: 'Installer Mole (Homebrew)',
    metadataInstall: 'Installer ExifTool (Homebrew)',
  },
};
