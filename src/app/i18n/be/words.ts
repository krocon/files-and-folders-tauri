import { forms } from '../../core/i18n/forms';

/** Picks the word for a number. */
export const form = forms('be');

/**
 * Number and word, e.g. „5 файлаў“; whole numbers are `one`, `few` or `many` in Belarusian.
 * `shown` is the number as the text shows it (grouped digits).
 */
export const counted =
  (one: string, few: string, many: string) =>
  (n: number, shown = `${n}`): string =>
    `${shown} ${form(n, { one, few, many, other: few })}`;

/** Words that many texts count (nominative; for masculine also accusative). */
export const files = counted('файл', 'файлы', 'файлаў');
export const folders = counted('папка', 'папкі', 'папак');
export const foldersAcc = counted('папку', 'папкі', 'папак');
export const entries = counted('элемент', 'элементы', 'элементаў');
export const errors = counted('памылка', 'памылкі', 'памылак');
export const problems = counted('праблема', 'праблемы', 'праблем');
export const hits = counted('вынік', 'вынікі', 'вынікаў');
export const templates = counted('шаблон', 'шаблоны', 'шаблонаў');
export const groups = counted('група', 'групы', 'груп');
export const urls = counted('URL-адрас', 'URL-адрасы', 'URL-адрасоў');

/** „у“ after a number and its word: „ў“ after a vowel („2 элементы ў сметніцу“). */
export const inAfter = (n: number) => form(n, { one: 'у', few: 'ў', other: 'у' });

/** Genitive: „з 5 элементаў“, „з 21 элемента“. */
export const entriesGen = counted('элемента', 'элементаў', 'элементаў');
export const filesGen = counted('файла', 'файлаў', 'файлаў');
export const foldersGen = counted('папкі', 'папак', 'папак');
export const urlsGen = counted('URL-адраса', 'URL-адрасоў', 'URL-адрасоў');

/** Locative: „у 5 папках“. */
export const foldersLoc = counted('папцы', 'папках', 'папках');
export const filesLoc = counted('файле', 'файлах', 'файлах');
