import { Injectable } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { toFsError } from '../app/core/fs/fs-error';
import { TauriFsApi } from '../app/core/fs/fs-api';
import { MenuApi } from '../app/core/menu/menu-api';
import { TauriSettingsApi } from '../app/core/settings/settings-api';
import { LoadedSettings, sameValue, SettingsWarning } from '../app/core/settings/settings.models';
import { TauriThemeApi } from '../app/core/theme/theme-api';
import type { ThemesFile } from '../app/core/theme/theme.models';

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

/** Between the tabs of one browser: colours or settings are others now (design 090 E8). */
const LOOK = 'fnf.look';

function lookChanged(): void {
  const channel = new BroadcastChannel(LOOK);
  channel.postMessage(null);
  channel.close(); // what was sent still arrives
}

export function onLookChanged(run: () => void): void {
  new BroadcastChannel(LOOK).onmessage = run;
}

type Values = Readonly<Record<string, unknown>>;

/**
 * Several pages can be open for days, and each one stores settings all the time (recent
 * searches …): a page sends only what it changed itself, the server merges it. Sent as a whole,
 * the settings of a page that was opened earlier would undo what another one changed since.
 */
@Injectable()
export class WebSettingsApi extends TauriSettingsApi {
  /** What this page last loaded or stored. */
  private known: Values = {};

  override async load(): Promise<LoadedSettings> {
    const loaded = await super.load();
    this.known = { ...loaded.settings };
    return loaded;
  }

  override async save(settings: Values): Promise<readonly SettingsWarning[]> {
    const { known } = this;
    const next = { ...settings };
    const set = Object.fromEntries(
      Object.entries(next).filter(([k, v]) => !(k in known) || !sameValue(v, known[k])),
    );
    const remove = Object.keys(known).filter((k) => !(k in next));
    if (remove.length === 0 && Object.keys(set).length === 0) {
      return [];
    }
    let warnings: readonly SettingsWarning[];
    try {
      warnings = await invoke<readonly SettingsWarning[]>('change_settings', { set, remove });
    } catch (err) {
      throw toFsError(err);
    }
    this.known = next;
    lookChanged();
    return warnings;
  }
}

@Injectable()
export class WebThemeApi extends TauriThemeApi {
  override async save(file: ThemesFile): Promise<void> {
    await super.save(file);
    lookChanged();
  }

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
