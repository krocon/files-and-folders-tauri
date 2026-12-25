import { JobInfo, JobState, Progress } from '../../core/jobs/jobs.models';
import { formatSize } from '../../shared/format';
import { translatable } from '../../core/i18n/i18n';
import { JOB_DE } from './job-format.de';
import { JOB_ES } from './job-format.es';
import { JOB_FR } from './job-format.fr';
import { JOB_PL } from './job-format.pl';
import { JOB_RU } from './job-format.ru';

/** Job kinds with their own "Cancel …" label in the conflict dialog. */
export type CancelKind = 'copy' | 'move' | 'delete' | 'extract' | 'pack';

const CANCEL_VERBS: Readonly<Record<CancelKind, string>> = {
  copy: 'copying',
  move: 'moving',
  delete: 'deleting',
  extract: 'extracting',
  pack: 'packing',
};

/** The "Cancel …" kind for a job kind (anything else counts as copying). */
export function cancelKind(kind: string | undefined): CancelKind {
  return kind === 'move' || kind === 'delete' || kind === 'extract' || kind === 'pack'
    ? kind
    : 'copy';
}

/** Texts of the job UI (central for prompt 015). */
export const JOB_EN = {
  tasks: 'Tasks',
  jobsTitle: 'Tasks',
  noJobs: 'No tasks.',
  pause: 'Pause',
  resume: 'Resume',
  cancel: 'Cancel',
  answer: 'Answer…',
  clearFinished: 'Remove finished',
  details: 'Details',
  colStatus: 'Status',
  colProgress: 'Progress',
  colBar: 'Done',
  colAction: 'Task',
  colButtons: 'Actions',
  detailsOf: (title: string) => `Details: ${title}`,
  selectHint: 'Click a task to see its details.',
  close: 'Close',
  errors: (n: number) => (n === 1 ? '1 error' : `${n} errors`),
  moreErrors: (n: number) => `… and ${n} more`,
  copyError: 'Click to copy the error',
  errorCopied: 'Error copied to the clipboard',
  conflictTitle: 'File already exists',
  conflictIntro: 'The target folder already contains a file with this name.',
  readOnlyTitle: 'Write-protected',
  readOnlyIntro: 'This entry is write-protected. Delete it anyway?',
  entry: 'Entry',
  source: 'New',
  target: 'Existing',
  overwrite: 'Overwrite',
  skip: 'Skip',
  rename: 'Rename',
  newer: 'Overwrite if newer',
  cancelJob: 'Cancel copying',
  applyToAll: 'Apply to all further conflicts',
  newName: 'New name',
  later: 'Later',
  diskFullHint: 'Free some space, then choose Resume – or cancel.',
  copyTitle: 'Copy',
  copyMessage: (n: number) => (n === 1 ? 'Copy 1 entry to' : `Copy ${n} entries to`),
  copyConfirm: 'Copy',
  nothingToCopy: 'Nothing to copy – mark entries or put the cursor on one.',
  noTarget: 'The other panel shows no folder.',
  quitTitle: 'Tasks are running',
  quitMessage: (n: number) =>
    n === 1
      ? '1 task is still running. Cancel it and quit?'
      : `${n} tasks are still running. Cancel them and quit?`,
  quitConfirm: 'Cancel tasks and quit',
  startNow: 'Start now',
  startNowTitle: 'Start now?',
  startNowMessage: (n: number) =>
    n === 1
      ? 'This task works on the same files or folders as another unfinished task:'
      : `This task works on the same files or folders as ${n} other unfinished tasks:`,
  startNowDetail:
    'Running both at the same time can get in each other’s way – for example, a file may be moved while it is being copied.',
  startNowConfirm: 'Start anyway',
  undo: 'Undo',
  undoLabel: (title: string) => `Undo: ${title}`,
  retry: 'Retry',
  retryLabel: (title: string) => `Retry: ${title}`,
  /** Detail area of a task that ended with errors: only the failed entries run again. */
  retryFailed: 'Retry failed',
  retryFailedLabel: (title: string) => `Retry the failed entries: ${title}`,
  retryRefused: (reason: string) => `The task could not be retried: ${reason}`,
  of: (done: string, total: string) => `${done} of ${total}`,
  conflictHint: 'Alt+letter chooses · Esc:',
  /** Button labels as [before, Alt letter, after] (the letter is the key). */
  conflictKeys: {
    overwrite: ['', 'O', 'verwrite'],
    skip: ['', 'S', 'kip'],
    rename: ['', 'R', 'ename…'],
    newer: ['Overwrite if ', 'n', 'ewer'],
    deleteAnyway: ['', 'D', 'elete anyway'],
    /** Design 025 E8: the verb of the job (no "Cancel copying" when extracting). */
    cancel: (kind: CancelKind) => ['', 'C', `ancel ${CANCEL_VERBS[kind]}`],
  },
  summary: (done: number, skipped: number, failed: number) =>
    `${done} done · ${skipped} skipped · ${failed} failed`,
  left: (time: string) => `${time} left`,
  /** Job `download` (design 078): the URL being loaded, and yt-dlp's post-processing. */
  urlOf: (n: number, total: number) => `URL ${n} of ${total}`,
  processing: 'processing (ffmpeg)',
  /** The summary in the table: two lines. */
  doneCount: (done: number) => `${done} done`,
  skippedFailed: (skipped: number, failed: number) => `${skipped} skipped · ${failed} failed`,
  states: {
    queued: 'Waiting',
    planning: 'Preparing',
    running: 'Running',
    paused: 'Paused',
    waitingForDecision: 'Waiting for your answer',
    done: 'Done',
    doneWithErrors: 'Done with errors',
    failed: 'Failed',
    cancelled: 'Cancelled',
  } satisfies Record<JobState, string>,
  titles: {
    entries: (n: number) => (n === 1 ? '1 entry' : `${n} entries`),
    folders: (n: number) => `${n} folders`,
    transfer: (kind: 'copy' | 'move', what: string, target: string, renameTo: string | null) =>
      `${kind === 'copy' ? 'Copy' : 'Move'} ${what} → ${target}${renameTo ? ` as ${renameTo}` : ''}`,
    delete: (what: string, trash: boolean) =>
      trash ? `Move ${what} to the trash` : `Delete ${what} permanently`,
    rename: (what: string, undo: boolean) => (undo ? `Undo renaming ${what}` : `Rename ${what}`),
    group: (transfer: 'copy' | 'move', what: string, root: string) =>
      `Group files: ${transfer === 'copy' ? 'Copy' : 'Move'} ${what} → ${root}`,
    clean: (where: string, n: number, trash: boolean) =>
      `Clean ${where}: ${n === 1 ? '1 entry' : `${n} entries`} ${trash ? 'to the trash' : 'permanently'}`,
    search: (name: string, where: string) => `Search "${name}" in ${where}`,
    extract: (what: string, target: string) => `Extract ${what} → ${target}`,
    entriesOf: (n: number, archive: string) => `${n} entries of ${archive}`,
    pack: (what: string, target: string, name: string) => `Pack ${what} → ${target} / ${name}`,
    link: (what: string, target: string, renameTo: string | null) =>
      `Link ${what} → ${target}${renameTo ? ` as ${renameTo}` : ''}`,
    duplicates: (where: string) => `Find duplicates in ${where}`,
    dedupe: (n: number, action: 'trash' | 'permanent' | 'move', target: string) =>
      `Remove ${n === 1 ? '1 duplicate' : `${n} duplicates`} ${
        action === 'trash' ? 'to the trash' : action === 'permanent' ? 'permanently' : `→ ${target}`
      }`,
    checksum: (what: string, algo: string) => `${algo} checksums of ${what}`,
    verifyChecksums: (file: string) => `Verify checksums of ${file}`,
    compare: (left: string, right: string) => `Compare ${left} ↔ ${right}`,
    sync: (left: string, right: string, n: number) =>
      `Synchronise ${left} ↔ ${right} (${n === 1 ? '1 operation' : `${n} operations`})`,
    count: (what: string) => `Count ${what}`,
    dirSize: (path: string) => `Folder size of ${path}`,
    diskUsage: (what: string, rescan: boolean) =>
      rescan ? `Disk usage: scan again` : `Disk usage of ${what}`,
    volumeOf: (path: string) => `the drive of ${path}`,
    simulate: (n: number) => `Test job (${n} steps)`,
    shell: (command: string, cwd: string) => `Shell: ${command} (in ${cwd})`,
    viewEntry: (path: string) => `Open from the archive: ${path}`,
    archiveAdd: (what: string, target: string, move: boolean) =>
      `${move ? 'Move' : 'Copy'} ${what} into ${target}`,
    archiveDelete: (what: string) => `Remove ${what} from the archive`,
    archiveMkdir: (name: string, parent: string) => `Create folder ${name} in ${parent}`,
    attributes: (what: string, recursive: boolean) =>
      `Change attributes of ${what}${recursive ? ' and their contents' : ''}`,
    download: (n: number, target: string) =>
      `Download ${n === 1 ? '1 URL' : `${n} URLs`} → ${target}`,
    fetchImage: (target: string) => `Save image from the browser → ${target}`,
    metadata: (what: string) => `Read metadata of ${what}`,
    molePreview: 'Mole: preview',
    moleClean: 'Mole: clean up',
    moleInstall: 'Install Mole (Homebrew)',
    metadataInstall: 'Install ExifTool (Homebrew)',
  },
} as const;

