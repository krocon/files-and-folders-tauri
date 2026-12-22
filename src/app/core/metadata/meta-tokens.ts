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

// = Rust `BARRED_GROUPS`
const BARRED: ReadonlySet<string> = new Set(['system', 'exiftool']);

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
