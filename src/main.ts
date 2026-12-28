import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { windowKind } from './app/core/window/window-kind';

/** One page for every window; the live colour editor (084) and text files (090) load on demand. */
function start(): Promise<unknown> {
  switch (windowKind()) {
    case 'theme-studio':
      return import('./app/features/theme-studio/window/studio-main').then((m) =>
        m.bootstrapStudio(),
      );
    case 'editor':
      return import('./app/features/editor/window/editor-main').then((m) => m.bootstrapEditor());
    default:
      return bootstrapApplication(App, appConfig);
  }
}

start().catch((err) => console.error(err));
