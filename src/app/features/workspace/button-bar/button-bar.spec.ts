import { JobsApi } from '../../../core/jobs/jobs-api';
import { JobsStore } from '../../../core/jobs/jobs.store';
import { FakeJobsApi } from '../../../../testing/fake-jobs-api';
import { TestBed } from '@angular/core/testing';
import { DialogService } from '../../../shared/dialog/dialog.service';
import { ActionService } from '../../../core/actions/action.service';
import { KeymapApi } from '../../../core/actions/keymap-api';
import { ThemeApi } from '../../../core/theme/theme-api';
import { KeyboardDispatcher } from '../../../core/actions/keyboard-dispatcher';
import { NO_MODIFIERS } from '../../../core/actions/shortcut';
import { SessionApi } from '../../../core/session/session-api';
import { SettingsApi } from '../../../core/settings/settings-api';
import { SettingsStore } from '../../../core/settings/settings.store';
import { FakeKeymapApi } from '../../../../testing/fake-keymap-api';
import { FakeSessionApi } from '../../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../../testing/fake-settings-api';
import { FakeThemeApi } from '../../../../testing/fake-theme-api';
import { registerTerminalActions } from '../../terminal/terminal-actions';
import { TerminalStore } from '../../terminal/terminal.store';
import { DESKTOP, HOST } from '../../../core/host/host';
import { WEB } from '../../../../web/web-host';
import { ButtonBar } from './button-bar';

