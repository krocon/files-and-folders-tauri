import { computed, inject, Injectable, signal } from '@angular/core';
import { DiskAccessApi } from '../../core/diskaccess/disk-access-api';
import { DiskAccess } from '../../core/diskaccess/disk-access.models';
import { toFsError } from '../../core/fs/fs-error';
import { FsError } from '../../core/fs/fs.models';
import { SettingsStore } from '../../core/settings/settings.store';

/**
 * Full Disk Access on macOS (root store). Without it macOS asks once per protected
 * place, and no app can bundle those questions – so we show one hint that leads to the
 * switch in System Settings. The app never grants anything itself.
 */
@Injectable({ providedIn: 'root' })
export class DiskAccessStore {
  private readonly api = inject(DiskAccessApi);
  private readonly settings = inject(SettingsStore);

  /** `null` until the first answer. */
  readonly status = signal<DiskAccess | null>(null);
  readonly checking = signal(false);
  /** System Settings did not open. */
  readonly error = signal<FsError | null>(null);

  /** The hint is wanted: only when macOS refused and the user has not switched it off. */
  readonly hint = computed(
    () =>
      this.status() === 'denied' &&
      this.settings.loaded() &&
      this.settings.get('general.diskAccessHint'),
  );
  /** Whether the hint dialog was already opened automatically in this session. */
  private readonly autoOpened = signal(false);
  /** True once per start when the centered dialog should open automatically. */
  readonly shouldAutoOpen = computed(() => this.hint() && !this.autoOpened());

  private seq = 0;

  /** Asks Rust again; a later call makes an older answer stale. Silent on errors. */
  async refresh(): Promise<void> {
    const seq = ++this.seq;
    this.checking.set(true);
    try {
      const status = await this.api.status();
      if (seq !== this.seq) return;
      this.status.set(status);
    } catch {
      if (seq !== this.seq) return;
      // no backend (browser) or a failed probe: claim nothing, show no hint
      this.status.set('unknown');
    }
    this.checking.set(false);
  }

  async openSettings(): Promise<void> {
    this.error.set(null);
    try {
      await this.api.openSettings();
    } catch (err) {
      this.error.set(toFsError(err));
    }
  }

  /** Remembers that the startup dialog was shown once in this session. */
  markAutoOpened(): void {
    this.autoOpened.set(true);
  }

  /** "Don't show again": the hint stays away, the action and the setting remain. */
  dismissHint(): void {
    this.autoOpened.set(true);
    this.settings.set('general.diskAccessHint', false);
  }
}
