// @ts-expect-error -- node types are not part of the app's tsconfig; vitest runs in node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import cases from './meta-tokens.cases.json';
import { metaKey, parseMetaToken, resolveMeta, placeholderFor } from './meta-tokens';
import { MetaTag } from './metadata.models';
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

/** One grammar in two languages: a key only one side takes would refuse the whole load. */
describe('meta tokens – the catalog of Rust (keys.cases.json)', () => {
  const rust = JSON.parse(
    readFileSync('src-tauri/src/metadata/testdata/keys.cases.json', 'utf8'),
  ) as { input: string; name?: string; special?: string }[];

  it.each(rust)('agrees on "$input"', ({ input, name, special }) => {
    const accepted = name !== undefined || special !== undefined;
    expect(parseMetaToken(`=${input}`) !== null).toBe(accepted);
    if (special) {
      expect(metaKey(parseMetaToken(`=${input}`)!)).toBe(`@${special}`);
    }
  });
});

describe('placeholderFor', () => {
  const tag = (group0: string, group1: string, name: string, binary = false): MetaTag => ({
    group0,
    group1,
    name,
    text: 'v',
    raw: null,
    binary,
    truncated: false,
  });

  it('the short form only for the first tag of a name outside the barred groups', () => {
    const tags = [
      tag('File', 'System', 'ModifyDate'),
      tag('EXIF', 'IFD0', 'ModifyDate'),
      tag('XMP', 'XMP-xmp', 'modifydate'),
      tag('PDF', 'PDF', 'Title'),
      tag('EXIF', 'IFD1', 'ThumbnailImage', true),
      tag('ExifTool', 'ExifTool', 'Warning'),
      tag('EXIF', '', 'Model'),
      tag('EXIF', '', 'Model'),
      tag('XMP', 'XMP-x', 'not a name'),
    ];
    expect(tags.map((_, i) => placeholderFor(tags, i))).toEqual([
      null,
      '[=ModifyDate]',
      '[=XMP-xmp:modifydate]',
      '[=Title]',
      null,
      null,
      '[=Model]',
      '[=EXIF:Model]',
      null,
    ]);
    expect(placeholderFor(tags, 99)).toBeNull();
  });
});
