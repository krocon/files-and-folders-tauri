// Made from ../sr/words.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('sr-Latn');

/** A word that is counted; `shown` is the number as it is written (default: plain). */
const counted =
  (one: string, few: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, few, other })}`;

/** Words that many texts count; `…Acc` is the accusative ("copy 1 entry"). */
export const files = counted('datoteka', 'datoteke', 'datoteka');
export const filesAcc = counted('datoteku', 'datoteke', 'datoteka');
export const dirs = counted('fascikla', 'fascikle', 'fascikli');
export const dirsAcc = counted('fasciklu', 'fascikle', 'fascikli');
export const entries = counted('stavka', 'stavke', 'stavki');
export const entriesAcc = counted('stavku', 'stavke', 'stavki');
export const errors = counted('greška', 'greške', 'grešaka');
export const hits = counted('pogodak', 'pogotka', 'pogodaka');
export const groups = counted('grupa', 'grupe', 'grupa');
