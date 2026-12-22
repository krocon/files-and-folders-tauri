/**
 * A condition on a metadata value as typed (design 083), checked before Rust gets it as a
 * [`MetaTest`] – the one rule of "Select if…" and the find dialog.
 */
import { parseLocalDayMs } from '../../shared/local-day';
import { namesBarredGroup, parseMetaToken } from './meta-tokens';
import { MetaOp, MetaTest } from './metadata.models';

export const META_OPERATORS: readonly MetaOp[] = [
  'exists',
  'missing',
  'equals',
  'contains',
  'regex',
  'gt',
  'lt',
  'before',
  'after',
];

/** Offered at a tag field; any other key can be typed. */
export const META_KEYS: readonly string[] = [
  '@taken',
  'Artist',
  'Title',
  'Album',
  'Model',
  'LensModel',
  'GPSLatitude',
  'Author',
];

export type MetaTestProblem =
  | { readonly field: 'key'; readonly code: 'invalidKey' | 'barredGroup' }
  | { readonly field: 'value'; readonly code: 'emptyValue' | 'metaNumber' | 'invalidDate' };

export type CheckedMetaTest = { readonly test: MetaTest } | { readonly problem: MetaTestProblem };

// a finite decimal number as Rust parses it (no hex, no `Infinity`)
const META_NUMBER = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

/** The argument as Rust gets it; `gt`/`lt` also take a decimal comma. */
function argument(op: MetaOp, value: string): string {
  switch (op) {
    case 'exists':
    case 'missing':
      return '';
    case 'gt':
    case 'lt':
      return value.trim().replace(',', '.');
    case 'before':
    case 'after':
      return value.trim();
    default:
      return value;
  }
}

/** Why the argument cannot be used; `null` if it can. */
function valueProblem(
  op: MetaOp,
  value: string,
): 'emptyValue' | 'metaNumber' | 'invalidDate' | null {
  switch (op) {
    case 'exists':
    case 'missing':
      return null;
    case 'gt':
    case 'lt':
      if (value === '') {
        return 'emptyValue';
      }
      return META_NUMBER.test(value) && Number.isFinite(Number(value)) ? null : 'metaNumber';
    case 'before':
    case 'after':
      return parseLocalDayMs(value, false) === null ? 'invalidDate' : null;
    default:
      return value === '' ? 'emptyValue' : null;
  }
}

/**
 * The test for Rust, or what is wrong. A regular expression is only checked for being
 * there: its dialect is Rust's, which refuses a bad one itself.
 */
export function checkMetaTest(key: string, op: MetaOp, value: string): CheckedMetaTest {
  const token = parseMetaToken(`=${key.trim()}`);
  if (!token || token.range !== null || token.part !== null) {
    return { problem: { field: 'key', code: 'invalidKey' } };
  }
  // never a value: "missing" would be true for every file
  if (namesBarredGroup(token)) {
    return { problem: { field: 'key', code: 'barredGroup' } };
  }
  const arg = argument(op, value);
  const code = valueProblem(op, arg);
  return code
    ? { problem: { field: 'value', code } }
    : { test: { key: key.trim(), op, value: arg } };
}
