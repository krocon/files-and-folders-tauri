import { forms } from '../../core/i18n/forms';

/** Picks the word for a number (one: 1, 21 … · few: 2–4, 22 … · other: 0, 5–20 …). */
export const form = forms('hr');

/** A word that is counted; `shown` is the number as it is written (default: plain). */
const counted =
  (one: string, few: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, few, other })}`;

/** Words that many texts count; `…Acc` is the accusative ("copy 1 entry"), `…Gen` "of 1 entry". */
export const files = counted('datoteka', 'datoteke', 'datoteka');
export const filesAcc = counted('datoteku', 'datoteke', 'datoteka');
export const filesLoc = counted('datoteci', 'datoteke', 'datoteka');
export const folders = counted('mapa', 'mape', 'mapa');
export const foldersGen = counted('mape', 'mape', 'mapa');
export const foldersLoc = counted('mapi', 'mape', 'mapa');
export const entries = counted('stavka', 'stavke', 'stavki');
export const entriesAcc = counted('stavku', 'stavke', 'stavki');
export const entriesGen = counted('stavke', 'stavke', 'stavki');
export const errors = counted('pogreška', 'pogreške', 'pogrešaka');
export const hits = counted('rezultat', 'rezultata', 'rezultata');
export const groups = counted('grupa', 'grupe', 'grupa');
export const groupsGen = counted('grupe', 'grupe', 'grupa');
export const conflicts = counted('sukob', 'sukoba', 'sukoba');
export const changes = counted('promjena', 'promjene', 'promjena');
export const differences = counted('razlika', 'razlike', 'razlika');
export const copiesAcc = counted('kopiju', 'kopije', 'kopija');
export const contrastProblems = counted(
  'problem s kontrastom',
  'problema s kontrastom',
  'problema s kontrastom',
);
export const markedFolders = counted('označena mapa', 'označene mape', 'označenih mapa');
export const unreadableFolders = counted('nečitljiva mapa', 'nečitljive mape', 'nečitljivih mapa');
export const unreadableEntries = counted(
  'nečitljiva stavka',
  'nečitljive stavke',
  'nečitljivih stavki',
);
