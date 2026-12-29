import type { COLUMNS_EN } from '../../features/columns/columns-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const columns: PartialTranslation<typeof COLUMNS_EN> = {
  title: 'Στήλες',
  help: 'Το Διάστημα εμφανίζει ή αποκρύπτει μια στήλη, τα Alt+↑ / Alt+↓ τη μετακινούν. Η επιλογή ισχύει και για τα δύο πλαίσια και όλες τις καρτέλες, τα πλάτη ανήκουν σε κάθε καρτέλα.',
  listLabel: 'Στήλες της λίστας αρχείων',
  always: 'εμφανίζεται πάντα',
  moveUp: 'Μετακίνηση επάνω',
  moveDown: 'Μετακίνηση κάτω',
  defaults: 'Προεπιλογές',
  cancel: 'Ακύρωση',
  ok: 'OK',
  shown: (name: string) => `${name}: εμφανίζεται`,
  hidden: (name: string) => `${name}: σε απόκρυψη`,
  moved: (name: string, position: number, count: number) =>
    `${name}: θέση ${position} από ${count}`,
  names: {
    name: 'Όνομα',
    ext: 'Επέκταση',
    size: 'Μέγεθος',
    modifiedMs: 'Τροποποίηση',
    createdMs: 'Δημιουργία',
    accessedMs: 'Τελευταία πρόσβαση',
    attrs: 'Δικαιώματα / χαρακτηριστικά',
    type: 'Τύπος',
  },
};
