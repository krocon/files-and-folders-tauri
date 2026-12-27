import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  InjectionToken,
  signal,
} from '@angular/core';
import { DialogService } from '../app/shared/dialog/dialog.service';
import { isTextField } from './browser-keys';
import { Connection, Transport, transport } from './transport';
import { WEB_TEXTS } from './web-texts';

/** A short gap (the computer woke up, the access point changed) is not worth a message. */
export const SHOW_AFTER_MS = 3000;

export const TRANSPORT = new InjectionToken<Pick<Transport, 'onConnection'>>('TRANSPORT', {
  providedIn: 'root',
  factory: () => transport,
});
export const RELOAD = new InjectionToken<() => void>('RELOAD', {
  providedIn: 'root',
  factory: () => () => location.reload(),
});

/**
 * Tells when the server does not answer (design 089 E7). After a restart the server knows
 * nothing of this page: it loads itself again – tabs and folders are in the browser – but not
 * under the user's hands: while a dialog is open or a name is typed there is a button instead.
 */
@Component({
  selector: 'app-connection-bar',
  template: `
    <div class="live" role="status">
      @if (shown(); as state) {
        <div class="bar">
          <i class="fa fa-plug" aria-hidden="true"></i>
          <span>{{ state === 'lost' ? t.lost : t.interrupted }}</span>
          @if (state === 'lost') {
            <button type="button" class="btn" (click)="reload()">{{ t.reload }}</button>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .bar {
      position: fixed;
      inset-block-end: 3.5rem;
      inset-inline-start: 50%;
      translate: -50% 0;
      /* above dialogs (99998 in styles.css): a dialog waits for the server as well */
      z-index: 100000;
      display: flex;
      align-items: center;
      gap: 0.6rem;
      max-width: calc(100vw - 2rem);
      padding: 0.5rem 0.9rem;
      border: 1px solid var(--color-border);
      border-radius: 0.4rem;
      background: var(--color-surface);
      color: var(--color-text);
      box-shadow: 0 4px 18px rgb(0 0 0 / 35%);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConnectionBar {
  protected readonly t = WEB_TEXTS;
  protected readonly reload = inject(RELOAD);
  private readonly dialogs = inject(DialogService);
  private readonly state = signal<Connection>('online');
  protected readonly shown = signal<'offline' | 'lost' | null>(null);
  /** The page worked before: without this a server that always refuses would mean a loop. */
  private worked = false;

  constructor() {
    const off = inject(TRANSPORT).onConnection((s) => {
      this.worked ||= s === 'online';
      this.state.set(s);
    });
    inject(DestroyRef).onDestroy(off);
    effect((onCleanup) => {
      const state = this.state();
      if (state === 'online') {
        this.shown.set(null);
      } else if (state === 'lost') {
        const busy = this.dialogs.open() !== null || isTextField(document.activeElement);
        if (this.worked && !busy) {
          this.reload();
        }
        this.shown.set('lost');
      } else {
        const timer = setTimeout(() => this.shown.set('offline'), SHOW_AFTER_MS);
        onCleanup(() => clearTimeout(timer));
      }
    });
  }
}
