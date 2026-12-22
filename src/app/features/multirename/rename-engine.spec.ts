import { describe, expect, it } from 'vitest';
import cases from './rename-engine.cases.json';
import {
  compileRules,
  CompiledRules,
  DEFAULT_RULES,
  EMPTY_REPLACEMENT,
  formatDate,
  formatTime,
  isRuleErrors,
  MACROS,
  macroReplacement,
  nameResult,
  newName,
  PATTERN_PRESETS,
  patternMetaKeys,
  RenameRules,
  RenameSource,
  Replacement,
  REPLACEMENT_ROWS,
  sanitizeRules,
  splitName,
} from './rename-engine';
import { MetaValue } from '../../core/metadata/metadata.models';

interface CaseRules extends Partial<Omit<RenameRules, 'replacements'>> {
  replacements?: Partial<Replacement>[];
}

function rulesOf(partial: CaseRules | undefined, macros: number[] = []): RenameRules {
  const p = partial ?? {};
  const rows: Replacement[] = Array.from({ length: REPLACEMENT_ROWS }, (_, i) => ({
    ...EMPTY_REPLACEMENT,
    ...(p.replacements?.[i] ?? {}),
  }));
  macros.forEach((m, i) => (rows[i] = macroReplacement(MACROS[m])));
  return {
    ...DEFAULT_RULES,
    ...p,
    replaceEnabled: p.replaceEnabled ?? (p.replacements !== undefined || macros.length > 0),
    replacements: rows,
  };
}

function compiled(rules: RenameRules): CompiledRules {
  const c = compileRules(rules);
  if (isRuleErrors(c)) {
    throw new Error(c.map((e) => e.message).join(', '));
  }
  return c;
}

function source(s: {
  name: string;
  isDir?: boolean;
  modifiedMs?: number | null;
  parents?: string[];
}): RenameSource {
  return {
    name: s.name,
    isDir: s.isDir ?? false,
    modifiedMs: s.modifiedMs ?? null,
    parents: (s.parents ?? ['docs', 'marc', 'home']) as [string, string, string],
  };
}

describe('rename engine – catalog (rename-engine.cases.json)', () => {
  for (const c of cases.cases as {
    title: string;
    rules?: CaseRules;
    macros?: number[];
    source: { name: string; isDir?: boolean; parents?: string[] };
    index?: number;
    meta?: Record<string, MetaValue | null>;
    missing?: string[];
    pending?: boolean;
    unreadable?: boolean;
    /** `false`: the pattern does not ask for metadata. */
    used?: boolean;
    expected: string;
  }[]) {
    it(c.title, () => {
      const rules = compiled(rulesOf(c.rules, c.macros));
      const src = c.meta
        ? {
            ...source(c.source),
            meta: new Map(Object.entries(c.meta)),
            unreadable: c.unreadable ?? false,
          }
        : source(c.source);
      expect(newName(rules, src, c.index ?? 0)).toBe(c.expected);
      const result = nameResult(rules, src, c.index ?? 0);
      expect(result.missing).toEqual(c.missing ?? []);
      expect(result.pending).toBe(c.pending ?? false);
      expect(result.unreadable).toBe((c.unreadable ?? false) && c.used !== false);
    });
  }

  for (const c of cases.errors as { title: string; rules: CaseRules; field: string }[]) {
    it(`error: ${c.title}`, () => {
      const result = compileRules(rulesOf(c.rules));
      expect(isRuleErrors(result)).toBe(true);
      expect((result as readonly { field: string }[]).map((e) => e.field)).toContain(c.field);
    });
  }

  for (const c of cases.valid as { title: string; rules: CaseRules }[]) {
    it(`valid: ${c.title}`, () => {
      expect(isRuleErrors(compileRules(rulesOf(c.rules)))).toBe(false);
    });
  }
});

