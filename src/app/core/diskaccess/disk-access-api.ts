import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { DiskAccess } from './disk-access.models';

/**
 * Facade for Full Disk Access on macOS (Rust `disk_access.rs`). The app can only look
 * whether it is granted and open its page in System Settings – granting is the user's
 * switch there. Rejects with an `FsError`.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriDiskAccessApi() })
export abstract class DiskAccessApi {
  /** Never raises a system prompt. */
  abstract status(): Promise<DiskAccess>;
  /** Opens "Privacy & Security → Full Disk Access" (a fixed URL in Rust). */
  abstract openSettings(): Promise<void>;
}

@Injectable()
export class TauriDiskAccessApi extends DiskAccessApi {
  private async call<T>(cmd: string): Promise<T> {
    if (!isTauri()) {
      throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
    }
    try {
      return await invoke<T>(cmd);
    } catch (err) {
      throw toFsError(err);
    }
  }

  status(): Promise<DiskAccess> {
    return this.call('disk_access_status');
  }

  openSettings(): Promise<void> {
    return this.call('open_disk_access_settings');
  }
}
