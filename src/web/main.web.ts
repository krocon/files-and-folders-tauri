import { ApplicationRef, createComponent } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from '../app/app';
import { detectPlatform } from '../app/core/actions/platform';
import { keepBrowserKeys } from './browser-keys';
import { ConnectionBar } from './connection-bar';
import { transport } from './transport';
import { editorHost, webConfig } from './web.config';
import { editorPath } from './web-editor';

// a file dropped on the page would replace it
for (const type of ['dragover', 'drop']) {
  document.addEventListener(type, (evt) => evt.preventDefault());
}

/** The file manager. */
async function start(): Promise<void> {
  window.addEventListener('online', () => transport.wake());
  const seen = () => {
    const visible = document.visibilityState === 'visible';
    transport.background(!visible);
    if (visible) {
      transport.wake();
    }
  };
  document.addEventListener('visibilitychange', seen);
  seen();
  keepBrowserKeys(window, detectPlatform());

  const app: ApplicationRef = await bootstrapApplication(App, webConfig);
  const bar = createComponent(ConnectionBar, { environmentInjector: app.injector });
  document.body.append(bar.location.nativeElement);
  app.attachView(bar.hostView);
}

/** A tab with a text file (design 090): it asks the server only when it has something to do. */
async function startEditor(): Promise<void> {
  const { bootstrapEditor } = await import('../app/features/editor/window/editor-main');
  await bootstrapEditor(editorHost);
}

// another file typed into the address: the page is for one (unsaved text: the browser asks)
const file = editorPath(location.hash);
window.addEventListener('hashchange', () => {
  if (editorPath(location.hash) !== file) {
    location.reload();
  }
});

(file === null ? start() : startEditor()).catch((err) => console.error(err));