export function stateLabel(state: JobState): string {
  return JOB_TEXTS.states[state];
}

/** "Copy 3 entries → Ziel" – paths stay opaque, only shown. */
export function jobTitle(job: JobInfo): string {
  const spec = job.spec;
  const t = JOB_TEXTS.titles;
  switch (spec.kind) {
    case 'copy':
    case 'move': {
      const n = spec.sources.length;
      const what = n === 1 ? spec.sources[0] : t.entries(n);
      return t.transfer(spec.kind, what, spec.targetDir, spec.options?.renameTo ?? null);
    }
    case 'delete': {
      const n = spec.paths.length;
      return t.delete(n === 1 ? spec.paths[0] : t.entries(n), spec.mode === 'trash');
    }
    case 'rename': {
      const n = spec.items.length;
      const what = n === 1 ? `${spec.items[0].path} → ${spec.items[0].newName}` : t.entries(n);
      return t.rename(what, !!spec.undoOf);
    }
    case 'group': {
      const n = spec.items.length;
      return t.group(spec.transfer, n === 1 ? spec.items[0].path : t.entries(n), spec.root);
    }
    case 'clean': {
      const n = spec.items.length;
      const where = spec.roots.length === 1 ? spec.roots[0] : t.folders(spec.roots.length);
      return t.clean(where, n, spec.mode === 'trash');
    }
    case 'search': {
      const c = spec.criteria;
      const where = c.roots.length === 1 ? c.roots[0] : t.folders(c.roots.length);
      return t.search(c.name || '*', where);
    }
    case 'extract': {
      const n = spec.entries.length;
      const what =
        n === 0 ? spec.archive : n === 1 ? spec.entries[0] : t.entriesOf(n, spec.archive);
      return t.extract(what, spec.targetDir);
    }
    case 'pack': {
      const n = spec.sources.length;
      return t.pack(n === 1 ? spec.sources[0] : t.entries(n), spec.targetDir, spec.name);
    }
    case 'link': {
      const n = spec.sources.length;
      const what = n === 1 ? spec.sources[0] : t.entries(n);
      return t.link(what, spec.targetDir, spec.options?.renameTo ?? null);
    }
    case 'duplicates': {
      const c = spec.criteria;
      return t.duplicates(c.roots.length === 1 ? c.roots[0] : t.folders(c.roots.length));
    }
    case 'dedupe': {
      const n = spec.groups.reduce((sum, g) => sum + g.remove.length, 0);
      return t.dedupe(n, spec.action, spec.targetDir ?? '');
    }
    case 'checksum': {
      const n = spec.paths.length;
      return t.checksum(n === 1 ? spec.paths[0] : t.entries(n), spec.algo.toUpperCase());
    }
    case 'verifyChecksums':
      return t.verifyChecksums(spec.file);
    case 'compare':
      return t.compare(spec.left, spec.right);
    case 'sync':
      return t.sync(spec.left, spec.right, spec.ops.length);
    case 'count':
      return t.count(spec.paths.length === 1 ? spec.paths[0] : t.entries(spec.paths.length));
    case 'dirSize':
      return t.dirSize(spec.path);
    case 'diskUsage': {
      const n = spec.roots.length;
      const what = spec.volume
        ? t.volumeOf(spec.roots[0] ?? '')
        : n === 1
          ? spec.roots[0]
          : t.folders(n);
      return t.diskUsage(what, !!spec.rescan);
    }
    case 'simulate':
      return t.simulate(spec.items);
    case 'shell':
      return t.shell(spec.command, spec.cwd);
    case 'viewEntry':
      return t.viewEntry(spec.path);
    case 'archiveAdd': {
      const n = spec.sources.length;
      return t.archiveAdd(
        n === 1 ? spec.sources[0] : t.entries(n),
        spec.targetDir,
        !!spec.moveSources,
      );
    }
    case 'archiveDelete':
      return t.archiveDelete(
        spec.paths.length === 1 ? spec.paths[0] : t.entries(spec.paths.length),
      );
    case 'archiveMkdir':
      return t.archiveMkdir(spec.name, spec.parent);
    case 'attributes': {
      const n = spec.paths.length;
      return t.attributes(n === 1 ? spec.paths[0] : t.entries(n), !!spec.recursive);
    }
    // the URLs are not part of the title (design 078 E-k): they show in the details
    case 'download':
      return t.download(spec.urls.length, spec.targetDir);
    // the address is not part of the title (as for a download): only where it goes
    case 'fetchImage':
      return t.fetchImage(spec.targetDir);
    case 'metadata': {
      const n = spec.paths.length;
      return t.metadata(n === 1 ? spec.paths[0] : t.entries(n));
    }
    // design 082: these jobs take nothing – there is nothing to name but the tool
    case 'molePreview':
      return t.molePreview;
    case 'moleClean':
      return t.moleClean;
    case 'moleInstall':
      return t.moleInstall;
    case 'metadataInstall':
      return t.metadataInstall;
  }
}

