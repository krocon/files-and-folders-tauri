import { EnvironmentProviders, Provider, provideBrowserGlobalErrorListeners } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { KeymapApi, TauriKeymapApi } from '../../../core/actions/keymap-api';
import { SettingsApi, TauriSettingsApi } from '../../../core/settings/settings-api';
import { TauriThemeApi, ThemeApi } from '../../../core/theme/theme-api';
import { EditorApp } from './editor-app';

/**
 * Starts an editor window (design 090 E2): its own facade, and the colours and the language
 * of the app – read, never written. A browser provides its own classes (`src/web/`).
 */
export function bootstrapEditor(
  host: readonly (Provider | EnvironmentProviders)[] = [],
): Promise<unknown> {
  return bootstrapApplication(EditorApp, {
    providers: [
      provideBrowserGlobalErrorListeners(),
      { provide: SettingsApi, useClass: TauriSettingsApi },
      { provide: ThemeApi, useClass: TauriThemeApi },
      // for the platform's notation of keys only – Rust would not load a keymap here
      { provide: KeymapApi, useClass: TauriKeymapApi },
      ...host,
    ],
  });
}
