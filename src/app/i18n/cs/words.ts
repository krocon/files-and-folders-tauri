import { forms } from '../../core/i18n/forms';

/** Picks the word for a number (one: 1 · few: 2–4 · other: 0 and 5 and more). */
export const form = forms('cs');

export const entryWord = (n: number) =>
  form(n, { one: 'položka', few: 'položky', other: 'položek' });
export const fileWord = (n: number) => form(n, { one: 'soubor', few: 'soubory', other: 'souborů' });
export const folderWord = (n: number) => form(n, { one: 'složka', few: 'složky', other: 'složek' });

/** Nominative: "1 položka", "2 položky", "5 položek". */
export const entries = (n: number) => `${n} ${entryWord(n)}`;
export const folders = (n: number) => `${n} ${folderWord(n)}`;
/** The same in the accusative (nominative = accusative). */
export const files = (n: number) => `${n} ${fileWord(n)}`;

/** Accusative: "přesunout 1 položku". */
export const entryWordAcc = (n: number) =>
  form(n, { one: 'položku', few: 'položky', other: 'položek' });
export const folderWordAcc = (n: number) =>
  form(n, { one: 'složku', few: 'složky', other: 'složek' });
export const entriesAcc = (n: number) => `${n} ${entryWordAcc(n)}`;
export const foldersAcc = (n: number) => `${n} ${folderWordAcc(n)}`;

/** Genitive after "z": "3 z 5 položek". */
export const entryWordGen = (n: number) => form(n, { one: 'položky', other: 'položek' });

/** "… a 2 další", "… a 5 dalších". */
export const more = (n: number) =>
  `${n} ${form(n, { one: 'další', few: 'další', other: 'dalších' })}`;
