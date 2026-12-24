import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { windowKind } from './app/core/window/window-kind';

// one page for both windows; the live colour editor (design 084) is loaded on demand
(windowKind() === 'theme-studio'
  ? import('./app/features/theme-studio/window/studio-main').then((m) => m.bootstrapStudio())
  : bootstrapApplication(App, appConfig)
).catch((err) => console.error(err));
