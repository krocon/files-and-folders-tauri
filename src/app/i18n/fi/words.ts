import { formatCount } from '../../shared/format';

/** After a number: nominative for 1, else the partitive singular ("1 tiedosto", "5 tiedostoa"). */
export const word = (n: number, one: string, other: string) => (n === 1 ? one : other);
/** The number and its word. */
export const count = (n: number, one: string, other: string) => `${n} ${word(n, one, other)}`;
/** The same with digit grouping ("12 345 tiedostoa"). */
export const grouped = (n: number, one: string, other: string) =>
  `${formatCount(n)} ${word(n, one, other)}`;

export const entries = (n: number) => count(n, 'kohde', 'kohdetta');
export const files = (n: number) => count(n, 'tiedosto', 'tiedostoa');
export const folders = (n: number) => count(n, 'kansio', 'kansiota');
export const errors = (n: number) => count(n, 'virhe', 'virhettä');
