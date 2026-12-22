import { MetaTag } from '../../core/metadata/metadata.models';
import { filterRows, metaRows, orderRows } from './metadata-rows';

const tag = (
  group1: string,
  name: string,
  text: string,
  patch: Partial<MetaTag> = {},
): MetaTag => ({
  group0: 'EXIF',
  group1,
  name,
  text,
  raw: null,
  binary: false,
  truncated: false,
  ...patch,
});

const TEXTS = { binary: '(binary)', cut: (v: string) => `${v} [cut]` };

const TAGS = [
  tag('IFD0', 'Model', 'X-T5'),
  tag('ExifIFD', 'CreateDate', '2026:08:14 17:03:22'),
  tag('XMP-xmp', 'CreateDate', '2026', { group0: 'XMP' }),
  tag('System', 'FileName', 'a.jpg', { group0: 'File' }),
  tag('IFD1', 'ThumbnailImage', '(Binary data 9 bytes)', { binary: true }),
  tag('IFD0', 'Comment', 'long', { truncated: true }),
];

describe('metadata rows (design 083 E-m)', () => {
  const rows = metaRows(TAGS, TEXTS);

  it('builds group, tag, value and placeholder per tag', () => {
    expect(rows[0]).toMatchObject({
      group: 'IFD0',
      tag: 'Model',
      value: 'X-T5',
      placeholder: '[=Model]',
      index: 0,
    });
    // the first of a name gets the short form, the next one names its group
    expect(rows[1].placeholder).toBe('[=CreateDate]');
    expect(rows[2].placeholder).toBe('[=XMP-xmp:CreateDate]');
    // barred group and binary value: no placeholder
    expect(rows[3].placeholder).toBeNull();
    expect(rows[4].placeholder).toBeNull();
  });

  it('shows a binary value as such and marks a truncated one', () => {
    expect(rows[4]).toMatchObject({ value: '(binary)', binary: true });
    expect(rows[5].value).toBe('long [cut]');
  });

  it('filters over group, tag and value, ignoring case', () => {
    const names = (q: string) => filterRows(rows, q).map((r) => r.index);
    expect(names('')).toEqual([0, 1, 2, 3, 4, 5]);
    expect(names('xmp-')).toEqual([2]);
    expect(names('createdate')).toEqual([1, 2]);
    expect(names('x-t5')).toEqual([0]);
    expect(names('nothing')).toEqual([]);
  });

  it('keeps the order of the file or sorts by tag name, then group', () => {
    expect(orderRows(rows, 'file').map((r) => r.index)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(orderRows(rows, 'name').map((r) => `${r.tag}/${r.group}`)).toEqual([
      'Comment/IFD0',
      'CreateDate/ExifIFD',
      'CreateDate/XMP-xmp',
      'FileName/System',
      'Model/IFD0',
      'ThumbnailImage/IFD1',
    ]);
    expect(rows.map((r) => r.index)).toEqual([0, 1, 2, 3, 4, 5]); // not sorted in place
  });
});
