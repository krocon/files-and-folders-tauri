import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, entriesGen } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Αλλαγή χαρακτηριστικών – ${first}` : `Αλλαγή χαρακτηριστικών – ${entries(n)}`,
  permissions: 'Δικαιώματα',
  who: { owner: 'Κάτοχος', group: 'Ομάδα', others: 'Άλλοι' } satisfies Record<Who, string>,
  what: { read: 'Ανάγνωση', write: 'Εγγραφή', exec: 'Εκτέλεση' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Ορισμός ID χρήστη',
    setgid: 'Ορισμός ID ομάδας',
    sticky: 'Sticky bit',
  } satisfies Record<Special, string>,
  specialWarning:
    'Με τον ορισμό ID χρήστη/ομάδας ένα πρόγραμμα εκτελείται με τα δικαιώματα του κατόχου ή της ομάδας του – ενεργοποιήστε το μόνο αν ξέρετε γιατί.',
  octal: 'Οκταδικά',
  octalHint: '3 ψηφία (rwx) ή 4 (με set-ID/sticky). Κενό, όσο οι τιμές διαφέρουν',
  octalInvalid: 'Πληκτρολογήστε 3 ή 4 ψηφία από 0 έως 7',
  attributes: 'Χαρακτηριστικά',
  flags: {
    readonly: 'Μόνο για ανάγνωση',
    hidden: 'Κρυφό',
    system: 'Συστήματος',
    archive: 'Αρχειοθέτησης',
  } satisfies Record<FlagName, string>,
  times: 'Χρόνοι',
  time: {
    modified: 'Τροποποίηση',
    accessed: 'Πρόσβαση',
    created: 'Δημιουργία',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Αλλαγή χρόνου: ${what.toLowerCase()}`,
  now: 'Τώρα',
  at: 'Ημερομηνία και ώρα',
  timeInvalid: 'Πληκτρολογήστε έγκυρη ημερομηνία και ώρα',
  recursive: 'Αλλαγή και των περιεχομένων των επιλεγμένων φακέλων',
  applyTo: 'Εφαρμογή σε',
  applyToOptions: {
    all: 'Αρχεία και φακέλους',
    files: 'Μόνο αρχεία',
    dirs: 'Μόνο φακέλους',
  },
  mixedHint: 'Η παύλα σημαίνει ότι τα επιλεγμένα στοιχεία διαφέρουν – αυτό μένει όπως είναι.',
  loading: 'Ανάγνωση των τρεχουσών τιμών…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' με τα περιεχόμενα των φακέλων' : ''} · ${
      changes === 1 ? '1 αλλαγή' : `${changes} αλλαγές`
    }`,
  links: (n: number) => (n === 1 ? '1 σύνδεσμος μένει ως έχει' : `${n} σύνδεσμοι μένουν ως έχουν`),
  nothing: 'Καμία αλλαγή ακόμη',
  cancel: 'Ακύρωση',
  run: 'Αλλαγή',
  failed: (msg: string) => `Η αλλαγή χαρακτηριστικών απέτυχε: ${msg}`,
  withErrors: (n: number) =>
    `Τα χαρακτηριστικά άλλαξαν – ${
      n === 1 ? '1 στοιχείο δεν μπόρεσε να αλλάξει' : `${n} στοιχεία δεν μπόρεσαν να αλλάξουν`
    } (δείτε τις Εργασίες)`,
  done: (n: number, skipped: number) =>
    `Άλλαξαν τα χαρακτηριστικά ${entriesGen(n)}${
      skipped === 0
        ? ''
        : skipped === 1
          ? ' (παραλείφθηκε 1 σύνδεσμος ή άλλη μονάδα δίσκου)'
          : ` (παραλείφθηκαν ${skipped} σύνδεσμοι ή άλλες μονάδες δίσκου)`
    }`,
};