describe('ButtonBar', () => {
  let jobsApi: FakeJobsApi;
  beforeEach(() => (jobsApi = new FakeJobsApi()));

  async function render(host = DESKTOP) {
    TestBed.configureTestingModule({
      imports: [ButtonBar],
      providers: [
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ThemeApi, useValue: new FakeThemeApi() },
        { provide: JobsApi, useValue: jobsApi },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: HOST, useValue: host },
      ],
    });
    const actions = TestBed.inject(ActionService);
    actions.platform.set('linux');
    const fixture = TestBed.createComponent(ButtonBar);
    fixture.detectChanges();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const labels = () =>
      [...el.querySelectorAll('.functions .fbtn')].map((b) =>
        [...b.children].map((c) => c.textContent?.trim()).join(' '),
      );
    return { fixture, el, labels, actions, keys: TestBed.inject(KeyboardDispatcher) };
  }

  it('shows the default set with shortcut badges, dimmed while the action is missing', async () => {
    const { el, labels } = await render();
    expect(labels()).toEqual([
      'F3 View',
      'F4 Edit',
      'F5 Copy',
      'F6 Move',
      'F7 Create folder',
      'F8 Delete',
    ]);
    const copy = el.querySelectorAll<HTMLButtonElement>('.functions .fbtn')[2];
    expect(copy.getAttribute('aria-disabled')).toBe('true');
    expect(copy.title).toBe('Copy – Coming in prompt 006');
  });

  it('has no buttons for what a browser page cannot do (design 089 E9)', async () => {
    const { el } = await render(WEB);
    expect(el.querySelector('.terminal-toggle')).toBeNull();
    expect(el.querySelector('.start-toggle')).toBeNull();
  });

  it('a browser page starts with View and Edit, Edit being the built-in editor', async () => {
    const { fixture, el, labels, actions, keys } = await render(WEB);
    expect(labels()).toEqual([
      'F3 View',
      'F4 Edit',
      'F5 Copy',
      'F6 Move',
      'F7 Create folder',
      'F8 Delete',
    ]);
    const edit = () => el.querySelectorAll<HTMLButtonElement>('.functions .fbtn')[1];
    let opened = 0;
    actions.register({ OPEN_INTERNAL_EDITOR: { run: () => void opened++ } });
    fixture.detectChanges();
    expect(edit().title).toBe('Edit (F4)');
    edit().click();
    // at once: a browser opens a tab only right in the click
    expect(opened).toBe(1);

    // no button moves while a key is held
    for (const held of [{ shift: true }, { mod: true }, { alt: true }]) {
      keys.held.set({ ...NO_MODIFIERS, ...held });
      fixture.detectChanges();
      expect(labels(), JSON.stringify(held)).toHaveLength(6);
      expect(labels()[0], JSON.stringify(held)).toContain('View');
    }
    keys.held.set({ ...NO_MODIFIERS, shift: true });
    fixture.detectChanges();
    expect(labels().slice(1, 4)).toEqual(['F4 Create file', 'Copy', 'F6 Rename']);
  });

  it('switches the set while Shift is held and shows the badge without Shift', async () => {
    const { fixture, labels, keys } = await render();
    keys.held.set({ ...NO_MODIFIERS, shift: true });
    fixture.detectChanges();
    expect(labels()).toEqual([
      'View',
      'F4 Create file',
      'Copy',
      'F6 Rename',
      'F7 Create folder',
      'F8 Delete permanently',
    ]);
  });

  it('Edit* is the built-in editor while Ctrl, ⌘ or ⌃ is held, still on F4', async () => {
    const { fixture, el, labels, actions, keys } = await render();
    let opened = 0;
    actions.register({ OPEN_INTERNAL_EDITOR: { run: () => void opened++ } });
    const edit = () => el.querySelectorAll<HTMLButtonElement>('.functions .fbtn')[1];
    for (const [platform, held, shortcut] of [
      ['linux', { mod: true }, 'Ctrl+F4'],
      ['windows', { mod: true }, 'Ctrl+F4'],
      ['macos', { mod: true }, '⌘F4'],
      ['macos', { ctrl: true }, '⌘F4'],
    ] as const) {
      actions.platform.set(platform);
      keys.held.set({ ...NO_MODIFIERS, ...held });
      fixture.detectChanges();
      const name = `${platform} ${JSON.stringify(held)}`;
      expect(labels()[1], name).toBe('F4 Edit*');
      expect(labels()[3], name).toBe('F6 Multi rename');
      // the star is explained where there is room for it
      expect(edit().title, name).toBe(`Edit in the built-in editor (${shortcut})`);
    }
    keys.held.set(NO_MODIFIERS);
    fixture.detectChanges();
    expect(labels()[1]).toBe('F4 Edit');
    expect(opened).toBe(0);
  });

  it('macOS: a click with ⌃ held runs the button once, although the system calls it a right click', async () => {
    const { fixture, el, actions, keys } = await render();
    let opened = 0;
    actions.register({ OPEN_INTERNAL_EDITOR: { run: () => void opened++ } });
    const edit = () => el.querySelectorAll<HTMLButtonElement>('.functions .fbtn')[1];
    const mouse = (type: string, init: MouseEventInit) => {
      const evt = new MouseEvent(type, { bubbles: true, cancelable: true, detail: 1, ...init });
      edit().dispatchEvent(evt);
      return evt;
    };
    actions.platform.set('macos');
    keys.held.set({ ...NO_MODIFIERS, ctrl: true });
    fixture.detectChanges();
    expect(mouse('contextmenu', { ctrlKey: true, button: 0 }).defaultPrevented).toBe(true);
    // some engines send a click after it
    mouse('click', { ctrlKey: true, button: 0 });
    expect(opened).toBe(1);
    // a real right click stays one
    mouse('contextmenu', { button: 2 });
    mouse('contextmenu', { ctrlKey: true, button: 2 });
    expect(opened).toBe(1);

    actions.platform.set('linux');
    keys.held.set({ ...NO_MODIFIERS, mod: true });
    fixture.detectChanges();
    mouse('click', { ctrlKey: true, button: 0 });
    expect(opened).toBe(2);
  });

  it('enables and runs a registered action', async () => {
    const { fixture, el, actions } = await render();
    let copies = 0;
    actions.register({ OPEN_COPY_DLG: { run: () => void copies++ } });
    fixture.detectChanges();
    const copy = el.querySelectorAll<HTMLButtonElement>('.functions .fbtn')[2];
    expect(copy.getAttribute('aria-disabled')).toBeNull();
    copy.click();
    await Promise.resolve();
    expect(copies).toBe(1);
  });

  it('🎨 opens the colour scheme picker (design 070)', async () => {
    const { fixture, el, actions } = await render();
    const dialogs = TestBed.inject(DialogService);
    actions.register({ OPEN_THEME_PICKER: { run: () => dialogs.show('theme-picker') } });
    fixture.detectChanges();
    const toggle = el.querySelector<HTMLButtonElement>('.theme-toggle')!;
    expect(toggle.getAttribute('aria-haspopup')).toBe('dialog');
    toggle.click();
    await new Promise((r) => setTimeout(r));
    expect(dialogs.open()).toBe('theme-picker');
  });

  it('Start ▴ left of Actions: badge Alt+S, starter entries above the button (design 032)', async () => {
    const { fixture, el, actions } = await render();
    const ran: string[] = [];
    actions.setExtras(
      [
        {
          id: 'starter:code',
          label: 'VS Code',
          shortcut: 'Alt+Shift+1',
          enabled: () => true,
          run: () => void ran.push('code'),
        },
      ],
      'starter',
    );
    actions.starterTree.set([{ kind: 'item', id: 'starter:code' }]);
    const tools = [...el.querySelectorAll<HTMLButtonElement>('.tools .fbtn')];
    expect(tools[0].classList.contains('terminal-toggle')).toBe(true);
    expect(tools[1].classList.contains('start-toggle')).toBe(true);
    expect(tools[2].classList.contains('actions-toggle')).toBe(true);
    const start = tools[1];
    expect([...start.children].map((c) => c.textContent?.trim())).toEqual(['Alt+S', 'Start', '']);
    expect(start.title).toBe('Starter menu (Alt+S)');
    start.click();
    fixture.detectChanges();
    expect(start.getAttribute('aria-expanded')).toBe('true');
    const menu = el.querySelector('[role="menu"]')!;
    expect(menu.getAttribute('aria-label')).toBe('Starter menu');
    const items = [...menu.querySelectorAll<HTMLElement>('[role="menuitem"]')];
    expect(items.map((i) => i.querySelector('.label, span')?.textContent?.trim())).toEqual([
      'VS Code',
      'Change starter menu…',
    ]);
    expect(items[0].textContent).toContain('Alt+Shift+1');
    items[0].click();
    fixture.detectChanges();
    await new Promise((r) => setTimeout(r));
    expect(ran).toEqual(['code']);
    expect(el.querySelector('[role="menu"]')).toBeNull();
    expect(start.getAttribute('aria-expanded')).toBe('false');
  });

  it('terminal toggle left of Start: icon-only, toggles terminal and reflects aria-pressed', async () => {
    const { fixture, el, actions } = await render();
    const terminal = TestBed.inject(TerminalStore);
    const btn = el.querySelector<HTMLButtonElement>('.terminal-toggle')!;
    expect(btn.textContent?.trim()).toBe('');
    expect(btn.querySelector('i.fa.fa-terminal')).not.toBeNull();
    expect(btn.getAttribute('aria-label')).toBe('Toggle terminal');
    expect(btn.getAttribute('aria-pressed')).toBe('false');
    expect(btn.getAttribute('aria-disabled')).toBe('true');

    registerTerminalActions(actions, terminal);
    fixture.detectChanges();
    expect(btn.getAttribute('aria-disabled')).toBeNull();
    expect(btn.getAttribute('aria-keyshortcuts')).toBe('Ctrl+J');
    expect(btn.title).toBe('Toggle terminal (Ctrl+J)');

    actions.platform.set('macos');
    fixture.detectChanges();
    expect(btn.getAttribute('aria-keyshortcuts')).toBe('⌘J');
    expect(btn.title).toBe('Toggle terminal (⌘J)');

    btn.click();
    await Promise.resolve();
    fixture.detectChanges();
    expect(terminal.visible()).toBe(true);
    expect(btn.getAttribute('aria-pressed')).toBe('true');

    btn.click();
    await Promise.resolve();
    fixture.detectChanges();
    expect(terminal.visible()).toBe(false);
    expect(btn.getAttribute('aria-pressed')).toBe('false');

    TestBed.inject(SettingsStore).set('terminal.enabled', false);
    fixture.detectChanges();
    expect(btn.getAttribute('aria-disabled')).toBe('true');
  });

  it('Actions ▴ shows its shortcut like Start (050); a chord only in the tooltip', async () => {
    const { fixture, el, actions } = await render();
    const btn = el.querySelector<HTMLButtonElement>('.actions-toggle')!;
    expect([...btn.children].map((c) => c.textContent?.trim())).toEqual(['Alt+A', 'Actions', '']);
    expect(btn.title).toBe('Actions (Alt+A)');
    expect(btn.getAttribute('aria-keyshortcuts')).toBe('Alt+A');
    actions.platform.set('macos');
    fixture.detectChanges();
    expect(btn.querySelector('.badge')?.textContent).toBe('⌥A');
    actions.override.set({ OPEN_ACTIONS_MENU: ['Ctrl+K Ctrl+M'] });
    fixture.detectChanges();
    expect(btn.querySelector('.badge')).toBeNull();
    expect(btn.title).toMatch(/^Actions \(.+\)$/);
  });

  it('opens the Actions menu with four columns', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLButtonElement>('.actions-toggle')!.click();
    fixture.detectChanges();
    expect(el.querySelectorAll('[role="menu"] [role="group"]')).toHaveLength(4);
    expect(el.querySelector('.actions-toggle')?.getAttribute('aria-expanded')).toBe('true');
  });

  it('opens the Actions menu by keyboard (OPEN_ACTIONS_MENU, mr OPEN_MENU – 018 J7)', async () => {
    const { fixture, el, actions } = await render();
    await actions.run('OPEN_ACTIONS_MENU');
    fixture.detectChanges();
    expect(el.querySelectorAll('[role="menu"] [role="group"]')).toHaveLength(4);
  });

  it('shows "finished / total" and a progress bar on the Tasks button while jobs run', async () => {
    const { fixture, el } = await render();
    const jobs = TestBed.inject(JobsStore);
    await jobs.init();
    const spec = { kind: 'copy' as const, sources: ['/a'], targetDir: '/b' };
    const tasks = () => el.querySelector<HTMLButtonElement>('[aria-label^="Tasks"]')!;
    expect(tasks().getAttribute('aria-label')).toBe('Tasks');
    expect(tasks().querySelector('.count-badge')).toBeNull();
    await jobs.start(spec);
    await jobs.start(spec);
    jobsApi.emit({
      type: 'progress',
      id: 'j1',
      progress: {
        bytesDone: 50,
        bytesTotal: 100,
        itemsDone: 1,
        itemsTotal: 2,
        current: null,
        rateBps: 0,
      },
    });
    fixture.detectChanges();
    expect(tasks().getAttribute('aria-label')).toBe('Tasks 0 / 2');
    expect((el.querySelector('.task-bar span') as HTMLElement).style.width).toBe('50%');
    // the badge counts the unfinished tasks; no badge without tasks
    expect(tasks().querySelector('.count-badge')!.textContent).toBe('2');
    jobsApi.emit({ type: 'state', id: 'j2', state: 'waitingForDecision' });
    fixture.detectChanges();
    expect(tasks().classList).toContain('attention');
  });

  it('the gear turns while a task runs, not while all wait or are paused', async () => {
    const { fixture, el } = await render();
    const jobs = TestBed.inject(JobsStore);
    await jobs.init();
    const gear = () => el.querySelector('[aria-label^="Tasks"] i.fa-cog')!;
    expect(gear().classList).not.toContain('fa-spin');
    await jobs.start({ kind: 'copy', sources: ['/a'], targetDir: '/b' });
    jobsApi.emit({ type: 'state', id: 'j1', state: 'running' });
    fixture.detectChanges();
    expect(gear().classList).toContain('fa-spin');
    jobsApi.emit({ type: 'state', id: 'j1', state: 'paused' });
    fixture.detectChanges();
    expect(gear().classList).not.toContain('fa-spin');
    jobsApi.emit({ type: 'state', id: 'j1', state: 'running' });
    fixture.detectChanges();
    expect(gear().classList).toContain('fa-spin');
    jobsApi.emit({ type: 'state', id: 'j1', state: 'waitingForDecision' });
    fixture.detectChanges();
    expect(gear().classList).not.toContain('fa-spin');
  });

  it('the word "Tasks" pulses only while a task runs', async () => {
    const { fixture, el } = await render();
    const jobs = TestBed.inject(JobsStore);
    await jobs.init();
    const word = () => el.querySelector('[aria-label^="Tasks"] .label-word')!;
    expect(word().textContent).toBe('Tasks');
    expect(word().classList).not.toContain('pulse');
    await jobs.start({ kind: 'copy', sources: ['/a'], targetDir: '/b' });
    jobsApi.emit({ type: 'state', id: 'j1', state: 'running' });
    fixture.detectChanges();
    expect(word().classList).toContain('pulse');
    expect(el.querySelector('[aria-label^="Tasks"] .count-badge')!.textContent).toBe('1');
    jobsApi.emit({ type: 'state', id: 'j1', state: 'paused' });
    fixture.detectChanges();
    expect(word().classList).not.toContain('pulse');
  });
});
