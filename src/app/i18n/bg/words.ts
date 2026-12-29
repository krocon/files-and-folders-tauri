import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('bg');

/** A counted word (бройна форма after numbers); `shown` is the number as it is written. */
const counted =
  (one: string, other: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown} ${form(n, { one, other })}`;

/** Words that many texts count. */
export const files = counted('файл', 'файла');
export const dirs = counted('папка', 'папки');
export const entries = counted('елемент', 'елемента');
export const groups = counted('група', 'групи');
export const errors = counted('грешка', 'грешки');
export const links = counted('връзка', 'връзки');
export const hits = counted('резултат', 'резултата');
