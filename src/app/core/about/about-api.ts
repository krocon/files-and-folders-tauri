import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { AboutLink, AppInfo } from './about.models';

/**
 * Facade for the About data (Rust `about.rs`, design 017). Rejects with an `FsError`
 * (`no_backend` outside Tauri).
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriAboutApi() })
export abstract class AboutApi {
  abstract getAppInfo(): Promise<AppInfo>;
  /** Desktop app: opens the page in the default browser (a browser follows the link itself). */
  abstract openLink(link: AboutLink): Promise<void>;
}

@Injectable()
export class TauriAboutApi extends AboutApi {
  getAppInfo(): Promise<AppInfo> {
    return this.call<AppInfo>('get_app_info');
  }

  openLink(link: AboutLink): Promise<void> {
    return this.call<void>('open_about_link', { link });
  }

  private async call<T>(command: string, args?: Record<string, unknown>): Promise<T> {
    if (!isTauri()) {
      throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
    }
    try {
      return await invoke<T>(command, args);
    } catch (err) {
      throw toFsError(err);
    }
  }
}
