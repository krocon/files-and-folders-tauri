import { describe, expect, it } from 'vitest';
import cases from './group-engine.cases.json';
import {
  checkGroupName,
  DEFAULT_GROUP_OPTIONS,
  GroupMode,
  GroupOptions,
  groupEntries,
  groupOf,
  GROUP_MODES,
  restoreGroupOptions,
} from './group-engine';

interface Case {
  mode: string;
  name?: string;
  names?: string[];
  newFolder?: string;
  ignoreBrackets?: boolean;
  minSize?: number;
  metaGroups?: (string | null)[];
}

function options(c: Case): GroupOptions {
  return {
    ...DEFAULT_GROUP_OPTIONS,
    mode: c.mode as GroupMode,
    newFolder: c.newFolder ?? '',
    ignoreBrackets: c.ignoreBrackets ?? true,
    minSize: c.minSize ?? 2,
  };
}

describe('group engine (design 008 E1)', () => {
  for (const c of cases.groupOf) {
    it(`${c.mode}: ${JSON.stringify(c.name)} → ${JSON.stringify(c.group)}`, () => {
      expect(groupOf(c.name, options(c))).toBe(c.group);
    });
  }

  for (const c of cases.groupEntries) {
    it(c.title, () => {
      const out = groupEntries(c.names, options(c), (c as Case).metaGroups);
      expect(out.results.map((r) => r.status)).toEqual(c.status);
      expect(out.groupCount).toBe(c.count);
    });
  }

  it('checks group names for every platform', () => {
    expect(checkGroupName('ok name')).toBeNull();
    expect(checkGroupName('..')).not.toBeNull();
    expect(checkGroupName('a/b')).not.toBeNull();
    expect(checkGroupName('a\\b')).not.toBeNull();
    expect(checkGroupName('a?')).not.toBeNull();
    expect(checkGroupName('tab\there')).not.toBeNull();
    expect(checkGroupName('end.')).not.toBeNull();
    expect(checkGroupName('x'.repeat(255))).toBeNull();
    expect(checkGroupName('ü'.repeat(128))).not.toBeNull(); // 256 bytes
  });

  it('restores the metadata pattern, else the default (design 083)', () => {
    expect(GROUP_MODES).toContain('metadata');
    expect(DEFAULT_GROUP_OPTIONS.metaPattern).toBe('[=@taken;YM]');
    // options kept before the field existed
    expect(restoreGroupOptions({ mode: 'firstWord' }).metaPattern).toBe('[=@taken;YM]');
    expect(restoreGroupOptions({ metaPattern: 7 }).metaPattern).toBe('[=@taken;YM]');
    expect(restoreGroupOptions({ metaPattern: 'x'.repeat(256) }).metaPattern).toBe('[=@taken;YM]');
    expect(restoreGroupOptions({ mode: 'metadata', metaPattern: '[=Artist]' })).toMatchObject({
      mode: 'metadata',
      metaPattern: '[=Artist]',
    });
  });
});