/** A tooltip lists at most this many paths; the rest is counted ("… and 12 more"). */
export const TOOLTIP_PATHS = 20;

/**
 * What a task works on, one line each – only where the title does not already say it
 * (a single path is part of the title). URLs of a download stay out (design 078 E-k).
 */
export function jobPaths(job: JobInfo): string[] {
  const spec = job.spec;
  const many = (list: readonly string[]): string[] => (list.length > 1 ? [...list] : []);
  switch (spec.kind) {
    case 'copy':
    case 'move':
    case 'link':
    case 'pack':
    case 'archiveAdd':
      return many(spec.sources);
    case 'delete':
    case 'checksum':
    case 'count':
    case 'attributes':
    case 'archiveDelete':
    case 'metadata':
      return many(spec.paths);
    case 'rename':
      return many(spec.items.map((i) => `${i.path} → ${i.newName}`));
    case 'group':
      return many(spec.items.map((i) => `${i.path} → ${i.group}`));
    case 'clean':
      // the title names the folder, not what goes
      return spec.items.map((i) => i.path);
    case 'extract':
      return many(spec.entries);
    case 'dedupe':
      return spec.groups.flatMap((g) => g.remove.map((r) => r.path));
    case 'search':
    case 'duplicates':
      return many(spec.criteria.roots);
    case 'diskUsage':
      return spec.volume ? [] : many(spec.roots);
    default:
      return [];
  }
}

