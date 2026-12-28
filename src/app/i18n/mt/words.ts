import { forms } from '../../core/i18n/forms';

/** Picks the word for a number: one (1), two (2), few (0, 3–10), many (11–19), other (20 …). */
export const form = forms('mt');

/**
 * "5 fajls", "11-il fajl", "20 fajl": the plural after 0 and 2–10, else the singular.
 * `shown` is the number as it is written, if not simply `n`.
 */
export const counted =
  (singular: string, plural: string) =>
  (n: number, shown: string | number = n): string =>
    `${shown}${form(n, {
      one: ` ${singular}`,
      two: ` ${plural}`,
      few: ` ${plural}`,
      many: `-il ${singular}`,
      other: ` ${singular}`,
    })}`;

export const files = counted('fajl', 'fajls');
export const folders = counted('folder', 'folders');
export const entries = counted('element', 'elementi');
export const markedFolders = counted('folder immarkat', 'folders immarkati');
export const errors = counted('żball', 'żbalji');
export const hits = counted('riżultat', 'riżultati');
export const groups = counted('grupp', 'gruppi');
export const conflicts = counted('kunflitt', 'kunflitti');
export const changes = counted('bidla', 'bidliet');
export const copies = counted('kopja', 'kopji');
export const links = counted('link', 'links');
export const archives = counted('arkivju', 'arkivji');
export const urls = counted('URL', 'URLs');
export const servers = counted('server', 'servers');
export const tools = counted('għodda', 'għodod');
export const contrastProblems = counted('problema ta’ kuntrast', 'problemi ta’ kuntrast');
