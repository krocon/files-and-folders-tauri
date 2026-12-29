import { forms } from '../../core/i18n/forms';

type Shown = number | string;

/** Picks the word for a number: 1 failas, 2 failai, 10 failų. */
export const form = forms('lt');

/** Words that many texts count: nominative, `…Acc` accusative, `…Gen` genitive. */
export const files = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'failas', few: 'failai', other: 'failų' })}`;
export const filesAcc = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'failą', few: 'failus', other: 'failų' })}`;
export const filesGen = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'failo', other: 'failų' })}`;

export const folders = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'aplankas', few: 'aplankai', other: 'aplankų' })}`;
export const foldersAcc = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'aplanką', few: 'aplankus', other: 'aplankų' })}`;
export const foldersGen = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'aplanko', other: 'aplankų' })}`;

export const entries = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'elementas', few: 'elementai', other: 'elementų' })}`;
export const entriesAcc = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'elementą', few: 'elementus', other: 'elementų' })}`;
export const entriesGen = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'elemento', other: 'elementų' })}`;

export const errors = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'klaida', few: 'klaidos', other: 'klaidų' })}`;
export const groups = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'grupė', few: 'grupės', other: 'grupių' })}`;
export const hits = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'rezultatas', few: 'rezultatai', other: 'rezultatų' })}`;
