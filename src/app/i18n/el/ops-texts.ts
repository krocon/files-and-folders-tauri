import { num, type OPS_EN } from '../../features/ops/ops-texts';
import type { Danger } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, entries, errors, files } from './words';

export const ops: PartialTranslation<typeof OPS_EN> = {
  copy: 'Αντιγραφή',
  move: 'Μετακίνηση',
  entries: (n: number) => entries(n),
  counting: 'καταμέτρηση…',
  counted: (f: number, d: number, size: string) => `${files(f)}, ${dirs(d)}, ${size}`,
  unreadable: (n: number) => (n === 1 ? ` (${n} δεν διαβάζεται)` : ` (${n} δεν διαβάζονται)`),
  to: 'Στον φάκελο',
  suggestions: 'Προτάσεις',
  newName: 'Όνομα στον φάκελο προορισμού',
  ifExists: 'Αν υπάρχει ήδη ένα αρχείο',
  conflictDefaults: {
    ask: 'Ερώτηση',
    overwrite: 'Αντικατάσταση',
    skip: 'Παράλειψη',
    overwriteIfNewer: 'Αντικατάσταση αν είναι νεότερο',
    rename: 'Διατήρηση και των δύο (νέο όνομα)',
  },
  background: 'Εκτέλεση στο παρασκήνιο (παράλληλα με άλλες εργασίες)',
  sameNames: (names: readonly string[]) =>
    `Στοιχεία από διαφορετικούς φακέλους έχουν το ίδιο όνομα (${names.slice(0, 5).join(', ')}${names.length > 5 ? ', …' : ''}) – θα συναντηθούν στον φάκελο προορισμού.`,
  sameNamesOverwrite:
    'Με την «Αντικατάσταση» ένα επόμενο στοιχείο αντικαθιστά ένα προηγούμενο με το ίδιο όνομα χωρίς ερώτηση.',
  cancel: 'Ακύρωση',
  ctrlEnter: 'Ctrl/⌘+Enter για έναρξη · Esc για ακύρωση',
  targetIsFile: 'Ο προορισμός είναι αρχείο – επιλέξτε έναν φάκελο.',
  sameFolder:
    'Ο φάκελος προέλευσης και ο φάκελος προορισμού είναι ο ίδιος – επιλέξτε άλλον φάκελο ή νέο όνομα.',
  sameFolderMulti:
    'Ο φάκελος προέλευσης και ο φάκελος προορισμού είναι ο ίδιος – επιλέξτε άλλον φάκελο.',
  emptyTarget: 'Πληκτρολογήστε έναν φάκελο προορισμού.',

  deleteTitle: 'Διαγραφή',
  deletePermanentTitle: 'Οριστική διαγραφή',
  deleteTrashMessage: (n: number) =>
    n === 1 ? 'Να μετακινηθεί 1 στοιχείο στον κάδο;' : `Να μετακινηθούν ${n} στοιχεία στον κάδο;`,
  /** `detail` (058): files and size once counted, e.g. "1,234 files, 4.2 GB". */
  deletePermanentMessage: (n: number, detail = '') =>
    `${n === 1 ? 'Να διαγραφεί οριστικά 1 στοιχείο' : `Να διαγραφούν οριστικά ${num(n)} στοιχεία`}${detail ? ` (${detail})` : ''}; Αυτό δεν μπορεί να αναιρεθεί.`,
  filesAndSize: (f: number, size: string) => `${files(f, num(f))}, ${size}`,
  sizeUnknown: 'άγνωστο – δεν ήταν δυνατή η καταμέτρηση',
  noCountInArchive: 'δεν γίνεται καταμέτρηση μέσα σε αρχειοθήκες',
  trashHint: (n: number) =>
    n === 1
      ? 'Μπορείτε να το επαναφέρετε από τον κάδο.'
      : 'Μπορείτε να τα επαναφέρετε από τον κάδο.',
  moreEntries: (n: number) => `… και ${n} ακόμη`,
  deleteSize: 'Μέγεθος',
  sizeAtLeast: (size: string) => `τουλάχιστον ${size}`,
  countedSoFar: (n: number) =>
    `${n === 1 ? 'Έχει μετρηθεί έως τώρα' : 'Έχουν μετρηθεί έως τώρα'} ${entries(n)} – η καταμέτρηση συνεχίζεται, μπορείτε να διαγράψετε έτσι κι αλλιώς`,
  filesAndDirs: (f: number, d: number) => `${files(f, num(f))}, ${dirs(d, num(d))}`,
  toTrash: 'Μετακίνηση στον κάδο',
  deletePermanent: 'Οριστική διαγραφή',

  dangerTitle: 'Προσοχή',
  danger: (d: Danger) =>
    d === 'root'
      ? 'ρίζα μονάδας ή τόμου'
      : d === 'home'
        ? 'ο προσωπικός σας φάκελος'
        : 'φάκελος συστήματος',
  dangerConfirm: 'Ξέρω τι κάνω – να συμπεριληφθούν αυτές οι διαδρομές',

  mkdirTitle: 'Δημιουργία φακέλου',
  mkdirLabel: 'Όνομα φακέλου',
  mkdirHelp: 'Το a/b/c δημιουργεί φακέλους τον έναν μέσα στον άλλον.',
  mkdirConfirm: 'Δημιουργία',
  createFileTitle: 'Δημιουργία αρχείου',
  createFileLabel: 'Όνομα αρχείου',
  createFileConfirm: 'Δημιουργία',
  renameTitle: 'Μετονομασία',
  renameLabel: 'Νέο όνομα',
  renameConfirm: 'Μετονομασία',
  renameAnyway: 'Μετονομασία παρ’ όλα αυτά',
  currentName: 'Τρέχον όνομα',
  emptyName: 'Πληκτρολογήστε ένα όνομα.',

  nothingSelected: 'Δεν έχει επιλεγεί τίποτα – επιλέξτε στοιχεία ή τοποθετήστε τον δρομέα σε ένα.',
  noFolder: 'Αυτό το πλαίσιο δεν εμφανίζει φάκελο.',
  oneEntry: 'Για μετονομασία χρειάζεται ακριβώς ένα στοιχείο.',
  finishedWithErrors: (title: string, n: number) =>
    `${title}: ${errors(n)} – λεπτομέρειες στις Εργασίες.`,
  failed: (title: string, message: string) => `${title} – αποτυχία: ${message}`,
  otherPanel: 'Άλλο πλαίσιο',
  thisPanel: 'Αυτό το πλαίσιο',
  tabGroup: 'Καρτέλα',
  favouriteGroup: 'Αγαπημένο',
  recentGroup: 'Πρόσφατο',
  /** Links (design 031 E8). */
  link: 'Δημιουργία συνδέσμου',
  linkConfirm: 'Δημιουργία συνδέσμου',
  linkName: 'Όνομα του συνδέσμου',
  relative: 'Σχετικός σύνδεσμος (ισχύει και όταν η προέλευση και ο σύνδεσμος μετακινηθούν μαζί)',
  ifLinkExists: 'Αν το όνομα υπάρχει',
  linkExists: {
    fail: 'Αναφορά σφάλματος (ποτέ αντικατάσταση)',
    keepBoth: 'Διατήρηση και των δύο (νέο όνομα)',
  },
  linkFromArchive:
    'Δεν μπορούν να δημιουργηθούν σύνδεσμοι σε στοιχεία μέσα σε αρχειοθήκη – αποσυμπιέστε τα πρώτα.',
};
