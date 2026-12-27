import { ApplicationRef, createComponent } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from '../app/app';
import { detectPlatform } from '../app/core/actions/platform';
import { keepBrowserKeys } from './browser-keys';
import { ConnectionBar } from './connection-bar';
import { transport } from './transport';
import { webConfig } from './web.config';

// a file dropped on the page would replace it
for (const type of ['dragover', 'drop']) {
  document.addEventListener(type, (evt) => evt.preventDefault());
}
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

bootstrapApplication(App, webConfig)
  .then((app: ApplicationRef) => {
    const bar = createComponent(ConnectionBar, { environmentInjector: app.injector });
    document.body.append(bar.location.nativeElement);
    app.attachView(bar.hostView);
  })
  .catch((err) => console.error(err));
