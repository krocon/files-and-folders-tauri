import { FsError } from '../../core/fs/fs.models';
import { MoleOp, MoleReport, MoleStatus } from '../../core/mole/mole.models';

/** Pure logic of the Mole dialog (design 082): states, rows, what to warn about. */

export type MolePhase =
  | 'checking'
  | 'unsupported'
  | 'missing'
  | 'missingNoBrew'
  | 'tooOld'
  /** Mole is there, no preview yet (a preview was cancelled). */
  | 'idle'
  | 'installing'
  | 'scanning'
  | 'preview'
  /** The preview was not recognised: Mole's text instead of a table (E5). */
  | 'previewText'
  | 'confirm'
  | 'cleaning'
  | 'done'
  | 'error';

/** What the dialog shows. */
export interface MoleView {
  readonly phase: MolePhase;
  readonly status: MoleStatus | null;
  readonly report: MoleReport | null;
  /** Lines of the running or finished cleanup/installation. */
  readonly lines: readonly string[];
  /** The areas Mole has started in this run, in order – the dialog ticks them off. */
  readonly sections: readonly string[];
  /** The section Mole is at. */
  readonly section: string | null;
  readonly error: FsError | null;
  /** A remark beside the preview (a row that could not be protected). */
  readonly notice: FsError | null;
  /** Mole has, or might have, administrator access: no cleanup from here (E11). */
  readonly adminSession: boolean;
  /** The run was ended by the user. */
  readonly cancelled: boolean;
}

export function phaseAfterStatus(status: MoleStatus): MolePhase {
  if (!status.supported || status.state === 'unsupported') {
    return 'unsupported';
  }
  switch (status.state) {
    case 'ok':
      return 'idle';
    case 'missing':
      return status.brew ? 'missing' : 'missingNoBrew';
    case 'tooOld':
    case 'broken':
      return 'tooOld';
  }
}

export function phaseOfRun(op: MoleOp): MolePhase {
  return op === 'preview' ? 'scanning' : op === 'clean' ? 'cleaning' : 'installing';
}

/** The real run only after a preview that said the system caches are skipped (E11). */
export function canClean(report: MoleReport | null): boolean {
  return report?.system === 'skipped';
}

export function canProtect(report: MoleReport | null, row: number): boolean {
  return !!report && report.recognised && row >= 0 && row < report.rows.length;
}

export interface ConfirmFacts {
  /**
   * `count`: the preview listed entries of the Trash; `maybe`: it listed none, but the
   * Trash is emptied if it has any by then; `protected`: the Trash is in the whitelist.
   */
  readonly trash: 'count' | 'maybe' | 'protected';
  readonly trashItems: number | null;
  /** Mole would also run other programs (Homebrew, npm …). */
  readonly runsTools: boolean;
  readonly spaceText: string | null;
}

/** What the confirmation of the cleanup has to say (E7). */
export function confirmFacts(report: MoleReport): ConfirmFacts {
  const trash = report.trashProtected ? 'protected' : report.trashItems ? 'count' : 'maybe';
  return {
    trash,
    trashItems: report.trashItems,
    runsTools: report.runsTools,
    spaceText: report.summary?.spaceText ?? null,
  };
}

export interface MoleTableRow {
  /** Index of the row in the report – what Rust is asked with. */
  readonly index: number;
  readonly section: string;
  readonly path: string;
  readonly sizeText: string;
  readonly sizeBytes: number | null;
  readonly trash: boolean;
  /** Entries of the Trash this row stands for. */
  readonly trashItems: number | null;
}

/** The rows of a recognised preview, largest first; unknown sizes last. */
export function tableRows(report: MoleReport): readonly MoleTableRow[] {
  if (!report.recognised) {
    return [];
  }
  return report.rows
    .map((row, index) => ({
      index,
      section: row.section,
      path: row.path,
      sizeText: row.sizeText,
      sizeBytes: row.sizeBytes,
      trash: row.trash,
      trashItems: row.trash ? report.trashItems : null,
    }))
    .sort((a, b) => (b.sizeBytes ?? -1) - (a.sizeBytes ?? -1) || a.index - b.index);
}

/** `old` and `add`, cut to the newest `max` lines. */
export function tailLines(
  old: readonly string[],
  add: readonly string[],
  max: number,
): readonly string[] {
  const all = add.length ? [...old, ...add] : old;
  return all.length > max ? all.slice(all.length - max) : all;
}
