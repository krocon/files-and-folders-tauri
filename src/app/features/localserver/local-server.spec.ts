import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { setLanguage } from '../../core/i18n/i18n';
import { JobsApi } from '../../core/jobs/jobs-api';
import { LocalServerApi } from '../../core/localserver/local-server-api';
import { LocalServerInfo } from '../../core/localserver/local-server.models';
import { MenuApi } from '../../core/menu/menu-api';
import { ClipboardApi } from '../../core/os/clipboard';
import { SessionApi } from '../../core/session/session-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { ThemeApi } from '../../core/theme/theme-api';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeLocalServerApi } from '../../../testing/fake-local-server-api';
import { FakeMenuApi } from '../../../testing/fake-menu-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeThemeApi } from '../../../testing/fake-theme-api';
import { dir, entry, FakeFsApi, listing } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { MenuService } from '../menus/menu.service';
import { ButtonBar } from '../workspace/button-bar/button-bar';
import { WorkspaceStore } from '../workspace/workspace.store';
import { registerLocalServerActions } from './local-server-actions';
import {
  buildServerMenuItems,
  contextServerTarget,
  isHtmlEntry,
  parseServerMenuChoice,
  resolveServerTarget,
} from './local-server-logic';
import { LocalServerStore } from './local-server.store';
import { LOCAL_SERVER_EN } from './local-server-texts';

class FakeClipboardApi extends ClipboardApi {
  readonly written: string[] = [];
  async writeText(text: string): Promise<void> {
    this.written.push(text);
  }
  async readText(): Promise<string> {
    return this.written.at(-1) ?? '';
  }
}

describe('local server logic', () => {
  it('recognises .html and .htm files (and symlinks to files), ignoring folders and other files', () => {
    expect(isHtmlEntry(entry('index.html'))).toBe(true);
    expect(isHtmlEntry(entry('DEMO.HTM'))).toBe(true);
    expect(
      isHtmlEntry({
        ...entry('link.html'),
        kind: 'symlink',
        targetKind: 'file',
      }),
    ).toBe(true);
    expect(isHtmlEntry(entry('styles.css'))).toBe(false);
    expect(isHtmlEntry(dir('index.html'))).toBe(false);
  });

  it('shows context-menu items only on local HTML files and local folders', () => {
    expect(
      contextServerTarget({
        kind: 'file',
        entry: entry('index.html', { path: '/work/css/index.html' }),
        currentDir: '/work/css',
        inArchive: false,
      }),
    ).toEqual({ path: '/work/css/index.html', matchRootDir: '/work/css' });

    expect(
      contextServerTarget({
        kind: 'file',
        entry: entry('main.css', { path: '/work/css/main.css' }),
        currentDir: '/work/css',
        inArchive: false,
      }),
    ).toBeNull();

    expect(
      contextServerTarget({
        kind: 'folder',
        entry: dir('css', { path: '/work/css' }),
        currentDir: '/work',
        inArchive: false,
      }),
    ).toEqual({ path: '/work/css', matchRootDir: '/work/css' });

    expect(
      contextServerTarget({
        kind: 'file',
        entry: entry('index.html', { path: '/work/css/index.html' }),
        currentDir: '/work/css',
        inArchive: true,
      }),
    ).toBeNull();

    expect(
      contextServerTarget({
        kind: 'file',
        entry: entry('index.html', { path: 'remote://srv/site/index.html' }),
        currentDir: 'remote://srv/site',
        inArchive: false,
      }),
    ).toBeNull();
  });

  it('falls back to the current local folder for palette/menu invocations on non-HTML rows', () => {
    expect(
      resolveServerTarget({
        entry: entry('main.css', { path: '/work/css/main.css' }),
        currentDir: '/work/css',
        isResultTab: false,
        inArchive: false,
      }),
    ).toEqual({ path: '/work/css', matchRootDir: '/work/css' });
  });

  it('builds a flat menu for one server and submenus + Stop all for multiple servers', () => {
    const s1: LocalServerInfo = {
      id: 'srv-1',
      rootDir: '/work/css',
      folderName: 'css',
      port: 51001,
      url: 'http://127.0.0.1:51001/',
      lastUrl: 'http://127.0.0.1:51001/index.html',
    };
    const s2: LocalServerInfo = {
      id: 'srv-2',
      rootDir: '/work/docs',
      folderName: 'docs',
      port: 51002,
      url: 'http://127.0.0.1:51002/',
      lastUrl: 'http://127.0.0.1:51002/',
    };

    const single = buildServerMenuItems([s1], LOCAL_SERVER_EN);
    expect(single[0]).toMatchObject({ heading: true, label: 'css · :51001' });
    expect(single.map((i) => i.id)).toEqual([
      'h:localserver:srv-1',
      'localserver:open:srv-1',
      'localserver:copy:srv-1',
      'localserver:goto:srv-1',
      '-localserver:srv-1',
      'localserver:stop:srv-1',
    ]);

    const multi = buildServerMenuItems([s1, s2], LOCAL_SERVER_EN);
    expect(multi.map((i) => i.id)).toEqual([
      'sub:localserver:srv-1',
      'sub:localserver:srv-2',
      '-localserver:all',
      'localserver:stopAll',
    ]);
    expect(multi[0].children?.map((c) => c.id)).toContain('localserver:stop:srv-1');
    expect(parseServerMenuChoice('localserver:copy:srv-2')).toEqual({ kind: 'copy', id: 'srv-2' });
    expect(parseServerMenuChoice('localserver:stopAll')).toEqual({ kind: 'stopAll' });
  });
});

