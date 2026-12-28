import type { DragKind, DropTarget, DND_EN } from '../../features/dnd/dnd-logic';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const dnd: PartialTranslation<typeof DND_EN> = {
  copy: 'Αντιγραφή',
  move: 'Μετακίνηση',
  what: (count: number, first: string) => (count === 1 ? first : `${count} στοιχεία`),
  label: (kind: DragKind, count: number, first: string, target: DropTarget | null) =>
    `${kind === 'copy' ? 'Αντιγραφή' : kind === 'move' ? 'Μετακίνηση' : 'Σύνδεσμος προς'}: ${count === 1 ? first : `${count} στοιχεία`}` +
    (target ? ` → ${target.name}` : ' – δεν υπάρχει προορισμός εδώ'),
  hint: (isMac: boolean) =>
    `${isMac ? '⌘: μετακίνηση · ⌘⌥: σύνδεσμος' : 'Shift: μετακίνηση · Ctrl+Shift: σύνδεσμος'} · Esc: ακύρωση · έξω από το παράθυρο: άλλες εφαρμογές`,
  notFromArchive:
    'Τα στοιχεία μέσα σε αρχειοθήκη δεν μπορούν να συρθούν σε άλλες εφαρμογές – αποσυμπιέστε τα πρώτα.',
  dropFromSystem: (count: number) =>
    `Αντιγραφή ${count === 1 ? '1 στοιχείου' : `${count} στοιχείων`} εδώ`,
  nothingDropped: 'Τα στοιχεία που αφέθηκαν δεν υπάρχουν (πλέον).',
  missingDropped: (n: number) =>
    n === 1
      ? `${n} στοιχείο που αφέθηκε δεν υπάρχει και παραλείφθηκε.`
      : `${n} στοιχεία που αφέθηκαν δεν υπάρχουν και παραλείφθηκαν.`,
  saveImageHere: 'Αποθήκευση εικόνας εδώ',
  imageLocalOnly:
    'Μια εικόνα από πρόγραμμα περιήγησης μπορεί να αποθηκευτεί μόνο σε τοπικό φάκελο.',
  imageFailed: (reason: string) => `Η εικόνα δεν αποθηκεύτηκε: ${reason}`,
};
