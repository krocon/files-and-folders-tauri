import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, form } from './words';

const CANCEL_WHAT: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiranje',
  move: 'premještanje',
  delete: 'brisanje',
  extract: 'izdvajanje',
  pack: 'pakovanje',
};

/** Titles name the work first ("Kopiranje: …"), so that names keep their form. */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Zadaci',
  jobsTitle: 'Zadaci',
  noJobs: 'Nema zadataka.',
  pause: 'Pauziraj',
  resume: 'Nastavi',
  cancel: 'Otkaži',
  answer: 'Odgovori…',
  clearFinished: 'Ukloni završene',
  details: 'Detalji',
  colStatus: 'Stanje',
  colProgress: 'Napredak',
  colBar: 'Završeno',
  colAction: 'Zadatak',
  colButtons: 'Akcije',
  detailsOf: (title: string) => `Detalji: ${title}`,
  selectHint: 'Kliknite na zadatak da biste vidjeli detalje.',
  close: 'Zatvori',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… i još ${n}`,
  copyError: 'Kliknite da kopirate grešku',
  errorCopied: 'Greška je kopirana u međuspremnik',
  conflictTitle: 'Datoteka već postoji',
  conflictIntro: 'Odredišna fascikla već sadrži datoteku s ovim imenom.',
  readOnlyTitle: 'Zaštićeno od pisanja',
  readOnlyIntro: 'Ova stavka je zaštićena od pisanja. Ipak je izbrisati?',
  entry: 'Stavka',
  source: 'Nova',
  target: 'Postojeća',
  overwrite: 'Prepiši',
  skip: 'Preskoči',
  rename: 'Preimenuj',
  newer: 'Prepiši ako je novija',
  cancelJob: 'Otkaži kopiranje',
  applyToAll: 'Primijeni na sve sljedeće sukobe',
  newName: 'Novo ime',
  later: 'Kasnije',
  diskFullHint: 'Oslobodite prostor, pa izaberite Nastavi – ili otkažite.',
  copyTitle: 'Kopiraj',
  copyMessage: (n: number) => `Kopiraj ${entriesAcc(n)} u`,
  copyConfirm: 'Kopiraj',
  nothingToCopy: 'Nema ničega za kopiranje – označite stavke ili postavite kursor na neku.',
  noTarget: 'Drugi panel ne prikazuje fasciklu.',
  quitTitle: 'Zadaci su u toku',
  quitMessage: (n: number) =>
    n === 1
      ? 'Još se izvršava 1 zadatak. Otkazati ga i izaći?'
      : `Još se ${form(n, {
          one: `izvršava ${n} zadatak`,
          few: `izvršavaju ${n} zadatka`,
          other: `izvršava ${n} zadataka`,
        })}. Otkazati ih i izaći?`,
  quitConfirm: 'Otkaži zadatke i izađi',
  startNow: 'Pokreni sada',
  startNowTitle: 'Pokrenuti sada?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Ovaj zadatak radi s istim datotekama ili fasciklama kao i drugi nezavršeni zadatak:'
      : `Ovaj zadatak radi s istim datotekama ili fasciklama kao i još ${n} ${form(n, {
          one: 'nezavršeni zadatak',
          few: 'nezavršena zadatka',
          other: 'nezavršenih zadataka',
        })}:`,
  startNowDetail:
    'Istovremeno izvršavanje može dovesti do smetnji – naprimjer, datoteka se može premjestiti dok se kopira.',
  startNowConfirm: 'Ipak pokreni',
  undo: 'Poništi',
  undoLabel: (title: string) => `Poništi: ${title}`,
  retry: 'Pokušaj ponovo',
  retryLabel: (title: string) => `Pokušaj ponovo: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Ponovi neuspjele',
  retryFailedLabel: (title: string) => `Ponovi neuspjele stavke: ${title}`,
  retryRefused: (reason: string) => `Zadatak nije moguće ponoviti: ${reason}`,
  of: (done: string, total: string) => `${done} od ${total}`,
  conflictHint: 'Alt+slovo bira · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'P', 'repiši'],
    skip: ['Pre', 's', 'koči'],
    rename: ['Pre', 'i', 'menuj…'],
    newer: ['Prepiši ako je ', 'n', 'ovija'],
    deleteAnyway: ['Ipak iz', 'b', 'riši'],
    /** Design 025 E8: the verb of the job. */
    cancel: (kind: CancelKind) => ['', 'O', `tkaži ${CANCEL_WHAT[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `završeno: ${done} · preskočeno: ${skipped} · neuspjelo: ${failed}`,
  left: (time: string) => `preostalo ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} od ${total}`,
  processing: 'obrada (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `završeno: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `preskočeno: ${skipped} · neuspjelo: ${failed}`,
  states: {
    queued: 'Na čekanju',
    planning: 'Priprema',
    running: 'U toku',
    paused: 'Pauzirano',
    waitingForDecision: 'Čeka vaš odgovor',
    done: 'Završeno',
    doneWithErrors: 'Završeno s greškama',
    failed: 'Neuspjelo',
    cancelled: 'Otkazano',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiranje' : 'Premještanje'}: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Premještanje u smeće: ${what}` : `Trajno brisanje: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Poništavanje preimenovanja: ${what}` : `Preimenovanje: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupiranje datoteka (${transfer === 'copy' ? 'kopiranje' : 'premještanje'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Čišćenje – ${where}: ${entries(n)}, ${trash ? 'u smeće' : 'trajno'}`,
    search: (name: string, where: string) => `Pretraga „${name}” u ${where}`,
    extract: (what: string, target: string) => `Izdvajanje: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} iz ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Pakovanje: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Kreiranje linka: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    duplicates: (where: string) => `Traženje duplikata u ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Uklanjanje duplikata (${n}) ${
        action === 'trash' ? 'u smeće' : action === 'permanent' ? 'trajno' : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `Kontrolne sume ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Provjera kontrolnih suma: ${file}`,
    compare: (left: string, right: string) => `Poređenje: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinhroniziranje: ${left} ↔ ${right} (${n} ${form(n, {
        one: 'radnja',
        few: 'radnje',
        other: 'radnji',
      })})`,
    count: (what: string) => `Brojanje: ${what}`,
    dirSize: (path: string) => `Veličina fascikle: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Zauzeće diska: ponovno skeniranje` : `Zauzeće diska: ${what}`,
    volumeOf: (path: string) => `disk na kojem je ${path}`,
    simulate: (n: number) =>
      `Probni zadatak (${n} ${form(n, { one: 'korak', few: 'koraka', other: 'koraka' })})`,
    shell: (command: string, cwd: string) => `Shell: ${command} (u ${cwd})`,
    viewEntry: (path: string) => `Otvaranje iz arhive: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Premještanje' : 'Kopiranje'} u arhivu: ${what} → ${target}`,
    archiveDelete: (what: string) => `Uklanjanje iz arhive: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Kreiranje fascikle ${name} u ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Promjena atributa: ${what}${recursive ? ' (sa sadržajem)' : ''}`,
    download: (n: number, target: string) =>
      `Preuzimanje: ${n} ${form(n, { one: 'URL', few: 'URL-a', other: 'URL-ova' })} → ${target}`,
    fetchImage: (target: string) => `Čuvanje slike iz preglednika → ${target}`,
    metadata: (what: string) => `Čitanje metapodataka: ${what}`,
    molePreview: 'Mole: pregled',
    moleClean: 'Mole: čišćenje',
    moleInstall: 'Instaliranje programa Mole (Homebrew)',
    metadataInstall: 'Instaliranje programa ExifTool (Homebrew)',
  },
};
