import { FsError } from '../../core/fs/fs.models';
import { checkMetaTest, META_OPERATORS } from '../../core/metadata/meta-test';
import { MetaOp, MetaTest } from '../../core/metadata/metadata.models';
import {
  DEFAULT_MAX_HITS,
  MAX_HITS,
  NameMode,
  SearchCriteria,
} from '../../core/search/search.models';
import PRESETS from './search-presets.json';
import { SEARCH_TEXTS } from './search-texts';

export type SizeUnit = 'B' | 'KB' | 'MB' | 'GB';
export type DateMode = 'any' | 'days' | 'range';

/** The find dialog's fields as typed (design 009 E5); templates and recent searches keep this form. */
export interface FindForm {
  readonly name: string;
  readonly nameMode: NameMode;
  readonly caseSensitive: boolean;
  readonly wholeName: boolean;
  readonly files: boolean;
  readonly dirs: boolean;
  readonly links: boolean;
  readonly minSize: string;
  readonly minUnit: SizeUnit;
  readonly maxSize: string;
  readonly maxUnit: SizeUnit;
  readonly dateMode: DateMode;
  readonly days: string;
  /** `yyyy-mm-dd` (input type="date"), local time. */
  readonly from: string;
  readonly to: string;
  readonly content: string;
  readonly contentCase: boolean;
  readonly maxFileSizeMb: string;
  readonly includeHidden: boolean;
  readonly followLinks: boolean;
  readonly maxDepth: string;
  readonly excludes: string;
  readonly maxHits: string;
  /** Conditions on metadata values (design 083): a row without a tag is not used. */
  readonly meta1Key: string;
  readonly meta1Op: string;
  readonly meta1Value: string;
  readonly meta2Key: string;
  readonly meta2Op: string;
  readonly meta2Value: string;
  readonly meta3Key: string;
  readonly meta3Op: string;
  readonly meta3Value: string;
}

export const DEFAULT_FORM: FindForm = {
  name: '',
  nameMode: 'glob',
  caseSensitive: false,
  wholeName: true,
  files: true,
  dirs: true,
  links: true,
  minSize: '',
  minUnit: 'KB',
  maxSize: '',
  maxUnit: 'MB',
  dateMode: 'any',
  days: '7',
  from: '',
  to: '',
  content: '',
  contentCase: false,
  maxFileSizeMb: '10',
  includeHidden: false,
  followLinks: false,
  maxDepth: '',
  excludes: '.git; node_modules',
  maxHits: String(DEFAULT_MAX_HITS),
  meta1Key: '',
  meta1Op: 'exists',
  meta1Value: '',
  meta2Key: '',
  meta2Op: 'exists',
  meta2Value: '',
  meta3Key: '',
  meta3Op: 'exists',
  meta3Value: '',
};

/** The fields of the three metadata rows. */
export const META_ROWS = [
  { nr: 1, key: 'meta1Key', op: 'meta1Op', value: 'meta1Value' },
  { nr: 2, key: 'meta2Key', op: 'meta2Op', value: 'meta2Value' },
  { nr: 3, key: 'meta3Key', op: 'meta3Op', value: 'meta3Value' },
] as const;

export function hasMetaRows(f: FindForm): boolean {
  return META_ROWS.some((r) => f[r.key].trim() !== '');
}

export function metaOpOf(raw: string): MetaOp {
  return META_OPERATORS.includes(raw as MetaOp) ? (raw as MetaOp) : 'exists';
}

export interface Preset {
  readonly label: string;
  readonly extensions: readonly string[];
}

/** Built-in templates (mr `search/defaults/data.json` format). */
export const PRESETS_BUILT_IN: readonly Preset[] = PRESETS;

/** `[".mp3", "flac"]` → `*.mp3;*.flac`. */
export function presetGlob(p: Preset): string {
  return p.extensions
    .map((e) => e.trim().replace(/^\*?\.?/, ''))
    .filter((e) => e !== '')
    .map((e) => `*.${e}`)
    .join(';');
}

