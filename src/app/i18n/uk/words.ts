import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('uk');

/**
 * Number and word, e.g. „5 файлів“; whole numbers are `one`, `few` or `many` in Ukrainian.
 * `shown` is the number as the text shows it (grouped digits).
 */
export const counted =
  (one: string, few: string, many: string) =>
  (n: number, shown = `${n}`): string =>
    `${shown} ${form(n, { one, few, many, other: few })}`;

/** Words that many texts count (nominative; for masculine and neuter also accusative). */
export const files = counted('файл', 'файли', 'файлів');
export const folders = counted('папка', 'папки', 'папок');
export const foldersAcc = counted('папку', 'папки', 'папок');
export const entries = counted('елемент', 'елементи', 'елементів');
export const errors = counted('помилка', 'помилки', 'помилок');
export const problems = counted('проблема', 'проблеми', 'проблем');
export const hits = counted('результат', 'результати', 'результатів');
export const templates = counted('шаблон', 'шаблони', 'шаблонів');
export const urls = counted('URL-адреса', 'URL-адреси', 'URL-адрес');
export const urlsAcc = counted('URL-адресу', 'URL-адреси', 'URL-адрес');

/** Genitive: „з 5 елементів“, „не більше ніж 21 елемента“. */
export const entriesGen = counted('елемента', 'елементів', 'елементів');
export const filesGen = counted('файлу', 'файлів', 'файлів');
export const foldersGen = counted('папки', 'папок', 'папок');

/** Locative: „у 5 папках“. */
export const foldersLoc = counted('папці', 'папках', 'папках');
export const filesLoc = counted('файлі', 'файлах', 'файлах');
export const urlsGen = counted('URL-адреси', 'URL-адрес', 'URL-адрес');
