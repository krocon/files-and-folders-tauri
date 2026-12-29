import type { CL_EN } from '../../features/cleanfolders/clean-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, files } from './words';

export const cleanfolders: PartialTranslation<typeof CL_EN> = {
  title: (where: string) => `Καθαρισμός φακέλων – ${where}`,
  folders: (n: number) => dirs(n),
  foldersIn: (n: number, where: string) => `${dirs(n)} στο ${where}`,
  profile: 'Προφίλ',
  profiles: {
    empty: 'Μόνο κενοί φάκελοι',
    release: 'Υπολείμματα release',
    custom: 'Προσαρμογή',
  },
  profileHelp: {
    empty: 'Φάκελοι χωρίς περιεχόμενο – ή μόνο με .DS_Store, Thumbs.db, desktop.ini.',
    release:
      'Ένας φάκελος που έχει μόνο υπολείμματα ενός release (.nfo, .sfv, δείγματα …) διαγράφεται ολόκληρος. Όλα τα άλλα είναι περιεχόμενο και μένουν.',
    custom: 'Δικά σας ονόματα και μοτίβα.',
  },
  rules: 'Κανόνες',
  extras: (names: string) => `Πρόσθετα: ${names}`,
  samples: (shapes: string, endings: string) => `Δείγματα: ${shapes} – μόνο βίντεο (${endings})`,
  loosened: 'ευρύτερα από τις προεπιλογές',
  junkMax: 'Πρόσθετα βάσει μοτίβου έως (MiB)',
  sampleMax: 'Δείγματα έως (MiB)',
  junkDirs: 'Και φάκελοι που έχουν μόνο πρόσθετα δίπλα σε περιεχόμενο (Sample/ δίπλα στην ταινία)',
  emptyDirs: 'Διαγραφή κενών φακέλων',
  junk: 'Να θεωρούνται κενοί οι φάκελοι που περιέχουν μόνο',
  junkField: 'Ονόματα άχρηστων αρχείων ή μοτίβα όπως *.nfo (χωρισμένα με ;)',
  patterns: 'Διαγραφή αρχείων που ταιριάζουν με',
  patternsField: 'Μοτίβα ονομάτων αρχείων (* και ?, χωρισμένα με ;)',
  listLabel: 'Φάκελοι',
  colFolder: 'Φάκελος',
  colVerdict: 'Αξιολόγηση',
  colRemoves: 'Διαγράφονται',
  colKeeps: 'Μένουν',
  verdict: {
    residue: 'υπόλειμμα',
    partial: 'εν μέρει',
    keep: 'μένει',
  },
  counts: (d: number, f: number, size: string) => `${dirs(d)} · ${files(f)} · ${size}`,
  filesSize: (n: number, size: string) => `${files(n)} · ${size}`,
  sampleTooLarge: (n: number, limit: string) =>
    n === 1 ? `δείγμα μεγαλύτερο από ${limit}` : `${n} δείγματα μεγαλύτερα από ${limit}`,
  tooLarge: (n: number, limit: string) =>
    n === 1
      ? `1 πρόσθετο αρχείο μεγαλύτερο από ${limit}`
      : `${n} πρόσθετα αρχεία μεγαλύτερα από ${limit}`,
  hiddenFiles: (n: number) => (n === 1 ? '1 κρυφό στοιχείο' : `${n} κρυφά στοιχεία`),
  links: (n: number) => (n === 1 ? '1 σύνδεσμος' : `${n} σύνδεσμοι`),
  blocked: (n: number) =>
    n === 1
      ? '1 στοιχείο που δεν μπορεί να ελεγχθεί'
      : `${n} στοιχεία που δεν μπορούν να ελεγχθούν`,
  junkKept: (n: number) =>
    n === 1
      ? '1 πρόσθετο αρχείο μένει δίπλα σε περιεχόμενο'
      : `${n} πρόσθετα αρχεία μένουν δίπλα σε περιεχόμενο`,
  onlyExtras: (n: number) => (n === 1 ? 'μόνο 1 πρόσθετο αρχείο' : `μόνο ${n} πρόσθετα αρχεία`),
  danger: {
    root: 'η ρίζα μιας μονάδας ή ενός τόμου δεν διαγράφεται ποτέ',
    home: 'ο προσωπικός σας φάκελος δεν διαγράφεται ποτέ',
    system: 'ένας φάκελος συστήματος δεν διαγράφεται ποτέ',
  },
  linkedRoot: 'βρέθηκε μέσω συνδέσμου – δεν διαγράφεται ποτέ ολόκληρος',
  ownFolder: 'ο ίδιος ο φάκελος του πλαισίου μένει',
  incomplete: 'η αναζήτηση δεν ολοκληρώθηκε',
  empty: 'κενός',
  details: (name: string) => `Λεπτομέρειες – ${name}`,
  detailsNone: 'Λεπτομέρειες',
  colWhat: 'Τι',
  colEntry: 'Στοιχείο',
  colInfo: 'Γιατί',
  goes: 'διαγράφεται',
  stays: 'μένει',
  wholeFolder: '(ο ίδιος ο φάκελος)',
  kindDir: 'φάκελος',
  kindFile: 'αρχείο',
  emptyDir: 'κενός φάκελος',
  matchesPattern: 'ταιριάζει με το μοτίβο διαγραφής',
  junkInside: (n: number, size: string) =>
    n === 1 ? `με 1 πρόσθετο αρχείο (${size})` : `με ${n} πρόσθετα αρχεία (${size})`,
  keepReason: {
    content: 'περιεχόμενο',
    tooLarge: (limit: string) => `πρόσθετο αρχείο μεγαλύτερο από ${limit}`,
    sampleTooLarge: (limit: string) => `δείγμα μεγαλύτερο από ${limit}`,
    hidden: 'κρυφό – δεν αγγίζεται ποτέ',
    link: 'σύνδεσμος – δεν ακολουθείται ποτέ',
    unreadable: 'δεν διαβάζεται',
    otherFs: 'άλλο σύστημα αρχείων',
    special: 'ειδικό αρχείο',
    package: 'πακέτο – δεν ανοίγεται ποτέ',
  },
  moreKept: (n: number) => `… και ${entries(n)} ακόμη`,
  keysHelp: 'Το Διάστημα επιλέγει ή αποεπιλέγει τον φάκελο · ↑ ↓ κίνηση · Enter για καθαρισμό',
  activeRow: (name: string, verdict: string, selected: boolean) =>
    `${name}: ${verdict}${selected ? ', επιλεγμένος' : ''}`,
  scanning: 'Αναζήτηση…',
  sum: (roots: number, d: number, f: number, size: string) =>
    `${roots === 1 ? 'Καθαρίζεται 1 φάκελος' : `Καθαρίζονται ${roots} φάκελοι`} · ${dirs(d)}, ${files(f)} · ${size}`,
  ignoredFiles: (n: number) =>
    n === 1 ? '1 επιλεγμένο αρχείο αγνοείται' : `${n} επιλεγμένα αρχεία αγνοούνται`,
  unreadable: (n: number) =>
    n === 1 ? '1 φάκελος δεν διαβάζεται' : `${n} φάκελοι δεν διαβάζονται`,
  truncated: 'Η αναζήτηση σταμάτησε στο όριό της – για τα υπόλοιπα επιλέξτε έναν μικρότερο φάκελο',
  nothing: 'Δεν υπάρχει κάτι για διαγραφή',
  noneSelected: 'Δεν έχει επιλεγεί φάκελος',
  tryRelease:
    'Οι φάκελοι δεν είναι κενοί. Αν μέσα υπάρχουν μόνο υπολείμματα όπως αρχεία .nfo ή δείγματα, δοκιμάστε το προφίλ «Υπολείμματα release».',
  tryReleaseButton: 'Υπολείμματα release',
  mode: 'Διαγραφή',
  trash: 'στον κάδο',
  permanent: 'οριστικά',
  cancel: 'Ακύρωση',
  delete: 'Καθαρισμός',
  deletePermanent: 'Οριστική διαγραφή',
  noFolder: 'Αυτή η πλευρά δεν εμφανίζει φάκελο',
  failed: (msg: string) => `Ο καθαρισμός απέτυχε: ${msg}`,
  withErrors: (n: number) =>
    `Ο καθαρισμός ολοκληρώθηκε – ${
      n === 1 ? '1 στοιχείο έμεινε στη θέση του' : `${n} στοιχεία έμειναν στη θέση τους`
    }`,
  doneTrash: (n: number, size: string) =>
    `${n === 1 ? 'Καθαρίστηκε 1 στοιχείο' : `Καθαρίστηκαν ${n} στοιχεία`} – στον κάδο: ${size}`,
  donePermanent: (n: number, size: string) =>
    `${n === 1 ? 'Καθαρίστηκε 1 στοιχείο' : `Καθαρίστηκαν ${n} στοιχεία`} – ελευθερώθηκαν ${size}`,
};