describe('rename engine – details', () => {
  it('date and time of the file in local time, without ":"', () => {
    const ms = new Date(2026, 9, 17, 20, 52, 7).getTime();
    expect(formatDate(ms)).toBe('2026-10-17');
    expect(formatTime(ms)).toBe('20-52-07');
    const c = compiled(rulesOf({ pattern: '[D]_[T]_[N].[E]' }));
    expect(newName(c, source({ name: 'a.jpg', modifiedMs: ms }), 0)).toBe(
      '2026-10-17_20-52-07_a.jpg',
    );
    expect(newName(c, source({ name: 'a.jpg', modifiedMs: null }), 0)).toBe('__a.jpg');
  });

  it('splits names and extensions (E2)', () => {
    expect(splitName('a.tar.gz', false, true)).toEqual({ stem: 'a', ext: 'tar.gz' });
    expect(splitName('.tar.gz', false, true)).toEqual({ stem: '.tar', ext: 'gz' });
    expect(splitName('x.y', true, true)).toEqual({ stem: 'x.y', ext: '' });
  });

  it('error messages name the problem and do not throw', () => {
    const r = compileRules(
      rulesOf({ replacements: [{ enabled: true, find: '/(a/', regex: true }] }),
    );
    expect(isRuleErrors(r) && r[0].message).toMatch(/^Invalid expression/);
  });

  it('every macro example from the old help texts', () => {
    for (const m of MACROS) {
      expect(m.example).toContain('→');
    }
  });

  it('sanitizes stored rules', () => {
    expect(sanitizeRules(null)).toEqual(DEFAULT_RULES);
    const r = sanitizeRules({
      pattern: '[C]',
      counter: { start: -1, step: 50, digits: 99 },
      capitalize: 'nope',
      riskyChars: 'yes',
      replacements: [{ enabled: true, find: 'a', regex: 1 }],
    });
    expect(r.pattern).toBe('[C]');
    expect(r.counter).toEqual({ start: 1, step: 50, digits: 4 });
    expect(r.capitalize).toBe('none');
    expect(r.riskyChars).toBe(false);
    expect(r.replacements).toHaveLength(REPLACEMENT_ROWS);
    expect(r.replacements[0]).toEqual({ ...EMPTY_REPLACEMENT, enabled: true, find: 'a' });
  });

  it('10 000 names stay fast', () => {
    const c = compiled(
      rulesOf({
        pattern: '[N] [C].[E]',
        capitalize: 'chicago',
        umlauts: true,
        replacements: [{ enabled: true, find: '/(\\d+)/g', replace: '<$1>', regex: true }],
      }),
    );
    const sources = Array.from({ length: 10_000 }, (_, i) =>
      source({ name: `the über file ${i} of many.txt` }),
    );
    const start = performance.now();
    const out = sources.map((s, i) => newName(c, s, i));
    const ms = performance.now() - start;
    expect(out[42]).toBe('The Ueber File <42> of Many <0043>.txt');
    expect(ms).toBeLessThan(1500); // generous for CI; measured ~30–60 ms
  });
});

describe('rename engine – metadata placeholders (design 083)', () => {
  const ms = new Date(2026, 7, 14, 17, 3, 22).getTime();
  const empty = (key: string) => new Map<string, MetaValue | null>([[key, null]]);

  it('collects the distinct keys in order of first appearance', () => {
    const c = compiled(rulesOf({ pattern: '[=Title;0-2] [=@taken;D] [=Title] [=EXIF:Model]' }));
    expect(c.metaKeys).toEqual(['Title', '@taken', 'EXIF:Model']);
    expect(c.unknown).toEqual([]);
    expect(patternMetaKeys('[N].[E]')).toEqual([]);
    expect(patternMetaKeys('[N5-2][=Artist]')).toEqual([]);
    expect(compiled(rulesOf({ pattern: '[=a b]' })).unknown).toEqual(['[=a b]']);
  });

  it('file date for date placeholders, formatted like the placeholder', () => {
    const cases: [string, string][] = [
      ['[=@taken]', '2026-08-14_17-03-22'],
      ['[=@taken;D]', '2026-08-14'],
      ['[=@taken;T]', '17-03-22'],
      ['[=CreateDate;Y]', '2026'],
      ['[=CreateDate;YM]', '2026-08'],
      ['[=@taken;compact]', '20260814_170322'],
      ['[=@taken;0-4]', '2026'],
      ['[=DateTimeOriginal]', '2026-08-14_17-03-22'],
      ['[=CreateDate]', '2026-08-14_17-03-22'],
      ['[=EXIF:createdate]', '2026-08-14_17-03-22'],
      ['[=QuickTime:MediaCreateDate]', '2026-08-14_17-03-22'],
      ['[=ModifyDate;0-10]', '2026-08-14'],
    ];
    for (const [pattern, expected] of cases) {
      const c = compiled(rulesOf({ pattern, missing: 'fileDate' }));
      const src = { ...source({ name: 'a', modifiedMs: ms }), meta: empty(c.metaKeys[0]) };
      expect(nameResult(c, src, 0)).toEqual({
        name: expected,
        missing: [],
        pending: false,
        fileDate: true,
        unreadable: false,
      });
    }
  });

  it('old stored rules load unchanged; wrong types fall back', () => {
    const old = { pattern: '[N].[E]', counter: { start: 2, step: 2, digits: 2 } };
    expect(sanitizeRules(old)).toEqual({ ...DEFAULT_RULES, ...old });
    expect(DEFAULT_RULES).toMatchObject({ missing: 'skip', missingText: '', counterBy: 'list' });
    const stored = { missing: 'fileDate', missingText: 'x', counterBy: 'taken' };
    expect(sanitizeRules(stored)).toMatchObject(stored);
    expect(sanitizeRules({ missing: 'no', missingText: 7, counterBy: true })).toMatchObject({
      missing: 'skip',
      missingText: '',
      counterBy: 'list',
    });
  });

  it('pattern presets are valid; only the photo preset counts by capture date', () => {
    expect(PATTERN_PRESETS.map((p) => [p.pattern, p.counterBy])).toEqual([
      ['[=@taken]_[C].[E]', 'taken'],
      ['[=Artist] - [=Title].[E]', 'list'],
      ['[=@track] - [=Title].[E]', 'list'],
      ['[=Title].[E]', 'list'],
    ]);
    for (const p of PATTERN_PRESETS) {
      expect(compiled(rulesOf({ pattern: p.pattern })).unknown).toEqual([]);
    }
  });
});
