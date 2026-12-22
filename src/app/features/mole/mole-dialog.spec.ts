import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActionService } from '../../core/actions/action.service';
import { ACTIONS } from '../../core/actions/action-catalog';
import { Platform } from '../../core/actions/platform';
import { ClipboardApi } from '../../core/os/clipboard';
import { FakeClipboardApi } from '../../../testing/fake-os-api';
import { moleReport, moleRow, moleStatus } from '../../../testing/fake-mole-api';
import { stubLayoutApis } from '../../../testing/layout-stubs';
import { MENU_BAR } from '../menus/menu-model';
import { registerMoleActions } from './mole-actions';
import { MoleConfirmDialog } from './mole-confirm-dialog';
import { MoleDialog } from './mole-dialog';
import { MoleView } from './mole-logic';
import { MoleStore } from './mole.store';

const base: MoleView = {
  phase: 'checking',
  status: moleStatus(),
  report: null,
  lines: [],
  sections: [],
  section: null,
  error: null,
  notice: null,
  adminSession: false,
  cancelled: false,
};

function stubStore() {
  const calls: string[] = [];
  const call = (name: string) => () => {
    calls.push(name);
  };
  return {
    calls,
    view: signal<MoleView>(base),
    cursor: signal(0),
    isOpen: signal(true),
    open: call('open'),
    close: call('close'),
    refresh: call('refresh'),
    retry: call('retry'),
    install: call('install'),
    askClean: call('askClean'),
    confirmClean: call('confirmClean'),
    cancelConfirm: call('cancelConfirm'),
    cancelRun: call('cancelRun'),
    protect: call('protect'),
    reveal: call('reveal'),
    revealWhitelist: call('revealWhitelist'),
    openHomepage: call('openHomepage'),
  };
}

