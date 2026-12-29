import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Σύγκριση: ${left} ↔ ${right}`,
  loading: 'Σύγκριση …',
  ignoreWhitespace: 'Παράβλεψη κενών',
  ignoreCase: 'Χωρίς διάκριση πεζών-κεφαλαίων',
  wholeFile: 'Ολόκληρο το αρχείο',
  previous: 'Προηγούμενη',
  next: 'Επόμενη',
  external: (tool: string) => `Άνοιγμα με ${tool}`,
  close: 'Κλείσιμο',
  colLine: '#',
  identical: 'Τα περιεχόμενα είναι ίδια.',
  identicalWith: 'Τα περιεχόμενα είναι ίδια (με τις τρέχουσες επιλογές).',
  changes: (n: number) => (n === 1 ? '1 διαφορά' : `${n} διαφορές`),
  position: (i: number, n: number) => `διαφορά ${i} από ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 ίδια γραμμή …' : `… ${n} ίδιες γραμμές …`),
  truncated: 'Η προβολή είναι περικομμένη – για τα υπόλοιπα χρησιμοποιήστε το εξωτερικό εργαλείο.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Τα αρχεία είναι ίδια (byte προς byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte διαφέρει' : `${bytes} byte διαφέρουν`} σε ${ranges === 1 ? '1 περιοχή' : `${ranges} περιοχές`}`,
  binarySizes: 'Τα μεγέθη διαφέρουν.',
  firstAt: (offset: string) => `Πρώτη διαφορά στη θέση ${offset}`,
  needTwo: 'Επιλέξτε ακριβώς δύο αρχεία ή τοποθετήστε τον δρομέα σε ένα αρχείο σε κάθε πλευρά',
  noOtherFile: 'Η άλλη πλευρά δεν έχει αρχείο κάτω από τον δρομέα',
  notFiles: 'Μόνο αρχεία μπορούν να συγκριθούν',
  same: 'Είναι το ίδιο αρχείο',
};
