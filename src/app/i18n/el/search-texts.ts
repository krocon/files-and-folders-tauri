import { formatCount } from '../../shared/format';
import type { SEARCH_EN } from '../../features/search/search-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs, dirsAcc, hits } from './words';

export const search: PartialTranslation<typeof SEARCH_EN> = {
  header: (label: string) => `Αναζήτηση: «${label}»`,
  headerTitle: 'Διπλό κλικ: αλλαγή της αναζήτησης',
  inRoots: (roots: readonly string[]) =>
    roots.length === 1 ? `σε ${roots[0]}` : `σε ${dirsAcc(roots.length)}`,
  hits: (n: number) => hits(n, formatCount(n)),
  searching: 'Αναζήτηση…',
  scanned: (d: number, ms: number) =>
    `${dirs(d, formatCount(d))} · ${(ms / 1000).toFixed(1)} δευτ.`,
  truncated: (n: number) => `διακόπηκε στα ${hits(n, formatCount(n))}`,
  unreadable: (n: number) =>
    n === 1 ? '1 φάκελος δεν διαβάζεται' : `${n} φάκελοι δεν διαβάζονται`,
  cancelled: 'διακόπηκε',
  stop: 'Διακοπή',
  again: 'Νέα εκτέλεση αναζήτησης',
  gotoFile: 'Μετάβαση στο αρχείο',
  finished: (h: number, unreadable: number) =>
    `Η αναζήτηση ολοκληρώθηκε: ${hits(h)}` +
    (unreadable > 0
      ? `, ${unreadable === 1 ? '1 φάκελος δεν διαβάζεται' : `${unreadable} φάκελοι δεν διαβάζονται`}`
      : ''),
  failed: (msg: string) => `Η αναζήτηση απέτυχε: ${msg}`,
  // find dialog
  title: 'Εύρεση αρχείων',
  searchIn: 'Αναζήτηση σε',
  currentFolder: 'Τρέχων φάκελος',
  markedFolders: (n: number) => (n === 1 ? '1 επιλεγμένος φάκελος' : `${n} επιλεγμένοι φάκελοι`),
  name: 'Όνομα',
  namePlaceholder: '*.mp3;*.flac  (κενό = όλα)',
  mode: 'Μοτίβο',
  modes: { glob: 'Glob', regex: 'Regex', text: 'Κείμενο' } as Record<string, string>,
  template: 'Πρότυπο',
  templateNone: '– πρότυπο –',
  caseSensitive: 'Διάκριση πεζών-κεφαλαίων',
  wholeName: 'Ολόκληρο το όνομα',
  kinds: 'Είδη',
  files: 'Αρχεία',
  folders: 'Φάκελοι',
  links: 'Σύνδεσμοι',
  size: 'Μέγεθος',
  min: 'ελάχ.',
  max: 'μέγ.',
  modified: 'Τροποποίηση',
  anyTime: 'οποτεδήποτε',
  lastDays: 'τις τελευταίες',
  days: 'ημέρες',
  between: 'μεταξύ',
  and: 'και',
  content: 'Περιέχει το κείμενο',
  contentPlaceholder: 'κείμενο μέσα στο αρχείο (προαιρετικά)',
  maxFileSize: 'μέγ. μέγεθος αρχείου (MB)',
  hidden: 'Κρυφά στοιχεία',
  followLinks: 'Να ακολουθούνται οι σύνδεσμοι',
  depth: 'Μέγ. βάθος',
  depthPlaceholder: 'όλα',
  excludes: 'Εξαίρεση',
  maxHits: 'Μέγ. αποτελέσματα',
  newTab: 'Άνοιγμα σε νέα καρτέλα',
  saveTemplate: 'Αποθήκευση ως πρότυπο…',
  templateName: 'Όνομα προτύπου',
  deleteTemplate: (label: string) => `Διαγραφή προτύπου «${label}»`,
  templatesFull: (max: number) => `Το πολύ ${max} δικά σας πρότυπα – διαγράψτε πρώτα ένα.`,
  templateSaved: (label: string) => `Το πρότυπο «${label}» αποθηκεύτηκε.`,
  recent: 'Πρόσφατες αναζητήσεις',
  find: 'Εύρεση',
  cancel: 'Ακύρωση',
  noFolder: 'Δεν υπάρχει φάκελος για αναζήτηση.',
  tooManyTabs: 'Είναι ανοιχτές πάρα πολλές καρτέλες – κλείστε πρώτα μερικές.',
  invalidNumber: 'Πληκτρολογήστε έναν αριθμό.',
  tooLarge: (max: number) => `Το πολύ ${formatCount(max)}.`,
  noKind: 'Επιλέξτε τουλάχιστον ένα είδος.',
  // folder finder
  finderTitle: (root: string) => `Εύρεση φακέλου – ${root}`,
  filter: 'Φίλτρο',
  filterPlaceholder: 'πληκτρολογήστε για φιλτράρισμα (κατά προσέγγιση)',
  folderColumn: 'Φάκελος',
  open: 'Άνοιγμα',
  finderCount: (shown: number, all: number) =>
    shown === all
      ? dirs(all, formatCount(all))
      : `${formatCount(shown)} από ${dirsAcc(all, formatCount(all))}`,
  depthAll: '∞',
  own: 'Δικά μου',
  metaSection: 'Μεταδεδομένα (ExifTool)',
  metaTag: 'Ετικέτα',
  metaOperator: 'Τελεστής',
  metaValue: 'Τιμή',
  metaOperators: {
    exists: 'υπάρχει',
    missing: 'λείπει',
    equals: 'ισούται με',
    contains: 'περιέχει',
    regex: 'ταιριάζει με (κανονική έκφραση)',
    gt: 'μεγαλύτερο από',
    lt: 'μικρότερο από',
    before: 'πριν από',
    after: 'μετά από',
  } as Record<string, string>,
  metaDatePlaceholder: 'ΕΕΕΕ-ΜΜ-ΗΗ',
  metaHelp: 'Μόνο αρχεία μπορούν να ταιριάξουν. Μια γραμμή χωρίς ετικέτα δεν χρησιμοποιείται.',
  metaBlocked: 'Αυτές οι συνθήκες χρειάζονται το ExifTool. Εγκαταστήστε το ή αφαιρέστε τις.',
  metaClear: 'Αφαίρεση συνθηκών',
  metaSeeSection: 'Δείτε «Μεταδεδομένα (ExifTool)» πιο πάνω.',
  metaProblems: {
    invalidKey: 'Πληκτρολογήστε μια ετικέτα όπως Artist, EXIF:Model ή @taken.',
    barredGroup: 'Αυτή η ομάδα δεν μπορεί να χρησιμοποιηθεί σε συνθήκη.',
    emptyValue: 'Πληκτρολογήστε μια τιμή.',
    metaNumber: 'Πληκτρολογήστε έναν αριθμό.',
    invalidDate: 'Πληκτρολογήστε έγκυρη ημερομηνία ως ΕΕΕΕ-ΜΜ-ΗΗ.',
  },
  metaChecked: (n: number) =>
    n === 1
      ? 'ελέγχθηκαν τα μεταδεδομένα 1 αρχείου'
      : `ελέγχθηκαν τα μεταδεδομένα ${formatCount(n)} αρχείων`,
  metaLimit: (max: number) =>
    `διακόπηκε μετά τον έλεγχο μεταδεδομένων σε ${formatCount(max)} αρχεία – περιορίστε την αναζήτηση`,
};
