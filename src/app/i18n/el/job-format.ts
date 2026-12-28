import type { CancelKind, JOB_EN } from '../../features/jobs/job-format';
import type { JobState } from '../../core/jobs/jobs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, entriesGen, errors } from './words';

const CANCEL_NOUNS: Readonly<Record<CancelKind, string>> = {
  copy: 'αντιγραφής',
  move: 'μετακίνησης',
  delete: 'διαγραφής',
  extract: 'εξαγωγής',
  pack: 'συμπίεσης',
};

export const jobs: PartialTranslation<typeof JOB_EN> = {
  tasks: 'Εργασίες',
  jobsTitle: 'Εργασίες',
  noJobs: 'Δεν υπάρχουν εργασίες.',
  pause: 'Παύση',
  resume: 'Συνέχεια',
  cancel: 'Ακύρωση',
  answer: 'Απάντηση…',
  clearFinished: 'Αφαίρεση ολοκληρωμένων',
  details: 'Λεπτομέρειες',
  colStatus: 'Κατάσταση',
  colProgress: 'Πρόοδος',
  colBar: 'Έγινε',
  colAction: 'Εργασία',
  colButtons: 'Ενέργειες',
  detailsOf: (title: string) => `Λεπτομέρειες: ${title}`,
  selectHint: 'Κάντε κλικ σε μια εργασία για να δείτε τις λεπτομέρειές της.',
  close: 'Κλείσιμο',
  errors: (n: number) => errors(n),
  moreErrors: (n: number) => `… και ${n} ακόμη`,
  copyError: 'Κάντε κλικ για αντιγραφή του σφάλματος',
  errorCopied: 'Το σφάλμα αντιγράφηκε στο πρόχειρο',
  conflictTitle: 'Το αρχείο υπάρχει ήδη',
  conflictIntro: 'Ο φάκελος προορισμού περιέχει ήδη ένα αρχείο με αυτό το όνομα.',
  readOnlyTitle: 'Προστασία εγγραφής',
  readOnlyIntro: 'Αυτό το στοιχείο είναι προστατευμένο από εγγραφή. Να διαγραφεί παρ’ όλα αυτά;',
  entry: 'Στοιχείο',
  source: 'Νέο',
  target: 'Υπάρχον',
  overwrite: 'Αντικατάσταση',
  skip: 'Παράλειψη',
  rename: 'Μετονομασία',
  newer: 'Αντικατάσταση αν είναι νεότερο',
  cancelJob: 'Ακύρωση αντιγραφής',
  applyToAll: 'Εφαρμογή σε όλες τις επόμενες διενέξεις',
  newName: 'Νέο όνομα',
  later: 'Αργότερα',
  diskFullHint: 'Ελευθερώστε χώρο και επιλέξτε «Συνέχεια» – ή ακυρώστε.',
  copyTitle: 'Αντιγραφή',
  copyMessage: (n: number) => `Αντιγραφή ${entriesGen(n)} σε`,
  copyConfirm: 'Αντιγραφή',
  nothingToCopy:
    'Δεν υπάρχει κάτι για αντιγραφή – επιλέξτε στοιχεία ή τοποθετήστε τον δρομέα σε ένα.',
  noTarget: 'Το άλλο πλαίσιο δεν εμφανίζει φάκελο.',
  quitTitle: 'Εκτελούνται εργασίες',
  quitMessage: (n: number) =>
    n === 1
      ? '1 εργασία εκτελείται ακόμη. Ακύρωσή της και έξοδος;'
      : `${n} εργασίες εκτελούνται ακόμη. Ακύρωσή τους και έξοδος;`,
  quitConfirm: 'Ακύρωση εργασιών και έξοδος',
  startNow: 'Έναρξη τώρα',
  startNowTitle: 'Έναρξη τώρα;',
  startNowMessage: (n: number) =>
    n === 1
      ? 'Αυτή η εργασία αφορά τα ίδια αρχεία ή τους ίδιους φακέλους με μια άλλη εργασία που δεν έχει ολοκληρωθεί:'
      : `Αυτή η εργασία αφορά τα ίδια αρχεία ή τους ίδιους φακέλους με ${n} άλλες εργασίες που δεν έχουν ολοκληρωθεί:`,
  startNowDetail:
    'Αν εκτελεστούν ταυτόχρονα, μπορεί να εμποδίσουν η μία την άλλη – για παράδειγμα, ένα αρχείο ίσως μετακινηθεί ενώ αντιγράφεται.',
  startNowConfirm: 'Έναρξη παρ’ όλα αυτά',
  undo: 'Αναίρεση',
  undoLabel: (title: string) => `Αναίρεση: ${title}`,
  retry: 'Επανάληψη',
  retryLabel: (title: string) => `Επανάληψη: ${title}`,
  retryFailed: 'Επανάληψη αποτυχημένων',
  retryFailedLabel: (title: string) => `Επανάληψη των στοιχείων που απέτυχαν: ${title}`,
  retryRefused: (reason: string) => `Δεν ήταν δυνατή η επανάληψη της εργασίας: ${reason}`,
  of: (done: string, total: string) => `${done} από ${total}`,
  conflictHint: 'Το Alt+γράμμα επιλέγει · Esc:',
  /** [before, Alt letter, after]: the letter is a Latin key (compared with `KeyboardEvent.code`). */
  conflictKeys: {
    overwrite: ['Αντικατάσταση (', 'O', ')'],
    skip: ['Παράλειψη (', 'S', ')'],
    rename: ['Μετονομασία… (', 'R', ')'],
    newer: ['Αντικατάσταση αν είναι νεότερο (', 'N', ')'],
    deleteAnyway: ['Διαγραφή παρ’ όλα αυτά (', 'D', ')'],
    cancel: (kind: CancelKind) => [`Ακύρωση ${CANCEL_NOUNS[kind]} (`, 'C', ')'],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `έγιναν: ${done} · παραλείφθηκαν: ${skipped} · απέτυχαν: ${failed}`,
  left: (time: string) => `απομένουν ${time}`,
  urlOf: (n: number, total: number) => `URL ${n} από ${total}`,
  processing: 'επεξεργασία (ffmpeg)',
  doneCount: (done: number) => `έγιναν: ${done}`,
  skippedFailed: (skipped: number, failed: number) =>
    `παραλείφθηκαν: ${skipped} · απέτυχαν: ${failed}`,
  states: {
    queued: 'Σε αναμονή',
    planning: 'Προετοιμασία',
    running: 'Εκτελείται',
    paused: 'Σε παύση',
    waitingForDecision: 'Περιμένει την απάντησή σας',
    done: 'Ολοκληρώθηκε',
    doneWithErrors: 'Ολοκληρώθηκε με σφάλματα',
    failed: 'Απέτυχε',
    cancelled: 'Ακυρώθηκε',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => entries(n),
    folders: (n: number) => dirs(n),
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Αντιγραφή' : 'Μετακίνηση'}: ${what} → ${target}${renameTo ? ` ως ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Μετακίνηση στον κάδο: ${what}` : `Οριστική διαγραφή: ${what}`,
    rename: (what: string, undo: boolean) =>
      undo ? `Αναίρεση μετονομασίας: ${what}` : `Μετονομασία: ${what}`,
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Ομαδοποίηση αρχείων: ${transfer === 'copy' ? 'Αντιγραφή' : 'Μετακίνηση'}: ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Καθαρισμός ${where}: ${entries(n)} ${trash ? 'στον κάδο' : 'οριστικά'}`,
    search: (name: string, where: string) => `Αναζήτηση «${name}» σε ${where}`,
    extract: (what: string, target: string) => `Εξαγωγή: ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${entries(n)} από ${archive}`,
    pack: (what: string, target: string, name: string) => `Συμπίεση: ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Σύνδεσμος: ${what} → ${target}${renameTo ? ` ως ${renameTo}` : ''}`,
    duplicates: (where: string) => `Εύρεση διπλοτύπων σε ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Αφαίρεση ${n === 1 ? '1 διπλοτύπου' : `${n} διπλοτύπων`} ${
        action === 'trash' ? 'στον κάδο' : action === 'permanent' ? 'οριστικά' : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `Αθροίσματα ελέγχου ${algo}: ${what}`,
    verifyChecksums: (file: string) => `Επαλήθευση αθροισμάτων ελέγχου: ${file}`,
    compare: (left: string, right: string) => `Σύγκριση ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Συγχρονισμός ${left} ↔ ${right} (${n === 1 ? '1 λειτουργία' : `${n} λειτουργίες`})`,
    count: (what: string) => `Καταμέτρηση: ${what}`,
    dirSize: (path: string) => `Μέγεθος φακέλου: ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Χρήση δίσκου: νέα σάρωση` : `Χρήση δίσκου: ${what}`,
    volumeOf: (path: string) => `η μονάδα του ${path}`,
    simulate: (n: number) => `Δοκιμαστική εργασία (${n} ${n === 1 ? 'βήμα' : 'βήματα'})`,
    shell: (command: string, cwd: string) => `Κέλυφος: ${command} (σε ${cwd})`,
    viewEntry: (path: string) => `Άνοιγμα από την αρχειοθήκη: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Μετακίνηση' : 'Αντιγραφή'} στην αρχειοθήκη: ${what} → ${target}`,
    archiveDelete: (what: string) => `Αφαίρεση από την αρχειοθήκη: ${what}`,
    archiveMkdir: (name: string, parent: string) => `Δημιουργία φακέλου ${name} σε ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Αλλαγή χαρακτηριστικών: ${what}${recursive ? ' και τα περιεχόμενά τους' : ''}`,
    download: (n: number, target: string) => `Λήψη ${n} URL → ${target}`,
    fetchImage: (target: string) => `Αποθήκευση εικόνας από το πρόγραμμα περιήγησης → ${target}`,
    metadata: (what: string) => `Ανάγνωση μεταδεδομένων: ${what}`,
    molePreview: 'Mole: προεπισκόπηση',
    moleClean: 'Mole: καθαρισμός',
    moleInstall: 'Εγκατάσταση Mole (Homebrew)',
    metadataInstall: 'Εγκατάσταση ExifTool (Homebrew)',
  },
};
