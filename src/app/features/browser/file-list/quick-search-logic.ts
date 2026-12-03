import { DirEntry, isArrivingRow, isParentRow } from '../../../core/fs/fs.models';

/** Case- and accent-insensitive form for quick search (`Ä` → `a`). */
export function foldQuickSearch(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase();
}

/**
 * Compiles a quick-search query into a matcher.
 * - With `*` or `?` wildcards (Total Commander style): glob match anchored at the start
 *   (use `*foo` to match anywhere, `*.mkv` to match an extension, `mein*.jpg` for prefix+ext).
 * - Without wildcards: folded substring check; prefix priority is handled by
 *   {@link quickSearchMatches}.
 */
function compileWildcard(foldedQuery: string): RegExp {
  const escaped = foldedQuery.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  const body = escaped.replace(/\*/g, '.*').replace(/\?/g, '.');
  return new RegExp(`^${body}`);
}

function isSearchable(row: DirEntry): boolean {
  return !isParentRow(row) && !isArrivingRow(row);
}

/**
 * Displayed row indices matching `query`, ordered with prefix matches first and
 * substring-only matches second (each group in display order).
 *
 * Skips the `".."` parent row and arriving download rows.
 */
export function quickSearchMatches(rows: readonly DirEntry[], query: string): number[] {
  const needle = foldQuickSearch(query);
  if (!needle) {
    return [];
  }
  if (/[*?]/.test(needle)) {
    const re = compileWildcard(needle);
    const hits: number[] = [];
    for (let i = 0; i < rows.length; i++) {
      if (isSearchable(rows[i]) && re.test(foldQuickSearch(rows[i].name))) {
        hits.push(i);
      }
    }
    return hits;
  }
  const prefix: number[] = [];
  const contains: number[] = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!isSearchable(row)) {
      continue;
    }
    const name = foldQuickSearch(row.name);
    if (name.startsWith(needle)) {
      prefix.push(i);
    } else if (name.includes(needle)) {
      contains.push(i);
    }
  }
  return prefix.length > 0 && contains.length > 0
    ? [...prefix, ...contains]
    : prefix.length > 0
      ? prefix
      : contains;
}

/**
 * Row filter predicate for Quick Search filter mode (`Ctrl+S`), or `null` when `query` is empty.
 * Always keeps `".."` (handled by `FileBrowserStore.rowFilter` as well).
 */
export function quickSearchFilterPredicate(query: string): ((row: DirEntry) => boolean) | null {
  const needle = foldQuickSearch(query);
  if (!needle) {
    return null;
  }
  if (/[*?]/.test(needle)) {
    const re = compileWildcard(needle);
    return (row) => isParentRow(row) || re.test(foldQuickSearch(row.name));
  }
  return (row) => isParentRow(row) || foldQuickSearch(row.name).includes(needle);
}

/**
 * Next (`+1`) or previous (`-1`) match relative to `currentRow`, wrapping around.
 * Returns `-1` when there are no matches.
 */
export function stepQuickSearchMatch(
  matches: readonly number[],
  currentRow: number,
  delta: -1 | 1,
): number {
  if (matches.length === 0) {
    return -1;
  }
  const pos = matches.indexOf(currentRow);
  if (pos < 0) {
    return delta > 0 ? matches[0] : matches[matches.length - 1];
  }
  return matches[(pos + delta + matches.length) % matches.length];
}

/**
 * Whether a keydown event starts Quick Search from outside a text input:
 * a single printable character other than Space, without Ctrl/Meta/Alt.
 */
export function isQuickSearchStartKey(evt: {
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly altKey: boolean;
}): boolean {
  return !evt.ctrlKey && !evt.metaKey && !evt.altKey && evt.key.length === 1 && evt.key !== ' ';
}
