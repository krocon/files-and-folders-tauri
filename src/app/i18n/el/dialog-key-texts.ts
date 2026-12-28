import type { DIALOG_KEY_EN } from '../../shared/dialog/dialog-key-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dialogKeys: PartialTranslation<typeof DIALOG_KEY_EN> = {
  shortcut: (keys: string) => `Συντόμευση: ${keys}`,
  inDialogs: 'Σε παράθυρα διαλόγου',
  enterKey: 'Κύριο κουμπί (το χρωματιστό στα δεξιά) – και από πεδίο κειμένου ή πλαίσιο ελέγχου',
  escKey: 'Ακύρωση ή κλείσιμο. Μια ανοιχτή λίστα ή ένα μενού μέσα κλείνει πρώτα',
  modKey: 'Άλλα κουμπιά: το καθένα δείχνει τη συντόμευσή του',
  modShiftKey: 'Μη αναστρέψιμα κουμπιά όπως «Οριστική διαγραφή» – ποτέ με Enter',
};
