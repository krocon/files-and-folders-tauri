import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('mk');
/** Words that many texts count. */
export const files = (n: number) => `${n} ${form(n, { one: 'датотека', other: 'датотеки' })}`;
export const dirs = (n: number) => `${n} ${form(n, { one: 'папка', other: 'папки' })}`;
export const entries = (n: number) => `${n} ${form(n, { one: 'ставка', other: 'ставки' })}`;
export const links = (n: number) => `${n} ${form(n, { one: 'врска', other: 'врски' })}`;
export const groups = (n: number) => `${n} ${form(n, { one: 'група', other: 'групи' })}`;
export const errors = (n: number) => `${n} ${form(n, { one: 'грешка', other: 'грешки' })}`;
