import { arrivingRow, DirEntry, isArrivingRow, ListRow } from '../../core/fs/fs.models';
import { ArrivingFile } from '../../core/jobs/jobs.models';

/**
 * Files a download is writing, as a list shows them (setting `view.downloadRows`): one
 * row with the future name per file, in place of the pieces yt-dlp writes for it. Pure.
 */

/** The files arriving in the folder a list shows; none in any other folder. */
export function arrivingIn(
  all: readonly ArrivingFile[],
  dir: string | null,
): readonly ArrivingFile[] {
  return dir === null ? [] : all.filter((f) => f.dir === dir);
}

/** One row per arriving file (see `arrivingRow`). */
export function arrivingRows(files: readonly ArrivingFile[]): ListRow[] {
  return files.map((f) => arrivingRow(f.jobId, f.name));
}

/** The same rows: nothing to show anew (progress alone never changes them). */
export function sameRows(a: readonly ListRow[], b: readonly ListRow[]): boolean {
  return a.length === b.length && a.every((r, i) => r.path === b[i].path && r.name === b[i].name);
}

export function sameNames(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((n, i) => n === b[i]);
}

/** Names of all pieces of the arriving files (`PendingFile.parts`). */
export function partNames(files: readonly ArrivingFile[]): string[] {
  return files.flatMap((f) => f.parts);
}

/**
 * `entry` is a piece of an arriving file: a file with one of the names, or with a name
 * that begins with one of them and a `.` (`a.f137.mp4.part`, `a.mp4.ytdl`). Folders and
 * the row of the arriving file itself are never pieces.
 */
export function isPiece(entry: DirEntry, parts: readonly string[]): boolean {
  if (parts.length === 0 || entry.kind === 'directory' || isArrivingRow(entry)) {
    return false;
  }
  const name = entry.name;
  return parts.some(
    (p) => name === p || (name.length > p.length && name.startsWith(p) && name[p.length] === '.'),
  );
}

/** What the row of an arriving file shows in the size column. */
export interface ArrivingProgress {
  /** 0–100, whole percent; `null` while the total is unknown. */
  readonly percent: number | null;
  readonly bytesDone: number;
  /** 0 = unknown. */
  readonly bytesTotal: number;
  /** ffmpeg works on what arrived: no number, a spinner. */
  readonly processing: boolean;
}

export function progressOf(f: ArrivingFile): ArrivingProgress {
  const known = f.bytesTotal > 0;
  return {
    percent: known ? Math.floor(Math.min(1, f.bytesDone / f.bytesTotal) * 100) : null,
    bytesDone: f.bytesDone,
    bytesTotal: f.bytesTotal,
    processing: f.processing,
  };
}

/**
 * What a list must repaint for: progress events come several times a second, the rows
 * change with whole percents (or, without a total, with every MiB).
 */
export function shownKey(files: readonly ArrivingFile[]): string {
  let key = '';
  for (const f of files) {
    const p = progressOf(f);
    const step = p.processing ? 'p' : (p.percent ?? `b${Math.floor(p.bytesDone / 1_048_576)}`);
    key += `${f.jobId}\u0000${step}\u0000`;
  }
  return key;
}
