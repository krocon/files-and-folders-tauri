import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entriesAcc, entriesGen, errors, foldersLoc, form } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'kopiranje',
  move: 'premikanje',
  delete: 'brisanje',
  extract: 'razširjanje',
  pack: 'stiskanje',
};

const duplicatesGen = counted({ one: 'dvojnika', other: 'dvojnikov' });

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Opravila',
  jobsTitle: 'Opravila',
  noJobs: 'Ni opravil.',
  pause: 'Začasno ustavi',
  resume: 'Nadaljuj',
  cancel: 'Prekliči',
  answer: 'Odgovori…',
  clearFinished: 'Odstrani končana',
  details: 'Podrobnosti',
  colStatus: 'Stanje',
  colProgress: 'Napredek',
  colBar: 'Končano',
  colAction: 'Opravilo',
  colButtons: 'Dejanja',
  detailsOf: (title) => `Podrobnosti: ${title}`,
  selectHint: 'Kliknite opravilo, da vidite njegove podrobnosti.',
  close: 'Zapri',
  errors: (n) => errors(n),
  moreErrors: (n) => `… in še ${n}`,
  copyError: 'Kliknite, da kopirate napako',
  errorCopied: 'Napaka je kopirana v odložišče',
  conflictTitle: 'Datoteka že obstaja',
  conflictIntro: 'V ciljni mapi že obstaja datoteka s tem imenom.',
  readOnlyTitle: 'Zaščiteno pred pisanjem',
  readOnlyIntro: 'Ta element je zaščiten pred pisanjem. Ali ga želite vseeno izbrisati?',
  entry: 'Element',
  source: 'Nova',
  target: 'Obstoječa',
  overwrite: 'Prepiši',
  skip: 'Preskoči',
  rename: 'Preimenuj',
  newer: 'Prepiši, če je novejša',
  cancelJob: 'Prekliči kopiranje',
  applyToAll: 'Uporabi za vse nadaljnje spore',
  newName: 'Novo ime',
  later: 'Pozneje',
  diskFullHint: 'Sprostite nekaj prostora in izberite »Nadaljuj« – ali prekličite.',
  copyTitle: 'Kopiraj',
  copyMessage: (n) => `Kopiraj ${entriesAcc(n)} v`,
  copyConfirm: 'Kopiraj',
  nothingToCopy: 'Ni ničesar za kopiranje – označite elemente ali postavite kazalec na enega.',
  noTarget: 'Drugo podokno ne prikazuje mape.',
  quitTitle: 'Opravila še tečejo',
  quitMessage: (n) =>
    `${counted({
      one: 'opravilo še teče. Ali ga',
      two: 'opravili še tečeta. Ali ju',
      few: 'opravila še tečejo. Ali jih',
      other: 'opravil še teče. Ali jih',
    })(n)} želite preklicati in končati aplikacijo?`,
  quitConfirm: 'Prekliči opravila in končaj',
  startNow: 'Začni zdaj',
  startNowTitle: 'Želite začeti zdaj?',
  startNowMessage: (n) =>
    n === 1
      ? 'To opravilo dela z istimi datotekami ali mapami kot drugo nedokončano opravilo:'
      : `To opravilo dela z istimi datotekami ali mapami kot ${n} ${form(n, {
          one: 'drugo nedokončano opravilo',
          two: 'drugi nedokončani opravili',
          few: 'druga nedokončana opravila',
          other: 'drugih nedokončanih opravil',
        })}:`,
  startNowDetail:
    'Če tečejo hkrati, se lahko ovirajo – na primer datoteka se premakne, medtem ko se še kopira.',
  startNowConfirm: 'Vseeno začni',
  undo: 'Razveljavi',
  undoLabel: (title) => `Razveljavi: ${title}`,
  retry: 'Ponovi',
  retryLabel: (title) => `Ponovi: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Ponovi neuspele',
  retryFailedLabel: (title) => `Ponovi neuspele elemente: ${title}`,
  retryRefused: (reason) => `Opravila ni bilo mogoče ponoviti: ${reason}`,
  of: (done, total) => `${done} od ${total}`,
  conflictHint: 'Alt+črka izbere · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'P', 'repiši'],
    skip: ['Pre', 's', 'koči'],
    rename: ['Prei', 'm', 'enuj…'],
    newer: ['Prepiši, če je ', 'n', 'ovejša'],
    deleteAnyway: ['Vseeno ', 'i', 'zbriši'],
    cancel: (kind) => ['Pre', 'k', `liči ${CANCEL_NOUNS[kind]}`],
  },
  summary: (done, skipped, failed) =>
    `končano: ${done} · preskočeno: ${skipped} · neuspešno: ${failed}`,
  left: (time) => `še ${time}`,
  urlOf: (n, total) => `URL ${n} od ${total}`,
  processing: 'obdelava (ffmpeg)',
  doneCount: (done) => `končano: ${done}`,
  skippedFailed: (skipped, failed) => `preskočeno: ${skipped} · neuspešno: ${failed}`,
  states: {
    queued: 'Čaka',
    planning: 'Priprava',
    running: 'Teče',
    paused: 'Začasno ustavljeno',
    waitingForDecision: 'Čaka na vaš odgovor',
    done: 'Končano',
    doneWithErrors: 'Končano z napakami',
    failed: 'Ni uspelo',
    cancelled: 'Preklicano',
  },
  // the titles are nouns ("Kopiranje 5 elementov"): entries in the genitive, folders after "v"
  titles: {
    entries: (n) => entriesGen(n),
    folders: (n) => foldersLoc(n),
    transfer: (kind, what, target, renameTo) =>
      `${kind === 'copy' ? 'Kopiranje' : 'Premikanje'} ${what} → ${target}${renameTo ? ` kot ${renameTo}` : ''}`,
    delete: (what, trash) => (trash ? `Premikanje ${what} v koš` : `Trajno brisanje ${what}`),
    rename: (what, undo) =>
      undo ? `Razveljavitev preimenovanja ${what}` : `Preimenovanje ${what}`,
    group: (transfer, what, root) =>
      `Razporejanje datotek: ${transfer === 'copy' ? 'kopiranje' : 'premikanje'} ${what} → ${root}`,
    clean: (where, n, trash) =>
      `Čiščenje v ${where}: ${
        trash ? `premikanje ${entriesGen(n)} v koš` : `trajno brisanje ${entriesGen(n)}`
      }`,
    search: (name, where) => `Iskanje »${name}« v ${where}`,
    extract: (what, target) => `Razširjanje ${what} → ${target}`,
    entriesOf: (n, archive) => `${entriesGen(n)} iz arhiva ${archive}`,
    pack: (what, target, name) => `Stiskanje ${what} → ${target} / ${name}`,
    link: (what, target, renameTo) =>
      `Povezava do ${what} → ${target}${renameTo ? ` kot ${renameTo}` : ''}`,
    duplicates: (where) => `Iskanje dvojnikov v ${where}`,
    dedupe: (n, action, target) =>
      action === 'trash'
        ? `Premikanje ${duplicatesGen(n)} v koš`
        : action === 'permanent'
          ? `Trajno brisanje ${duplicatesGen(n)}`
          : `Premikanje ${duplicatesGen(n)} → ${target}`,
    checksum: (what, algo) => `Kontrolne vsote ${what} (${algo})`,
    verifyChecksums: (file) => `Preverjanje kontrolnih vsot: ${file}`,
    compare: (left, right) => `Primerjava ${left} ↔ ${right}`,
    sync: (left, right, n) =>
      `Sinhronizacija ${left} ↔ ${right} (${counted({
        one: 'operacija',
        two: 'operaciji',
        few: 'operacije',
        other: 'operacij',
      })(n)})`,
    count: (what) => `Štetje ${what}`,
    dirSize: (path) => `Velikost mape ${path}`,
    diskUsage: (what, rescan) =>
      rescan ? `Zasedenost diska: nov pregled` : `Zasedenost diska v ${what}`,
    volumeOf: (path) => `pogonu s potjo ${path}`,
    simulate: (n) =>
      `Preizkusno opravilo (${counted({
        one: 'korak',
        two: 'koraka',
        few: 'koraki',
        other: 'korakov',
      })(n)})`,
    shell: (command, cwd) => `Lupina: ${command} (v ${cwd})`,
    viewEntry: (path) => `Odpiranje iz arhiva: ${path}`,
    archiveAdd: (what, target, move) => `${move ? 'Premikanje' : 'Kopiranje'} ${what} v ${target}`,
    archiveDelete: (what) => `Odstranjevanje ${what} iz arhiva`,
    archiveMkdir: (name, parent) => `Ustvarjanje mape ${name} v ${parent}`,
    attributes: (what, recursive) =>
      `Spreminjanje atributov ${what}${recursive ? ' z vsebino vred' : ''}`,
    download: (n, target) =>
      `Prenos ${counted({ one: 'naslova URL', other: 'naslovov URL' })(n)} → ${target}`,
    fetchImage: (target) => `Shranjevanje slike iz brskalnika → ${target}`,
    metadata: (what) => `Branje metapodatkov ${what}`,
    molePreview: 'Mole: predogled',
    moleClean: 'Mole: čiščenje',
    moleInstall: 'Namestitev programa Mole (Homebrew)',
    metadataInstall: 'Namestitev programa ExifTool (Homebrew)',
  },
};