const UNIT: Record<SizeUnit, number> = { B: 1, KB: 1024, MB: 1024 ** 2, GB: 1024 ** 3 };
const DAY_MS = 86_400_000;

export type FormField =
  | 'name'
  | 'minSize'
  | 'maxSize'
  | 'days'
  | 'from'
  | 'to'
  | 'maxFileSizeMb'
  | 'maxDepth'
  | 'maxHits'
  | 'kinds'
  | 'content'
  | (typeof META_ROWS)[number]['key' | 'value']
  /** The metadata section as a whole. */
  | 'metadata'
  /** No field: what is wrong cannot be told. */
  | 'form';

export interface FormError {
  readonly field: FormField;
  readonly message: string;
}

/**
 * A remembered form read back from the settings (design 015): known fields of the
 * right type, the rest from the defaults; `null` if it is no object.
 */
export function restoreForm(raw: unknown): FindForm | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const rec = raw as Record<string, unknown>;
  const out: Record<string, unknown> = { ...DEFAULT_FORM };
  for (const [k, def] of Object.entries(DEFAULT_FORM)) {
    if (typeof rec[k] === typeof def) {
      out[k] = rec[k];
    }
  }
  for (const row of META_ROWS) {
    out[row.op] = metaOpOf(out[row.op] as string);
  }
  return out as unknown as FindForm;
}

/** Rust limits (search.rs): depth, content file size; days and bytes stay exact integers. */
export const MAX_FORM_DEPTH = 256;
export const MAX_FORM_FILE_MB = 1024;
export const MAX_FORM_DAYS = 100_000;

function num(raw: string, field: FormField, min = 0, max = Infinity): number | null | FormError {
  const t = raw.trim();
  if (t === '') {
    return null;
  }
  const n = Number(t.replace(',', '.'));
  if (Number.isNaN(n) || n < min) {
    return { field, message: SEARCH_TEXTS.invalidNumber };
  }
  // too large for Rust (u32/u64/i64) – a field error instead of a refused job (review 009 #12)
  return n > max ? { field, message: SEARCH_TEXTS.tooLarge(max) } : n;
}

/** Largest size in `unit` that is still an exact byte count. */
const maxIn = (unit: SizeUnit) => Math.floor(Number.MAX_SAFE_INTEGER / UNIT[unit]);

function isError(v: unknown): v is FormError {
  return typeof v === 'object' && v !== null && 'field' in v;
}

/** Local midnight of `yyyy-mm-dd` (+ one day minus 1 ms for `endOfDay`). */
function dayMs(raw: string, endOfDay: boolean): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) {
    return null;
  }
  const start = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
  return endOfDay ? start + DAY_MS - 1 : start;
}

