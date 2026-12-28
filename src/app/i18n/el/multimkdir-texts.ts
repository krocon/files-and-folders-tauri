import type { MM_EN } from '../../features/multimkdir/multimkdir-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { dirs } from './words';

export const multimkdir: PartialTranslation<typeof MM_EN> = {
  title: (n: number) => `Δημιουργία πολλών φακέλων – ${dirs(n)}`,
  template: 'Όνομα φακέλου',
  templateHelp: '[C] μετρητής · [L] γράμμα (a, b, …) · [P] [Q] [R] γονικοί φάκελοι',
  start: 'Από',
  end: 'Έως',
  step: 'Βήμα',
  digits: 'Ψηφία',
  letterCase: 'Πεζά/κεφαλαία',
  cases: { none: 'χωρίς αλλαγή', upper: 'ΚΕΦΑΛΑΙΑ', lower: 'πεζά' },
  preview: 'Προεπισκόπηση',
  colNr: 'Αρ.',
  colName: 'Όνομα',
  colInfo: 'Πληροφορίες',
  ok: 'OK',
  inFolder: 'Σε',
  cancel: 'Ακύρωση',
  create: 'Δημιουργία',
  noFolder: 'Αυτή η πλευρά δεν εμφανίζει φάκελο',
  notCreated: (list: string) => `Δεν δημιουργήθηκαν: ${list}`,
  created: (n: number) => (n === 1 ? 'Δημιουργήθηκε 1 φάκελος' : `Δημιουργήθηκαν ${n} φάκελοι`),
  errWhole: 'Η αρχή, το τέλος, το βήμα και τα ψηφία πρέπει να είναι ακέραιοι αριθμοί, βήμα > 0',
  errEnd: 'Το τέλος είναι μικρότερο από την αρχή',
  errMax: (max: number) => `Το πολύ ${max} φάκελοι μαζί`,
  errToken: 'Για περισσότερους από έναν φακέλους το πρότυπο χρειάζεται [C] ή [L]',
  errEmpty: 'κενό όνομα',
  errTwice: 'δύο φορές στη λίστα',
};
