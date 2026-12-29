import { forms } from '../../core/i18n/forms';

type Shown = number | string;

/** Picks the word for a number: 1 fails, 2 faili, 10 failu. */
export const form = forms('lv');

/**
 * Words that many texts count: nominative, `…Acc` accusative, `…Gen` genitive,
 * `…From` after “no” and “pie”, `…With` after “ar” and “par”.
 */
export const files = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'failu', one: 'fails', other: 'faili' })}`;
export const filesAcc = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'failu', one: 'failu', other: 'failus' })}`;
export const filesGen = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'faila', other: 'failu' })}`;

export const folders = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'mapju', one: 'mape', other: 'mapes' })}`;
export const foldersFrom = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'mapes', other: 'mapēm' })}`;

export const entries = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'vienumu', one: 'vienums', other: 'vienumi' })}`;
export const entriesAcc = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'vienumu', one: 'vienumu', other: 'vienumus' })}`;
export const entriesGen = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { one: 'vienuma', other: 'vienumu' })}`;

export const errors = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'kļūdu', one: 'kļūda', other: 'kļūdas' })}`;
export const groups = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'grupu', one: 'grupa', other: 'grupas' })}`;
export const hits = (n: number, shown: Shown = n) =>
  `${shown} ${form(n, { zero: 'rezultātu', one: 'rezultāts', other: 'rezultāti' })}`;
