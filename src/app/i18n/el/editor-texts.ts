import type { EDITOR_EN } from '../../features/editor/editor-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const editor: PartialTranslation<typeof EDITOR_EN> = {
  text: 'Κείμενο του αρχείου',
  opening: 'Άνοιγμα του επεξεργαστή …',
  retry: 'Δοκιμή ξανά',
  save: 'Αποθήκευση',
  saving: 'Αποθήκευση …',
  readOnly: 'Μόνο για ανάγνωση',
  lossy: (encoding: string) =>
    `Κάποια byte αυτού του αρχείου δεν έχουν νόημα σε ${encoding}. Η αποθήκευση θα τα έχανε, γι’ αυτό το αρχείο είναι μόνο για ανάγνωση – επιλέξτε την κωδικοποίηση με την οποία γράφτηκε.`,
  changed: 'Ένα άλλο πρόγραμμα άλλαξε αυτό το αρχείο.',
  gone: 'Αυτό το αρχείο δεν υπάρχει πλέον.',
  reload: 'Επαναφόρτωση',
  keepMine: 'Διατήρηση του κειμένου μου',
  dismiss: 'Απόκρυψη μηνύματος',
  saveAsUtf8: 'Αποθήκευση ως UTF-8',
  position: (line: number, column: number) => `Γρ. ${line}, στ. ${column}`,
  selected: (chars: number) => (chars === 1 ? '1 επιλεγμένος' : `${chars} επιλεγμένοι`),
  encoding: (name: string) => `Κωδικοποίηση: ${name}`,
  readAs: 'Νέα ανάγνωση ως',
  saveAs: 'Αποθήκευση ως',
  lineEnding: 'Αλλαγές γραμμής',
  mixed: (kind: string) => `${kind} (μικτές)`,
  wrap: 'Αναδίπλωση γραμμών',
  closeTitle: 'Αποθήκευση αλλαγών;',
  closeMessage: (name: string) => `Το «${name}» έχει αλλαγές που δεν έχουν αποθηκευτεί.`,
  dontSave: 'Χωρίς αποθήκευση',
  keepEditing: 'Συνέχεια επεξεργασίας',
  conflictTitle: 'Το αρχείο έχει αλλάξει',
  conflictMessage: (name: string) =>
    `Ένα άλλο πρόγραμμα άλλαξε ή διέγραψε το «${name}» αφού το ανοίξατε. Η αντικατάσταση βάζει τη δική σας έκδοση στη θέση της δικής του, η επαναφόρτωση απορρίπτει τις αλλαγές σας.`,
  overwrite: 'Αντικατάσταση',
  reloadTitle: 'Απόρριψη των αλλαγών σας;',
  reloadMessage: (name: string) =>
    `Η νέα ανάγνωση του «${name}» απορρίπτει τις αλλαγές που δεν έχετε αποθηκεύσει.`,
};
