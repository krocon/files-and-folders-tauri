import { arrivingRow, DirEntry, parentRow } from '../../../core/fs/fs.models';
import { dir, entry } from '../../../../testing/fs-fixtures';
import {
  foldQuickSearch,
  isQuickSearchStartKey,
  quickSearchFilterPredicate,
  quickSearchMatches,
  stepQuickSearchMatch,
} from './quick-search-logic';

describe('quick-search-logic', () => {
  const rows: DirEntry[] = [
    parentRow('/'),
    dir('Ärger', { path: '/f/Ärger' }),
    entry('Das Glueck an meiner Seite (2014).jpg', { path: '/f/Das Glueck.jpg' }),
    entry('Das Glueck an meiner Seite (2014).mkv', { path: '/f/Das Glueck.mkv' }),
    arrivingRow('j1', 'Mein Download.mp4'),
    entry('Mein Schein (2014).jpg', { path: '/f/Mein Schein.jpg' }),
    entry('Mein Schein (2014).mkv', { path: '/f/Mein Schein.mkv' }),
    entry('Zebra.txt', { path: '/f/Zebra.txt' }),
  ];

  it('folds case and accents', () => {
    expect(foldQuickSearch('Ärger')).toBe('arger');
    expect(foldQuickSearch('Mein Schein')).toBe('mein schein');
  });

  it('ranks prefix matches before substring matches and skips ".." and arriving rows', () => {
    expect(quickSearchMatches(rows, 'mein')).toEqual([5, 6, 2, 3]);
    expect(quickSearchMatches(rows, 'mein sch')).toEqual([5, 6]);
    expect(quickSearchMatches(rows, 'a')).toEqual([1, 2, 3, 7]);
    expect(quickSearchMatches(rows, 'schein')).toEqual([5, 6]);
    expect(quickSearchMatches(rows, 'xyz')).toEqual([]);
    expect(quickSearchMatches(rows, '')).toEqual([]);
  });

  it('supports * and ? wildcards like Total Commander', () => {
    expect(quickSearchMatches(rows, '*.mkv')).toEqual([3, 6]);
    expect(quickSearchMatches(rows, 'mein*.mkv')).toEqual([6]);
    expect(quickSearchMatches(rows, 'z?bra*')).toEqual([7]);
    expect(quickSearchMatches(rows, '*glueck*')).toEqual([2, 3]);
  });

  it('builds a filter predicate for Ctrl+S filter mode', () => {
    expect(quickSearchFilterPredicate('')).toBeNull();
    const pred = quickSearchFilterPredicate('mein')!;
    expect(rows.filter(pred).map((r) => r.name)).toEqual([
      '..',
      'Das Glueck an meiner Seite (2014).jpg',
      'Das Glueck an meiner Seite (2014).mkv',
      'Mein Download.mp4',
      'Mein Schein (2014).jpg',
      'Mein Schein (2014).mkv',
    ]);
    const glob = quickSearchFilterPredicate('*.mkv')!;
    expect(rows.filter(glob).map((r) => r.name)).toEqual([
      '..',
      'Das Glueck an meiner Seite (2014).mkv',
      'Mein Schein (2014).mkv',
    ]);
  });

  it('steps forward and backward through matches with wrap-around', () => {
    const matches = [5, 6, 2, 3];
    expect(stepQuickSearchMatch(matches, 5, 1)).toBe(6);
    expect(stepQuickSearchMatch(matches, 6, 1)).toBe(2);
    expect(stepQuickSearchMatch(matches, 3, 1)).toBe(5);
    expect(stepQuickSearchMatch(matches, 5, -1)).toBe(3);
    expect(stepQuickSearchMatch(matches, 0, 1)).toBe(5);
    expect(stepQuickSearchMatch(matches, 0, -1)).toBe(3);
    expect(stepQuickSearchMatch([], 0, 1)).toBe(-1);
  });

  it('detects printable start keys (excluding Space and modifier combos)', () => {
    expect(isQuickSearchStartKey({ key: 'm', ctrlKey: false, metaKey: false, altKey: false })).toBe(
      true,
    );
    expect(isQuickSearchStartKey({ key: 'M', ctrlKey: false, metaKey: false, altKey: false })).toBe(
      true,
    );
    expect(isQuickSearchStartKey({ key: '*', ctrlKey: false, metaKey: false, altKey: false })).toBe(
      true,
    );
    expect(isQuickSearchStartKey({ key: ' ', ctrlKey: false, metaKey: false, altKey: false })).toBe(
      false,
    );
    expect(isQuickSearchStartKey({ key: 'm', ctrlKey: true, metaKey: false, altKey: false })).toBe(
      false,
    );
    expect(isQuickSearchStartKey({ key: 'm', ctrlKey: false, metaKey: true, altKey: false })).toBe(
      false,
    );
    expect(isQuickSearchStartKey({ key: 'm', ctrlKey: false, metaKey: false, altKey: true })).toBe(
      false,
    );
    expect(
      isQuickSearchStartKey({ key: 'Enter', ctrlKey: false, metaKey: false, altKey: false }),
    ).toBe(false);
  });
});
