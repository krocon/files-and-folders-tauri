// @ts-expect-error -- node types are not part of the app's tsconfig; vitest runs in node
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { TestBed } from '@angular/core/testing';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { DispatchEvent, KeyboardDispatcher } from '../../core/actions/keyboard-dispatcher';
import { FsApi } from '../../core/fs/fs-api';
import { JobsApi } from '../../core/jobs/jobs-api';
import { McpGuardService } from '../../core/mcp/mcp-guard.service';
import { ClipboardApi } from '../../core/os/clipboard';
import { OsApi } from '../../core/os/os-api';
import { SessionApi } from '../../core/session/session-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { TerminalApi } from '../../core/terminal/terminal-api';
import { ThemeApi } from '../../core/theme/theme-api';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeClipboardApi, FakeOsApi } from '../../../testing/fake-os-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeTerminalApi } from '../../../testing/fake-terminal-api';
import { FakeThemeApi } from '../../../testing/fake-theme-api';
import { entry, FakeFsApi } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { WorkspaceStore } from '../workspace/workspace.store';
import { registerTerminalActions } from './terminal-actions';
import { MAX_PANES } from './terminal-logic';
import { TerminalPanel } from './terminal-panel';
import { TerminalStore } from './terminal.store';

const flush = () => new Promise((r) => setTimeout(r));

/** All .ts files below a folder (for the import rules). */
function sources(dirPath: string): string[] {
  const out: string[] = [];
  for (const name of readdirSync(dirPath) as string[]) {
    const p = `${dirPath}/${name}`;
    if (statSync(p).isDirectory()) {
      out.push(...sources(p));
    } else if (p.endsWith('.ts')) {
      out.push(p);
    }
  }
  return out;
}

