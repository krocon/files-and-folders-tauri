import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('sr');

/** A word that is counted; `shown` is the number as it is written (default: plain). */
const counted =
  (one: string, few: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, few, other })}`;

/** Words that many texts count; `…Acc` is the accusative ("copy 1 entry"). */
export const files = counted('датотека', 'датотеке', 'датотека');
export const filesAcc = counted('датотеку', 'датотеке', 'датотека');
export const dirs = counted('фасцикла', 'фасцикле', 'фасцикли');
export const dirsAcc = counted('фасциклу', 'фасцикле', 'фасцикли');
export const entries = counted('ставка', 'ставке', 'ставки');
export const entriesAcc = counted('ставку', 'ставке', 'ставки');
export const errors = counted('грешка', 'грешке', 'грешака');
export const hits = counted('погодак', 'поготка', 'погодака');
export const groups = counted('група', 'групе', 'група');
