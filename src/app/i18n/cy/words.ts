import { forms } from '../../core/i18n/forms';

/** Picks the word for a number: the noun stays singular, the number asks for the mutation. */
export const form = forms('cy');

/** `ffeil` and `ffolder` never mutate. */
export const files = (n: number | string) => `${n} ffeil`;
export const folders = (n: number | string) => `${n} ffolder`;

export const entryWord = (n: number) =>
  form(n, { two: 'gofnod', few: 'chofnod', many: 'chofnod', other: 'cofnod' });
export const entries = (n: number) => `${n} ${entryWord(n)}`;

export const errorWord = (n: number) => form(n, { two: 'wall', other: 'gwall' });
export const errors = (n: number) => `${n} ${errorWord(n)}`;

export const taskWord = (n: number) =>
  form(n, { one: 'dasg', two: 'dasg', many: 'thasg', other: 'tasg' });

export const hitWord = (n: number) =>
  form(n, { two: 'ganlyniad', few: 'chanlyniad', many: 'chanlyniad', other: 'canlyniad' });

export const copyWord = (n: number) =>
  form(n, { two: 'gopi', few: 'chopi', many: 'chopi', other: 'copi' });

export const templateWord = (n: number) =>
  form(n, { two: 'dempled', few: 'thempled', many: 'thempled', other: 'templed' });

export const linkWord = (n: number) => form(n, { one: 'ddolen', two: 'ddolen', other: 'dolen' });

export const problemWord = (n: number) =>
  form(n, { one: 'broblem', two: 'broblem', many: 'phroblem', other: 'problem' });

/** "marked" after a masculine noun (entry) and a feminine one (file, folder). */
export const markedM = (n: number) => form(n, { one: 'wedi’i farcio', other: 'wedi’u marcio' });
export const markedF = (n: number) => form(n, { one: 'wedi’i marcio', other: 'wedi’u marcio' });
