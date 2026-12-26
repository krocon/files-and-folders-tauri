import { EMPTY_PROGRESS } from '../../core/jobs/jobs.models';
import { job } from '../../../testing/fake-jobs-api';
import {
  formatDuration,
  fraction,
  jobPaths,
  jobTitle,
  jobTooltip,
  progressText,
  stateLabel,
  TOOLTIP_PATHS,
} from './job-format';

describe('job format', () => {
  it('titles jobs by kind', () => {
    expect(jobTitle(job('j', { kind: 'copy', sources: ['/a/b'], targetDir: '/z' }))).toBe(
      'Copy /a/b → /z',
    );
    expect(jobTitle(job('j', { kind: 'copy', sources: ['/a', '/b'], targetDir: '/z' }))).toBe(
      'Copy 2 entries → /z',
    );
    expect(
      jobTitle(
        job('j', {
          kind: 'move',
          sources: ['/a/b'],
          targetDir: '/a',
          options: { renameTo: 'c' },
        }),
      ),
    ).toBe('Move /a/b → /a as c');
    expect(jobTitle(job('j', { kind: 'delete', paths: ['/a', '/b'], mode: 'trash' }))).toBe(
      'Move 2 entries to the trash',
    );
    expect(jobTitle(job('j', { kind: 'delete', paths: ['/a'], mode: 'permanent' }))).toBe(
      'Delete /a permanently',
    );
    expect(stateLabel('waitingForDecision')).toBe('Waiting for your answer');
  });

  it('titles link jobs (design 031)', () => {
    expect(jobTitle(job('j', { kind: 'link', sources: ['/a/b'], targetDir: '/z' }))).toBe(
      'Link /a/b → /z',
    );
    expect(
      jobTitle(
        job('j', {
          kind: 'link',
          sources: ['/a', '/b'],
          targetDir: '/z',
          options: { relative: true },
        }),
      ),
    ).toBe('Link 2 entries → /z');
    expect(
      jobTitle(
        job('j', { kind: 'link', sources: ['/a/b'], targetDir: '/a', options: { renameTo: 'c' } }),
      ),
    ).toBe('Link /a/b → /a as c');
  });

  it('lists in the tooltip what exactly a task works on', () => {
    expect(
      jobTooltip(job('j', { kind: 'delete', paths: ['/a/x', '/a/y ü'], mode: 'permanent' })),
    ).toBe('Delete 2 entries permanently\n/a/x\n/a/y ü');
    expect(jobTooltip(job('j', { kind: 'move', sources: ['/a/x', '/a/y'], targetDir: '/z' }))).toBe(
      'Move 2 entries → /z\n/a/x\n/a/y',
    );
    expect(
      jobTooltip(
        job('j', {
          kind: 'rename',
          items: [
            { path: '/a/x', newName: 'x1' },
            { path: '/a/y', newName: 'y1' },
          ],
        }),
      ),
    ).toBe('Rename 2 entries\n/a/x → x1\n/a/y → y1');
  });

  it('does not repeat a single path the title already names', () => {
    const one = job('j', { kind: 'move', sources: ['/a/x'], targetDir: '/z' });
    expect(jobPaths(one)).toEqual([]);
    expect(jobTooltip(one)).toBe('Move /a/x → /z');
    expect(jobTooltip(job('j', { kind: 'dirSize', path: '/a' }))).toBe('Folder size of /a');
  });

  it('cuts a long tooltip and counts the rest', () => {
    const paths = Array.from({ length: TOOLTIP_PATHS + 3 }, (_, i) => `/a/f${i}`);
    const lines = jobTooltip(job('j', { kind: 'delete', paths, mode: 'trash' })).split('\n');
    expect(lines).toHaveLength(TOOLTIP_PATHS + 2);
    expect(lines[0]).toBe(`Move ${paths.length} entries to the trash`);
    expect(lines[TOOLTIP_PATHS]).toBe(`/a/f${TOOLTIP_PATHS - 1}`);
    expect(lines.at(-1)).toBe('… and 3 more');
  });

  it('keeps the URLs of a download out of the tooltip (design 078 E-k)', () => {
    const spec = {
      kind: 'download',
      urls: ['https://example.test/a?token=1', 'https://example.test/b?token=2'],
      targetDir: '/z',
      options: {},
    } as unknown as Parameters<typeof job>[1];
    expect(jobTooltip(job('j', spec))).toBe('Download 2 URLs → /z');
  });

  it('a picture from a browser: the title names the folder, never the address (design 088)', () => {
    const picture = job('j', {
      kind: 'fetchImage',
      url: 'https://img.example/a.jpg?token=1',
      targetDir: '/z',
    });
    expect(jobTitle(picture)).toBe('Save image from the browser → /z');
    expect(jobTooltip(picture)).toBe('Save image from the browser → /z');
    expect(jobPaths(picture)).toEqual([]);
  });

  it('titles a metadata job (design 083)', () => {
    expect(jobTitle(job('j', { kind: 'metadata', paths: ['/a'] }))).toBe('Read metadata of /a');
    expect(jobTitle(job('j', { kind: 'metadata', paths: ['/a', '/b'] }))).toBe(
      'Read metadata of 2 entries',
    );
    expect(jobPaths(job('j', { kind: 'metadata', paths: ['/a', '/b'] }))).toEqual(['/a', '/b']);
  });

  it('titles the Mole jobs – they have nothing to list (design 082)', () => {
    expect(jobTitle(job('j', { kind: 'molePreview' }))).toBe('Mole: preview');
    expect(jobTitle(job('j', { kind: 'moleClean' }))).toBe('Mole: clean up');
    expect(jobTitle(job('j', { kind: 'moleInstall' }))).toBe('Install Mole (Homebrew)');
    expect(jobPaths(job('j', { kind: 'moleClean' }))).toEqual([]);
  });

  it('computes progress from bytes, else items', () => {
    expect(fraction(EMPTY_PROGRESS)).toBeNull();
    expect(fraction({ ...EMPTY_PROGRESS, bytesDone: 1, bytesTotal: 4 })).toBe(0.25);
    expect(fraction({ ...EMPTY_PROGRESS, itemsDone: 3, itemsTotal: 4 })).toBe(0.75);
  });

  it('shows size, rate and time left', () => {
    const p = {
      ...EMPTY_PROGRESS,
      bytesDone: 1024 * 1024,
      bytesTotal: 3 * 1024 * 1024,
      rateBps: 1024 * 1024,
    };
    expect(progressText(p)).toBe('1.0 MB of 3.0 MB · 1.0 MB/s · 0:02 left');
    expect(formatDuration(3725)).toBe('1:02:05');
    expect(progressText(p, false)).toBe('1.0 MB of 3.0 MB'); // paused: no stale rate
  });
});
