import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { AboutApi } from '../../core/about/about-api';
import { ABOUT_LINKS, AboutLink, AppInfo } from '../../core/about/about.models';
import { DESKTOP, HOST } from '../../core/host/host';
import { ClipboardApi } from '../../core/os/clipboard';
import { DialogService } from '../../shared/dialog/dialog.service';
// @ts-expect-error – Node built-in, only available in the test runner
import { readFileSync } from 'node:fs';
import { AboutDialog, aboutRows, aboutText } from './about-dialog';

const INFO: AppInfo = {
  name: 'Files and Folders',
  version: '0.1.0',
  crateVersion: '0.1.0',
  tauriVersion: '2.12.4',
  os: 'linux',
  arch: 'x86_64',
  debug: true,
};

describe('about rows', () => {
  it('shows version, build and platform', () => {
    const rows = aboutRows(INFO);
    expect(rows[0]).toEqual({ label: 'Version', value: '0.1.0' });
    expect(rows.find((r) => r.label === 'Build')?.value).toBe('development build');
    expect(rows.find((r) => r.label === 'Platform')?.value).toBe('Linux · x86_64');
    expect(aboutRows({ ...INFO, os: 'macos', debug: false })[2].value).toBe('macOS · x86_64');
  });

  it('names author, file list and editor with their addresses, but not Tauri', () => {
    const rows = aboutRows(INFO);
    expect(rows.find((r) => r.label === 'Author')?.link).toBe('author');
    expect(rows.find((r) => r.label === 'File list')?.link).toBe('table');
    expect(rows.at(-1)).toEqual({ label: 'Editor', value: 'Editlicious' });
    expect(rows.some((r) => r.label === 'Tauri')).toBe(false);
    expect(aboutText(INFO)).toContain('Author: Marc Kronberg (https://krocon.de)');
  });

  it('groups the rows: app, author, project, parts', () => {
    const starts = aboutRows(INFO).filter((r) => r.group);
    expect(starts.map((r) => r.label)).toEqual(['Author', 'Website', 'File list']);
  });

  it('flags drifted versions', () => {
    expect(aboutRows({ ...INFO, crateVersion: '0.0.9' })[0].value).toContain('0.0.9');
  });

  it('plain text for bug reports', () => {
    expect(aboutText(INFO)).toMatch(/^Files and Folders\nVersion: 0\.1\.0\n/);
  });
});

describe('version source of truth', () => {
  it('tauri.conf.json reads package.json', () => {
    const conf = JSON.parse(readFileSync('src-tauri/tauri.conf.json', 'utf8'));
    expect(conf.version).toBe('../package.json');
  });

  it('the icon in the dialog is the current app icon', () => {
    // source of `pnpm tauri icon` = Marc's design (2026-10-25); the dialog shows a 192 px copy
    const source = readFileSync('src-tauri/icons/source/app-icon.png');
    expect(source.equals(readFileSync('docs/icons/icon-new.png'))).toBe(true);
    const shown = readFileSync('public/app-icon.png');
    expect(shown.subarray(1, 4).toString('latin1')).toBe('PNG');
    expect([shown.readUInt32BE(16), shown.readUInt32BE(20)]).toEqual([192, 192]);
  });
});

describe('AboutDialog', () => {
  let copied: string[];
  let result: Promise<AppInfo>;

  beforeEach(() => {
    copied = [];
    result = Promise.resolve(INFO);
    TestBed.configureTestingModule({
      providers: [
        { provide: AboutApi, useValue: { getAppInfo: () => result } },
        {
          provide: ClipboardApi,
          useValue: { writeText: (t: string) => (copied.push(t), Promise.resolve()) },
        },
      ],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(AboutDialog);
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r));
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows the version and copies the details', async () => {
    const el = await render();
    expect(el.querySelector('[data-testid="about-version"]')?.textContent).toContain('0.1.0');
    expect(el.querySelector('[role="dialog"]')).not.toBeNull();
    expect(el.querySelector('[data-testid="about-icon"]')?.getAttribute('src')).toBe(
      'app-icon.png',
    );
    const copy = [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Copy')!;
    copy.click();
    await new Promise((r) => setTimeout(r));
    expect(copied[0]).toContain('Version: 0.1.0');
  });

  it('offers the update check only where the app can update itself', async () => {
    const button = '[data-testid="about-check-updates"]';
    expect((await render()).querySelector(button)).not.toBeNull();
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        { provide: AboutApi, useValue: { getAppInfo: () => result } },
        {
          provide: HOST,
          useValue: { ...DESKTOP, offActions: new Set(['CHECK_FOR_UPDATES']) },
        },
      ],
    });
    const el = await render();
    expect(el.querySelector('[data-testid="about-version"]')?.textContent).toContain('0.1.0');
    expect(el.querySelector(button)).toBeNull();
  });

  it('links: a browser follows them, the desktop app asks the backend', async () => {
    const opened: AboutLink[] = [];
    const click = (a: HTMLAnchorElement) => {
      const evt = new MouseEvent('click', { bubbles: true, cancelable: true });
      let kept = false;
      // jsdom cannot navigate: note what the dialog decided, then stop the click
      document.addEventListener(
        'click',
        (e) => ((kept = !e.defaultPrevented), e.preventDefault()),
        {
          once: true,
        },
      );
      a.dispatchEvent(evt);
      return kept;
    };
    for (const web of [false, true]) {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [
          {
            provide: AboutApi,
            useValue: {
              getAppInfo: () => result,
              openLink: (l: AboutLink) => (opened.push(l), Promise.resolve()),
            },
          },
          { provide: HOST, useValue: { ...DESKTOP, web } },
        ],
      });
      const links = [...(await render()).querySelectorAll('a')];
      expect(links.map((a) => a.getAttribute('href'))).toEqual(Object.values(ABOUT_LINKS));
      expect(links.every((a) => a.target === '_blank' && a.rel.includes('noopener'))).toBe(true);
      expect(click(links[0])).toBe(web);
    }
    expect(opened).toEqual(['author']);
  });

  it('the backend knows the same pages', () => {
    const rust: string = readFileSync('src-tauri/src/about.rs', 'utf8');
    for (const [name, url] of Object.entries(ABOUT_LINKS)) {
      expect(rust).toContain(`"${name}" => Some("${url}")`);
    }
  });

  it('without backend: a hint, no crash', async () => {
    result = Promise.reject({ code: 'no_backend', message: 'x', path: null });
    const el = await render();
    expect(el.textContent).toContain('only available in the desktop app');
  });

  it('Close closes the dialog', async () => {
    const dialogs = TestBed.inject(DialogService);
    dialogs.show('about');
    const el = await render();
    [...el.querySelectorAll('button')].find((b) => b.textContent?.trim() === 'Close')!.click();
    expect(dialogs.open()).toBeNull();
  });
});
