import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, form } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiranje',
  move: 'premještanje',
  delete: 'brisanje',
  extract: 'izdvajanje',
  pack: 'pakovanje',
};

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
  colStatus: 'Status',
  colProgress: 'Napredak',
  colBar: 'Završeno',
  colAction: 'Zadatak',
  colButtons: 'Radnje',
  detailsOf: (title: string) => `Detalji: ${title}`,
  selectHint: 'Kliknite na zadatak da biste vidjeli njegove detalje.',
  close: 'Zatvori',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… i još ${n}`,
  copyError: 'Kliknite da biste kopirali grešku',
  errorCopied: 'Greška je kopirana u ostavu',
  conflictTitle: 'Datoteka već postoji',
  conflictIntro: 'Odredišna fascikla već sadrži datoteku sa ovim imenom.',
  readOnlyTitle: 'Zaštićeno od pisanja',
  readOnlyIntro: 'Ova stavka je zaštićena od pisanja. Ipak je izbrisati?',
  entry: 'Stavka',
  source: 'Nova',
  target: 'Postojeća',
  overwrite: 'Zamijeni',
  skip: 'Preskoči',
  rename: 'Preimenuj',
  newer: 'Zamijeni ako je novija',
  cancelJob: 'Otkaži kopiranje',
  applyToAll: 'Primijeni na sve dalje sukobe',
  newName: 'Novo ime',
  later: 'Kasnije',
  diskFullHint: 'Oslobodite prostor, pa izaberite „Nastavi“ – ili otkažite.',
  copyTitle: 'Kopiraj',
  copyMessage: (n: number) => `Kopiraj ${entriesAcc(n)} u`,
  copyConfirm: 'Kopiraj',
  nothingToCopy: 'Nema šta da se kopira – označite stavke ili postavite kursor na neku.',
  noTarget: 'Drugi panel ne prikazuje fasciklu.',
  quitTitle: 'Zadaci su u toku',
  quitMessage: (n: number) =>
    n === 1
      ? '1 zadatak je još u toku. Otkazati ga i izaći?'
      : `${n} ${form(n, {
          one: 'zadatak je',
          few: 'zadatka su',
          other: 'zadataka je',
        })} još u toku. Otkazati ih i izaći?`,
  quitConfirm: 'Otkaži zadatke i izađi',
  startNow: 'Pokreni sada',
  startNowTitle: 'Pokrenuti sada?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Ovaj zadatak radi sa istim datotekama ili fasciklama kao drugi nezavršeni zadatak:'
      : `Ovaj zadatak radi sa istim datotekama ili fasciklama kao ${n} ${form(n, {
          one: 'drugi nezavršeni zadatak',
          few: 'druga nezavršena zadatka',
          other: 'drugih nezavršenih zadataka',
        })}:`,
  startNowDetail:
    'Ako rade istovremeno, mogu smetati jedan drugom – na primjer, datoteka može biti premještena dok se kopira.',
  startNowConfirm: 'Ipak pokreni',
  undo: 'Opozovi',
  undoLabel: (title: string) => `Opozovi: ${title}`,
  retry: 'Pokušaj ponovo',
  retryLabel: (title: string) => `Pokušaj ponovo: ${title}`,
  retryFailed: 'Ponovi neuspjele',
  retryFailedLabel: (title: string) => `Ponovi neuspjele stavke: ${title}`,
  retryRefused: (reason: string) => `Ponavljanje zadatka nije uspjelo: ${reason}`,
  of: (done: string, total: string) => `${done} od ${total}`,
  conflictHint: 'Alt+slovo bira · Esc:',
  /** [before, Alt letter, after]: letters of the labels, each once, no Y/Z (QWERTZ). */
  conflictKeys: {
    overwrite: ['Za', 'm', 'ijeni'],
    skip: ['Pre', 's', 'koči'],
    rename: ['P', 'r', 'eimenuj…'],
    newer: ['Zamijeni ako je ', 'n', 'ovija'],
    deleteAnyway: ['Ipak iz', 'b', 'riši'],
    cancel: (kind: CancelKind) => ['', 'O', `tkaži ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `završeno: ${done} · preskočeno: ${skipped} · neuspjelo: ${failed}`,
  left: (time: string) => `preostalo ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} od ${total}`,
  processing: 'obrada (ffmpeg)',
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
    doneWithErrors: 'Završeno sa greškama',
    failed: 'Neuspjelo',
    cancelled: 'Otkazano',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiranje' : 'Premještanje'}: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Premještanje u korpu za otpatke: ${what}` : `Trajno brisanje: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Opoziv preimenovanja: ${what}` : `Preimenovanje: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupisanje datoteka (${transfer === 'copy' ? 'kopiranje' : 'premještanje'}): ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Čišćenje (${where}): ${trash ? 'u korpu za otpatke' : 'trajno brisanje'}, ${entries(n)}`,
    search: (name: string, where: string) => `Pretraga „${name}“ u ${where}`,
    extract: (what: string, target: string) => `Izdvajanje: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} iz ${archive}`,
    pack: (what: string, target: string, name: string) =>
      `Pakovanje: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Pravljenje veze: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    duplicates: (where: string) => `Traženje duplikata u ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      action === 'trash'
        ? `Premještanje ${n} duplikata u korpu za otpatke`
        : action === 'permanent'
          ? `Trajno brisanje ${n} duplikata`
          : `Premještanje ${n} duplikata → ${target}`,
    checksum: (what: string, algo: string) => `Kontrolne sume ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Provjera kontrolnih suma: ${file}`,
    compare: (left: string, right: string) => `Upoređivanje: ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Sinhronizacija: ${left} ↔ ${right} (${n} ${form(n, {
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
    shell: (command: string, cwd: string) => `Ljuska: ${command} (u ${cwd})`,
    viewEntry: (path: string) => `Otvaranje iz arhive: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Premještanje' : 'Kopiranje'} u arhivu: ${what} → ${target}`,
    archiveDelete: (what: string) => `Uklanjanje iz arhive: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Pravljenje fascikle ${name} u ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Promjena atributa: ${what}${recursive ? ' sa sadržajem' : ''}`,
    download: (n: number, target: string) =>
      `Preuzimanje: ${n} ${form(n, {
        one: 'URL adresa',
        few: 'URL adrese',
        other: 'URL adresa',
      })} → ${target}`,
    fetchImage: (target: string) => `Čuvanje slike iz pregledača → ${target}`,
    metadata: (what: string) => `Čitanje metapodataka: ${what}`,
    molePreview: 'Mole: pregled',
    moleClean: 'Mole: čišćenje',
    moleInstall: 'Instalacija: Mole (Homebrew)',
    metadataInstall: 'Instalacija: ExifTool (Homebrew)',
  },
};
