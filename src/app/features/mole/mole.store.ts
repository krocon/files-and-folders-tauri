import { computed, inject, Injectable, signal } from '@angular/core';
import { toFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { isFinished, JobInfo, JobSpec, MoleReportEvent } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MoleApi } from '../../core/mole/mole-api';
import { MoleOp, MoleReport, MoleStatus } from '../../core/mole/mole.models';
import { DialogService } from '../../shared/dialog/dialog.service';
import { WorkspaceStore } from '../workspace/workspace.store';
import {
  canClean,
  canProtect,
  MolePhase,
  MoleView,
  phaseAfterStatus,
  phaseOfRun,
  tableRows,
  tailLines,
} from './mole-logic';

/** Lines of a running cleanup or installation the dialog keeps. */
const MAX_LINES = 2000;

const KIND: Record<MoleOp, JobSpec['kind']> = {
  preview: 'molePreview',
  clean: 'moleClean',
  install: 'moleInstall',
};

interface Run {
  readonly id: string;
  readonly op: MoleOp;
  /** The user ended it in the dialog (as opposed to: closed the dialog). */
  userCancelled: boolean;
}

/**
 * The Mole dialog (design 082): what is installed, the preview, the cleanup, the
 * installation. The three jobs carry no parameters – this store only starts them and
 * shows what Rust reports. Rows are addressed by their index in the report.
 */
@Injectable({ providedIn: 'root' })
export class MoleStore {
  private readonly api = inject(MoleApi);
  private readonly jobs = inject(JobsStore);
  private readonly dialogs = inject(DialogService);
  private readonly ws = inject(WorkspaceStore);

  private readonly phase = signal<MolePhase>('checking');
  private readonly status = signal<MoleStatus | null>(null);
  private readonly report = signal<MoleReport | null>(null);
  private readonly lines = signal<readonly string[]>([]);
  private readonly sections = signal<readonly string[]>([]);
  private readonly error = signal<FsError | null>(null);
  private readonly notice = signal<FsError | null>(null);
  private readonly cancelled = signal(false);
  private readonly run = signal<Run | null>(null);
  /** The row under the cursor: its index in the report. */
  readonly cursor = signal(0);
  readonly isOpen = signal(false);

  /** Answers of older checks and starts are dropped. */
  private seq = 0;
  /** The result of a run that ended while the dialog was closed is still to be shown. */
  private unseen = false;
  /** Reports that overtook the id of the job they belong to. */
  private early: MoleReportEvent[] | null = null;

  readonly view = computed<MoleView>(() => {
    const run = this.run();
    const report = this.report();
    return {
      phase: this.phase(),
      status: this.status(),
      report,
      lines: this.lines(),
      sections: this.sections(),
      section: run ? (this.jobs.find(run.id)?.progress?.current ?? null) : null,
      error: this.error(),
      notice: this.notice(),
      adminSession: !!report && !canClean(report),
      cancelled: this.cancelled(),
    };
  });

  constructor() {
    this.jobs.onMoleReport((event) => this.onReport(event));
  }

  open(): void {
    this.isOpen.set(true);
    this.dialogs.show('mole-clean');
    if (this.unseen) {
      // a cleanup or installation ended while the dialog was closed: first how it ended
      this.unseen = false;
      return;
    }
    void this.check();
  }

  /** Closes the dialog: a preview ends with it, a cleanup or installation runs on. */
  close(): void {
    const run = this.run();
    if (run?.op === 'preview') {
      void this.jobs.cancel(run.id);
    }
    this.isOpen.set(false);
    this.dialogs.close();
  }

  /** A new preview. */
  refresh(): void {
    if (!this.run()) {
      void this.start('preview');
    }
  }

  /**
   * "Try again" after an error: looks what is installed first – after a failed
   * installation there is no Mole to preview with, and the way to install it comes back.
   */
  retry(): void {
    if (!this.run()) {
      this.report.set(null);
      void this.check();
    }
  }

  install(): void {
    const status = this.status();
    if (!this.run() && status?.state === 'missing' && status.brew) {
      void this.start('install');
    }
  }

  /** Opens the confirmation of the cleanup – only after a preview that allows it. */
  askClean(): void {
    if (this.run() || !canClean(this.report())) {
      return;
    }
    this.phase.set('confirm');
    this.dialogs.show('mole-confirm');
  }

  cancelConfirm(): void {
    if (this.phase() !== 'confirm') {
      return;
    }
    this.showReport();
    this.dialogs.show('mole-clean');
  }

  confirmClean(): void {
    if (this.phase() !== 'confirm' || !canClean(this.report())) {
      return;
    }
    this.dialogs.show('mole-clean');
    void this.start('clean');
  }

  /** Ends the running job (the whole process group, in Rust). */
  cancelRun(): void {
    const run = this.run();
    if (run) {
      run.userCancelled = true;
      void this.jobs.cancel(run.id);
    }
  }

  /** Adds the row under the cursor to Mole's whitelist, then previews again. */
  async protect(): Promise<void> {
    const report = this.report();
    const row = this.cursor();
    if (this.run() || !report || !canProtect(report, row)) {
      return;
    }
    this.notice.set(null);
    try {
      await this.api.protect(report.id, row);
    } catch (err) {
      this.notice.set(toFsError(err));
      return;
    }
    this.refresh();
  }

  /** Shows the row under the cursor in the active panel. Navigating opens nothing. */
  async reveal(): Promise<void> {
    const report = this.report();
    const row = this.cursor();
    if (!report || !canProtect(report, row)) {
      return;
    }
    try {
      const place = await this.api.locateRow(report.id, row);
      this.close();
      this.navigate(place.dir, place.path);
    } catch (err) {
      this.notice.set(toFsError(err));
    }
  }

