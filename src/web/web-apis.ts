import { Injectable } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { toFsError } from '../app/core/fs/fs-error';
import { TauriFsApi } from '../app/core/fs/fs-api';
import { MenuApi } from '../app/core/menu/menu-api';
import { TauriThemeApi } from '../app/core/theme/theme-api';

/** "Open" in a browser is a download: the file is on the server (design 089 E9). */
@Injectable()
export class WebFsApi extends TauriFsApi {
  override async openFile(path: string): Promise<void> {
    let token: string;
    try {
      token = await invoke<string>('issue_download', { path });
    } catch (err) {
      throw toFsError(err);
    }
    // the answer is always an attachment: the page stays
    const link = document.createElement('a');
    link.href = `/download/${encodeURIComponent(token)}`;
    link.download = '';
    link.click();
  }
}

/** A page has no native menu: the app shows its own menu bar, on every platform. */
@Injectable()
export class WebMenuApi extends MenuApi {
  setAppMenu(): Promise<boolean> {
    return Promise.resolve(false);
  }

  async setMenuEnabled(): Promise<void> {
    // no native menu
  }

  async subscribe(): Promise<void> {
    // no native menu
  }

  async closeMainWindow(): Promise<void> {
    // the window belongs to the browser
  }

  toggleFullscreen(): Promise<boolean> {
    return Promise.resolve(false);
  }
}

@Injectable()
export class WebThemeApi extends TauriThemeApi {
  /** The colour of the browser around the page (phones and installed pages show it). */
  override async setWindowChrome(color: string): Promise<void> {
    let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.append(meta);
    }
    meta.content = color;
  }
}
