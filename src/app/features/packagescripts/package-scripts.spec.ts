import { TestBed } from '@angular/core/testing';
import { FsApi } from '../../core/fs/fs-api';
import { KeymapApi } from '../../core/actions/keymap-api';
import { JobsApi } from '../../core/jobs/jobs-api';
import { McpGuardService } from '../../core/mcp/mcp-guard.service';
import { ClipboardApi } from '../../core/os/clipboard';
import { OsApi } from '../../core/os/os-api';
import { PackageScriptsApi } from '../../core/packagescripts/package-scripts-api';
import {
  isPackageJsonEntry,
  PackageScripts,
} from '../../core/packagescripts/package-scripts.models';
import { SessionApi } from '../../core/session/session-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { TerminalApi } from '../../core/terminal/terminal-api';
import { ThemeApi } from '../../core/theme/theme-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeClipboardApi, FakeOsApi } from '../../../testing/fake-os-api';
import { FakePackageScriptsApi } from '../../../testing/fake-package-scripts-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeTerminalApi } from '../../../testing/fake-terminal-api';
import { FakeThemeApi } from '../../../testing/fake-theme-api';
import { dir, entry, FakeFsApi } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { TerminalPanel } from '../terminal/terminal-panel';
import { TerminalStore } from '../terminal/terminal.store';
import { PackageScriptsDialog } from './package-scripts-dialog';
import { PackageScriptsStore } from './package-scripts.store';

const flush = () => new Promise((r) => setTimeout(r));

const SAMPLE: PackageScripts = {
  manifestPath: '/work/tool-commander/package.json',
  cwd: '/work/tool-commander',
  label: 'tool-commander/package.json',
  packageName: 'tool-commander',
  packageManager: 'pnpm',
  scripts: [
    { name: 'ng', command: 'ng' },
    { name: 'start', command: 'ng serve' },
    { name: 'build', command: 'ng build' },
    { name: 'test:watch', command: 'ng test' },
  ],
};

