import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { DiskAccessApi } from '../../core/diskaccess/disk-access-api';
import { SettingsApi } from '../../core/settings/settings-api';
import { SettingsStore } from '../../core/settings/settings.store';
import { DialogService } from '../../shared/dialog/dialog.service';
import { MENU_BAR } from '../menus/menu-model';
import { FakeDiskAccessApi } from '../../../testing/fake-disk-access-api';
import { FakeSettingsApi } from '../../../testing/fake-settings-api';
import { openDiskAccess } from './disk-access-actions';
import { DiskAccessDialog } from './disk-access-dialog';
import { DiskAccessStore } from './disk-access.store';

const flush = () => new Promise((r) => setTimeout(r));

describe('full disk access (macOS)', () => {
  let api: FakeDiskAccessApi;
  let settingsApi: FakeSettingsApi;

  async function setup(settings: Record<string, unknown> = {}): Promise<DiskAccessStore> {
    api = new FakeDiskAccessApi();
    settingsApi = new FakeSettingsApi();
    settingsApi.loaded = { ...settingsApi.loaded, settings };
    TestBed.configureTestingModule({
      providers: [
        { provide: DiskAccessApi, useValue: api },
        { provide: SettingsApi, useValue: settingsApi },
      ],
    });
    await TestBed.inject(SettingsStore).init();
    return TestBed.inject(DiskAccessStore);
  }

  describe('hint', () => {
    it('shows only when macOS refused the probe', async () => {
      const store = await setup();
      expect(store.hint()).toBe(false);
      await store.refresh();
      expect(store.hint()).toBe(true);
      for (const answer of ['granted', 'unknown', 'notNeeded'] as const) {
        api.answer = answer;
        await store.refresh();
        expect(store.hint()).toBe(false);
      }
    });

    it('stays away once dismissed, also after the next start', async () => {
      const store = await setup();
      await store.refresh();
      store.dismissHint();
      expect(store.hint()).toBe(false);
      expect(TestBed.inject(SettingsStore).get('general.diskAccessHint')).toBe(false);
    });

    it('is off when the setting is off', async () => {
      const store = await setup({ 'general.diskAccessHint': false });
      await store.refresh();
      expect(store.status()).toBe('denied');
      expect(store.hint()).toBe(false);
    });

    it('claims nothing without a backend', async () => {
      const store = await setup();
      api.answer = { error: { code: 'no_backend', message: 'x', path: null } };
      await store.refresh();
      expect(store.status()).toBe('unknown');
      expect(store.hint()).toBe(false);
      expect(store.checking()).toBe(false);
    });

    it('drops a stale answer', async () => {
      const store = await setup();
      let open!: () => void;
      api.gate = new Promise<void>((r) => (open = r));
      const first = store.refresh();
      api.gate = null;
      api.answer = 'granted';
      await store.refresh();
      open();
      await first;
      expect(store.status()).toBe('granted');
    });
  });

  describe('opening', () => {
    it('the action checks again and opens the dialog', async () => {
      const store = await setup();
      const dialogs = TestBed.inject(DialogService);
      openDiskAccess(store, dialogs);
      expect(dialogs.open()).toBe('disk-access');
      await flush();
      expect(api.checks).toBe(1);
    });

    it('a failure to open System Settings is shown, not thrown', async () => {
      const store = await setup();
      api.openError = { code: 'program_not_found', message: 'x', path: null };
      await store.openSettings();
      expect(store.error()?.code).toBe('program_not_found');
      api.openError = null;
      await store.openSettings();
      expect(store.error()).toBeNull();
      expect(api.opened).toBe(2);
    });

    it('sits in the macOS app menu after the update check', () => {
      const app = MENU_BAR.find((m) => m.id === 'app')!;
      expect(app.macosOnly).toBe(true);
      expect(app.items.slice(1, 3)).toEqual(['CHECK_FOR_UPDATES', 'OPEN_DISK_ACCESS_DLG']);
    });
  });

  describe('dialog', () => {
    async function render(answer: FakeDiskAccessApi['answer']) {
      const store = await setup();
      api.answer = answer;
      await store.refresh();
      const fixture = TestBed.createComponent(DiskAccessDialog);
      fixture.detectChanges();
      await fixture.whenStable();
      await flush();
      fixture.detectChanges();
      return { store, fixture, el: fixture.nativeElement as HTMLElement };
    }
    const buttons = (el: HTMLElement) =>
      [...el.querySelectorAll('.buttons button')].map((b) => b.textContent?.trim());

    it('denied: centered dialog with steps, Don’t show again and System Settings', async () => {
      const { el, store } = await render('denied');
      expect(el.querySelector('.backdrop')?.classList.contains('centered')).toBe(true);
      expect(el.querySelectorAll('[data-testid="disk-access-steps"] li').length).toBe(3);
      expect(buttons(el).some((b) => b?.includes('Open System Settings'))).toBe(true);
      const open = [...el.querySelectorAll<HTMLButtonElement>('.buttons button')].at(-1)!;
      open.click();
      await flush();
      expect(api.opened).toBe(1);
      const dismiss = el.querySelector<HTMLButtonElement>('[data-testid="disk-access-dismiss"]')!;
      expect(dismiss).not.toBeNull();
      dismiss.click();
      expect(store.hint()).toBe(false);
      expect(TestBed.inject(SettingsStore).get('general.diskAccessHint')).toBe(false);
    });

    it('granted: nothing to do, only check again and close', async () => {
      const { el } = await render('granted');
      expect(el.querySelector('[data-testid="disk-access-steps"]')).toBeNull();
      expect(buttons(el).length).toBe(2);
      expect(el.querySelector('[data-testid="disk-access-status"]')?.textContent).toContain(
        'is on',
      );
    });

    it('other systems: only close', async () => {
      const { el } = await render('notNeeded');
      expect(el.querySelector('[data-testid="disk-access-steps"]')).toBeNull();
      expect(buttons(el).length).toBe(1);
    });

    it('check again asks Rust once more', async () => {
      const { el, fixture } = await render('denied');
      const before = api.checks;
      api.answer = 'granted';
      el.querySelector<HTMLButtonElement>('.buttons button')!.click();
      await flush();
      fixture.detectChanges();
      expect(api.checks).toBe(before + 1);
      expect(el.querySelector('[data-testid="disk-access-steps"]')).toBeNull();
    });
  });
});