describe('terminal field (design 080)', () => {
  let api: FakeTerminalApi;
  let actions: ActionService;
  let store: TerminalStore;
  let ws: WorkspaceStore;
  let left: FileBrowserStore;
  let listing: Record<string, unknown>;

  beforeEach(async () => {
    api = new FakeTerminalApi();
    listing = {};
    const fsApi = new FakeFsApi();
    fsApi.handler = (path?: string) =>
      Promise.resolve({
        path: path ?? '/src',
        parent: '/',
        segments: [{ name: '/', path: '/' }],
        entries: [entry('b.txt', { path: `${path ?? '/src'}/b.txt` })],
        unreadableEntries: 0,
        ...listing,
      });
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: fsApi },
        { provide: JobsApi, useValue: new FakeJobsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: OsApi, useValue: new FakeOsApi() },
        { provide: ClipboardApi, useValue: new FakeClipboardApi() },
        { provide: ThemeApi, useValue: new FakeThemeApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: TerminalApi, useValue: api },
      ],
    });
    actions = TestBed.inject(ActionService);
    actions.platform.set('linux');
    store = TestBed.inject(TerminalStore);
    ws = TestBed.inject(WorkspaceStore);
    left = TestBed.runInInjectionContext(() => new FileBrowserStore());
    const right = TestBed.runInInjectionContext(() => new FileBrowserStore());
    ws.registerPanel('left', { store: left, controller: () => undefined });
    ws.registerPanel('right', { store: right, controller: () => undefined });
    registerTerminalActions(actions, store);
    await left.load('/src');
    await right.load('/target');
  });

  /** Renders the field as the workspace does while it is mounted. */
  async function panel() {
    const fixture = TestBed.createComponent(TerminalPanel);
    const settle = async () => {
      fixture.detectChanges();
      await fixture.whenStable();
      await flush();
      fixture.detectChanges();
    };
    await settle();
    return { fixture, el: fixture.nativeElement as HTMLElement, settle };
  }

  // ---- rules of the security model (E5) ----

  it('only the terminal field imports TerminalApi, and nobody calls the commands around it', () => {
    const app = sources('src').filter(
      (f) => !f.endsWith('.spec.ts') && !f.startsWith('src/testing/'),
    );
    const importers = app
      .filter((f) => /terminal-api['"]/.test(readFileSync(f, 'utf8')))
      .filter((f) => !f.endsWith('core/terminal/terminal-api.ts'));
    expect(importers).toEqual(['src/app/features/terminal/terminal-panel.ts']);
    const direct = app
      .filter((f) => !f.endsWith('core/terminal/terminal-api.ts'))
      .filter((f) => /['"]terminal_(spawn|write|close|resize)['"]/.test(readFileSync(f, 'utf8')));
    expect(direct).toEqual([]);
  });

  it('the contract carries no program, argument or environment', () => {
    const models = readFileSync('src/app/core/terminal/terminal.models.ts', 'utf8') as string;
    const request = models.slice(models.indexOf('export interface TerminalSpawn'));
    const body = request.slice(0, request.indexOf('}'));
    expect(body).toMatch(/profileId\?/);
    expect(body).not.toMatch(/\b(command|program|args|argv|env|shell)\b\??:/);
  });

  it('no MCP code knows the terminal', () => {
    const mcp = sources('src/app/features/mcp')
      .concat(sources('src/app/core/mcp'))
      .filter((f) => !f.endsWith('.spec.ts'))
      .filter((f) => /terminal/i.test(readFileSync(f, 'utf8')));
    expect(mcp).toEqual([]);
  });

  it('nothing in the output is clickable, and no clipboard or link add-on is loaded (E9, E10)', () => {
    const view = readFileSync('src/app/features/terminal/terminal-view.ts', 'utf8') as string;
    expect(view).toMatch(
      /linkHandler: \{ activate: \(\) => undefined, allowNonHttpProtocols: false \}/,
    );
    const all = sources('src/app')
      .filter((f) => !f.endsWith('.spec.ts'))
      .map((f) => readFileSync(f, 'utf8') as string)
      .join('\n');
    expect(all).not.toMatch(/from '@xterm\/addon-(web-links|clipboard)'|registerLinkProvider\(/);
  });

  // ---- store ----

  it('TOGGLE_TERMINAL shows the field with one shell in the folder of the active panel, then hides it', async () => {
    expect(store.visible()).toBe(false);
    expect(store.mounted()).toBe(false);
    await actions.run('TOGGLE_TERMINAL');
    expect(store.visible()).toBe(true);
    expect(store.tabs().length).toBe(1);
    expect(store.activePane()?.startDir).toBe('/src');
    expect(store.activePane()?.state).toBe('starting');
    await actions.run('TOGGLE_TERMINAL');
    expect(store.visible()).toBe(false);
    // hidden, but the shell is still there – and so is the field
    expect(store.tabs().length).toBe(1);
    expect(store.mounted()).toBe(true);
    expect(ws.terminal().visible).toBe(false);
  });

  it('a panel without a local folder starts the shell in the home folder (no path sent)', async () => {
    listing = { archive: { archivePath: '/src/a.zip', inner: '', format: 'zip' } };
    await left.load('/src/a.zip');
    store.show();
    expect(store.activePane()?.startDir).toBeUndefined();
    expect(store.canCdHere()).toBe(false);
  });

  it('follows terminal.enabled: nothing shows, no action runs', async () => {
    TestBed.inject(SettingsStore).set('terminal.enabled', false);
    expect(actions.state('TOGGLE_TERMINAL')).not.toBe('ready');
    store.show();
    store.newTab();
    expect(store.visible()).toBe(false);
    expect(store.tabs().length).toBe(0);
  });

  it('switching the terminal off ends the shells and leaves no pane behind (review 080 #3)', async () => {
    store.show();
    const { fixture, settle } = await panel();
    expect(store.activePane()?.state).toBe('running');
    store.focused.set(true);
    TestBed.inject(SettingsStore).set('terminal.enabled', false);
    await settle();
    expect(store.mounted()).toBe(false);
    fixture.destroy(); // as the workspace's @if does
    expect(api.closed).toEqual(['pty-1']);
    expect(store.tabs()).toEqual([]);
    expect(store.focused()).toBe(false);
    TestBed.inject(SettingsStore).set('terminal.enabled', true);
    expect(store.tabs()).toEqual([]);
  });

  it('never has more shells than Rust allows; split puts a second one beside the active', () => {
    store.show();
    store.split();
    expect(store.activeTab()?.panes.length).toBe(2);
    expect(store.canSplit()).toBe(false);
    for (let i = 0; i < MAX_PANES + 3; i++) {
      store.newTab();
    }
    expect(store.panes().length).toBe(MAX_PANES);
    expect(store.notice()).not.toBe('');
  });

  it('starts no shell while an MCP client has just changed the view', () => {
    store.show();
    const before = store.panes().length;
    TestBed.inject(McpGuardService).changed('left', 'client');
    store.newTab();
    expect(store.panes().length).toBe(before);
  });

  it('closing the last terminal hides the field; a shell that ends cleanly closes its pane', () => {
    store.show();
    const first = store.activePane()!.id;
    store.split();
    const second = store.activePane()!.id;
    store.exited(second, 0);
    expect(store.panes().map((p) => p.id)).toEqual([first]);
    store.exited(first, 3);
    expect(store.activePane()?.state).toBe('exited');
    expect(store.activePane()?.exitCode).toBe(3);
    store.closeAll();
    expect(store.visible()).toBe(false);
    expect(store.mounted()).toBe(false);
  });

  it('the height stays within its limits and lands in the session', () => {
    store.setHeight(10);
    expect(ws.terminal().height).toBe(120);
    store.setHeight(5000, 900);
    expect(ws.terminal().height).toBeLessThanOrEqual(600);
  });

  // ---- field ----

  it('starts a shell with profile, folder and size only – once the screen knows its size', async () => {
    store.show();
    await panel();
    expect(api.spawned).toEqual([{ profileId: undefined, cwd: '/src', cols: 80, rows: 24 }]);
    expect(Object.keys(api.spawned[0]).sort()).toEqual(['cols', 'cwd', 'profileId', 'rows']);
    expect(store.activePane()?.state).toBe('running');
    expect(store.activePane()?.shell).toBe('zsh');
  });

  it('after a restart the field is back without a shell – only the button starts one (E14)', async () => {
    ws.terminal.set({ visible: true, height: 300 });
    const { el, settle } = await panel();
    expect(api.spawned).toEqual([]);
    const start = el.querySelector('.empty button') as HTMLButtonElement;
    start.click();
    await settle();
    expect(api.spawned.length).toBe(1);
  });

  it('title and folder come from the shell; the tab shows the title', async () => {
    store.show();
    const { el, settle } = await panel();
    api.emit('pty-1', { title: 'vim notes.txt', cwd: '/src/sub' });
    await settle();
    expect(el.querySelector('[role="tab"]')?.textContent).toContain('vim notes.txt');
    expect(store.activePane()?.cwd).toBe('/src/sub');
  });

  it('TERMINAL_CD_HERE writes a quoted cd without a line end', async () => {
    store.show();
    const { settle } = await panel();
    await actions.run('TERMINAL_CD_HERE');
    await settle();
    expect(api.written).toEqual([{ sessionId: 'pty-1', data: "cd '/src'" }]);
    expect(api.written[0].data).not.toMatch(/[\r\n]/);
  });

  it('runPackageScript opens a new tab in the manifest folder and executes the Rust-quoted script', async () => {
    api.packageManager = 'pnpm';
    expect(store.runPackageScript('/proj/package.json', '/proj', 'build')).toBe(true);
    expect(store.visible()).toBe(true);
    expect(store.activePane()?.startDir).toBe('/proj');
    const { settle } = await panel();
    await settle();
    expect(api.spawned).toEqual([{ profileId: undefined, cwd: '/proj', cols: 80, rows: 24 }]);
    expect(api.written).toEqual([{ sessionId: 'pty-1', data: 'pnpm run build\r' }]);
  });

  it('closing a tab, all tabs or the field itself ends the shells', async () => {
    store.show();
    const { fixture, settle } = await panel();
    store.newTab('bash');
    await settle();
    expect(api.spawned[1].profileId).toBe('bash');
    store.closeTab(store.tabs()[0].id);
    await settle();
    expect(api.closed).toEqual(['pty-1']);
    store.newTab();
    await settle();
    fixture.destroy();
    expect(api.closed.sort()).toEqual(['pty-1', 'pty-2', 'pty-3']);
  });

  it('a shell that ends is closed in Rust; a failed start shows the reason and can be retried', async () => {
    api.spawnError = { code: 'terminal_spawn_failed', message: 'x', path: null };
    store.show();
    const { el, settle } = await panel();
    expect(store.activePane()?.state).toBe('failed');
    expect(el.querySelector('.ended')?.textContent).toContain('could not be started');
    (el.querySelector('.ended button') as HTMLButtonElement).click();
    await settle();
    expect(store.activePane()?.state).toBe('running');
    api.emit('pty-1', { exited: true, exitCode: 2 });
    await settle();
    expect(api.closed).toEqual(['pty-1']);
    expect(el.querySelector('.ended')?.textContent).toContain('exit code 2');
  });

  it('a shell that dies before its start is answered stays ended and is closed (review 080 #6)', async () => {
    let answer: (() => void) | undefined;
    const spawn = api.spawn.bind(api);
    api.spawn = (request, onChunk) => {
      const info = spawn(request, onChunk);
      return new Promise((resolve) => {
        answer = () => void info.then(resolve);
      });
    };
    store.show();
    const { settle } = await panel();
    api.emit('pty-1', { exited: true, exitCode: 127 });
    answer?.();
    await settle();
    expect(store.activePane()?.state).toBe('exited');
    expect(api.closed).toEqual(['pty-1']);
  });

  it('tabs follow the tab pattern: one is selected, Delete closes', async () => {
    store.show();
    store.newTab();
    const { el, settle } = await panel();
    const tabs = [...el.querySelectorAll<HTMLElement>('[role="tab"]')];
    expect(tabs.map((t) => t.getAttribute('aria-selected'))).toEqual(['false', 'true']);
    expect(tabs.map((t) => t.getAttribute('tabindex'))).toEqual(['-1', '0']);
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'Delete', bubbles: true }));
    await settle();
    expect(el.querySelectorAll('[role="tab"]').length).toBe(1);
  });

  // ---- keys (E11) ----

  it('in a terminal screen only the way out and the palette run; every other key stays with the shell', () => {
    const keys = TestBed.inject(KeyboardDispatcher);
    const ran: string[] = [];
    actions.register({
      OPEN_COPY_DLG: { run: () => void ran.push('OPEN_COPY_DLG') },
      RELOAD_DIR: { run: () => void ran.push('RELOAD_DIR') },
    });
    document.body.innerHTML = '<div data-terminal-screen><textarea></textarea></div>';
    const target = document.querySelector('textarea');
    const press = (key: string, code: string, mods: Partial<DispatchEvent> = {}) => {
      let prevented = false;
      const id = keys.handle({
        key,
        code,
        ctrlKey: false,
        metaKey: false,
        altKey: false,
        shiftKey: false,
        repeat: false,
        target,
        preventDefault: () => (prevented = true),
        stopPropagation: () => undefined,
        ...mods,
      });
      return { id, prevented };
    };
    expect(press('F5', 'F5')).toEqual({ id: null, prevented: false });
    expect(press('r', 'KeyR', { ctrlKey: true })).toEqual({ id: null, prevented: false });
    expect(press('Escape', 'Escape')).toEqual({ id: null, prevented: false });
    expect(ran).toEqual([]);
    expect(press('j', 'KeyJ', { ctrlKey: true })).toEqual({
      id: 'TOGGLE_TERMINAL',
      prevented: true,
    });
    expect(press('J', 'KeyJ', { ctrlKey: true, shiftKey: true }).id).toBe('FOCUS_TERMINAL');
  });
});
