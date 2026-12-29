import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Αρχεία, φάκελοι, ενέργειες… (> μόνο ενέργειες, ~/ διαδρομή, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Αρχεία και φάκελοι… (~/ διαδρομή, ext:pdf, in:, size>, modified:)',
  groupActions: 'Ενέργειες',
  groupFolders: 'Φάκελοι',
  groupFiles: 'Αρχεία',
  groupEntries: 'Σε αυτόν τον φάκελο',
  more: (n: number) => `${n} ακόμη…`,
  goTo: (path: string) => `Μετάβαση σε ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} από ${total.toLocaleString()}` : `${shown}`,
  searching: 'Αναζήτηση…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Δεν βρέθηκε τίποτα',
  marked: (n: number) => (n === 1 ? '1 επιλεγμένο' : `${n} επιλεγμένα`),
  hitActions: 'Ενέργειες για το αποτέλεσμα',
  hitActionsFor: (name: string) => `Ενέργειες για ${name}`,
  hitActionsHint: 'Το Tab ή το → δείχνει τι μπορείτε να κάνετε με το αποτέλεσμα',
  previewTitle: 'Προεπισκόπηση',
  previewNone: 'Δεν υπάρχει προεπισκόπηση για αυτό το στοιχείο',
  previewHint: 'F3: προεπισκόπηση',
  index: {
    off: 'Ευρετήριο ανενεργό',
    waiting: 'Το ευρετήριο ξεκινά σύντομα',
    building: 'Το ευρετήριο δημιουργείται – γίνεται απευθείας αναζήτηση στους φακέλους',
    ready: (entries: number) =>
      `Ευρετήριο: ${entries.toLocaleString()} ${entries === 1 ? 'στοιχείο' : 'στοιχεία'}`,
    truncated: 'Το ευρετήριο είναι πλήρες (όριο μνήμης) – στα υπόλοιπα γίνεται απευθείας αναζήτηση',
  },
  sources: {
    index: 'Ευρετήριο',
    live: 'Φάκελος',
    system: 'Αναζήτηση συστήματος',
    path: 'Διαδρομή',
  } as Readonly<Record<string, string>>,
  noFolder: 'Αυτό το στοιχείο δεν βρίσκεται σε φάκελο που μπορεί να εμφανιστεί',
  oneOnly: 'Μόνο για ένα αποτέλεσμα',
  resultLabel: (text: string) => `Παλέτα: ${text}`,
  similarLabel: (name: string) => `Παρόμοια με ${name}`,
};
