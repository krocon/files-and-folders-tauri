/** A counted word; `shown` is the number as it is written (Greek: one for 1, else other). */
const counted =
  (one: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${n === 1 ? one : other}`;

/** Words that many texts count: nominative; `…Acc` accusative (if different), `…Gen` genitive. */
export const files = counted('αρχείο', 'αρχεία');
export const filesGen = counted('αρχείου', 'αρχείων');
export const dirs = counted('φάκελος', 'φάκελοι');
export const dirsAcc = counted('φάκελο', 'φακέλους');
export const entries = counted('στοιχείο', 'στοιχεία');
export const entriesGen = counted('στοιχείου', 'στοιχείων');
export const groups = counted('ομάδα', 'ομάδες');
export const errors = counted('σφάλμα', 'σφάλματα');
export const hits = counted('αποτέλεσμα', 'αποτελέσματα');
