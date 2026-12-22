import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobState, Summary } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { MoleApi } from '../../core/mole/mole-api';
import { MoleOp, MoleReport } from '../../core/mole/mole.models';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi, job } from '../../../testing/fake-jobs-api';
import { FakeMoleApi, moleReport, moleRow, moleStatus } from '../../../testing/fake-mole-api';
import { WorkspaceStore } from '../workspace/workspace.store';
import { MoleStore } from './mole.store';

const tick = () => new Promise<void>((resolve) => setTimeout(resolve));

function summary(code?: string): Summary {
  return {
    itemsDone: 0,
    itemsSkipped: 0,
    itemsFailed: 0,
    bytesDone: 0,
    errors: [],
    error: code ? { code, message: 'x', path: null } : null,
  } as unknown as Summary;
}

describe('MoleStore (design 082)', () => {
  let api: FakeMoleApi;
  let jobsApi: FakeJobsApi;
  let store: MoleStore;
  let dialogs: DialogService;
  const ws = {
    activeSide: signal<'left' | 'right'>('right'),
    calls: [] as string[],
    setActive(side: string) {
      this.calls.push(`active:${side}`);
    },
    requestNavigate(side: string, dir: string | null, cursor: string | null) {
      this.calls.push(`navigate:${side}:${dir}:${cursor}`);
    },
    requestFocus(side: string) {
      this.calls.push(`focus:${side}`);
    },
  };

  const kinds = () => jobsApi.started.map((s) => s.spec.kind);
  const lastId = () => jobsApi.started[jobsApi.started.length - 1].id;
  const finish = (id: string, state: JobState = 'done', code?: string) =>
    jobsApi.emit({ type: 'finished', id, state, summary: summary(code) });
  const report = (id: string, op: MoleOp, r: MoleReport | null, lines: string[] = []) =>
    jobsApi.emit({ type: 'moleReport', id, op, partial: false, report: r, lines, sections: [] });

  /** Opens the dialog with Mole installed and lets the first preview finish. */
  async function previewed(r: MoleReport = moleReport()): Promise<void> {
    store.open();
    await tick();
    report(lastId(), 'preview', r);
    finish(lastId());
    await tick();
  }

  beforeEach(async () => {
    api = new FakeMoleApi();
    jobsApi = new FakeJobsApi();
    ws.calls = [];
    TestBed.configureTestingModule({
      providers: [
        { provide: MoleApi, useValue: api },
        { provide: JobsApi, useValue: jobsApi },
        { provide: WorkspaceStore, useValue: ws },
      ],
    });
    await TestBed.inject(JobsStore).init();
    dialogs = TestBed.inject(DialogService);
    store = TestBed.inject(MoleStore);
  });

  it('opens, finds Mole and starts the preview by itself', async () => {
    store.open();
    expect(dialogs.open()).toBe('mole-clean');
    expect(store.view().phase).toBe('checking');
    await tick();
    expect(kinds()).toEqual(['molePreview']);
    expect(store.view().phase).toBe('scanning');
    jobsApi.emit({
      type: 'progress',
      id: lastId(),
      progress: { ...job('x', { kind: 'molePreview' }).progress, current: 'Developer tools' },
    });
    expect(store.view().section).toBe('Developer tools');
    report(lastId(), 'preview', moleReport());
    finish(lastId());
    await tick();
    expect(store.view().phase).toBe('preview');
    expect(store.view().report?.id).toBe('r1');
    expect(store.view().adminSession).toBe(false);
  });

  it('shows the text when the preview is not recognised', async () => {
    await previewed(moleReport({ recognised: false, rows: [], raw: ['line'] }));
    expect(store.view().phase).toBe('previewText');
  });

  it('shows the last preview again without scanning', async () => {
    api.answer = moleStatus({ lastReport: moleReport({ id: 'kept' }) });
    store.open();
    await tick();
    expect(kinds()).toEqual([]);
    expect(store.view().phase).toBe('preview');
    expect(store.view().report?.id).toBe('kept');
  });

  it('offers the installation and previews after it by itself', async () => {
    api.answer = moleStatus({ state: 'missing', version: null, brew: true });
    store.open();
    await tick();
    expect(store.view().phase).toBe('missing');
    expect(kinds()).toEqual([]);
    api.answer = moleStatus();
    store.install();
    await tick();
    expect(kinds()).toEqual(['moleInstall']);
    expect(store.view().phase).toBe('installing');
    jobsApi.emit({
      type: 'moleReport',
      id: lastId(),
      op: 'install',
      partial: true,
      report: null,
      lines: ['==> Pouring mole'],
      sections: [],
    });
    expect(store.view().lines).toEqual(['==> Pouring mole']);
    finish(lastId());
    await tick();
    expect(api.statusCalls).toBe(2);
    expect(kinds()).toEqual(['moleInstall', 'molePreview']);
    expect(store.view().phase).toBe('scanning');
  });

  it('has no installation without Homebrew, and none for an old Mole', async () => {
    api.answer = moleStatus({ state: 'missing', version: null, brew: false });
    store.open();
    await tick();
    expect(store.view().phase).toBe('missingNoBrew');
    store.install();
    await tick();
    expect(kinds()).toEqual([]);
    api.answer = moleStatus({ state: 'tooOld', version: '1.40.0' });
    store.open();
    await tick();
    expect(store.view().phase).toBe('tooOld');
    expect(kinds()).toEqual([]);
  });

  it('asks before the cleanup and runs it only after the confirmation', async () => {
    await previewed();
    store.askClean();
    expect(store.view().phase).toBe('confirm');
    expect(dialogs.open()).toBe('mole-confirm');
    expect(kinds()).toEqual(['molePreview']);
    store.cancelConfirm();
    expect(store.view().phase).toBe('preview');
    expect(dialogs.open()).toBe('mole-clean');
    store.askClean();
    store.confirmClean();
    await tick();
    expect(kinds()).toEqual(['molePreview', 'moleClean']);
    expect(store.view().phase).toBe('cleaning');
    expect(dialogs.open()).toBe('mole-clean');
    report(lastId(), 'clean', null, ['Space freed: 1KB']);
    finish(lastId());
    await tick();
    expect(store.view().phase).toBe('done');
    expect(store.view().lines).toEqual(['Space freed: 1KB']);
    // the preview is used up: the next cleanup needs a new one
    expect(store.view().report).toBeNull();
  });

  it('does not offer the cleanup when Mole has administrator access (E11)', async () => {
    await previewed(moleReport({ system: 'included' }));
    expect(store.view().adminSession).toBe(true);
    store.askClean();
    expect(store.view().phase).toBe('preview');
    store.confirmClean();
    await tick();
    expect(kinds()).toEqual(['molePreview']);
  });

  it('shows why a run failed', async () => {
    await previewed();
    store.askClean();
    store.confirmClean();
    await tick();
    report(lastId(), 'clean', null, ['sudo session active']);
    finish(lastId(), 'failed', 'mole_admin_session');
    await tick();
    expect(store.view().phase).toBe('error');
    expect(store.view().error?.code).toBe('mole_admin_session');
    expect(store.view().lines).toEqual(['sudo session active']);
  });

  it('shows a refused start as an error', async () => {
    store.open();
    await tick();
    jobsApi.refuse = { code: 'mole_busy', message: 'x', path: null };
    report(lastId(), 'preview', moleReport());
    finish(lastId());
    await tick();
    store.refresh();
    await tick();
    expect(store.view().phase).toBe('error');
    expect(store.view().error?.code).toBe('mole_busy');
  });

  it('closing ends a preview, but never a cleanup', async () => {
    store.open();
    await tick();
    const preview = lastId();
    store.close();
    expect(jobsApi.cancelled).toEqual([preview]);
    expect(dialogs.open()).toBeNull();
    finish(preview, 'cancelled');
    await tick();

    await previewed();
    store.askClean();
    store.confirmClean();
    await tick();
    const clean = lastId();
    store.close();
    expect(jobsApi.cancelled).toEqual([preview]);
    // opened again while it runs: the state of the job, and no second start
    api.answer = moleStatus({ running: 'clean' });
    const before = jobsApi.started.length;
    store.open();
    await tick();
    expect(store.view().phase).toBe('cleaning');
    expect(jobsApi.started.length).toBe(before);
    report(clean, 'clean', null, ['done']);
    finish(clean);
    await tick();
    expect(store.view().phase).toBe('done');
  });

  it('cancels a run on request', async () => {
    await previewed();
    store.askClean();
    store.confirmClean();
    await tick();
    store.cancelRun();
    expect(jobsApi.cancelled).toEqual([lastId()]);
    finish(lastId(), 'cancelled');
    await tick();
    expect(store.view().phase).toBe('done');
    expect(store.view().cancelled).toBe(true);
  });

  it('a cancelled preview leaves the dialog idle with the way to start one', async () => {
    store.open();
    await tick();
    store.cancelRun();
    finish(lastId(), 'cancelled');
    await tick();
    expect(store.view().phase).toBe('idle');
    store.refresh();
    await tick();
    expect(kinds()).toEqual(['molePreview', 'molePreview']);
  });

  it('ignores reports of jobs that are not its current run', async () => {
    await previewed(moleReport({ id: 'mine' }));
    report('j99', 'preview', moleReport({ id: 'foreign' }));
    expect(store.view().report?.id).toBe('mine');
    // a new preview replaces the old one only when it arrives
    store.refresh();
    await tick();
    const second = lastId();
    expect(store.view().phase).toBe('scanning');
    report(second, 'preview', moleReport({ id: 'second' }));
    finish(second);
    await tick();
    expect(store.view().report?.id).toBe('second');
  });

  it('takes the preview from Rust when its report was missed', async () => {
    store.open();
    await tick();
    api.answer = moleStatus({ lastReport: moleReport({ id: 'from-rust' }) });
    finish(lastId());
    await tick();
    expect(store.view().phase).toBe('preview');
    expect(store.view().report?.id).toBe('from-rust');
  });

  it('protects the row under the cursor and previews again', async () => {
    await previewed(moleReport({ rows: [moleRow('/a'), moleRow('/b')] }));
    store.cursor.set(1);
    await store.protect();
    await tick();
    expect(api.protectCalls).toEqual([['r1', 1]]);
    expect(kinds()).toEqual(['molePreview', 'molePreview']);
  });

  it('says so when a row cannot be protected, and stays in the preview', async () => {
    await previewed();
    api.protectError = { code: 'mole_not_protectable', message: 'x', path: '/a' };
    await store.protect();
    await tick();
    expect(store.view().phase).toBe('preview');
    expect(store.view().notice?.code).toBe('mole_not_protectable');
    expect(kinds()).toEqual(['molePreview']);
  });

  it('shows a row in the active panel and closes', async () => {
    await previewed();
    await store.reveal();
    expect(api.locateCalls).toEqual([['r1', 0]]);
    expect(dialogs.open()).toBeNull();
    expect(ws.calls).toEqual([
      'active:right',
      'navigate:right:/Users/demo/Library/Caches:/Users/demo/Library/Caches/a',
      'focus:right',
    ]);
    // the preview is still there when the dialog opens again
    api.answer = moleStatus({ lastReport: moleReport() });
    store.open();
    await tick();
    expect(store.view().phase).toBe('preview');
  });

  it('shows the whitelist in the active panel', async () => {
    api.answer = moleStatus({ whitelistDir: '/Users/demo/.config/mole' });
    await previewed();
    store.revealWhitelist();
    expect(ws.calls).toContain(
      'navigate:right:/Users/demo/.config/mole:/Users/demo/.config/mole/whitelist',
    );
  });

  it('drops the answer of an older check', async () => {
    let release = (): void => undefined;
    api.gate = new Promise<void>((resolve) => (release = resolve));
    api.next = [moleStatus({ state: 'missing', version: null })];
    store.open();
    api.gate = null;
    api.answer = moleStatus({ state: 'tooOld', version: '1.0.0' });
    store.open();
    await tick();
    expect(store.view().phase).toBe('tooOld');
    release();
    await tick();
    expect(store.view().phase).toBe('tooOld');
  });

  it('says what went wrong when Mole cannot be looked for', async () => {
    api.statusError = { code: 'no_backend', message: 'x', path: null };
    store.open();
    await tick();
    expect(store.view().phase).toBe('error');
    expect(store.view().error?.code).toBe('no_backend');
  });

  it('lists the areas Mole has started, to tick them off (Marc, 22.12.2026)', async () => {
    store.open();
    await tick();
    const id = lastId();
    const areas = (sections: string[]) =>
      jobsApi.emit({
        type: 'moleReport',
        id,
        op: 'preview',
        partial: true,
        report: null,
        lines: [],
        sections,
      });
    expect(store.view().sections).toEqual([]);
    areas(['User essentials']);
    areas(['User essentials', 'Browsers']);
    expect(store.view().sections).toEqual(['User essentials', 'Browsers']);
    // an event without areas (older Rust, a line batch) does not empty the list
    jobsApi.emit({
      type: 'moleReport',
      id,
      op: 'preview',
      partial: true,
      report: null,
      lines: ['x'],
      sections: [],
    });
    expect(store.view().sections).toEqual(['User essentials', 'Browsers']);
    report(id, 'preview', moleReport());
    finish(id);
    await tick();
    // the next run starts with an empty list
    store.refresh();
    await tick();
    expect(store.view().sections).toEqual([]);
  });

  it('a new preview ends the one before – also when it fails (review 082 #1)', async () => {
    await previewed(moleReport({ id: 'first' }));
    store.refresh();
    await tick();
    expect(store.view().report).toBeNull();
    finish(lastId(), 'failed', 'mole_failed');
    await tick();
    expect(store.view().phase).toBe('error');
    expect(store.view().report).toBeNull();
    store.askClean();
    expect(store.view().phase).toBe('error');
    expect(kinds()).toEqual(['molePreview', 'molePreview']);
  });

  it('after a failed installation "try again" looks for Mole again (review 082 #4)', async () => {
    api.answer = moleStatus({ state: 'missing', version: null, brew: true });
    store.open();
    await tick();
    store.install();
    await tick();
    finish(lastId(), 'failed', 'brew_failed');
    await tick();
    expect(store.view().phase).toBe('error');
    store.retry();
    await tick();
    // not a preview of a Mole that is not there: the way to install it is back
    expect(kinds()).toEqual(['moleInstall']);
    expect(store.view().phase).toBe('missing');
    // and with Mole there (a failed preview), it previews again
    api.answer = moleStatus();
    store.retry();
    await tick();
    expect(kinds()).toEqual(['moleInstall', 'molePreview']);
  });

  it('shows how a cleanup ended that finished while the dialog was closed (review 082)', async () => {
    await previewed();
    store.askClean();
    store.confirmClean();
    await tick();
    const clean = lastId();
    store.close();
    report(clean, 'clean', null, ['sudo session active']);
    finish(clean, 'failed', 'mole_admin_session');
    await tick();
    const before = jobsApi.started.length;
    store.open();
    await tick();
    // not a new preview over it: first what happened
    expect(store.view().phase).toBe('error');
    expect(store.view().error?.code).toBe('mole_admin_session');
    expect(store.view().lines).toEqual(['sudo session active']);
    expect(jobsApi.started.length).toBe(before);
    // seen once: the next opening starts afresh
    store.close();
    store.open();
    await tick();
    expect(store.view().phase).toBe('scanning');
  });

  it('does not scan behind a closed dialog after an installation (review 082)', async () => {
    api.answer = moleStatus({ state: 'missing', version: null, brew: true });
    store.open();
    await tick();
    store.install();
    await tick();
    store.close();
    api.answer = moleStatus();
    finish(lastId());
    await tick();
    expect(kinds()).toEqual(['moleInstall']);
    // the next opening finds Mole and previews
    store.open();
    await tick();
    expect(kinds()).toEqual(['moleInstall', 'molePreview']);
  });
});
