import { pickedColor, Rgba, toHex } from '../../../core/theme/color';
import {
  checkContrast,
  ContrastResult,
  resolveColor,
  uniqueName,
} from '../../../core/theme/theme-logic';
import { GROUP_LABELS, TOKENS, TokenDef, TokenGroup } from '../../../core/theme/tokens';
import { Scheme, Tokens } from '../../../core/themestudio/theme-studio.models';

/** Pure logic of the live colour editor (design 084): draft, history, list, links, contrast. */

export interface StudioDraft {
  readonly name: string;
  readonly dark: boolean;
  readonly tokens: Tokens;
}

type Change<T> = readonly [before: T, after: T];

/** One undoable change; links (`var(…)`) are values like any other. */
export interface Step {
  readonly tokens: Readonly<Record<string, Change<string | undefined>>>;
  readonly dark?: Change<boolean>;
}

export interface History {
  readonly past: readonly Step[];
  readonly future: readonly Step[];
}

export const HISTORY_LIMIT = 200;
export const EMPTY_HISTORY: History = { past: [], future: [] };

/** A built-in scheme is never changed: its draft is a copy under another name. */
export function draftOf(scheme: Scheme, takenNames: readonly string[]): StudioDraft {
  return {
    name: scheme.builtIn ? uniqueName(scheme.name, takenNames) : scheme.name,
    dark: scheme.dark,
    tokens: scheme.tokens,
  };
}

export function changedTokens(draft: StudioDraft, base: Scheme): readonly string[] {
  return Object.keys({ ...base.tokens, ...draft.tokens }).filter(
    (k) => draft.tokens[k] !== base.tokens[k],
  );
}

/** Something would be lost. The suggested name of a copy is no change, a renamed own scheme is. */
export function isDirty(draft: StudioDraft, base: Scheme): boolean {
  return (
    draft.dark !== base.dark ||
    (!base.builtIn && draft.name !== base.name) ||
    changedTokens(draft, base).length > 0
  );
}

/** What changed from `before` to `after` (names are not part of the history). */
export function stepBetween(before: StudioDraft, after: StudioDraft): Step | null {
  const tokens: Record<string, Change<string | undefined>> = {};
  for (const k of Object.keys({ ...before.tokens, ...after.tokens })) {
    if (before.tokens[k] !== after.tokens[k]) {
      tokens[k] = [before.tokens[k], after.tokens[k]];
    }
  }
  const dark = before.dark !== after.dark;
  if (!dark && Object.keys(tokens).length === 0) {
    return null;
  }
  return dark ? { tokens, dark: [before.dark, after.dark] } : { tokens };
}

export function pushStep(h: History, step: Step): History {
  return { past: [...h.past, step].slice(-HISTORY_LIMIT), future: [] };
}

export function applyStep(draft: StudioDraft, step: Step, dir: 'undo' | 'redo'): StudioDraft {
  const side = dir === 'undo' ? 0 : 1;
  const tokens: Record<string, string> = { ...draft.tokens };
  for (const [k, change] of Object.entries(step.tokens)) {
    const value = change[side];
    if (value === undefined) {
      delete tokens[k];
    } else {
      tokens[k] = value;
    }
  }
  return { ...draft, tokens, dark: step.dark ? step.dark[side] : draft.dark };
}

// ---- colour list ----

const COLOURS: readonly TokenDef[] = TOKENS.filter((d) => d.kind === 'color');
const GROUPS = Object.keys(GROUP_LABELS) as TokenGroup[];

/** The colours of the catalog (fonts, sizes and shadows stay in the other dialog, E19). */
export function colourTokens(): readonly TokenDef[] {
  return COLOURS;
}

export type ListFilter = 'all' | 'changed' | 'contrast';

export interface TokenRow {
  readonly def: TokenDef;
  readonly value: string;
  /** Resolved colour without its alpha; `null` = not resolvable. */
  readonly hex: string | null;
  readonly alpha: number;
  readonly changed: boolean;
  readonly warn: boolean;
}

export interface TokenRows {
  readonly group: TokenGroup;
  readonly label: string;
  readonly rows: readonly TokenRow[];
}

