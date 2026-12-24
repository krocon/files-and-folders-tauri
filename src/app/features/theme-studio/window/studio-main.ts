import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { TauriThemeStudioApi, ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { StudioApp } from './studio-app';

/**
 * Starts the live colour editor's window (design 084 E1). It gets one facade only – what
 * needs another backend service here fails at once, and Rust would refuse it anyway.
 */
export function bootstrapStudio(): Promise<unknown> {
  return bootstrapApplication(StudioApp, {
    providers: [
      provideBrowserGlobalErrorListeners(),
      { provide: ThemeStudioApi, useClass: TauriThemeStudioApi },
    ],
  });
}
