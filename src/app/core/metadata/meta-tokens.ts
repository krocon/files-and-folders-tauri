/**
 * The placeholder `[=Tag]` (design 083 E-b), pure:
 * `=` + (`Group:`)`Name` | `@taken` | `@track`, then `;from-to` and/or `;D|T|Y|YM|compact`.
 */
import { MetaDate, MetaTag, MetaValue } from './metadata.models';

export type MetaDatePart = 'D' | 'T' | 'Y' | 'YM' | 'compact';

export interface MetaToken {
  /** What goes to Rust: `Artist`, `EXIF:Model` as the user wrote it; `@taken` in lower case. */
  readonly key: string;
  /** Code points, end exclusive (like `[N2-5]`). */
  readonly range: { readonly from: number; readonly to: number | null } | null;
  readonly part: MetaDatePart | null;
}

// = Rust `MetaKey::parse` (at most 64 characters each, any case; `keys.cases.json`)
const NAME = '[A-Za-z][A-Za-z0-9_-]{0,63}';
const KEY = new RegExp(`^=(@taken|@track|(?:${NAME}:)?${NAME})$`, 'i');
const RANGE = /^(\d*)-(\d*)$/;
const PARTS: ReadonlySet<string> = new Set<MetaDatePart>(['D', 'T', 'Y', 'YM', 'compact']);

/** `body` is the text between the brackets; `null`: no metadata placeholder. */
export function parseMetaToken(body: string): MetaToken | null {
  const [head, ...modifiers] = body.split(';');
  const key = KEY.exec(head)?.[1];
  if (key === undefined) {
    return null;
  }
  let range: MetaToken['range'] = null;
  let part: MetaDatePart | null = null;
  for (const modifier of modifiers) {
    const m = RANGE.exec(modifier);
    if (m && range === null && (m[1] !== '' || m[2] !== '')) {
      const from = Number(m[1]);
      const to = m[2] === '' ? null : Number(m[2]);
      if (to !== null && to < from) {
        return null;
      }
      range = { from, to };
    } else if (part === null && PARTS.has(modifier)) {
      part = modifier as MetaDatePart;
    } else {
      return null;
    }
  }
  return { key: key.startsWith('@') ? key.toLowerCase() : key, range, part };
}

export function metaKey(t: MetaToken): string {
  return t.key;
}

const pad = (n: number, width = 2) => String(n).padStart(width, '0');

function datePart(date: MetaDate, part: MetaDatePart): string | null {
  const year = pad(date.y, 4);
  const day = `${year}-${pad(date.mo)}-${pad(date.d)}`;
  switch (part) {
    case 'D':
      return day;
    case 'T':
      return date.hasTime ? `${pad(date.h)}-${pad(date.mi)}-${pad(date.s)}` : null;
    case 'Y':
      return year;
    case 'YM':
      return `${year}-${pad(date.mo)}`;
    case 'compact': {
      const compact = `${year}${pad(date.mo)}${pad(date.d)}`;
      return date.hasTime ? `${compact}_${pad(date.h)}${pad(date.mi)}${pad(date.s)}` : compact;
    }
  }
}

/** The piece of a file name for `value`; `null`: the file has no value for this token. */
export function resolveMeta(t: MetaToken, value: MetaValue | null): string | null {
  if (value === null) {
    return null;
  }
  const { date } = value;
  let text: string | null;
  if (t.part !== null) {
    text = date && datePart(date, t.part);
  } else if (date) {
    const time = datePart(date, 'T');
    text = time === null ? datePart(date, 'D') : `${datePart(date, 'D')}_${time}`;
  } else {
    text = value.safe;
  }
  if (text !== null && t.range) {
    // code points, not UTF-16 units: an emoji stays whole
    text = Array.from(text)
      .slice(t.range.from, t.range.to ?? undefined)
      .join('');
  }
  return text || null;
}

export type MetaPatternPart = string | MetaToken;

export interface MetaPatternError {
  readonly error: 'empty' | 'noPlaceholder' | 'unknownToken';
  /** The token that is not understood. */
  readonly detail?: string;
}

export interface MetaPattern {
  readonly parts: readonly MetaPatternPart[];
  /** The distinct keys in order of first appearance. */
  readonly keys: readonly string[];
}

// an escaped bracket, a bracket token (closed or not), or one literal character
const PATTERN_PIECE = /\[\[|\]\]|\[[^\]]*\]?|[^]/g;

/** A folder name pattern: literal text and `[=…]`; `[[` and `]]` are brackets. */
export function parseMetaPattern(pattern: string): MetaPattern | MetaPatternError {
  if (pattern.trim() === '') {
    return { error: 'empty' };
  }
  const parts: MetaPatternPart[] = [];
  const keys = new Set<string>();
  let text = '';
  for (const [piece] of pattern.matchAll(PATTERN_PIECE)) {
    if (piece === '[[' || piece === ']]') {
      text += piece[0];
    } else if (piece.startsWith('[')) {
      const token = piece.endsWith(']') ? parseMetaToken(piece.slice(1, -1)) : null;
      if (!token) {
        return { error: 'unknownToken', detail: piece };
      }
      if (text) {
        parts.push(text);
        text = '';
      }
      parts.push(token);
      keys.add(metaKey(token));
    } else {
      text += piece;
    }
  }
  if (text) {
    parts.push(text);
  }
  return keys.size === 0 ? { error: 'noPlaceholder' } : { parts, keys: [...keys] };
}

/** `null`: at least one placeholder has no value (`values` is keyed by `metaKey`). */
export function resolveMetaPattern(
  parts: readonly MetaPatternPart[],
  values: ReadonlyMap<string, MetaValue | null>,
): string | null {
  let name = '';
  for (const part of parts) {
    const piece =
      typeof part === 'string' ? part : resolveMeta(part, values.get(metaKey(part)) ?? null);
    if (piece === null) {
      return null;
    }
    name += piece;
  }
  return name.trim();
}

// = Rust `BARRED_GROUPS`
const BARRED: ReadonlySet<string> = new Set(['system', 'exiftool']);

/** The key names a barred group (`System:FileName`): no file has a value for it. */
export function namesBarredGroup(t: MetaToken): boolean {
  const [group, name] = t.key.split(':');
  return name !== undefined && BARRED.has(group.toLowerCase());
}

const barred = (t: MetaTag) =>
  BARRED.has(t.group0.toLowerCase()) || BARRED.has(t.group1.toLowerCase());

/**
 * The placeholder that addresses `tags[index]`: `[=Name]` if it is the first tag of
 * that name, else `[=Group:Name]`; `null`: no placeholder can stand for it.
 */
export function placeholderFor(tags: readonly MetaTag[], index: number): string | null {
  const tag = tags[index];
  if (!tag || tag.binary || barred(tag)) {
    return null;
  }
  const name = tag.name.toLowerCase();
  const first = tags.findIndex((t) => !barred(t) && t.name.toLowerCase() === name);
  const body = first === index ? `=${tag.name}` : `=${tag.group1 || tag.group0}:${tag.name}`;
  return parseMetaToken(body) ? `[${body}]` : null;
}
