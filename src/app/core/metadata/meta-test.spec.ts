import { checkMetaTest } from './meta-test';

describe('checkMetaTest (design 083)', () => {
  const problem = (key: string, op: Parameters<typeof checkMetaTest>[1], value = '') => {
    const r = checkMetaTest(key, op, value);
    return 'problem' in r ? `${r.problem.field} ${r.problem.code}` : null;
  };

  it('gives the test for Rust, key and argument tidied', () => {
    expect(checkMetaTest(' Model ', 'exists', 'left over')).toEqual({
      test: { key: 'Model', op: 'exists', value: '' },
    });
    expect(checkMetaTest('FNumber', 'gt', ' 2,8 ')).toEqual({
      test: { key: 'FNumber', op: 'gt', value: '2.8' },
    });
    expect(checkMetaTest('Title', 'contains', ' x ')).toEqual({
      test: { key: 'Title', op: 'contains', value: ' x ' },
    });
  });

  it('names the field and the reason', () => {
    expect(problem('bad key', 'exists')).toBe('key invalidKey');
    expect(problem('@taken;Y', 'exists')).toBe('key invalidKey');
    // never a value: "missing" would be true for every file
    for (const key of ['System:FileName', 'ExifTool:Error', ' sYSTEM:Directory ']) {
      expect(problem(key, 'missing'), key).toBe('key barredGroup');
      expect(problem(key, 'exists'), key).toBe('key barredGroup');
    }
    expect(problem('System', 'missing')).toBeNull(); // a tag name, not a group
    expect(problem('Title', 'equals')).toBe('value emptyValue');
    expect(problem('ISO', 'lt', 'many')).toBe('value metaNumber');
    expect(problem('@taken', 'before', '2026-02-30')).toBe('value invalidDate');
    expect(problem('@taken', 'after', '2026-02-28')).toBeNull();
  });
});
