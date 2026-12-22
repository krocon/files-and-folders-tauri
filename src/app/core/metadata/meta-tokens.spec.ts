import { describe, expect, it } from 'vitest';
import cases from './meta-tokens.cases.json';
import { metaKey, parseMetaToken, resolveMeta } from './meta-tokens';
import { MetaValue } from './metadata.models';

describe('meta tokens – catalog (meta-tokens.cases.json)', () => {
  it.each(cases.parse)('parses [$body]', ({ body, token }) => {
    expect(parseMetaToken(body)).toEqual(token);
    expect(metaKey(parseMetaToken(body)!)).toBe(token.key);
  });

  it.each(cases.invalid)('refuses [%s]', (body) => {
    expect(parseMetaToken(body)).toBeNull();
  });

  it.each(cases.resolve)('resolves [$body] to $expected', ({ body, value, expected }) => {
    expect(resolveMeta(parseMetaToken(body)!, value as MetaValue | null)).toBe(expected);
  });
});
