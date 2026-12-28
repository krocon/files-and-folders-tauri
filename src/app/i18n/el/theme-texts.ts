import type { THEME_EN } from '../../features/themes/theme-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const themes: PartialTranslation<typeof THEME_EN> = {
  heading: 'Χρωματικά σχήματα',
  followSystem: 'Όπως το σύστημα',
  lightScheme: 'Φωτεινό σύστημα',
  darkScheme: 'Σκούρο σύστημα',
  schemes: 'Σχήματα',
  builtIn: 'ενσωματωμένο',
  name: 'Όνομα',
  dark: 'Σκούρο σχήμα',
  more: 'Περισσότερα (άγνωστα σε αυτή την έκδοση)',
  pickColor: (label: string) => `${label}: επιλογή χρώματος`,
  valueOf: (label: string) => `${label}: τιμή`,
  invalidValue: 'Μη έγκυρη τιμή – δεν εφαρμόζεται.',
  contrastOk: 'Όλοι οι έλεγχοι αντίθεσης είναι επιτυχείς (WCAG AA).',
  contrastProblems: (n: number) =>
    n === 1 ? '1 πρόβλημα αντίθεσης (WCAG AA):' : `${n} προβλήματα αντίθεσης (WCAG AA):`,
  ratio: (label: string, ratio: number | null, min: number) =>
    ratio === null
      ? `${label}: το χρώμα δεν μπορεί να υπολογιστεί`
      : // rounded down: 4.48 must not read as 4.5 (review 013 #6)
        `${label}: ${(Math.floor(ratio * 10) / 10).toFixed(1)}:1 (ελάχ. ${min}:1)`,
  lowContrast: 'Χαμηλή αντίθεση – δείτε τη λίστα στο επάνω μέρος',
  save: 'Αποθήκευση',
  saveAs: 'Αποθήκευση ως νέο',
  delete: 'Διαγραφή',
  reset: 'Επαναφορά',
  import: 'Εισαγωγή',
  export: 'Εξαγωγή',
  exportLegacy: 'Εξαγωγή (παλιά μορφή)',
  close: 'Κλείσιμο',
  importHelp:
    'Η εισαγωγή διαβάζει το αρχείο κάτω από τον δρομέα (και παλιά σχήματα *.json), η εξαγωγή γράφει στον φάκελο του ενεργού πλαισίου.',
  unsavedFirst: 'Αποθηκεύστε ή επαναφέρετε πρώτα τις αλλαγές σας.',
  builtInReadOnly:
    'Τα ενσωματωμένα σχήματα είναι μόνο για ανάγνωση – χρησιμοποιήστε το «Αποθήκευση ως νέο».',
  saved: (name: string) => `Το «${name}» αποθηκεύτηκε.`,
  deleted: (name: string) => `Το «${name}» διαγράφηκε.`,
  noFile: 'Τοποθετήστε τον δρομέα σε ένα αρχείο σχήματος (*.json) για να το εισαγάγετε.',
  noFolder: 'Το ενεργό πλαίσιο δεν εμφανίζει φάκελο για εξαγωγή.',
  imported: (name: string, unknown: number, dropped: number) =>
    `Έγινε εισαγωγή του «${name}».` +
    (unknown
      ? unknown === 1
        ? ` ${unknown} μεταβλητή είναι άγνωστη σε αυτή την έκδοση και διατηρήθηκε.`
        : ` ${unknown} μεταβλητές είναι άγνωστες σε αυτή την έκδοση και διατηρήθηκαν.`
      : '') +
    (dropped
      ? dropped === 1
        ? ` ${dropped} τιμή απορρίφθηκε.`
        : ` ${dropped} τιμές απορρίφθηκαν.`
      : ''),
  adjusted: (n: number) =>
    `${n === 1 ? '1 χρώμα προσαρμόστηκε' : `${n} χρώματα προσαρμόστηκαν`} ελαφρώς για την αντίθεση (WCAG AA).`,
  notSelected: (n: number) =>
    `Δεν είναι επιλεγμένο: ${n === 1 ? '1 πρόβλημα αντίθεσης' : `${n} προβλήματα αντίθεσης`} – διορθώστε τις τιμές και αποθηκεύστε (η αποθήκευση το επιλέγει κιόλας).`,
  noPicker: 'Διαφανές – πληκτρολογήστε ένα χρώμα για να το αντικαταστήσετε',
  exported: (path: string) => `Έγινε εξαγωγή στο ${path}`,
  menuLabel: 'Χρωματικό σχήμα',
  menuEdit: 'Επεξεργασία χρωματικών σχημάτων…',
  menuEditLive: 'Ζωντανή επεξεργασία…',
  menuFollow: 'Όπως το σύστημα',
  paletteEntry: (name: string) => `Χρωματικό σχήμα: ${name}`,
  // picker (design 070)
  pickerTitle: 'Χρωματικό σχήμα',
  pickerOpen: 'Χρωματικό σχήμα…',
  pickerFilter: 'Φίλτρο',
  pickerFilterPlaceholder: 'Όνομα, φωτεινό, σκούρο …',
  pickerList: 'Χρωματικά σχήματα',
  pickerHint: 'Τα βέλη δοκιμάζουν ένα σχήμα, το Enter το κρατά, το Esc επιστρέφει στο προηγούμενο.',
  pickerCountOf: (n: number, total: number) => `${n} από ${total} σχήματα`,
  pickerClear: 'Εκκαθάριση του φίλτρου',
  pickerNone: 'Κανένα σχήμα δεν ταιριάζει με το φίλτρο.',
  groupOwn: 'Δικά μου σχήματα',
  groupBuiltIn: 'Ενσωματωμένα',
  groupClassic: 'Σχέδια της παλιάς έκδοσης',
  wordLight: 'φωτεινό',
  wordDark: 'σκούρο',
  ok: 'OK',
  cancel: 'Ακύρωση',
};
