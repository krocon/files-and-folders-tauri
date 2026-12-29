import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopieringen',
  move: 'flytten',
  delete: 'borttagningen',
  extract: 'extraheringen',
  pack: 'packningen',
};

const entries = (n: number) => `${n} objekt`;

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Uppgifter',
  jobsTitle: 'Uppgifter',
  noJobs: 'Inga uppgifter.',
  pause: 'Pausa',
  resume: 'Fortsätt',
  cancel: 'Avbryt',
  answer: 'Svara…',
  clearFinished: 'Ta bort slutförda',
  details: 'Detaljer',
  colStatus: 'Status',
  colProgress: 'Förlopp',
  colBar: 'Klart',
  colAction: 'Uppgift',
  colButtons: 'Åtgärder',
  detailsOf: (title: string) => `Detaljer: ${title}`,
  selectHint: 'Klicka på en uppgift för att se detaljerna.',
  close: 'Stäng',
  errors: (n: number) => `${n} fel`,
  moreErrors: (n: number) => `… och ${n} till`,
  copyError: 'Klicka för att kopiera felet',
  errorCopied: 'Felet har kopierats till Urklipp',
  conflictTitle: 'Filen finns redan',
  conflictIntro: 'Målmappen innehåller redan en fil med det här namnet.',
  readOnlyTitle: 'Skrivskyddat',
  readOnlyIntro: 'Objektet är skrivskyddat. Vill du ta bort det ändå?',
  entry: 'Objekt',
  source: 'Ny',
  target: 'Befintlig',
  overwrite: 'Skriv över',
  skip: 'Hoppa över',
  rename: 'Byt namn',
  newer: 'Skriv över om nyare',
  cancelJob: 'Avbryt kopieringen',
  applyToAll: 'Använd för alla följande konflikter',
  newName: 'Nytt namn',
  later: 'Senare',
  diskFullHint: 'Frigör utrymme och välj sedan Fortsätt – eller avbryt.',
  copyTitle: 'Kopiera',
  copyMessage: (n: number) => `Kopiera ${entries(n)} till`,
  copyConfirm: 'Kopiera',
  nothingToCopy: 'Inget att kopiera – markera objekt eller placera markören på ett.',
  noTarget: 'Den andra panelen visar ingen mapp.',
  quitTitle: 'Uppgifter pågår',
  quitMessage: (n: number) =>
    n === 1
      ? '1 uppgift pågår fortfarande. Vill du avbryta den och avsluta?'
      : `${n} uppgifter pågår fortfarande. Vill du avbryta dem och avsluta?`,
  quitConfirm: 'Avbryt uppgifterna och avsluta',
  startNow: 'Starta nu',
  startNowTitle: 'Vill du starta nu?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Den här uppgiften arbetar med samma filer eller mappar som en annan uppgift som inte är klar:'
      : `Den här uppgiften arbetar med samma filer eller mappar som ${n} andra uppgifter som inte är klara:`,
  startNowDetail:
    'Om de körs samtidigt kan de störa varandra – till exempel kan en fil flyttas medan den kopieras.',
  startNowConfirm: 'Starta ändå',
  undo: 'Ångra',
  undoLabel: (title: string) => `Ångra: ${title}`,
  retry: 'Försök igen',
  retryLabel: (title: string) => `Försök igen: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Försök igen med misslyckade',
  retryFailedLabel: (title: string) => `Försök igen med de misslyckade objekten: ${title}`,
  retryRefused: (reason: string) => `Det gick inte att försöka igen med uppgiften: ${reason}`,
  of: (done: string, total: string) => `${done} av ${total}`,
  conflictHint: 'Alt+bokstav väljer · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'S', 'kriv över'],
    skip: ['', 'H', 'oppa över'],
    rename: ['', 'B', 'yt namn…'],
    newer: ['Skriv över om ', 'n', 'yare'],
    deleteAnyway: ['', 'T', 'a bort ändå'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'A', `vbryt ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} klara · ${skipped} överhoppade · ${failed} misslyckade`,
  left: (time: string) => `${time} kvar`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} av ${total}`,
  processing: 'bearbetar (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `${done} klara`,
  skippedFailed: (skipped: number, failed: number) =>
    `${skipped} överhoppade · ${failed} misslyckade`,
  states: {
    queued: 'Väntar',
    planning: 'Förbereder',
    running: 'Pågår',
    paused: 'Pausad',
    waitingForDecision: 'Väntar på ditt svar',
    done: 'Klar',
    doneWithErrors: 'Klar med fel',
    failed: 'Misslyckades',
    cancelled: 'Avbruten',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => (n === 1 ? '1 mapp' : `${n} mappar`),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiera' : 'Flytta'} ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Flytta ${what} till papperskorgen` : `Ta bort ${what} permanent`,
    rename: (what: string, undo: boolean) =>
      undo ? `Ångra namnbyte: ${what}` : `Byt namn på ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Gruppera filer: ${transfer === 'copy' ? 'Kopiera' : 'Flytta'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Städa ${where}: ${trash ? `flytta ${entries(n)} till papperskorgen` : `ta bort ${entries(n)} permanent`}`,
    search: (name: string, where: string) => `Sök ”${name}” i ${where}`,
    extract: (what: string, target: string) => `Extrahera ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} från ${archive}`,
    pack: (what: string, target: string, name: string) => `Packa ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Länka ${what} → ${target}${renameTo ? ` som ${renameTo}` : ''}`,
    duplicates: (where: string) => `Sök dubbletter i ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) => {
      const what = n === 1 ? '1 dubblett' : `${n} dubbletter`;
      return action === 'trash'
        ? `Flytta ${what} till papperskorgen`
        : action === 'permanent'
          ? `Ta bort ${what} permanent`
          : `Flytta ${what} → ${target}`;
    },
    checksum: (what: string, algo: string) => `${algo}-kontrollsummor för ${what}`,
    verifyChecksums: (file: string) => `Verifiera kontrollsummorna i ${file}`,
    compare: (left: string, right: string) => `Jämför ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synkronisera ${left} ↔ ${right} (${n === 1 ? '1 åtgärd' : `${n} åtgärder`})`,
    count: (what: string) => `Räkna ${what}`,
    dirSize: (path: string) => `Mappstorlek för ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Diskanvändning: sök igenom igen` : `Diskanvändning för ${what}`,
    volumeOf: (path: string) => `enheten med ${path}`,
    simulate: (n: number) => `Testuppgift (${n} steg)`,
    shell: (command: string, cwd: string) => `Skal: ${command} (i ${cwd})`,
    viewEntry: (path: string) => `Öppna från arkivet: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Flytta' : 'Kopiera'} ${what} till ${target}`,
    archiveDelete: (what: string) => `Ta bort ${what} från arkivet`,
    archiveMkdir: (name: string, parent: string) => `Skapa mappen ${name} i ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Ändra attribut för ${what}${recursive ? ' med innehåll' : ''}`,
    download: (n: number, target: string) =>
      `Hämta ${n === 1 ? '1 URL' : `${n} URL:er`} → ${target}`,
    fetchImage: (target: string) => `Spara bild från webbläsaren → ${target}`,
    metadata: (what: string) => `Läs metadata för ${what}`,
    molePreview: 'Mole: förhandsgranskning',
    moleClean: 'Mole: städa upp',
    moleInstall: 'Installera Mole (Homebrew)',
    metadataInstall: 'Installera ExifTool (Homebrew)',
  },
};