describe('package.json scripts popup', () => {
  let pkgApi: FakePackageScriptsApi;
  let termApi: FakeTerminalApi;
  let fsApi: FakeFsApi;
  let store: PackageScriptsStore;
  let dialogs: DialogService;
  let terminal: TerminalStore;

  beforeEach(() => {
    pkgApi = new FakePackageScriptsApi();
    pkgApi.handler = () => Promise.resolve(SAMPLE);
    termApi = new FakeTerminalApi();
    fsApi = new FakeFsApi();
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
        { provide: TerminalApi, useValue: termApi },
        { provide: PackageScriptsApi, useValue: pkgApi },
      ],
    });
    store = TestBed.inject(PackageScriptsStore);
    dialogs = TestBed.inject(DialogService);
    terminal = TestBed.inject(TerminalStore);
  });

  it('recognises local package.json files and ignores folders or other files', () => {
    expect(isPackageJsonEntry(entry('package.json'))).toBe(true);
    expect(isPackageJsonEntry(entry('PACKAGE.JSON'))).toBe(true);
    expect(isPackageJsonEntry(entry('package.json', { kind: 'symlink', targetKind: 'file' }))).toBe(
      true,
    );
    expect(isPackageJsonEntry(dir('package.json'))).toBe(false);
    expect(isPackageJsonEntry(entry('package-lock.json'))).toBe(false);
    expect(isPackageJsonEntry(entry('package.json', { lossyName: true }))).toBe(false);
  });

  it('opens the popup for a local package.json with scripts and falls back without scripts or on error', async () => {
    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    const fallback = vi.fn(() => Promise.resolve());

    expect(await store.open(pkg, fallback)).toBe(true);
    expect(dialogs.open()).toBe('package-scripts');
    expect(store.current()?.label).toBe('tool-commander/package.json');

    store.close();
    expect(dialogs.open()).toBeNull();
    expect(store.current()).toBeNull();

    pkgApi.handler = () => Promise.resolve({ ...SAMPLE, scripts: [] });
    expect(await store.open(pkg, fallback)).toBe(false);
    expect(dialogs.open()).toBeNull();

    pkgApi.handler = () => Promise.reject({ code: 'io', message: 'invalid json', path: null });
    expect(await store.open(pkg, fallback)).toBe(false);
    expect(dialogs.open()).toBeNull();
  });

  it('lists scripts in order, filters them, and runs a clicked script in the built-in terminal', async () => {
    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    const fallback = vi.fn(() => Promise.resolve());
    await store.open(pkg, fallback);

    const dialogFixture = TestBed.createComponent(PackageScriptsDialog);
    dialogFixture.detectChanges();
    const el = dialogFixture.nativeElement as HTMLElement;

    expect(el.querySelector('.manifest-label')?.textContent?.trim()).toBe(
      'tool-commander/package.json',
    );
    expect(el.querySelector('.pm-pill')?.textContent?.trim()).toBe('pnpm');
    const names = [...el.querySelectorAll('.script-name')].map((n) => n.textContent?.trim());
    expect(names).toEqual(['ng', 'start', 'build', 'test:watch']);

    // Filter down to "build"
    const input = el.querySelector<HTMLInputElement>('input.filter')!;
    input.value = 'build';
    input.dispatchEvent(new Event('input'));
    dialogFixture.detectChanges();
    expect([...el.querySelectorAll('.script-name')].map((n) => n.textContent?.trim())).toEqual([
      'build',
    ]);

    // Click the script row -> dialog closes and terminal opens in cwd and runs `pnpm run build`
    const row = el.querySelector<HTMLButtonElement>('.script-row')!;
    row.click();
    expect(dialogs.open()).toBeNull();
    expect(terminal.visible()).toBe(true);
    expect(terminal.activePane()?.startDir).toBe('/work/tool-commander');

    // Mount TerminalPanel (as Workspace does when terminal.mounted() becomes true)
    const termFixture = TestBed.createComponent(TerminalPanel);
    termFixture.detectChanges();
    await termFixture.whenStable();
    await flush();
    termFixture.detectChanges();

    expect(termApi.spawned).toEqual([
      { profileId: undefined, cwd: '/work/tool-commander', cols: 80, rows: 24 },
    ]);
    expect(termApi.written).toEqual([{ sessionId: 'pty-1', data: 'pnpm run build\r' }]);
    expect(fallback).not.toHaveBeenCalled();
  });

  it('supports keyboard navigation (ArrowDown + Enter) and the Open file fallback button', async () => {
    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    const fallback = vi.fn(() => Promise.resolve());
    await store.open(pkg, fallback);

    const fixture = TestBed.createComponent(PackageScriptsDialog);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input.filter') as HTMLInputElement;

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();

    expect(dialogs.open()).toBeNull();
    expect(terminal.visible()).toBe(true);
    expect(terminal.activePane()?.title).toBe('start');

    // Re-open and click "Open file"
    await store.open(pkg, fallback);
    fixture.detectChanges();
    const openBtn = fixture.nativeElement.querySelector('.buttons button') as HTMLButtonElement;
    openBtn.click();
    expect(dialogs.open()).toBeNull();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it('shows a notice and disables running scripts when the built-in terminal is disabled', async () => {
    TestBed.inject(SettingsStore).set('terminal.enabled', false);
    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    const fallback = vi.fn(() => Promise.resolve());
    await store.open(pkg, fallback);

    const fixture = TestBed.createComponent(PackageScriptsDialog);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.notice')).not.toBeNull();
    const row = el.querySelector<HTMLButtonElement>('.script-row')!;
    expect(row.disabled).toBe(true);
    row.click();
    expect(dialogs.open()).toBe('package-scripts');

    // Open file button still works
    const openBtn = el.querySelector<HTMLButtonElement>('.buttons button')!;
    expect(openBtn.disabled).toBe(false);
    openBtn.click();
    expect(fallback).toHaveBeenCalledTimes(1);
  });

  it('FileBrowserStore intercepts local package.json open and falls back when unhandled', async () => {
    const browser = TestBed.runInInjectionContext(() => new FileBrowserStore());
    const opened: string[] = [];
    fsApi.openFile = (path: string) => {
      opened.push(path);
      return Promise.resolve();
    };
    browser.openPackageScripts = (e, fallback) => store.open(e, fallback);

    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    const other = entry('README.md', { path: '/work/tool-commander/README.md' });

    await browser.openFile(pkg);
    expect(dialogs.open()).toBe('package-scripts');
    expect(opened).toEqual([]);

    // "Open file" inside popup invokes fallback -> FsApi.openFile
    store.openFile();
    await flush();
    expect(opened).toEqual([SAMPLE.manifestPath]);

    // Non-package.json opens directly
    await browser.openFile(other);
    expect(opened).toEqual([SAMPLE.manifestPath, other.path]);

    // Empty scripts falls back directly to FsApi.openFile
    pkgApi.handler = () => Promise.resolve({ ...SAMPLE, scripts: [] });
    await browser.openFile(pkg);
    expect(dialogs.open()).toBeNull();
    expect(opened).toEqual([SAMPLE.manifestPath, other.path, SAMPLE.manifestPath]);
  });

  it('refuses to open while MCP guard is locked', async () => {
    TestBed.inject(McpGuardService).changed('left', 'client');
    const pkg = entry('package.json', { path: SAMPLE.manifestPath });
    expect(await store.open(pkg, () => Promise.resolve())).toBe(false);
    expect(dialogs.open()).toBeNull();
  });
});