describe('Mole dialog (design 082)', () => {
  let store: ReturnType<typeof stubStore>;
  let clipboard: FakeClipboardApi;
  let restoreLayout: () => void;

  beforeEach(() => {
    restoreLayout = stubLayoutApis();
    store = stubStore();
    clipboard = new FakeClipboardApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: MoleStore, useValue: store },
        { provide: ClipboardApi, useValue: clipboard },
      ],
    });
  });

  afterEach(() => restoreLayout());

  function show(view: Partial<MoleView>): ComponentFixture<MoleDialog> {
    store.view.set({ ...base, ...view });
    const fixture = TestBed.createComponent(MoleDialog);
    fixture.detectChanges();
    return fixture;
  }

  const ids = (fixture: ComponentFixture<unknown>): string[] =>
    [...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('button[data-testid]')]
      .map((b) => b.dataset['testid'] ?? '')
      .sort();

  const click = (fixture: ComponentFixture<unknown>, id: string): void => {
    (fixture.nativeElement as HTMLElement)
      .querySelector<HTMLButtonElement>(`button[data-testid="${id}"]`)!
      .click();
    fixture.detectChanges();
  };

  const text = (fixture: ComponentFixture<unknown>): string =>
    (fixture.nativeElement as HTMLElement).textContent ?? '';

  it('has the buttons of each state, and no others', () => {
    const preview = { report: moleReport() };
    const cases: [Partial<MoleView>, string[]][] = [
      [{ phase: 'checking' }, ['mole-close']],
      [{ phase: 'unsupported' }, ['mole-close']],
      [{ phase: 'missing' }, ['mole-close', 'mole-homepage', 'mole-install']],
      [{ phase: 'missingNoBrew' }, ['mole-close', 'mole-copy', 'mole-homepage']],
      [{ phase: 'tooOld' }, ['mole-close', 'mole-copy']],
      [{ phase: 'idle' }, ['mole-close', 'mole-refresh']],
      [{ phase: 'installing' }, ['mole-cancel-run', 'mole-close']],
      // one button: leaving the dialog ends the preview
      [{ phase: 'scanning' }, ['mole-close']],
      [
        { phase: 'preview', ...preview },
        [
          'mole-clean',
          'mole-close',
          'mole-protect',
          'mole-refresh',
          'mole-reveal',
          'mole-whitelist',
        ],
      ],
      [
        { phase: 'previewText', report: moleReport({ recognised: false, rows: [] }) },
        ['mole-clean', 'mole-close', 'mole-refresh'],
      ],
      [{ phase: 'cleaning' }, ['mole-cancel-run', 'mole-close']],
      [{ phase: 'done' }, ['mole-close', 'mole-refresh']],
      [{ phase: 'error' }, ['mole-close', 'mole-refresh']],
    ];
    for (const [view, want] of cases) {
      const fixture = show(view);
      expect(ids(fixture), String(view.phase)).toEqual(want);
      fixture.destroy();
    }
  });

  it('offers the installation only with Homebrew, else the command to copy', async () => {
    const withBrew = show({ phase: 'missing' });
    click(withBrew, 'mole-install');
    expect(store.calls).toEqual(['install']);
    withBrew.destroy();

    const without = show({ phase: 'missingNoBrew' });
    expect(text(without)).toContain('brew install mole');
    click(without, 'mole-copy');
    await Promise.resolve();
    expect(clipboard.written).toEqual(['brew install mole']);
    click(without, 'mole-homepage');
    expect(store.calls).toEqual(['install', 'openHomepage']);
  });

  it('names the version of an old Mole and the way to update it', async () => {
    const fixture = show({
      phase: 'tooOld',
      status: moleStatus({ state: 'tooOld', version: '1.40.0' }),
    });
    expect(text(fixture)).toContain('1.40.0');
    expect(text(fixture)).toContain('brew upgrade mole');
    click(fixture, 'mole-copy');
    await Promise.resolve();
    expect(clipboard.written).toEqual(['brew upgrade mole']);
  });

  it('shows the preview: notes without a path, what is skipped, Mole’s own sum', () => {
    const fixture = show({
      phase: 'preview',
      report: moleReport({
        rows: [moleRow('/a'), moleRow('/b')],
        notes: [{ section: 'Developer tools', text: 'npm cache · would clean' }],
        summary: { spaceText: '27.89GB', items: 44, categories: 4 },
        protected: ['/x', '/y', '/z'],
      }),
    });
    const all = text(fixture);
    expect(all).toContain('Developer tools · npm cache · would clean');
    expect(all).toContain('System caches stay untouched');
    expect(all).toContain('27.89GB');
    expect(all).toContain('44');
    expect(all).toContain('3 patterns protected');
    click(fixture, 'mole-reveal');
    click(fixture, 'mole-protect');
    click(fixture, 'mole-whitelist');
    click(fixture, 'mole-refresh');
    click(fixture, 'mole-clean');
    expect(store.calls).toEqual(['reveal', 'protect', 'revealWhitelist', 'refresh', 'askClean']);
  });

  it('moves the cursor over the rows as they are shown (largest first)', () => {
    const fixture = show({
      phase: 'preview',
      report: moleReport({
        rows: [moleRow('/small', { sizeBytes: 1 }), moleRow('/big', { sizeBytes: 9 })],
      }),
    });
    store.cursor.set(1); // the first row shown is "/big", index 1 in the report
    const grid = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(
      '[data-testid="mole-grid"]',
    )!;
    const key = (k: string) => {
      grid.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
      fixture.detectChanges();
    };
    key('ArrowDown');
    expect(store.cursor()).toBe(0);
    key('ArrowDown');
    expect(store.cursor()).toBe(0);
    key('ArrowUp');
    expect(store.cursor()).toBe(1);
    key('End');
    expect(store.cursor()).toBe(0);
    key('Home');
    expect(store.cursor()).toBe(1);
  });

  it('shows Mole’s text when the preview was not recognised', () => {
    const fixture = show({
      phase: 'previewText',
      report: moleReport({ recognised: false, rows: [], raw: ['➤ Developer tools', '<b>x</b>'] }),
    });
    const pre = (fixture.nativeElement as HTMLElement).querySelector('pre')!;
    expect(pre.textContent).toBe('➤ Developer tools\n<b>x</b>');
    expect(pre.querySelector('b')).toBeNull();
    expect(text(fixture)).toContain('did not recognise');
  });

  it('has no cleanup when Mole may have administrator access (E11)', async () => {
    const fixture = show({
      phase: 'preview',
      report: moleReport({ system: 'included' }),
      adminSession: true,
    });
    expect(ids(fixture)).not.toContain('mole-clean');
    expect(ids(fixture)).toContain('mole-copy');
    expect(text(fixture)).toContain('sudo');
    expect(text(fixture)).not.toContain('System caches stay untouched');
    click(fixture, 'mole-copy');
    await Promise.resolve();
    expect(clipboard.written).toEqual(['mo clean']);
  });

  it('ticks the areas off as a list while Mole scans, and says it is step 1 (Marc)', () => {
    const fixture = show({
      phase: 'scanning',
      sections: ['User essentials', 'App caches', 'Browsers'],
    });
    expect(text(fixture)).toContain('Step 1 of 2');
    expect(text(fixture)).toContain('nothing is deleted');
    const items = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        '[data-testid="mole-steps"] li',
      ),
    ];
    expect(items.map((li) => li.dataset['state'])).toEqual(['done', 'done', 'running']);
    expect(items.map((li) => li.querySelector('.step-name')!.textContent)).toEqual([
      'User essentials',
      'App caches',
      'Browsers',
    ]);
    // a finished area shows a filled circle, not a tick (Marc, 2026-12-22)
    expect(items[0].querySelector('.fa-circle')).not.toBeNull();
    expect(items[2].querySelector('.fa-circle')).toBeNull();
    expect(items.some((li) => li.querySelector('.fa-check') !== null)).toBe(false);
    // the same window size as the preview that follows: no small window first
    expect((fixture.nativeElement as HTMLElement).querySelector('.mole.tall')).not.toBeNull();
    const close = (fixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="mole-close"]',
    )!;
    expect(close.textContent).toContain('Cancel');
  });

  it('shows the areas as done once the cleanup has ended', () => {
    const fixture = show({ phase: 'done', sections: ['A', 'B'], lines: ['x'] });
    const states = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        '[data-testid="mole-steps"] li',
      ),
    ].map((li) => li.dataset['state']);
    expect(states).toEqual(['done', 'done']);
  });

  it('makes "Clean up…" the default of the preview: last, preselected, Enter (Marc)', () => {
    const fixture = show({ phase: 'preview', report: moleReport() });
    const el = fixture.nativeElement as HTMLElement;
    const buttons = [...el.querySelectorAll<HTMLElement>('.buttons button')];
    const clean = el.querySelector<HTMLElement>('[data-testid="mole-clean"]')!;
    expect(buttons[buttons.length - 1]).toBe(clean);
    expect(clean.hasAttribute('data-autofocus')).toBe(true);
    expect(clean.classList.contains('primary')).toBe(true);
    expect(el.querySelectorAll('[data-autofocus]')).toHaveLength(1);
    // the other button leaves without doing it: "Cancel"
    const close = el.querySelector<HTMLElement>('[data-testid="mole-close"]')!;
    expect(close.textContent).toContain('Cancel');
    expect(buttons[buttons.length - 2]).toBe(close);
  });

  it('puts the focus on "Clean up…" when the preview arrives after the scan (Marc)', async () => {
    const fixture = show({ phase: 'scanning', sections: ['A'] });
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLElement>('[data-testid="mole-close"]')!.focus();
    store.view.set({ ...base, phase: 'preview', report: moleReport() });
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));
    expect(document.activeElement).toBe(el.querySelector('[data-testid="mole-clean"]'));
    // a refresh takes the table away: when the new preview is there, so is the default again
    const grid = el.querySelector<HTMLElement>('[data-testid="mole-grid"]')!;
    grid.focus();
    store.view.set({ ...base, phase: 'scanning' });
    fixture.detectChanges();
    store.view.set({ ...base, phase: 'preview', report: moleReport({ id: 'r2' }) });
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));
    expect(document.activeElement).toBe(el.querySelector('[data-testid="mole-clean"]'));
  });

  it('says "Close" where there is nothing to cancel', () => {
    const admin = show({
      phase: 'preview',
      report: moleReport({ system: 'included' }),
      adminSession: true,
    });
    expect(
      (admin.nativeElement as HTMLElement).querySelector('[data-testid="mole-close"]')!.textContent,
    ).toContain('Close');
  });

  it('"try again" after an error looks what is there first', () => {
    const fixture = show({
      phase: 'error',
      error: { code: 'brew_failed', message: 'x', path: null },
    });
    click(fixture, 'mole-refresh');
    expect(store.calls).toEqual(['retry']);
  });

  it('shows the Trash row without a size when Mole names no entries', () => {
    const fixture = show({
      phase: 'preview',
      report: moleReport({
        trashItems: 17,
        rows: [moleRow('/Users/demo/.Trash', { trash: true, sizeBytes: null, sizeText: '' })],
      }),
    });
    const rows = (
      fixture.componentInstance as unknown as { gridRows: () => { path: string; size: string }[] }
    ).gridRows();
    expect(rows).toEqual([
      { section: 'Developer tools', path: '/Users/demo/.Trash  (17 entries)', size: '' },
    ]);
  });

  it('shows where Mole is and what it printed while it runs', () => {
    const fixture = show({ phase: 'cleaning', sections: ['Developer tools'], lines: ['a', 'b'] });
    expect(text(fixture)).toContain('Developer tools');
    expect((fixture.nativeElement as HTMLElement).querySelector('pre')!.textContent).toBe('a\nb');
    click(fixture, 'mole-cancel-run');
    expect(store.calls).toEqual(['cancelRun']);
  });

  it('says that a cancelled cleanup has deleted what it had deleted', () => {
    const fixture = show({ phase: 'done', cancelled: true, lines: ['x'] });
    expect(text(fixture)).toContain('stays deleted');
  });

  it('describes an error by its code, not by Rust’s message', () => {
    const fixture = show({
      phase: 'error',
      error: { code: 'mole_failed', message: 'internal detail', path: null },
      lines: ['boom'],
    });
    expect(text(fixture)).toContain('Mole reported an error.');
    expect(text(fixture)).not.toContain('internal detail');
    expect(text(fixture)).toContain('boom');
  });

  it('shows a remark beside the preview', () => {
    const fixture = show({
      phase: 'preview',
      report: moleReport(),
      notice: { code: 'mole_not_protectable', message: 'x', path: '/a' },
    });
    expect(text(fixture)).toContain('Mole cannot protect this path as a single entry.');
  });

  describe('confirmation', () => {
    function confirm(report = moleReport()): ComponentFixture<MoleConfirmDialog> {
      store.view.set({ ...base, phase: 'confirm', report });
      const fixture = TestBed.createComponent(MoleConfirmDialog);
      fixture.detectChanges();
      return fixture;
    }

    it('makes "Cancel" the button under the keyboard and never Enter the cleanup', () => {
      const fixture = confirm();
      const el = fixture.nativeElement as HTMLElement;
      const cancel = el.querySelector<HTMLElement>('[data-testid="mole-confirm-cancel"]')!;
      const clean = el.querySelector<HTMLElement>('[data-testid="mole-confirm-clean"]')!;
      expect(cancel.hasAttribute('data-autofocus')).toBe(true);
      expect(clean.hasAttribute('data-autofocus')).toBe(false);
      expect(clean.classList.contains('danger')).toBe(true);
      click(fixture, 'mole-confirm-cancel');
      click(fixture, 'mole-confirm-clean');
      expect(store.calls).toEqual(['cancelConfirm', 'confirmClean']);
    });

    it('always says "for good" and that Mole decides again', () => {
      const all = text(confirm());
      expect(all).toContain('for good');
      expect(all).toContain('decides again');
      expect(all).toContain('1KB');
    });

    it('warns about the Trash unless it is protected (E7)', () => {
      expect(text(confirm(moleReport({ trashItems: 12 })))).toContain(
        'empties the Trash (12 entries)',
      );
      expect(text(confirm(moleReport({ trashItems: 1 })))).toContain('(1 entry)');
      expect(text(confirm())).toContain('if it is not empty by then');
      const kept = text(confirm(moleReport({ trashItems: 12, trashProtected: true })));
      expect(kept).not.toContain('empties the Trash');
    });

    it('says when Mole runs other programs', () => {
      expect(text(confirm())).not.toContain('other programs');
      expect(text(confirm(moleReport({ runsTools: true })))).toContain('other programs');
    });
  });

  describe('action and menu', () => {
    function actions(platform: Platform) {
      const registered: Record<string, { run: () => void }> = {};
      const service = {
        platform: signal<Platform>(platform),
        register(handlers: Record<string, { run: () => void }>) {
          Object.assign(registered, handlers);
          return () => undefined;
        },
      };
      return { service: service as unknown as ActionService, registered };
    }

    it('has a handler on macOS only', () => {
      for (const platform of ['windows', 'linux'] as const) {
        const a = actions(platform);
        registerMoleActions(a.service, store as unknown as MoleStore);
        expect(Object.keys(a.registered), platform).toEqual([]);
      }
      const mac = actions('macos');
      registerMoleActions(mac.service, store as unknown as MoleStore);
      expect(Object.keys(mac.registered)).toEqual(['OPEN_MOLE_CLEAN_DLG']);
      mac.registered['OPEN_MOLE_CLEAN_DLG'].run();
      expect(store.calls).toEqual(['open']);
    });

    it('is in the category that an MCP client’s view change holds back', () => {
      expect(ACTIONS.OPEN_MOLE_CLEAN_DLG.category).toBe('files');
    });

    it('is in the menu "Commands" after "Clean folders…", for macOS only', () => {
      const items = MENU_BAR.find((m) => m.id === 'commands')!.items;
      const at = items.indexOf('OPEN_DELETE_EMPTY_FOLDERS_DLG');
      expect(items[at + 1]).toEqual({ when: 'macos', items: ['OPEN_MOLE_CLEAN_DLG'] });
      const plain = JSON.stringify(MENU_BAR.map((m) => m.items));
      expect(plain.match(/OPEN_MOLE_CLEAN_DLG/g)).toHaveLength(1);
    });
  });
});