/**
 * The tooltip of a task: its title, then what exactly it deletes/moves/… – one path per
 * line, cut after `TOOLTIP_PATHS`. Plain text (paths are user data).
 */
export function jobTooltip(job: JobInfo): string {
  const paths = jobPaths(job);
  const lines = [jobTitle(job), ...paths.slice(0, TOOLTIP_PATHS)];
  if (paths.length > TOOLTIP_PATHS) {
    lines.push(JOB_TEXTS.moreErrors(paths.length - TOOLTIP_PATHS));
  }
  return lines.join('\n');
}

/** 0 … 1, or null if the total is not known yet. */
export function fraction(p: Progress): number | null {
  if (p.bytesTotal > 0) {
    return Math.min(1, p.bytesDone / p.bytesTotal);
  }
  if (p.itemsTotal > 0) {
    return Math.min(1, p.itemsDone / p.itemsTotal);
  }
  return null;
}

/** "1.2 MB of 5.0 MB" (or items) – empty while the total is unknown. */
export function amountText(p: Progress): string {
  // a download (design 078): which URL, and the bytes of its current file if known
  if (p.phase !== undefined && p.itemsTotal > 0) {
    const url = JOB_TEXTS.urlOf(Math.min(p.itemsDone + 1, p.itemsTotal), p.itemsTotal);
    const bytes =
      p.bytesTotal > 0
        ? JOB_TEXTS.of(formatSize(p.bytesDone), formatSize(p.bytesTotal))
        : p.bytesDone > 0
          ? formatSize(p.bytesDone)
          : '';
    return p.itemsTotal > 1 ? [url, bytes].filter((s) => s !== '').join(' · ') : bytes;
  }
  if (p.bytesTotal > 0) {
    return JOB_TEXTS.of(formatSize(p.bytesDone), formatSize(p.bytesTotal));
  }
  if (p.itemsTotal > 0) {
    return JOB_TEXTS.of(String(p.itemsDone), String(p.itemsTotal));
  }
  return '';
}

/** "3.4 MB/s · 0:12 left" – only while running with a known rate. */
export function speedText(p: Progress, running = true): string {
  if (running && p.phase === 'processing') {
    return JOB_TEXTS.processing;
  }
  if (!running || p.rateBps <= 0) {
    return '';
  }
  const parts = [`${formatSize(p.rateBps)}/s`];
  const left = p.bytesTotal - p.bytesDone;
  if (left > 0) {
    parts.push(JOB_TEXTS.left(formatDuration(left / p.rateBps)));
  }
  return parts.join(' · ');
}

/** "1.2 MB of 5.0 MB · 3.4 MB/s · 0:12 left" – rate and time only while running. */
export function progressText(p: Progress, running = true): string {
  return [amountText(p), speedText(p, running)].filter((s) => s !== '').join(' · ');
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

export const JOB_TEXTS = translatable('jobs', JOB_EN, {
  de: JOB_DE,
  fr: JOB_FR,
  es: JOB_ES,
  pl: JOB_PL,
  ru: JOB_RU,
});
