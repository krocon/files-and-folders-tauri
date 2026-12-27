import { ClipboardApi } from '../../core/os/clipboard';
import { describeFsError } from '../../core/fs/fs-error';
import { FakeClipboardApi } from '../../../testing/fake-os-api';
import { FsApi } from '../../core/fs/fs-api';
import { SessionApi } from '../../core/session/session-api';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FakeFsApi } from '../../../testing/fs-fixtures';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { RenameApi } from '../../core/rename/rename-api';
import { FakeRenameApi } from '../../../testing/fake-rename-api';
import { FakeFoldersApi } from '../../../testing/fake-folders-api';
import { FoldersApi } from '../../core/folders/folders-api';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { DialogService } from '../../shared/dialog/dialog.service';
import { ConfirmService } from '../../shared/dialog/confirm.service';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { ConflictDialog } from './conflict-dialog';
import { JobListDialog } from './job-list-dialog';
import { JobTable } from './job-table';
import { StubJobTable } from '../../../testing/stub-job-table';

const copy = { kind: 'copy' as const, sources: ['/a/x.txt'], targetDir: '/b' };

describe('job dialogs', () => {
  let api: FakeJobsApi;
  let store: JobsStore;
  let renameApi: FakeRenameApi;

  beforeEach(async () => {
    api = new FakeJobsApi();
    renameApi = new FakeRenameApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: JobsApi, useValue: api },
        // the task list offers "Undo" for rename jobs (MultiRenameStore → workspace)
        { provide: RenameApi, useValue: renameApi },
        { provide: FoldersApi, useValue: new FakeFoldersApi() },
        { provide: FsApi, useValue: new FakeFsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ClipboardApi, useValue: new FakeClipboardApi() },
      ],
    });
    // the GuiExpert Table needs a layout jsdom has not: the job list gets a stub
    TestBed.overrideComponent(JobListDialog, {
      remove: { imports: [JobTable] },
      add: { imports: [StubJobTable] },
    });
    store = TestBed.inject(JobsStore);
    await store.init();
  });

  async function withConflict() {
    const id = await store.start(copy);
    api.emit({
      type: 'conflict',
      id,
      conflict: {
        conflictId: 3,
        kind: 'exists',
        source: '/a/x.txt',
        target: '/b/x.txt',
        sourceMeta: { size: 2048, modifiedMs: 0, isDir: false },
        targetMeta: { size: 10, modifiedMs: 0, isDir: false },
        suggestedName: 'x (1).txt',
      },
    });
    api.emit({ type: 'state', id, state: 'waitingForDecision' });
    TestBed.inject(DialogService).show('conflict');
    const fixture = TestBed.createComponent(ConflictDialog);
    fixture.detectChanges();
    await fixture.whenStable();
    return { id, fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('conflict: alertdialog with both files, Skip is the default', async () => {
    const { el } = await withConflict();
    const dialog = el.querySelector('[role="alertdialog"]')!;
    expect(dialog).not.toBeNull();
    expect(el.querySelectorAll('[role="alertdialog"]')).toHaveLength(1);
    expect(dialog.getAttribute('aria-describedby')).toBe('fnf-conflict-intro');
    expect(el.textContent).toContain('/b/x.txt');
    expect(el.textContent).toContain('2.0 KB');
    const skip = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Skip')!;
    expect(skip.hasAttribute('data-autofocus')).toBe(true);
    // the underlined letter is part of the word: one flex item, so the button's gap cannot split it
    for (const b of el.querySelectorAll('.buttons button')) {
      const items = [...b.childNodes].filter(
        (n) => n.nodeType === Node.ELEMENT_NODE || n.textContent?.trim(),
      );
      expect(items).toHaveLength(1);
    }
    expect([...el.querySelectorAll('.buttons button')].map((b) => b.textContent?.trim())).toEqual([
      'Overwrite',
      'Skip',
      'Rename…',
      'Overwrite if newer',
      'Cancel copying',
    ]);
  });

  it('conflict: Alt+letter answers, "apply to all" is passed on', async () => {
    const { el, fixture, id } = await withConflict();
    (el.querySelector('input[type="checkbox"]') as HTMLInputElement).click();
    fixture.detectChanges();
    el.querySelector('[role="alertdialog"]')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'o', code: 'KeyO', altKey: true, bubbles: true }),
    );
    expect(api.answers).toEqual([
      { id, conflictId: 3, decision: { type: 'overwrite' }, applyToAll: true },
    ]);
    expect(TestBed.inject(DialogService).open()).toBeNull();
  });

  it('conflict: says when the answer did not arrive, and can be answered again', async () => {
    const first = await withConflict();
    const skip = (el: HTMLElement) =>
      [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Skip')!.click();
    api.failResolve = { code: 'server_unreachable', message: '', path: null };
    skip(first.el);
    await first.fixture.whenStable();
    first.fixture.destroy();
    // the workspace opens the dialog again, as a new one
    TestBed.inject(DialogService).show('conflict');
    const again = TestBed.createComponent(ConflictDialog);
    again.detectChanges();
    const el = again.nativeElement as HTMLElement;
    expect(el.querySelector('[role="alert"]')!.textContent).toContain('server does not answer');
    api.failResolve = null;
    skip(el);
    await again.whenStable();
    expect(api.answers).toHaveLength(2);
    expect(store.answerError()).toBeNull();
    expect(TestBed.inject(DialogService).open()).toBeNull();
  });

  it('conflict: rename with a typed name', async () => {
    const { el, fixture, id } = await withConflict();
    [...el.querySelectorAll('button')].find((b) => b.textContent?.includes('ename'))!.click();
    fixture.detectChanges();
    const input = el.querySelector<HTMLInputElement>('.rename input')!;
    expect(input.value).toBe('x (1).txt');
    input.value = 'neu.txt';
    el.querySelector('.rename')!.dispatchEvent(new Event('submit'));
    expect(api.answers[0]).toEqual({
      id,
      conflictId: 3,
      decision: { type: 'rename', newName: 'neu.txt' },
      applyToAll: false,
    });
  });

  it('conflict: a write-protected entry offers delete anyway / skip / cancel deleting', async () => {
    const id = await store.start({ kind: 'delete', paths: ['/a/ro.txt'], mode: 'permanent' });
    api.emit({
      type: 'conflict',
      id,
      conflict: {
        conflictId: 1,
        kind: 'readOnly',
        source: '/a/ro.txt',
        target: '/a/ro.txt',
        sourceMeta: { size: 1, modifiedMs: 0, isDir: false },
        targetMeta: { size: 1, modifiedMs: 0, isDir: false },
        suggestedName: '',
      },
    });
    api.emit({ type: 'state', id, state: 'waitingForDecision' });
    TestBed.inject(DialogService).show('conflict');
    const fixture = TestBed.createComponent(ConflictDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Write-protected');
    expect([...el.querySelectorAll('.buttons button')].map((b) => b.textContent?.trim())).toEqual([
      'Delete anyway',
      'Skip',
      'Cancel deleting',
    ]);
    el.dispatchEvent(new KeyboardEvent('keydown', { altKey: true, code: 'KeyR', bubbles: true }));
    expect(api.answers).toEqual([]); // no "rename" here
    el.dispatchEvent(new KeyboardEvent('keydown', { altKey: true, code: 'KeyD', bubbles: true }));
    expect(api.answers[0]).toMatchObject({ id, conflictId: 1, decision: { type: 'overwrite' } });
  });

  it('conflict: closes itself when the job ends elsewhere (no invisible modal)', async () => {
    const { fixture, id } = await withConflict();
    api.emit({ type: 'state', id, state: 'cancelled' });
    fixture.detectChanges();
    TestBed.tick();
    expect(TestBed.inject(DialogService).open()).toBeNull();
  });

  it('conflict: Esc postpones the question, the job keeps waiting', async () => {
    const { el, id } = await withConflict();
    el.querySelector('[role="alertdialog"]')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
    expect(api.answers).toEqual([]);
    expect(store.conflictToShow()).toBeNull();
    expect(store.pendingConflict()?.id).toBe(id);
  });

  /** The table of the dialog (a stub: the GuiExpert Table needs a layout jsdom has not). */
  function tableOf(fixture: ComponentFixture<JobListDialog>): StubJobTable {
    return fixture.debugElement.query(By.directive(StubJobTable)).componentInstance as StubJobTable;
  }

  it('job list: "Start now" for a waiting task, asks first when it overlaps another one', async () => {
    const first = await store.start(copy);
    api.emit({ type: 'state', id: first, state: 'running' });
    const second = await store.start({ ...copy, targetDir: '/c' });
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const table = tableOf(fixture);
    const row = (id: string) => table.rows().find((r) => r.id === id)!;
    expect(row(first).buttons.map((b) => b.act)).toEqual(['pause', 'cancel']);
    expect(row(second).buttons.map((b) => b.label)).toEqual(['Start now', 'Pause', 'Cancel']);
    // no overlap: starts at once
    table.act.emit({ id: second, act: 'startNow' });
    await fixture.whenStable();
    expect(api.startedNow).toEqual([{ id: second, force: false }]);
    // overlap: the question names the other task; "Start anyway" forces it
    const confirm = TestBed.inject(ConfirmService);
    const dialogs = TestBed.inject(DialogService);
    api.overlapWith = [first];
    table.act.emit({ id: second, act: 'startNow' });
    await fixture.whenStable();
    expect(dialogs.open()).toBe('confirm');
    expect(confirm.request()?.detail).toContain('Copy');
    confirm.answer(true);
    await new Promise((r) => setTimeout(r));
    expect(api.startedNow.at(-1)).toEqual({ id: second, force: true });
    expect(dialogs.open()).toBe('jobs');
    // "Keep waiting": nothing more
    table.act.emit({ id: second, act: 'startNow' });
    await fixture.whenStable();
    confirm.answer(false);
    await new Promise((r) => setTimeout(r));
    expect(api.startedNow.filter((c) => c.force)).toHaveLength(1);
    expect(dialogs.open()).toBe('jobs');
  });

  it('job list: table rows, pause/resume/cancel through the buttons, details, clear finished', async () => {
    const id = await store.start(copy);
    api.emit({ type: 'state', id, state: 'running' });
    api.emit({
      type: 'progress',
      id,
      progress: {
        bytesDone: 30,
        bytesTotal: 60,
        itemsDone: 1,
        itemsTotal: 2,
        current: '/a/x.txt',
        rateBps: 10,
      },
    });
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const table = tableOf(fixture);
    const row = () => table.rows()[0];
    expect(row().status).toBe('Running');
    expect(row().percent).toBe(50);
    expect(row().amount).toBe('30 B of 60 B');
    expect(row().speed).toContain('10 B/s');
    expect(row().current).toBe('/a/x.txt');
    expect(row().buttons.map((b) => b.label)).toEqual(['Pause', 'Cancel']);
    table.act.emit({ id, act: 'pause' });
    expect(api.paused).toEqual([id]);
    api.emit({ type: 'state', id, state: 'paused' });
    fixture.detectChanges();
    // the same slot now resumes (the table gives the focus back to it)
    const toggle = row().buttons[0];
    expect([toggle.label, toggle.slot, toggle.pressed]).toEqual(['Resume', 'toggle', true]);
    table.act.emit({ id, act: 'resume' });
    expect(api.resumed).toEqual([id]);
    table.act.emit({ id, act: 'cancel' });
    expect(api.cancelled).toEqual([id]);
    api.emit({
      type: 'finished',
      id,
      state: 'doneWithErrors',
      summary: {
        itemsDone: 1,
        itemsSkipped: 0,
        itemsFailed: 1,
        bytesDone: 60,
        errors: [
          {
            path: '/a/locked',
            error: { code: 'permission_denied', message: 'denied', path: '/a/locked' },
          },
        ],
        error: null,
        dirSize: null,
      },
    });
    fixture.detectChanges();
    expect(row().status).toBe('Done with errors');
    expect(row().problem).toBe(true);
    expect([row().amount, row().speed]).toEqual(['1 done', '0 skipped · 1 failed']);
    expect(row().buttons.map((b) => b.act)).toEqual(['details']);
    // the task with a problem is shown below the table without a click
    expect(el.querySelector('.errors-title')?.textContent).toContain('1 error');
    expect(el.querySelector('.errors li')?.textContent).toContain('/a/locked');
    [...el.querySelectorAll('button')]
      .find((b) => b.textContent?.trim() === 'Remove finished')!
      .click();
    expect(api.clearCalls).toBe(1);
  });

  it('job list: a finished rename job offers Undo', async () => {
    const id = await store.start({ kind: 'rename', items: [{ path: '/a/x', newName: 'y' }] });
    api.emit({
      type: 'finished',
      id,
      state: 'done',
      summary: {
        itemsDone: 1,
        itemsSkipped: 0,
        itemsFailed: 0,
        bytesDone: 0,
        errors: [],
        error: null,
        dirSize: null,
      },
    });
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const table = tableOf(fixture);
    const undo = () => table.rows()[0].buttons.find((b) => b.act === 'undo');
    expect(undo()).toBeUndefined();
    api.emit({ type: 'undoAvailable', id, available: true });
    fixture.detectChanges();
    expect(undo()?.ariaLabel).toBe('Undo: Rename /a/x → y');
    table.act.emit({ id, act: 'undo' });
    await new Promise((r) => setTimeout(r));
    expect(renameApi.undos).toEqual([id]);
  });

  /** A copy that ended with one failed file (design 048). */
  async function withErrors(state: 'doneWithErrors' | 'failed' = 'doneWithErrors') {
    const id = await store.start(copy);
    api.emit({
      type: 'finished',
      id,
      state,
      summary: {
        itemsDone: state === 'failed' ? 0 : 1,
        itemsSkipped: 0,
        itemsFailed: state === 'failed' ? 0 : 1,
        bytesDone: 0,
        errors:
          state === 'failed'
            ? []
            : [
                {
                  path: '/a/x.txt',
                  error: { code: 'timed_out', message: 'os error 60', path: '/a/x.txt' },
                },
              ],
        error: state === 'failed' ? { code: 'not_found', message: 'gone', path: '/b' } : null,
        dirSize: null,
      },
    });
    api.emit({ type: 'retryAvailable', id, available: true });
    return id;
  }

  it('job list: a task with errors offers Retry in the row and below (design 048)', async () => {
    const id = await withErrors();
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const table = tableOf(fixture);
    const acts = () => table.rows().find((r) => r.id === id)!.buttons;
    expect(acts().map((b) => [b.act, b.slot, b.look])).toEqual([
      ['retry', 'retry', 'primary'],
      ['details', 'details', 'normal'],
    ]);
    expect(acts()[0].ariaLabel).toBe('Retry: Copy /a/x.txt → /b');
    // the timeout is named as such, not as an unreadable folder (E4)
    expect(el.querySelector('.errors li')?.textContent).toContain('timed out');
    const below = el.querySelector<HTMLButtonElement>('.detail button.retry')!;
    expect(below.textContent?.trim()).toBe('Retry failed');
    below.click();
    await new Promise((r) => setTimeout(r));
    fixture.detectChanges();
    expect(api.retried).toEqual([id]);
    const newId = api.started[1].id;
    // the old row stays without Retry; the new task is the chosen one (E1)
    expect(acts().map((b) => b.act)).toEqual(['details']);
    expect(table.selectedId()).toBe(newId);
  });

  it('job list: a click on an error copies it and says so for a moment', async () => {
    await withErrors();
    const clipboard = TestBed.inject(ClipboardApi) as FakeClipboardApi;
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.toast')).toBeNull();
    el.querySelector<HTMLButtonElement>('.errors .copy-error')!.click();
    await new Promise((r) => setTimeout(r));
    fixture.detectChanges();
    const what = describeFsError({ code: 'timed_out', message: '', path: null });
    expect(clipboard.written).toEqual([`/a/x.txt – ${what} (os error 60)`]);
    expect(el.querySelector('.toast')?.textContent).toBe('Error copied to the clipboard');
    // without a clipboard nothing is claimed
    clipboard.fail = true;
    fixture.componentInstance['toast'].set(null);
    el.querySelector<HTMLButtonElement>('.errors .copy-error')!.click();
    await new Promise((r) => setTimeout(r));
    fixture.detectChanges();
    expect(el.querySelector('.toast')).toBeNull();
  });

  it('job list: Retry in the row retries a failed task as a whole', async () => {
    const id = await withErrors('failed');
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.detail button.retry')?.textContent?.trim()).toBe('Retry');
    tableOf(fixture).act.emit({ id, act: 'retry' });
    await new Promise((r) => setTimeout(r));
    expect(api.retried).toEqual([id]);
    expect(api.started[1].spec).toEqual(copy);
  });

  it('job list: a refused retry is reported', async () => {
    const id = await withErrors();
    api.refuseRetry = { code: 'retry_unavailable', message: 'no', path: null };
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    tableOf(fixture).act.emit({ id, act: 'retry' });
    await new Promise((r) => setTimeout(r));
    expect(store.messages()).toEqual([
      'The task could not be retried: This task cannot be retried (any more). (no)',
    ]);
  });

  it('job list: the details show a problem that can still be retried first', async () => {
    const old = await withErrors();
    api.emit({ type: 'retryAvailable', id: old, available: false });
    const fresh = await withErrors();
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    expect(tableOf(fixture).selectedId()).toBe(fresh);
  });

  it('job list: the dialog fills the window, a click on a row shows its details', async () => {
    const a = await store.start(copy);
    const b = await store.start({ kind: 'rename', items: [{ path: '/a/x', newName: 'y' }] });
    api.emit({ type: 'state', id: a, state: 'running' });
    const fixture = TestBed.createComponent(JobListDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.backdrop.fill')).not.toBeNull();
    expect(el.querySelector('.hint')?.textContent).toContain('Click a task');
    tableOf(fixture).rowClick.emit(b);
    fixture.detectChanges();
    expect(el.querySelector('.detail-title')?.textContent).toBe('Rename /a/x → y');
  });
});
