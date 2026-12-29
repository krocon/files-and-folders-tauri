import { fuzzyMatch } from './fuzzy';

describe('fuzzyMatch', () => {
  it('matches subsequences case-insensitively', () => {
    expect(fuzzyMatch('mkd', 'Create folder…')).toBeNull();
    expect(fuzzyMatch('crf', 'Create folder…')?.positions).toEqual([0, 1, 7]);
    expect(fuzzyMatch('', 'anything')?.score).toBe(0);
  });

  it('prefers word starts and consecutive characters', () => {
    const a = fuzzyMatch('copy', 'Copy…')!.score;
    const b = fuzzyMatch('copy', 'Copy names to clipboard')!.score;
    const c = fuzzyMatch('copy', 'Create several folders…');
    expect(a).toBeGreaterThan(fuzzyMatch('cpy', 'Copy…')!.score);
    expect(a).toBeGreaterThanOrEqual(b);
    expect(c).toBeNull();
  });

  it('finds letters with accents without typing them; a typed accent counts', () => {
    expect(fuzzyMatch('preskoci', 'Preskoči')?.positions).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
    expect(fuzzyMatch('loschen', 'Endgültig löschen…')).not.toBeNull();
    expect(fuzzyMatch('Διαγραφη', 'Διαγραφή…')).not.toBeNull();
    expect(fuzzyMatch('über', 'Uber')).toBeNull();
    expect(fuzzyMatch('über', 'Über')).not.toBeNull();
  });

  it('marks the right letters after a capital İ (two characters in lower case)', () => {
    expect(fuzzyMatch('sil', 'İptal / Sil')?.positions).toEqual([8, 9, 10]);
    expect(fuzzyMatch('kapalı', 'KAPALI')).not.toBeNull();
    expect(fuzzyMatch('indir', 'İndir')?.positions).toEqual([0, 1, 2, 3, 4]);
  });
});
