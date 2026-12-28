import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import {
  entries as entryCount,
  entriesAcc,
  errors as errorCount,
  folders as folderCount,
  form,
} from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiranje',
  move: 'premještanje',
  delete: 'brisanje',
  extract: 'raspakiravanje',
  pack: 'pakiranje',
};

/** Texts of the job UI (central for prompt 015). */
export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Zadaci',
  jobsTitle: 'Zadaci',
  noJobs: 'Nema zadataka.',
  pause: 'Pauziraj',
  resume: 'Nastavi',
  cancel: 'Prekini',
  answer: 'Odgovori…',
  clearFinished: 'Ukloni završene',
  details: 'Pojedinosti',
  colStatus: 'Stanje',
  colProgress: 'Napredak',
  colBar: 'Obavljeno',
  colAction: 'Zadatak',
  colButtons: 'Radnje',
  detailsOf: (title) => `Pojedinosti: ${title}`,
  selectHint: 'Kliknite zadatak da biste vidjeli pojedinosti.',
  close: 'Zatvori',
  errors: (n) => errorCount(n),
  moreErrors: (n) => `… i još ${n}`,
  copyError: 'Kliknite da biste kopirali pogrešku',
  errorCopied: 'Pogreška je kopirana u međuspremnik',
  conflictTitle: 'Datoteka već postoji',
  conflictIntro: 'Odredišna mapa već sadrži datoteku s ovim nazivom.',
  readOnlyTitle: 'Zaštićeno od pisanja',
  readOnlyIntro: 'Ova je stavka zaštićena od pisanja. Svejedno je izbrisati?',
  entry: 'Stavka',
  source: 'Novo',
  target: 'Postojeće',
  overwrite: 'Prebriši',
  skip: 'Preskoči',
  rename: 'Preimenuj',
  newer: 'Prebriši ako je novija',
  cancelJob: 'Prekini kopiranje',
  applyToAll: 'Primijeni na sve daljnje sukobe',
  newName: 'Novi naziv',
  later: 'Kasnije',
  diskFullHint: 'Oslobodite prostor, a zatim odaberite Nastavi – ili prekinite zadatak.',
  copyTitle: 'Kopiraj',
  copyMessage: (n) => `Kopiraj ${entriesAcc(n)} u`,
  copyConfirm: 'Kopiraj',
  nothingToCopy: 'Nema se što kopirati – označite stavke ili postavite kursor na neku stavku.',
  noTarget: 'Drugi panel ne prikazuje mapu.',
  quitTitle: 'Zadaci su u tijeku',
  quitMessage: (n) =>
    n === 1
      ? 'Još je 1 zadatak u tijeku. Prekinuti ga i izaći?'
      : `Zadaci koji su još u tijeku: ${n}. Prekinuti ih i izaći?`,
  quitConfirm: 'Prekini zadatke i izađi',
  startNow: 'Pokreni sada',
  startNowTitle: 'Pokrenuti sada?',
  startNowMessage: (n) =>
    n === 1
      ? 'Ovaj zadatak radi s istim datotekama ili mapama kao drugi nezavršeni zadatak:'
      : `Ovaj zadatak radi s istim datotekama ili mapama kao i drugi nezavršeni zadaci (${n}):`,
  startNowDetail:
    'Ako se izvode istodobno, mogu si međusobno smetati – na primjer, datoteka se može premjestiti dok se kopira.',
  startNowConfirm: 'Svejedno pokreni',
  undo: 'Poništi',
  undoLabel: (title) => `Poništi: ${title}`,
  retry: 'Ponovi',
  retryLabel: (title) => `Ponovi: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Ponovi neuspjele',
  retryFailedLabel: (title) => `Ponovi neuspjele stavke: ${title}`,
  retryRefused: (reason) => `Zadatak se nije mogao ponoviti: ${reason}`,
  of: (done, total) => `${done} od ${total}`,
  conflictHint: 'Alt+slovo odabire · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'P', 'rebriši'],
    skip: ['Pre', 's', 'koči'],
    rename: ['Prei', 'm', 'enuj…'],
    newer: ['Prebriši ako je ', 'n', 'ovija'],
    deleteAnyway: ['Svejedno ', 'i', 'zbriši'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['Pre', 'k', `ini ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done, skipped, failed) =>
    `obavljeno: ${done} · preskočeno: ${skipped} · neuspjelo: ${failed}`,
  left: (time) => `još ${time}`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n, total) => `URL ${n} od ${total}`,
  processing: 'obrada (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done) => `obavljeno: ${done}`,
  skippedFailed: (skipped, failed) => `preskočeno: ${skipped} · neuspjelo: ${failed}`,
  states: {
    queued: 'Čeka',
    planning: 'Priprema',
    running: 'U tijeku',
    paused: 'Pauzirano',
    waitingForDecision: 'Čeka vaš odgovor',
    done: 'Završeno',
    doneWithErrors: 'Završeno s pogreškama',
    failed: 'Neuspjelo',
    cancelled: 'Prekinuto',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n) => entryCount(n),
    folders: (n) => folderCount(n),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Kopiraj' : 'Premjesti'}: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    delete: (what, trash) => (trash ? `Premjesti u smeće: ${what}` : `Izbriši trajno: ${what}`),
    rename: (what, undo) => (undo ? `Poništi preimenovanje: ${what}` : `Preimenuj: ${what}`),
    group: (transfer, what, root) =>
      `Grupiraj datoteke (${transfer === 'copy' ? 'kopiraj' : 'premjesti'}): ${what} → ${root}`,
    clean: (where, n, trash) =>
      `Očisti ${where}: ${trash ? 'premjesti u smeće' : 'trajno izbriši'} – ${entryCount(n)}`,
    search: (name, where) => `Traži „${name}” u ${where}`,
    extract: (what, target) => `Raspakiraj: ${what} → ${target}`,
    entriesOf: (n, archive) => `${entryCount(n)} iz ${archive}`,
    pack: (what, target, name) => `Zapakiraj: ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Stvori poveznicu: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    duplicates: (where) => `Pronađi duplikate u ${where}`,
    dedupe: (n, action, target) =>
      `Ukloni ${n} ${form(n, { one: 'duplikat', few: 'duplikata', other: 'duplikata' })} ${
        action === 'trash' ? 'u smeće' : action === 'permanent' ? 'trajno' : `→ ${target}`
      }`,
    checksum: (what, algo) => `Kontrolni zbrojevi ${algo}: ${what}`,
    verifyChecksums: (file) => `Provjeri kontrolne zbrojeve iz ${file}`,
    compare: (left, right) => `Usporedi ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Sinkroniziraj ${left} ↔ ${right} (${n} ${form(n, { one: 'operacija', few: 'operacije', other: 'operacija' })})`,
    count: (what) => `Prebroji: ${what}`,
    dirSize: (path) => `Veličina mape ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? `Zauzeće diska: skeniraj ponovno` : `Zauzeće diska: ${what}`,
    volumeOf: (path) => `pogon na kojem je ${path}`,
    simulate: (n) =>
      `Probni zadatak (${n} ${form(n, { one: 'korak', few: 'koraka', other: 'koraka' })})`,
    shell: (command, cwd) => `Ljuska: ${command} (u ${cwd})`,
    viewEntry: (path) => `Otvori iz arhive: ${path}`,
    archiveAdd: (what, target, move) => `${move ? 'Premjesti' : 'Kopiraj'} u ${target}: ${what}`,
    archiveDelete: (what) => `Ukloni iz arhive: ${what}`,
    archiveMkdir: (name, parent) => `Stvori mapu ${name} u ${parent}`,
    attributes: (what, recursive) =>
      `Promijeni atribute: ${what}${recursive ? ' i njihov sadržaj' : ''}`,
    download: (n, target) =>
      `Preuzmi ${n} ${form(n, { one: 'URL', few: 'URL-a', other: 'URL-ova' })} → ${target}`,
    fetchImage: (target) => `Spremi sliku iz preglednika → ${target}`,
    metadata: (what) => `Čitaj metapodatke: ${what}`,
    molePreview: 'Mole: pretpregled',
    moleClean: 'Mole: čišćenje',
    moleInstall: 'Instaliraj Mole (Homebrew)',
    metadataInstall: 'Instaliraj ExifTool (Homebrew)',
  },
};
