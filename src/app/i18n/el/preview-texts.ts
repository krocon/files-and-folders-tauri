import { formatSize, formatCount } from '../../shared/format';
import type { PV_EN } from '../../features/preview/preview-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirsAcc, files } from './words';

export const preview: PartialTranslation<typeof PV_EN> = {
  viewTitle: (name: string) => `Προβολή – ${name}`,
  propertiesTitle: (name: string) => `Ιδιότητες – ${name}`,
  position: (i: number, n: number) => `${i} / ${n}`,
  previous: 'Προηγούμενο αρχείο (←)',
  next: 'Επόμενο αρχείο (→)',
  encoding: 'Κωδικοποίηση',
  auto: (detected: string | null) => (detected ? `Αυτόματα (${detected})` : 'Αυτόματα'),
  mode: 'Εμφάνιση ως',
  modes: { auto: 'Αυτόματα', text: 'Κείμενο', hex: 'Hex' } as const,
  wrap: 'Αναδίπλωση γραμμών',
  find: 'Εύρεση',
  findPlaceholder: 'Εύρεση στο κείμενο',
  findPrev: 'Προηγούμενη αντιστοιχία (Shift+Enter)',
  findNext: 'Επόμενη αντιστοιχία (Enter)',
  matches: (current: number, count: number, capped: boolean) =>
    count === 0 ? 'Καμία αντιστοιχία' : `${current} / ${count}${capped ? '+' : ''}`,
  fit: 'Προσαρμογή',
  actual: '100 %',
  zoomIn: 'Μεγέθυνση (+)',
  zoomOut: 'Σμίκρυνση (−)',
  close: 'Κλείσιμο',
  copy: 'Αντιγραφή',
  copied: 'Αντιγράφηκε στο πρόχειρο.',
  loading: 'Φόρτωση…',
  noFile: 'Τοποθετήστε τον δρομέα σε ένα αρχείο για να το δείτε.',
  noFolder: 'Οι φάκελοι δεν έχουν προβολή περιεχομένου – χρησιμοποιήστε τις Ιδιότητες (Alt+Enter).',
  folder: 'Φάκελος',
  other: 'Ειδικό αρχείο (συσκευή, διοχέτευση ή υποδοχή) – δεν ανοίγει.',
  quickViewLabel: 'Γρήγορη προβολή',
  quickViewEmpty: 'Δεν υπάρχει αρχείο κάτω από τον δρομέα.',
  quickViewClose: 'Κλείσιμο γρήγορης προβολής',
  mismatch: (label: string, ext: string | null) =>
    ext
      ? `Το περιεχόμενο είναι ${label}, αν και η επέκταση είναι .${ext}`
      : `Το περιεχόμενο είναι ${label}`,
  truncated: (shown: number, total: number) =>
    `Εμφανίζονται τα πρώτα ${formatSize(shown)} από ${formatSize(total)}`,
  lossy: 'Κάποια byte δεν είναι έγκυρα σε αυτή την κωδικοποίηση (εμφανίζονται ως �).',
  imageSize: (w: number, h: number) => `${w} × ${h} px`,
  imageFailed: 'Δεν ήταν δυνατή η εμφάνιση της εικόνας.',
  // metadata (design 083 E-m)
  metaPane: 'Μεταδεδομένα',
  tabGeneral: 'Γενικά',
  tabMetadata: 'Μεταδεδομένα',
  metaTable: 'Μεταδεδομένα',
  metaFilter: 'Φιλτράρισμα μεταδεδομένων',
  metaOrderFile: 'Σειρά: όπως στο αρχείο',
  metaOrderName: 'Σειρά: ετικέτα Α–Ω',
  metaGroup: 'Ομάδα',
  metaTag: 'Ετικέτα',
  metaValue: 'Τιμή',
  metaBinary: '(δυαδικά δεδομένα)',
  metaCut: (value: string) => `${value} … (συντομευμένο)`,
  metaNone: 'Αυτό το αρχείο δεν έχει μεταδεδομένα.',
  metaUnreadable: 'Δεν ήταν δυνατή η ανάγνωση των μεταδεδομένων αυτού του αρχείου.',
  metaUnavailable: 'Τα μεταδεδομένα δεν είναι διαθέσιμα εδώ.',
  metaCopyValue: 'Αντιγραφή τιμής',
  metaCopyPlaceholder: (placeholder: string | null) =>
    placeholder
      ? `Αντιγραφή ως σύμβολο υποκατάστασης: ${placeholder}`
      : 'Αντιγραφή ως σύμβολο υποκατάστασης',
  // properties
  name: 'Όνομα',
  path: 'Διαδρομή',
  type: 'Τύπος',
  size: 'Μέγεθος',
  bytes: (n: number) => `${formatCount(n)} byte`,
  created: 'Δημιουργία',
  modified: 'Τροποποίηση',
  accessed: 'Πρόσβαση',
  permissions: 'Δικαιώματα',
  owner: 'Κάτοχος',
  attributes: 'Χαρακτηριστικά',
  linkTarget: 'Προορισμός συνδέσμου',
  dangling: '(ο προορισμός λείπει)',
  readonly: 'Μόνο για ανάγνωση',
  hidden: 'Κρυφό',
  system: 'Συστήματος',
  archive: 'Αρχειοθέτησης',
  yes: 'ναι',
  no: 'όχι',
  unknown: '–',
  calcSize: 'Υπολογισμός',
  calculating: 'Υπολογισμός…',
  cancel: 'Ακύρωση',
  dirSizeSoFar: (bytes: number, f: number, d: number) =>
    `${formatSize(bytes)}\nσε ${files(f, formatCount(f))}, ${dirsAcc(d, formatCount(d))} …`,
  dirSize: (bytes: number, f: number, d: number, unreadable: number) =>
    `${formatSize(bytes)} (${formatCount(bytes)} byte)\n` +
    `σε ${files(f, formatCount(f))}, ${dirsAcc(d, formatCount(d))}` +
    (unreadable
      ? `, ${formatCount(unreadable)} ${unreadable === 1 ? 'δεν διαβάζεται' : 'δεν διαβάζονται'}`
      : ''),
  kinds: {
    file: 'Αρχείο',
    directory: 'Φάκελος',
    symlink: 'Συμβολικός σύνδεσμος',
    unknown: 'Άγνωστο',
  } as const,
  changeAttributes: 'Αλλαγή…',
  changeAttributesHint: 'Αλλαγή δικαιωμάτων, χαρακτηριστικών και χρόνων (design 024)',
};
