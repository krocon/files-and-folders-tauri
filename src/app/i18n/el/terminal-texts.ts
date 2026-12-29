import type { TERMINAL_EN } from '../../features/terminal/terminal-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const terminal: PartialTranslation<typeof TERMINAL_EN> = {
  region: 'Τερματικό',
  fallbackTab: 'Τερματικό',
  tabs: 'Τερματικά',
  newTab: 'Νέο τερματικό',
  newTabWith: 'Νέο τερματικό με…',
  closeTab: (name: string) => `Κλείσιμο ${name}`,
  split: 'Διαίρεση',
  find: 'Εύρεση στην έξοδο',
  cdHere: 'Μετάβαση στον φάκελο του ενεργού πλαισίου',
  hide: 'Απόκρυψη τερματικού',
  resize: 'Ύψος του τερματικού',
  screen: (name: string) => `Τερματικό ${name}`,
  empty: 'Δεν εκτελείται κανένα τερματικό.',
  start: 'Εκκίνηση τερματικού',
  starting: 'Εκκίνηση…',
  exited: (code: number | null) =>
    code === null
      ? 'Το κέλυφος τερματίστηκε.'
      : `Το κέλυφος τερματίστηκε (κωδικός εξόδου ${code}).`,
  closePane: 'Κλείσιμο',
  restart: 'Νέα εκκίνηση',
  failed: (reason: string) => `Δεν ήταν δυνατή η εκκίνηση του τερματικού. ${reason}`,
  findLabel: 'Εύρεση',
  findPlaceholder: 'Εύρεση στην έξοδο',
  findNext: 'Επόμενη αντιστοιχία',
  findPrev: 'Προηγούμενη αντιστοιχία',
  findClose: 'Κλείσιμο αναζήτησης',
  findCount: (index: number, count: number) =>
    count === 0 ? 'Καμία αντιστοιχία' : `${index} από ${count}`,
  tooMany: 'Είναι ανοιχτά πάρα πολλά τερματικά – κλείστε πρώτα ένα.',
  cdBusy: 'Σε αυτό το τερματικό εκτελείται ένα πρόγραμμα πλήρους οθόνης.',
  pasteAsk: (lines: number) =>
    `Επικόλληση ${lines} ${lines === 1 ? 'γραμμής' : 'γραμμών'}; Αυτό το κέλυφος εκτελεί αμέσως κάθε γραμμή.`,
  paste: 'Επικόλληση',
  pasteCancel: 'Ακύρωση',
  noFolder: 'Αυτό το πλαίσιο δεν εμφανίζει τοπικό φάκελο.',
  announceOpen: 'Το τερματικό εμφανίστηκε',
  announceHidden: 'Το τερματικό αποκρύφτηκε',
};
