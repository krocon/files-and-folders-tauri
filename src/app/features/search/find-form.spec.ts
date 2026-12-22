import {
  DEFAULT_FORM,
  errorField,
  formToCriteria,
  presetGlob,
  restoreForm,
  PRESETS_BUILT_IN,
} from './find-form';
import { SEARCH_TEXTS } from './search-texts';

const NOW = new Date(2026, 9, 17, 12, 0, 0).getTime();

function ok(patch: Partial<typeof DEFAULT_FORM>, roots = ['/r']) {
  const r = formToCriteria({ ...DEFAULT_FORM, ...patch }, roots, NOW);
  if ('error' in r) {
    throw new Error(r.error.message);
  }
  return r.criteria;
}

describe('find form → criteria (design 009 E3/E5)', () => {
  it('defaults: everything below the folder, .git and node_modules excluded', () => {
    const c = ok({});
    expect(c).toMatchObject({
      roots: ['/r'],
      name: '',
      nameMode: 'glob',
      wholeName: true,
      kinds: { files: true, dirs: true, links: true },
      minSize: null,
      maxSize: null,
      modifiedFromMs: null,
      modifiedToMs: null,
      excludes: ['.git', 'node_modules'],
      content: null,
      maxHits: 10_000,
      maxDepth: null,
    });
  });

  it('sizes with units, decimal comma', () => {
    const c = ok({ minSize: '1,5', minUnit: 'KB', maxSize: '2', maxUnit: 'GB' });
    expect(c.minSize).toBe(1536);
    expect(c.maxSize).toBe(2 * 1024 ** 3);
  });

  it('last N days and a date range (local days, inclusive)', () => {
    expect(ok({ dateMode: 'days', days: '7' }).modifiedFromMs).toBe(NOW - 7 * 86_400_000);
    const c = ok({ dateMode: 'range', from: '2026-10-01', to: '2026-10-02' });
    expect(c.modifiedFromMs).toBe(new Date(2026, 9, 1).getTime());
    expect(c.modifiedToMs).toBe(new Date(2026, 9, 3).getTime() - 1);
    expect(ok({ dateMode: 'any', days: '7' }).modifiedFromMs).toBeNull();
  });

  it('content with size limit, depth, hits capped', () => {
    const c = ok({
      content: 'Wörld',
      contentCase: true,
      maxFileSizeMb: '2',
      maxDepth: '3',
      maxHits: '999999',
    });
    expect(c.content).toEqual({ text: 'Wörld', caseSensitive: true, maxFileSize: 2 * 1024 ** 2 });
    expect(c.maxDepth).toBe(3);
    expect(c.maxHits).toBe(100_000);
  });

  it('reports the invalid field', () => {
    const err = (patch: Partial<typeof DEFAULT_FORM>) => {
      const r = formToCriteria({ ...DEFAULT_FORM, ...patch }, ['/r'], NOW);
      return 'error' in r ? r.error.field : null;
    };
    expect(err({ minSize: 'abc' })).toBe('minSize');
    expect(err({ maxSize: '-1' })).toBe('maxSize');
    expect(err({ dateMode: 'days', days: 'x' })).toBe('days');
    expect(err({ maxDepth: '0' })).toBe('maxDepth');
    expect(err({ files: false, dirs: false, links: false })).toBe('kinds');
    expect(err({ dateMode: 'range', from: 'yesterday' })).toBe('from');
    expect(errorField({ code: 'invalid_pattern', message: '', path: null })).toBe('name');
    expect(errorField({ code: 'not_found', message: '', path: null })).toBeNull();
  });

  it('review 009 #12: numbers too large for Rust are field errors, not serde errors', () => {
    const err = (patch: Partial<typeof DEFAULT_FORM>) => {
      const r = formToCriteria({ ...DEFAULT_FORM, ...patch }, ['/r'], NOW);
      return 'error' in r ? r.error : null;
    };
    expect(err({ maxDepth: '257' })?.field).toBe('maxDepth');
    expect(err({ maxDepth: '1e20' })?.message).toBe(SEARCH_TEXTS.tooLarge(256));
    expect(err({ maxDepth: '256' })).toBeNull();
    expect(err({ minSize: '9000000', minUnit: 'GB' })?.field).toBe('minSize');
    expect(err({ maxSize: '1e300' })?.field).toBe('maxSize');
    expect(err({ maxSize: '1024', maxUnit: 'GB' })).toBeNull();
    expect(err({ content: 'x', maxFileSizeMb: '2048' })?.field).toBe('maxFileSizeMb');
    expect(err({ dateMode: 'days', days: '1e12' })?.field).toBe('days');
    expect(err({ maxHits: '1e300' })).toBeNull(); // capped at 100 000
  });

  it('templates become globs (mr format)', () => {
    expect(presetGlob({ label: 'x', extensions: ['.mp3', 'flac', '*.ogg', ' '] })).toBe(
      '*.mp3;*.flac;*.ogg',
    );
    const comics = PRESETS_BUILT_IN.find((p) => p.label.startsWith('Comics'))!;
    expect(presetGlob(comics)).toBe('*.cbr;*.cbz');
  });

  // design 083: conditions on metadata values
  it('a row without a tag is ignored; no filled row, no `metadata`', () => {
    expect(ok({})).not.toHaveProperty('metadata');
    expect(ok({ meta1Key: '  ', meta1Op: 'equals', meta1Value: 'x' })).not.toHaveProperty(
      'metadata',
    );
  });

  it('filled rows become tests, in order', () => {
    const c = ok({
      meta1Key: ' Model ',
      meta1Value: 'left over',
      meta3Key: 'FNumber',
      meta3Op: 'gt',
      meta3Value: ' 2,8 ',
    });
    expect(c.metadata).toEqual([
      { key: 'Model', op: 'exists', value: '' },
      { key: 'FNumber', op: 'gt', value: '2.8' },
    ]);
  });

  it('an invalid row is an error at its field', () => {
    const error = (patch: Partial<typeof DEFAULT_FORM>) => {
      const r = formToCriteria({ ...DEFAULT_FORM, ...patch }, ['/r'], NOW);
      return 'error' in r ? r.error : null;
    };
    expect(error({ meta2Key: 'bad key' })).toEqual({
      field: 'meta2Key',
      message: SEARCH_TEXTS.metaProblems.invalidKey,
    });
    expect(error({ meta1Key: 'System:FileName', meta1Op: 'missing' })).toEqual({
      field: 'meta1Key',
      message: 'This group cannot be used in a condition.',
    });
    expect(error({ meta1Key: 'Title', meta1Op: 'equals' })).toEqual({
      field: 'meta1Value',
      message: SEARCH_TEXTS.metaProblems.emptyValue,
    });
    expect(error({ meta3Key: '@taken', meta3Op: 'before', meta3Value: '1.1.2026' })?.field).toBe(
      'meta3Value',
    );
  });

  it('restores a form stored without the metadata fields, and unknown operators', () => {
    const old: Record<string, unknown> = { ...DEFAULT_FORM, name: '*.jpg' };
    for (const k of Object.keys(old).filter((k) => k.startsWith('meta'))) {
      delete old[k];
    }
    expect(restoreForm(old)).toEqual({ ...DEFAULT_FORM, name: '*.jpg' });
    expect(DEFAULT_FORM.meta1Op).toBe('exists');
    expect(restoreForm({ meta1Key: 'Model', meta1Op: 'sounds like', meta2Key: 3 })).toEqual({
      ...DEFAULT_FORM,
      meta1Key: 'Model',
    });
  });
});
