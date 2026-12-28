import { forms } from '../../core/i18n/forms';

/** Picks the word for a number (1, 21, 31 … but not 11: `one`). */
export const form = forms('is');

/** "skrá" / "skrár" (nominative and accusative). */
export const fileWord = (n: number) => form(n, { one: 'skrá', other: 'skrár' });
/** "skrá" / "skrám" (dative). */
export const fileWordDat = (n: number) => form(n, { one: 'skrá', other: 'skrám' });
/** "mappa" / "möppur" (nominative). */
export const folderWord = (n: number) => form(n, { one: 'mappa', other: 'möppur' });
/** "möppu" / "möppur" (accusative). */
export const folderWordAcc = (n: number) => form(n, { one: 'möppu', other: 'möppur' });
/** "möppu" / "möppum" (dative). */
export const folderWordDat = (n: number) => form(n, { one: 'möppu', other: 'möppum' });
/** "atriði" / "atriðum" (dative); the nominative and accusative "atriði" never change. */
export const entryWordDat = (n: number) => form(n, { one: 'atriði', other: 'atriðum' });
/** "villa" / "villur" (nominative). */
export const errorWord = (n: number) => form(n, { one: 'villa', other: 'villur' });
/** "hópur" / "hópar" (nominative). */
export const groupWord = (n: number) => form(n, { one: 'hópur', other: 'hópar' });
