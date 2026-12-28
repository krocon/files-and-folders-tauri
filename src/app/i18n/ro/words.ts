import { forms } from '../../core/i18n/forms';

/** Picks the word for a number: one (1), few (0, 2–19, 101–119 …), other (20–100 … with "de"). */
export const form = forms('ro');

/** "1 fișier", "5 fișiere", "20 de fișiere" – `shown` is the number as it is written. */
export const counted =
  (one: string, many: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, few: many, other: `de ${many}` })}`;

export const files = counted('fișier', 'fișiere');
export const folders = counted('dosar', 'dosare');
export const entries = counted('element', 'elemente');
export const errors = counted('eroare', 'erori');
export const hits = counted('rezultat', 'rezultate');
export const groups = counted('grup', 'grupuri');
export const conflicts = counted('conflict', 'conflicte');
export const changes = counted('modificare', 'modificări');
export const markedFolders = counted('dosar selectat', 'dosare selectate');
export const unreadableFolders = counted('dosar necitibil', 'dosare necitibile');
export const contrastProblems = counted('problemă de contrast', 'probleme de contrast');
