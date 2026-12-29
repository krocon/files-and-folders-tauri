import { forms } from '../../core/i18n/forms';

/** Picks the word for a number (one: 1 · few: 2–4 · other: 0 and 5 and more). */
export const form = forms('sk');

export const entryWord = (n: number) =>
  form(n, { one: 'položka', few: 'položky', other: 'položiek' });
export const fileWord = (n: number) => form(n, { one: 'súbor', few: 'súbory', other: 'súborov' });
export const folderWord = (n: number) =>
  form(n, { one: 'priečinok', few: 'priečinky', other: 'priečinkov' });

/** Nominative: "1 položka", "2 položky", "5 položiek". */
export const entries = (n: number) => `${n} ${entryWord(n)}`;
/** Nominative and accusative (the same for these words). */
export const files = (n: number) => `${n} ${fileWord(n)}`;
export const folders = (n: number) => `${n} ${folderWord(n)}`;

/** Accusative: "presunúť 1 položku". */
export const entryWordAcc = (n: number) =>
  form(n, { one: 'položku', few: 'položky', other: 'položiek' });
export const entriesAcc = (n: number) => `${n} ${entryWordAcc(n)}`;

/** Genitive: "obsah 1 položky", "z 5 položiek". */
export const entryWordGen = (n: number) => form(n, { one: 'položky', other: 'položiek' });
export const fileWordGen = (n: number) => form(n, { one: 'súboru', other: 'súborov' });
export const folderWordGen = (n: number) => form(n, { one: 'priečinka', other: 'priečinkov' });

/** "… a 1 ďalšia", "… a 2 ďalšie", "… a 5 ďalších" (položka). */
export const more = (n: number) =>
  `${n} ${form(n, { one: 'ďalšia', few: 'ďalšie', other: 'ďalších' })}`;
