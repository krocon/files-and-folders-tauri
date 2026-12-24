import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  signal,
} from '@angular/core';
import { errorText, toFsError } from '../../../core/fs/fs-error';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { ColorEditor } from './color-editor/color-editor';
import { PickedList } from './picked-list';
import { applyChrome } from './studio-chrome';
import { StudioFooter } from './studio-footer';
import { StudioHeader } from './studio-header';
import { StudioToolbar } from './studio-toolbar';
import { StudioStore } from './studio.store';
import { TokenList } from './token-list';

/** Root of the live colour editor's window (design 084 §4). */
@Component({
  selector: 'app-root',
  imports: [StudioHeader, StudioToolbar, PickedList, ColorEditor, TokenList, StudioFooter],
  template: `
    @if (store.base()) {
      <app-studio-header />
      <app-studio-toolbar />
      <main>
        @if (store.picked().length > 0) {
          <app-picked-list />
        }
        <app-color-editor />
        <app-token-list />
      </main>
      <app-studio-footer />
    } @else {
      <p class="wait" role="status">{{ error() ?? t.connecting }}</p>
    }
  `,
  styleUrl: './studio-app.css',
  // the class gives fields and buttons the look they have in every dialog (controls.css)
  host: { class: 'dialog', '(document:keydown)': 'onKey($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioApp {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  protected readonly error = signal<string | null>(null);

  constructor() {
    const doc = inject(DOCUMENT);
    effect(() => applyChrome(doc, this.store.draft().dark));
    // the pointer works in the main window: it follows the mouse there only with the focus
    // (macOS), so it gets it as soon as the mouse is on its way
    const leave = () => {
      const { mode, countdownMs } = this.store.pick();
      if (mode !== 'off' && countdownMs === 0) {
        this.store.focusMain();
      }
    };
    doc.documentElement.addEventListener('mouseleave', leave);
    inject(DestroyRef).onDestroy(() =>
      doc.documentElement.removeEventListener('mouseleave', leave),
    );
    this.store.connect().catch((err) => this.error.set(errorText(toFsError(err))));
  }

  protected onKey(e: KeyboardEvent): void {
    if (this.store.handleKey(e)) {
      e.preventDefault();
    }
  }
}