  /** Shows Mole's whitelist in the active panel (to edit it by hand). */
  revealWhitelist(): void {
    const status = this.status();
    if (status?.whitelistDir) {
      this.close();
      this.navigate(status.whitelistDir, status.whitelistPath);
    }
  }

  openHomepage(): void {
    void this.api.openHomepage().catch((err) => this.notice.set(toFsError(err)));
  }

  private navigate(dir: string, path: string): void {
    const side = this.ws.activeSide();
    this.ws.setActive(side);
    this.ws.requestNavigate(side, dir, path);
    this.ws.requestFocus(side);
  }

  /** Looks what is installed and what runs; previews when there is nothing to show. */
  private async check(): Promise<void> {
    const seq = ++this.seq;
    this.notice.set(null);
    if (!this.run()) {
      this.phase.set('checking');
      this.error.set(null);
    }
    let status: MoleStatus;
    try {
      status = await this.api.status();
    } catch (err) {
      if (seq === this.seq) {
        this.fail(toFsError(err));
      }
      return;
    }
    if (seq !== this.seq) {
      return;
    }
    this.status.set(status);
    if (this.run()) {
      // a cleanup or installation of ours is still running: its state stays
      return;
    }
    const running = status.running && this.runningJob(status.running);
    if (status.running && running) {
      this.follow(running.id, status.running);
      return;
    }
    const phase = phaseAfterStatus(status);
    if (phase !== 'idle') {
      this.phase.set(phase);
    } else if (status.lastReport) {
      this.report.set(status.lastReport);
      this.showReport();
    } else {
      void this.start('preview');
    }
  }

  private runningJob(op: MoleOp): JobInfo | undefined {
    return this.jobs.jobs().find((j) => j.spec.kind === KIND[op] && !isFinished(j.state));
  }

  private async start(op: MoleOp): Promise<void> {
    const seq = ++this.seq;
    this.error.set(null);
    this.notice.set(null);
    this.cancelled.set(false);
    this.lines.set([]);
    this.sections.set([]);
    if (op === 'preview') {
      // from now on the older preview says nothing – Rust forgets it too
      this.report.set(null);
    }
    this.phase.set(phaseOfRun(op));
    this.early = [];
    let id: string;
    try {
      id = await this.jobs.start({ kind: KIND[op] } as JobSpec);
    } catch (err) {
      this.early = null;
      if (seq === this.seq) {
        this.fail(toFsError(err));
      }
      return;
    }
    const early = this.early ?? [];
    this.early = null;
    this.follow(id, op);
    early.forEach((event) => this.onReport(event));
  }

  private follow(id: string, op: MoleOp): void {
    const run: Run = { id, op, userCancelled: false };
    this.run.set(run);
    this.phase.set(phaseOfRun(op));
    void this.jobs.whenFinished(id).then((job) => this.finished(run, job));
  }

  private onReport(event: MoleReportEvent): void {
    if (this.early) {
      this.early.push(event);
      return;
    }
    if (event.id !== this.run()?.id) {
      return;
    }
    if (event.sections.length) {
      this.sections.set(event.sections);
    }
    if (event.partial) {
      this.lines.update((old) => tailLines(old, event.lines, MAX_LINES));
    } else if (event.report) {
      this.report.set(event.report);
      this.lastPreviewOf = event.id;
      this.cursor.set(tableRows(event.report)[0]?.index ?? 0);
    } else {
      this.lines.set(tailLines([], event.lines, MAX_LINES));
    }
  }

  private async finished(run: Run, job: JobInfo): Promise<void> {
    if (this.run() !== run) {
      return;
    }
    this.run.set(null);
    // a preview ends with the dialog; what the other runs came to is shown on the next opening
    this.unseen = run.op !== 'preview' && !this.isOpen();
    if (run.op === 'clean') {
      // whatever happened: the preview no longer describes the disk
      this.report.set(null);
    }
    if (job.state === 'failed') {
      this.fail(job.summary?.error ?? toFsError(null));
      return;
    }
    if (job.state === 'cancelled') {
      this.cancelled.set(true);
      if (run.op === 'clean') {
        this.phase.set('done');
      } else if (run.op === 'preview' && !run.userCancelled && this.isOpen()) {
        // ended by closing the dialog, which is open again: preview anew
        void this.start('preview');
      } else if (run.op === 'preview') {
        this.phase.set('idle');
      } else {
        void this.check();
      }
      return;
    }
    switch (run.op) {
      case 'clean':
        this.phase.set('done');
        break;
      case 'install':
        // look again: Mole should be there now – then preview. Not behind a closed
        // dialog: the next opening does it.
        this.report.set(null);
        if (this.isOpen()) {
          void this.check();
        } else {
          this.unseen = false;
          this.phase.set('checking');
        }
        break;
      case 'preview':
        await this.takePreview(job.id);
        break;
    }
  }

  /** The preview that just finished – from its report, else from what Rust kept. */
  private async takePreview(jobId: string): Promise<void> {
    if (!this.report() || this.lastPreviewOf !== jobId) {
      const seq = ++this.seq;
      try {
        const status = await this.api.status();
        if (seq !== this.seq) {
          return;
        }
        this.status.set(status);
        this.report.set(status.lastReport);
      } catch (err) {
        if (seq === this.seq) {
          this.fail(toFsError(err));
        }
        return;
      }
    }
    if (this.report()) {
      this.showReport();
    } else {
      this.phase.set('idle');
    }
  }

  private showReport(): void {
    this.phase.set(this.report()?.recognised ? 'preview' : 'previewText');
  }

  private fail(error: FsError): void {
    this.error.set(error);
    this.phase.set('error');
  }

  /** The job whose final report `report` holds. */
  private lastPreviewOf: string | null = null;
}