/** The criteria for Rust, or the first invalid field. `now` = ms (tests). */
export function formToCriteria(
  f: FindForm,
  roots: readonly string[],
  now = Date.now(),
): { criteria: SearchCriteria } | { error: FormError } {
  if (!f.files && !f.dirs && !f.links) {
    return { error: { field: 'kinds', message: SEARCH_TEXTS.noKind } };
  }
  const minSize = num(f.minSize, 'minSize', 0, maxIn(f.minUnit));
  const maxSize = num(f.maxSize, 'maxSize', 0, maxIn(f.maxUnit));
  const days = f.dateMode === 'days' ? num(f.days, 'days', 0, MAX_FORM_DAYS) : null;
  const maxFileMb = num(f.maxFileSizeMb, 'maxFileSizeMb', 0, MAX_FORM_FILE_MB);
  const depth = num(f.maxDepth, 'maxDepth', 1, MAX_FORM_DEPTH);
  const hits = num(f.maxHits, 'maxHits', 1);
  for (const v of [minSize, maxSize, days, maxFileMb, depth, hits]) {
    if (isError(v)) {
      return { error: v };
    }
  }
  let fromMs: number | null = null;
  let toMs: number | null = null;
  if (f.dateMode === 'days' && days !== null) {
    fromMs = now - (days as number) * DAY_MS;
  } else if (f.dateMode === 'range') {
    fromMs = f.from ? dayMs(f.from, false) : null;
    toMs = f.to ? dayMs(f.to, true) : null;
    if (f.from && fromMs === null) {
      return { error: { field: 'from', message: SEARCH_TEXTS.invalidNumber } };
    }
    if (f.to && toMs === null) {
      return { error: { field: 'to', message: SEARCH_TEXTS.invalidNumber } };
    }
  }
  const metadata: MetaTest[] = [];
  for (const row of META_ROWS) {
    if (f[row.key].trim() === '') {
      continue;
    }
    const checked = checkMetaTest(f[row.key], metaOpOf(f[row.op]), f[row.value]);
    if ('problem' in checked) {
      const { field, code } = checked.problem;
      return { error: { field: row[field], message: SEARCH_TEXTS.metaProblems[code] } };
    }
    metadata.push(checked.test);
  }
  const content = f.content.trim() === '' ? null : f.content;
  return {
    criteria: {
      roots,
      name: f.name.trim(),
      nameMode: f.nameMode,
      caseSensitive: f.caseSensitive,
      wholeName: f.wholeName,
      kinds: { files: f.files, dirs: f.dirs, links: f.links },
      minSize: minSize === null ? null : Math.round((minSize as number) * UNIT[f.minUnit]),
      maxSize: maxSize === null ? null : Math.round((maxSize as number) * UNIT[f.maxUnit]),
      modifiedFromMs: fromMs,
      modifiedToMs: toMs,
      includeHidden: f.includeHidden,
      followLinks: f.followLinks,
      maxDepth: depth === null ? null : Math.floor(depth as number),
      excludes: f.excludes
        .split(';')
        .map((e) => e.trim())
        .filter((e) => e !== ''),
      content: content
        ? {
            text: content,
            caseSensitive: f.contentCase,
            maxFileSize: maxFileMb === null ? null : Math.round((maxFileMb as number) * UNIT.MB),
          }
        : null,
      maxHits: Math.min(MAX_HITS, Math.floor((hits as number | null) ?? DEFAULT_MAX_HITS)),
      ...(metadata.length > 0 ? { metadata } : {}),
    },
  };
}

/** Field of a Rust error (an invalid pattern belongs to the name field). */
export function errorField(e: FsError): FormField | null {
  return e.code === 'invalid_pattern' ? 'name' : null;
}

/** A glob that Rust may refuse: a class, or (`excluding`) one that matches every name. */
function riskyGlob(pattern: string, excluding: boolean): boolean {
  return (
    pattern.includes('[') ||
    (excluding && ['*', '*.*', '**'].includes(pattern.replace(/^(\*\*\/)+/, '')))
  );
}

/**
 * The field of a search Rust refused to start. `invalid_pattern` does not say which
 * pattern it was: with metadata conditions a field is only named if it is the one
 * possible cause.
 */
export function refusedField(e: FsError, c: SearchCriteria): FormField {
  if (e.code !== 'invalid_pattern' || !c.metadata) {
    return errorField(e) ?? 'name';
  }
  const causes: FormField[] = [];
  if (c.metadata.some((t) => t.op === 'regex')) {
    causes.push('metadata');
  }
  if (c.nameMode === 'regex' ? c.name !== '' : c.nameMode === 'glob' && riskyGlob(c.name, false)) {
    causes.push('name');
  }
  // the exclusions and a too long text have no field of their own to mark
  const joined = c.excludes.join(';');
  if (
    joined.length > 4000 ||
    c.excludes.length > 100 ||
    joined.split(';').some((p) => riskyGlob(p.trim(), true))
  ) {
    causes.push('form');
  }
  if (c.content && new TextEncoder().encode(c.content.text).length > 1024) {
    causes.push('content');
  }
  return causes.length === 1 ? causes[0] : 'form';
}
