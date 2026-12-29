export interface FuzzyMatch {
  readonly score: number;
  /** Indices of the matched characters in the text (for highlighting). */
  readonly positions: readonly number[];
}

/**
 * Lower case (the Turkish `İ` and `ı` are `i`), without the accents if `bare`. Every
 * character stays on its place: the positions are marked in the text.
 */
function lower(text: string, bare: boolean): string {
  let out = '';
  for (const ch of text) {
    const small = ch === 'İ' || ch === 'ı' ? 'i' : ch.toLowerCase();
    // most characters are plain (file paths): only the others are taken apart
    const c = bare && ch >= '\u0080' ? small.normalize('NFD').replace(/\p{M}/gu, '') : small;
    out += c.length === ch.length ? c : ch;
  }
  return out;
}

/**
 * Subsequence match, case-insensitive: every character of the query must appear in
 * order. `s` finds `š`, too; `š` finds only itself. Higher score for consecutive
 * characters, word starts and an early first match. `null` = no match; empty query
 * matches everything with 0.
 */
export function fuzzyMatch(query: string, text: string): FuzzyMatch | null {
  const q = lower(query.trim(), false);
  if (!q) {
    return { score: 0, positions: [] };
  }
  const t = lower(text, false);
  const bare = lower(text, true);
  const positions: number[] = [];
  let score = 0;
  let from = 0;
  for (const ch of q) {
    if (ch === ' ') {
      continue;
    }
    const i = (lower(ch, true) === ch ? bare : t).indexOf(ch, from);
    if (i < 0) {
      return null;
    }
    const prev = positions.at(-1);
    if (prev !== undefined && i === prev + 1) {
      score += 5;
    }
    if (i === 0 || /[\s\-_/(]/.test(t[i - 1])) {
      score += 3;
    }
    score += 1;
    positions.push(i);
    from = i + 1;
  }
  score -= positions[0] * 0.1;
  return { score, positions };
}
