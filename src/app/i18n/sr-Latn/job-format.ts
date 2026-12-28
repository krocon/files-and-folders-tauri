// Made from ../sr/job-format.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesAcc, errors, form } from './words';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiranje',
  move: 'premeštanje',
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
  selectHint: 'Kliknite na zadatak da biste videli njegove detalje.',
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
  overwrite: 'Zameni',
  skip: 'Preskoči',
  rename: 'Preimenuj',
  newer: 'Zameni ako je novija',
  cancelJob: 'Otkaži kopiranje',
  applyToAll: 'Primeni na sve dalje sukobe',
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
    'Ako rade istovremeno, mogu da smetaju jedan drugom – na primer, datoteka može da bude premeštena dok se kopira.',
  startNowConfirm: 'Ipak pokreni',
  undo: 'Opozovi',
  undoLabel: (title: string) => `Opozovi: ${title}`,
  retry: 'Pokušaj ponovo',
  retryLabel: (title: string) => `Pokušaj ponovo: ${title}`,
  retryFailed: 'Ponovi neuspele',
  retryFailedLabel: (title: string) => `Ponovi neuspele stavke: ${title}`,
  retryRefused: (reason: string) => `Ponavljanje zadatka nije uspelo: ${reason}`,
  of: (done: string, total: string) => `${done} od ${total}`,
  conflictHint: 'Alt+slovo bira · Esc:',
  /**
   * [before, Alt letter, after]. The dialog compares the letter with the code of the key
   * (`KeyO`), so it stays Latin and stands behind the label (no Y/Z: QWERTZ).
   */
  conflictKeys: {
    overwrite: ['Zameni (', 'O', ')'],
    skip: ['Preskoči (', 'S', ')'],
    rename: ['Preimenuj… (', 'R', ')'],
    newer: ['Zameni ako je novija (', 'N', ')'],
    deleteAnyway: ['Ipak izbriši (', 'D', ')'],
    cancel: (kind: CancelKind) => [`Otkaži ${CANCEL_VERBS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `završeno: ${done} · preskočeno: ${skipped} · neuspelo: ${failed}`,
  left: (time: string) => `preostalo ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} od ${total}`,
  processing: 'obrada (ffmpeg)',
  doneCount: (done: number) => `završeno: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `preskočeno: ${skipped} · neuspelo: ${failed}`,
  states: {
    queued: 'Na čekanju',
    planning: 'Priprema',
    running: 'U toku',
    paused: 'Pauzirano',
    waitingForDecision: 'Čeka vaš odgovor',
    done: 'Završeno',
    doneWithErrors: 'Završeno sa greškama',
    failed: 'Neuspelo',
    cancelled: 'Otkazano',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Kopiranje' : 'Premeštanje'}: ${what} → ${target}${renameTo ? ` kao ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Premeštanje u korpu za otpatke: ${what}` : `Trajno brisanje: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Opoziv preimenovanja: ${what}` : `Preimenovanje: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Grupisanje datoteka (${transfer === 'copy' ? 'kopiranje' : 'premeštanje'}): ${what} → ${root}`,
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
        ? `Premeštanje ${n} duplikata u korpu za otpatke`
        : action === 'permanent'
          ? `Trajno brisanje ${n} duplikata`
          : `Premeštanje ${n} duplikata → ${target}`,
    checksum: (what: string, algo: string) => `Kontrolne sume ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Provera kontrolnih suma: ${file}`,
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
    volumeOf: (path: string) => `disk na kom je ${path}`,
    simulate: (n: number) =>
      `Probni zadatak (${n} ${form(n, { one: 'korak', few: 'koraka', other: 'koraka' })})`,
    shell: (command: string, cwd: string) => `Ljuska: ${command} (u ${cwd})`,
    viewEntry: (path: string) => `Otvaranje iz arhive: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Premeštanje' : 'Kopiranje'} u arhivu: ${what} → ${target}`,
    archiveDelete: (what: string) => `Uklanjanje iz arhive: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Pravljenje fascikle ${name} u ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Promena atributa: ${what}${recursive ? ' sa sadržajem' : ''}`,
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