describe('LocalServerStore, context menu & ButtonBar indicator', () => {
  let api: FakeLocalServerApi;
  let clipboard: FakeClipboardApi;
  let store: LocalServerStore;
  let actions: ActionService;
  let ws: WorkspaceStore;
  let menus: MenuService;

  beforeEach(() => {
    api = new FakeLocalServerApi();
    clipboard = new FakeClipboardApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: LocalServerApi, useValue: api },
        { provide: ClipboardApi, useValue: clipboard },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: MenuApi, useValue: new FakeMenuApi() },
        { provide: JobsApi, useValue: new FakeJobsApi() },
        { provide: FsApi, useValue: new FakeFsApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: SettingsApi, useValue: new FakeSettingsApi() },
        { provide: ThemeApi, useValue: new FakeThemeApi() },
      ],
    });
    actions = TestBed.inject(ActionService);
    actions.platform.set('linux');
    ws = TestBed.inject(WorkspaceStore);
    store = TestBed.inject(LocalServerStore);
    menus = TestBed.inject(MenuService);
    registerLocalServerActions(actions, store);
  });

  afterEach(() => setLanguage('en'));

  function mountPanel(path: string, rows: ReturnType<typeof entry>[]) {
    const panelStore = TestBed.runInInjectionContext(() => new FileBrowserStore());
    panelStore.listing.set(listing(path, rows));
    let cursor: string | null = rows[0]?.path ?? null;
    const controller = {
      displayedEntries: () => rows,
      rowAt: (i: number) => rows[i],
      cursorEntry: () => rows.find((r) => r.path === cursor) ?? null,
      moveCursorTo: (p: string) => {
        cursor = p;
        panelStore.setCursor(p);
        return true;
      },
    };
    ws.registerPanel('left', { store: panelStore, controller: () => controller as never });
    return panelStore;
  }

  it('starts from HTML context menu, exposes Stop item while running, and stops via action', async () => {
    mountPanel('/work/css', [
      entry('index.html', { path: '/work/css/index.html' }),
      entry('main.css', { path: '/work/css/main.css' }),
    ]);

    // Non-HTML file does not show local server entries.
    menus.openFromPointer('left', 1, 10, 20);
    expect(menus.context()?.items.some((i) => i.id === 'LOCAL_SERVER_OPEN')).toBe(false);

    // HTML file shows Open in local web server right under Open.
    menus.openFromPointer('left', 0, 10, 20);
    const itemsBefore = menus.context()?.items ?? [];
    expect(itemsBefore.map((i) => i.id).slice(0, 3)).toEqual([
      'NAVIGATE_OPEN',
      'LOCAL_SERVER_OPEN',
      'OPEN_VIEW_DLG',
    ]);
    expect(itemsBefore.some((i) => i.id === 'LOCAL_SERVER_STOP')).toBe(false);

    await actions.run('LOCAL_SERVER_OPEN');
    expect(api.startedPaths).toEqual(['/work/css/index.html']);
    expect(store.servers()).toHaveLength(1);
    const srv = store.servers()[0];
    expect(srv.port).toBe(51001);

    // Once running, context menu shows port and a Stop entry.
    const itemsWhile = menus.context()?.items ?? [];
    expect(itemsWhile.find((i) => i.id === 'LOCAL_SERVER_OPEN')?.label).toContain(':51001');
    expect(itemsWhile.find((i) => i.id === 'LOCAL_SERVER_STOP')?.label).toContain(':51001');

    // Copy URL and navigate to folder work via menu choices.
    await store.runMenuChoice(`localserver:copy:${srv.id}`);
    expect(clipboard.written).toEqual(['http://127.0.0.1:51001/index.html']);
    await store.runMenuChoice(`localserver:open:${srv.id}`);
    expect(api.openedIds).toEqual([srv.id]);
    await store.runMenuChoice(`localserver:goto:${srv.id}`);
    expect(ws.navigateRequest()?.path).toBe('/work/css');

    await actions.run('LOCAL_SERVER_STOP');
    expect(api.stoppedIds).toEqual([srv.id]);
    expect(store.servers()).toEqual([]);
  });

  it('shows indicator chip + 1-click stop button for 1 server, and grouped popup for 2+ servers', async () => {
    const fixture = TestBed.createComponent(ButtonBar);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    // Hidden when no server is running.
    expect(el.querySelector('[data-testid="local-server-indicator"]')).toBeNull();

    await store.start('/work/css/index.html');
    fixture.detectChanges();

    const indicator = el.querySelector('[data-testid="local-server-indicator"]')!;
    expect(indicator).not.toBeNull();
    expect(indicator.querySelector('.server-name')?.textContent?.trim()).toBe('css :51001');
    const stopBtn = el.querySelector<HTMLButtonElement>('[data-testid="local-server-stop"]')!;
    expect(stopBtn).not.toBeNull();

    // Opening the chip popup shows the actions for the single server.
    el.querySelector<HTMLButtonElement>('.server-toggle')!.click();
    fixture.detectChanges();
    const menu = el.querySelector('[role="menu"]')!;
    expect(menu.getAttribute('aria-label')).toBe('Local web server');
    expect(menu.textContent).toContain('Open in browser');
    expect(menu.textContent).toContain('Copy URL');
    expect(menu.textContent).toContain('Stop server');

    // Starting a second server switches the chip to count mode without the single stop button.
    await store.start('/work/docs');
    fixture.detectChanges();
    expect(indicator.querySelector('.server-name')?.textContent?.trim()).toBe('2 servers');
    expect(el.querySelector('[data-testid="local-server-stop"]')).toBeNull();
    expect(el.querySelector('[role="menu"]')?.textContent).toContain('Stop all servers');

    // Stop all clears the indicator.
    await store.stopAll();
    fixture.detectChanges();
    expect(el.querySelector('[data-testid="local-server-indicator"]')).toBeNull();

    // 1-click stop button stops a single running server immediately.
    await store.start('/work/css/index.html');
    fixture.detectChanges();
    el.querySelector<HTMLButtonElement>('[data-testid="local-server-stop"]')!.click();
    await Promise.resolve();
    fixture.detectChanges();
    expect(store.servers()).toEqual([]);
    expect(el.querySelector('[data-testid="local-server-indicator"]')).toBeNull();
  });
});
