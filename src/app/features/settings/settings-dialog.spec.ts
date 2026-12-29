import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { setLanguage } from '../../core/i18n/i18n';
import { JobsApi } from '../../core/jobs/jobs-api';
import { OsApi } from '../../core/os/os-api';
import { RenameApi } from '../../core/rename/rename-api';
import { SessionApi } from '../../core/session/session-api';
import { DISPLAY } from '../../core/settings/display';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { ThemeApi } from '../../core/theme/theme-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeOsApi } from '../../../testing/fake-os-api';
import { FakeRenameApi } from '../../../testing/fake-rename-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { FakeThemeApi } from '../../../testing/fake-theme-api';
import { FakeFsApi } from '../../../testing/fs-fixtures';
import { DESKTOP, HOST } from '../../core/host/host';
import { WEB } from '../../../web/web-host';
import { sectionsFor } from './settings-logic';
import { SettingsDialog } from './settings-dialog';

describe('SettingsDialog', () => {
  let api: FakeSettingsApi;

  async function render(host = DESKTOP) {
    api = new FakeSettingsApi();
    TestBed.configureTestingModule({
      imports: [SettingsDialog],
      providers: [
        { provide: SettingsApi, useValue: api },
        { provide: FsApi, useValue: new FakeFsApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: ThemeApi, useValue: new FakeThemeApi() },
        { provide: OsApi, useValue: new FakeOsApi() },
        { provide: JobsApi, useValue: new FakeJobsApi() },
        { provide: RenameApi, useValue: new FakeRenameApi() },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: HOST, useValue: host },
      ],
    });
    await TestBed.inject(SettingsStore).init();
    const fixture = TestBed.createComponent(SettingsDialog);
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  afterEach(() => {
    setLanguage('en');
    DISPLAY.sizeFormat.set('binary');
  });

  it('is a modal with vertical tabs (APG) and moves with the arrow keys', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('[data-section="general"]')!.click();
    fixture.detectChanges();
    expect(el.querySelector('[role="dialog"][aria-modal="true"]')).not.toBeNull();
    const list = el.querySelector('[role="tablist"]')!;
    expect(list.getAttribute('aria-orientation')).toBe('vertical');
    const tabs = [...el.querySelectorAll<HTMLElement>('[role="tab"]')];
    expect(tabs.map((t) => t.getAttribute('aria-selected'))[0]).toBe('true');
    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    const selected = el.querySelector('[role="tab"][aria-selected="true"]')!;
    expect(selected.textContent?.trim()).toBe('View');
    expect(el.querySelector('[role="tabpanel"]')?.getAttribute('aria-labelledby')).toBe(
      selected.id,
    );
  });

  it('shows in a browser only what applies there (design 089 E9)', async () => {
    const { fixture, el } = await render(WEB);
    const sections = [...el.querySelectorAll<HTMLElement>('[role="tab"]')].map(
      (t) => t.dataset['section'],
    );
    expect(sections).toEqual(sectionsFor(true).map((s) => s.id));
    el.querySelector<HTMLElement>('[data-section="general"]')!.click();
    fixture.detectChanges();
    expect(el.querySelector('[data-key="general.language"]')).not.toBeNull();
    expect(el.querySelector('[data-key="general.checkForUpdates"]')).toBeNull();
    // End moves to the last section shown, not to a hidden one
    el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
    );
    fixture.detectChanges();
    expect(
      el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')!.dataset['section'],
    ).toBe(sections.at(-1));
    el.querySelector<HTMLElement>('[data-section="palette"]')!.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('wakes sleeping disks');
  });

  it('applies a change at once and resets the section', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('[data-section="view"]')!.click();
    fixture.detectChanges();
    const select = el.querySelector<HTMLSelectElement>('[data-key="view.sizeFormat"] select')!;
    select.value = 'decimal';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(DISPLAY.sizeFormat()).toBe('decimal');
    expect(el.querySelector('[data-key="view.sizeFormat"] .changed')).not.toBeNull();
    const reset = [...el.querySelectorAll<HTMLButtonElement>('button')].find(
      (b) => b.textContent?.trim() === 'Reset section',
    )!;
    reset.click();
    fixture.detectChanges();
    expect(TestBed.inject(SettingsStore).get('view.sizeFormat')).toBe('binary');
  });

  it('has the resets in the footer: everything left, the section only where it has settings', async () => {
    const { fixture, el } = await render();
    const footer = () =>
      [...el.querySelectorAll('.buttons button')].map((b) => b.textContent?.trim());
    el.querySelector<HTMLElement>('[data-section="view"]')!.click();
    fixture.detectChanges();
    expect(footer()).toEqual(['Reset all settings', 'Reset section', 'Close']);
    expect(el.querySelector('.buttons .primary')?.textContent?.trim()).toBe('Close');
    el.querySelector<HTMLElement>('[data-section="customize"]')!.click();
    fixture.detectChanges();
    expect(footer()).toEqual(['Reset all settings', 'Close']);
  });

  it('has no section for colours, and none for data in a browser', () => {
    const ids = (web: boolean): string[] => sectionsFor(web).map((s) => s.id);
    expect(ids(false)).not.toContain('colors');
    expect(ids(false)).toContain('data');
    expect(ids(true)).not.toContain('data');
  });

  it('switches the language without a restart', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('[data-section="general"]')!.click();
    fixture.detectChanges();
    const select = el.querySelector<HTMLSelectElement>('[data-key="general.language"] select')!;
    expect(select.options.length).toBe(42);
    expect([...select.options].map((o) => o.textContent?.trim())).toEqual(
      expect.arrayContaining(['System', 'Bosanski', 'Srpski', 'Српски', 'Українська']),
    );
    const choose = async (lang: string, title: string) => {
      select.value = lang;
      select.dispatchEvent(new Event('change'));
      await vi.waitFor(() => {
        fixture.detectChanges();
        expect(el.querySelector('h2')?.textContent).toContain(title);
      });
    };
    await choose('de', 'Einstellungen');
    expect(el.querySelector('[data-section="view"]')?.textContent?.trim()).toBe('Ansicht');
    await choose('fr', 'Paramètres');
    await choose('ru', 'Настройки');
  });

  it('searches across the sections', async () => {
    const { fixture, el } = await render();
    const input = el.querySelector<HTMLInputElement>('input[type="search"]')!;
    input.value = 'trash';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(el.querySelector('[role="tablist"]')).toBeNull();
    expect(el.querySelector('[data-key="behavior.deleteToTrash"]')).not.toBeNull();
    expect(el.querySelector('[data-key="view.sizeFormat"]')).toBeNull();
    expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain('settings found');
  });

  it('exports into the folder and imports the chosen parts (tools off by default)', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('[data-section="data"]')!.click();
    fixture.detectChanges();
    const inputs = el.querySelectorAll<HTMLInputElement>('.panel input[type="text"]');
    inputs[0].value = '/tmp/out';
    inputs[0].dispatchEvent(new Event('input'));
    inputs[1].value = '/tmp/in.json';
    inputs[1].dispatchEvent(new Event('input'));
    fixture.detectChanges();
    const button = (label: string) =>
      [...el.querySelectorAll<HTMLButtonElement>('button')].find(
        (b) => b.textContent?.trim() === label,
      )!;
    button('Export').click();
    await fixture.whenStable();
    expect(api.exports).toEqual(['/tmp/out']);
    api.importReport = { imported: ['settings'], warnings: [] };
    button('Import').click();
    await fixture.whenStable();
    expect(api.imports[0].parts).toEqual([
      'settings',
      'keymap',
      'themes',
      'renamePresets',
      'buttons',
      'fileTypes',
      // own download presets pass an allow list in Rust (design 078): on by default
      'urlDownload',
      'connections',
    ]);
    fixture.detectChanges();
    expect(el.querySelector('.message')?.textContent).toContain('Imported: Settings.');
    expect(TestBed.inject(DialogService).open()).toBeNull();
  });

  it('reports every warning of an import: failed parts and reset values (review 015 #4/#12)', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLElement>('[data-section="data"]')!.click();
    fixture.detectChanges();
    const inputs = el.querySelectorAll<HTMLInputElement>('.panel input[type="text"]');
    inputs[1].value = '/tmp/in.json';
    inputs[1].dispatchEvent(new Event('input'));
    fixture.detectChanges();
    api.importReport = {
      imported: ['settings'],
      warnings: [
        { code: 'part_failed', key: 'keymap', path: '/cfg/keymap.json' },
        { code: 'invalid_value', key: 'view.density', path: null },
      ],
    };
    [...el.querySelectorAll<HTMLButtonElement>('button')]
      .find((b) => b.textContent?.trim() === 'Import')!
      .click();
    await fixture.whenStable();
    fixture.detectChanges();
    const text = el.querySelector('.message')?.textContent ?? '';
    expect(text).toContain('could not be written (/cfg/keymap.json)');
    expect(text).toContain('view.density');
  });
});
