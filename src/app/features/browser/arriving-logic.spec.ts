import { arrivingRow, isArrivingRow, isVirtualPath } from '../../core/fs/fs.models';
import { ArrivingFile } from '../../core/jobs/jobs.models';
import { dir, entry } from '../../../testing/fs-fixtures';
import {
  arrivingIn,
  arrivingRows,
  isPiece,
  partNames,
  progressOf,
  sameNames,
  sameRows,
  shownKey,
} from './arriving-logic';

const file = (patch: Partial<ArrivingFile> = {}): ArrivingFile => ({
  jobId: 'j1',
  dir: '/dl',
  name: 'Film [id].mp4',
  parts: ['Film [id].mp4', 'Film [id].temp.mp4', 'Film [id].f137.mp4'],
  bytesDone: 0,
  bytesTotal: 0,
  processing: false,
  ...patch,
});

describe('arriving files (view.downloadRows)', () => {
  it('belong to the folder they are written into, nowhere else', () => {
    const all = [file(), file({ jobId: 'j2', dir: '/dl/Liste' })];
    expect(arrivingIn(all, '/dl').map((f) => f.jobId)).toEqual(['j1']);
    expect(arrivingIn(all, '/dl/Liste').map((f) => f.jobId)).toEqual(['j2']);
    expect(arrivingIn(all, '/other')).toEqual([]);
    expect(arrivingIn(all, null)).toEqual([]);
  });

  it('get one row each: the future name, a virtual path, no size', () => {
    const [row] = arrivingRows([file()]);
    expect(row.name).toBe('Film [id].mp4');
    expect(row.kind).toBe('file');
    expect(row.size).toBeNull();
    expect(isArrivingRow(row)).toBe(true);
    // never a real path: nothing marks it, nothing sends it to Rust
    expect(isVirtualPath(row.path)).toBe(true);
    expect(isArrivingRow(entry('Film [id].mp4'))).toBe(false);
  });

  it('keep their rows while only the progress changes', () => {
    const a = arrivingRows([file()]);
    expect(sameRows(a, arrivingRows([file({ bytesDone: 5, bytesTotal: 10 })]))).toBe(true);
    // the next video of the same job has another name
    expect(sameRows(a, arrivingRows([file({ name: 'Zwei.mp4' })]))).toBe(false);
    expect(sameRows(a, [])).toBe(false);
    expect(sameRows(a, [...a, arrivingRow('j2', 'x')])).toBe(false);
    expect(sameNames(['a', 'b'], ['a', 'b'])).toBe(true);
    expect(sameNames(['a', 'b'], ['a'])).toBe(false);
    expect(sameNames(['a'], ['b'])).toBe(false);
  });

  it('hide their pieces: the named files and what begins with a name and a dot', () => {
    const parts = partNames([file()]);
    for (const name of [
      'Film [id].mp4',
      'Film [id].temp.mp4',
      'Film [id].f137.mp4',
      'Film [id].f137.mp4.part',
      'Film [id].f137.mp4.ytdl',
      'Film [id].f137.mp4.part-Frag12',
      'Film [id].f137.mp4.part-Frag12.part',
      'Film [id].mp4.part',
    ]) {
      expect(isPiece(entry(name), parts), name).toBe(true);
    }
    for (const name of [
      'Film [id].mkv',
      'Film [id].f140.m4a', // a stream yt-dlp has not started
      'Film [id].mp4x',
      'Film [id]',
      'Anderer Film [id].mp4.part',
      'film [id].mp4',
    ]) {
      expect(isPiece(entry(name), parts), name).toBe(false);
    }
    // a folder is never a piece, nor the row of the arriving file itself
    expect(isPiece(dir('Film [id].mp4'), parts)).toBe(false);
    expect(isPiece(arrivingRow('j1', 'Film [id].mp4'), parts)).toBe(false);
    expect(isPiece(entry('Film [id].mp4'), [])).toBe(false);
  });

  it('show whole percents, the bytes without a total, a spinner while ffmpeg works', () => {
    expect(progressOf(file({ bytesDone: 429, bytesTotal: 1000 })).percent).toBe(42);
    expect(progressOf(file({ bytesDone: 1000, bytesTotal: 1000 })).percent).toBe(100);
    // an estimate below what arrived never shows more than 100 %
    expect(progressOf(file({ bytesDone: 1200, bytesTotal: 1000 })).percent).toBe(100);
    expect(progressOf(file({ bytesDone: 5 })).percent).toBeNull();
    expect(progressOf(file({ processing: true })).processing).toBe(true);
  });

  it('repaint with whole percents, not with every event', () => {
    const key = (patch: Partial<ArrivingFile>) => shownKey([file(patch)]);
    expect(key({ bytesDone: 420, bytesTotal: 1000 })).toBe(
      key({ bytesDone: 429, bytesTotal: 1000 }),
    );
    expect(key({ bytesDone: 420, bytesTotal: 1000 })).not.toBe(
      key({ bytesDone: 430, bytesTotal: 1000 }),
    );
    // no total: with every MiB
    expect(key({ bytesDone: 10 })).toBe(key({ bytesDone: 1_000_000 }));
    expect(key({ bytesDone: 10 })).not.toBe(key({ bytesDone: 2_000_000 }));
    expect(key({ bytesDone: 5, bytesTotal: 10 })).not.toBe(
      key({ bytesDone: 5, bytesTotal: 10, processing: true }),
    );
    expect(shownKey([])).toBe('');
  });
});