/** The list in groups; every word of `query` must match label, token, value or group. */
export function tokenRows(
  draft: StudioDraft,
  base: Scheme,
  query: string,
  filter: ListFilter,
): readonly TokenRows[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const warn = problemTokens(draft.tokens);
  return GROUPS.map((group) => {
    const label = GROUP_LABELS[group];
    const rows = COLOURS.filter((d) => d.group === group)
      .map((def): TokenRow => {
        const c = resolveColor(def.name, draft.tokens);
        return {
          def,
          value: draft.tokens[def.name] ?? '',
          hex: c && toHex(c),
          alpha: c?.a ?? 0,
          changed: draft.tokens[def.name] !== base.tokens[def.name],
          warn: warn.has(def.name),
        };
      })
      .filter((r) => filter === 'all' || (filter === 'changed' ? r.changed : r.warn))
      .filter((r) => {
        const text = [r.def.label, r.def.en, r.def.name, r.value, r.hex, label, group]
          .join(' ')
          .toLowerCase();
        return words.every((w) => text.includes(w));
      });
    return { group, label, rows };
  }).filter((g) => g.rows.length > 0);
}

// ---- used colours, links ----

export interface UsedColour {
  readonly value: string;
  readonly hex: string;
  readonly alpha: number;
  readonly tokens: readonly string[];
}

/** The different colours of the scheme, the most used first; invisible ones are left out. */
export function usedColours(tokens: Tokens): readonly UsedColour[] {
  const found = new Map<string, { c: Rgba; tokens: string[] }>();
  for (const { name } of COLOURS) {
    const c = resolveColor(name, tokens);
    if (!c || c.a === 0) {
      continue;
    }
    const key = lookOf(c)!;
    const entry = found.get(key) ?? { c, tokens: [] };
    entry.tokens.push(name);
    found.set(key, entry);
  }
  return [...found.values()]
    .sort((a, b) => b.tokens.length - a.tokens.length)
    .map(({ c, tokens: names }) => ({
      value: pickedColor(toHex(c), c),
      hex: toHex(c),
      alpha: c.a,
      tokens: names,
    }));
}

const LINK = /^var\(\s*(--[a-z0-9-]+)\s*(?:,.*)?\)$/;

/** The token this one follows (`var(--color-…)`), `null` = a colour of its own. */
export function linkOf(token: string, tokens: Tokens): string | null {
  return LINK.exec((tokens[token] ?? '').trim())?.[1] ?? null;
}

/** What a colour follows, the next one first; ends at an own value or in a cycle. */
function sourcesOf(token: string, tokens: Tokens): readonly string[] {
  const chain: string[] = [];
  for (let n = linkOf(token, tokens); n && !chain.includes(n); n = linkOf(n, tokens)) {
    chain.push(n);
  }
  return chain;
}

/** All colours that follow this one, also through others. */
export function followers(token: string, tokens: Tokens): readonly string[] {
  return COLOURS.map((d) => d.name).filter(
    (name) => name !== token && sourcesOf(name, tokens).includes(token),
  );
}

/** All colours that look the same now – an own value, another notation or a link. */
export function sameColour(token: string, tokens: Tokens): readonly string[] {
  const wanted = lookOf(resolveColor(token, tokens));
  return wanted === null
    ? []
    : COLOURS.map((d) => d.name).filter(
        (name) => name !== token && lookOf(resolveColor(name, tokens)) === wanted,
      );
}

function lookOf(c: Rgba | null): string | null {
  return c && `${toHex(c)}/${c.a.toFixed(3)}`;
}

/** Changes along with one of the group, because it follows it (also through others). */
export function follows(token: string, group: ReadonlySet<string>, tokens: Tokens): boolean {
  return sourcesOf(token, tokens).some((n) => n !== token && group.has(n));
}

// ---- contrast ----

/** The contrast pairs a colour is part of. */
export function pairsOf(token: string, tokens: Tokens): readonly ContrastResult[] {
  return checkContrast(tokens).filter((r) => r.pair.fg === token || r.pair.bg === token);
}

/** The colours of all pairs below their minimum. */
export function problemTokens(tokens: Tokens): ReadonlySet<string> {
  return new Set(
    checkContrast(tokens)
      .filter((r) => !r.ok)
      .flatMap((r) => [r.pair.fg, r.pair.bg]),
  );
}
