import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('bs');

/** A word that is counted; `shown` is the number as it is written (default: plain). */
const counted =
  (one: string, few: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, few, other })}`;

/** Words that many texts count; `…Acc` accusative ("copy 1 entry"), `…Gen` genitive ("of 5 entries"). */
export const files = counted('datoteka', 'datoteke', 'datoteka');
export const filesAcc = counted('datoteku', 'datoteke', 'datoteka');
export const filesGen = counted('datoteke', 'datoteke', 'datoteka');
export const dirs = counted('fascikla', 'fascikle', 'fascikli');
export const dirsAcc = counted('fasciklu', 'fascikle', 'fascikli');
export const dirsGen = counted('fascikle', 'fascikle', 'fascikli');
export const entries = counted('stavka', 'stavke', 'stavki');
export const entriesAcc = counted('stavku', 'stavke', 'stavki');
export const entriesGen = counted('stavke', 'stavke', 'stavki');
export const errors = counted('greška', 'greške', 'grešaka');
export const hits = counted('rezultat', 'rezultata', 'rezultata');
export const groups = counted('grupa', 'grupe', 'grupa');
export const copies = counted('kopija', 'kopije', 'kopija');
export const copiesAcc = counted('kopiju', 'kopije', 'kopija');
export const links = counted('link', 'linka', 'linkova');
export const changes = counted('promjena', 'promjene', 'promjena');
export const conflicts = counted('sukob', 'sukoba', 'sukoba');
export const templates = counted('šablon', 'šablona', 'šablona');
export const contrastProblems = counted(
  'problem s kontrastom',
  'problema s kontrastom',
  'problema s kontrastom',
);
