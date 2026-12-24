import {
  afterEveryRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { errorText, toFsError } from '../../../core/fs/fs-error';
import { keepsWebViewMenu } from '../../../shared/webview-menu';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { ColorEditor } from './color-editor/color-editor';
import { PickedList } from './picked-list';
import { applyChrome } from './studio-chrome';
import { StudioFooter } from './studio-footer';
import { StudioGrip } from './studio-grip';
import { StudioHeader } from './studio-header';
import { StudioToolbar } from './studio-toolbar';
import { StudioStore } from './studio.store';
import { TokenList } from './token-list';

/** Root of the live colour editor's window (design 084 §4). */
@Component({
  selector: 'app-root',
  imports: [
    StudioHeader,
    StudioToolbar,
    PickedList,
    ColorEditor,
    TokenList,
    StudioFooter,
    StudioGrip,
  ],
  template: `
    @if (store.base()) {
      <app-studio-header />
      <app-studio-toolbar />
      <main #main>
        @if (store.picked().length > 0) {
          <app-picked-list />
        }
        <app-color-editor #editor />
        <app-token-list />
      </main>
      <app-studio-footer />
      <app-studio-grip />
    } @else {
      <p class="wait" role="status">{{ error() ?? t.connecting }}</p>
    }
  `,
  styleUrl: './studio-app.css',
  // the class gives fields and buttons the look they have in every dialog (controls.css)
  host: {
    class: 'dialog',
    '(document:keydown)': 'onKey($event)',
    '(document:contextmenu)': 'onContextMenu($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudioApp {
  protected readonly store = inject(StudioStore);
  protected readonly t = STUDIO_TEXTS;
  private readonly main = viewChild<ElementRef<HTMLElement>>('main');
  private readonly editor = viewChild<unknown, ElementRef<HTMLElement>>('editor', {
    read: ElementRef,
  });
  protected readonly error = signal<string | null>(null);

  constructor() {
    const doc = inject(DOCUMENT);
    effect(() => applyChrome(doc, this.store.draft().dark));
    // a chosen colour is there to be edited: its editor comes into view
    effect(() => {
      const token = this.store.editing();
      const main = this.main()?.nativeElement;
      const editor = this.editor()?.nativeElement;
      if (token && main && editor) {
        const spot = untracked(this.store.picked).some((i) => i.token === token);
        main.scrollTop = spot ? 0 : editor.offsetTop - main.offsetTop;
      }
    });
    // a button that goes away or is switched off by its own click must not take the
    // keyboard focus with it
    let last: HTMLElement | null = null;
    const focus = (e: FocusEvent) => (last = e.target as HTMLElement);
    doc.addEventListener('focusin', focus);
    inject(DestroyRef).onDestroy(() => doc.removeEventListener('focusin', focus));
    afterEveryRender(() => {
      const gone = last && (!last.isConnected || (last as HTMLButtonElement).disabled);
      if (gone && [last, doc.body].includes(doc.activeElement as HTMLElement)) {
        last = null;
        const next =
          doc.querySelector('app-sv-area') ?? doc.querySelector('app-studio-toolbar button');
        (next as HTMLElement | null)?.focus();
      }
    });
    // the pointer works in the main window: it follows the mouse there only with the focus
    // (macOS), so it gets it as soon as the mouse is on its way
    const leave = (e: MouseEvent) => {
      const { mode, countdownMs } = this.store.pick();
      const typing = doc.activeElement?.matches('input:not([type=checkbox])') === true;
      if (mode !== 'off' && countdownMs === 0 && !typing && e.buttons === 0) {
        this.store.focusMain();
      }
    };
    doc.documentElement.addEventListener('mouseleave', leave);
    inject(DestroyRef).onDestroy(() =>
      doc.documentElement.removeEventListener('mouseleave', leave),
    );
    this.store.connect().catch((err) => this.error.set(errorText(toFsError(err))));
  }

  /** The WebView's own menu has "Reload" – that would drop the page and its history. */
  protected onContextMenu(e: MouseEvent): void {
    if (!keepsWebViewMenu(e.target instanceof Element ? e.target : null)) {
      e.preventDefault();
    }
  }

  protected onKey(e: KeyboardEvent): void {
    if (this.store.handleKey(e)) {
      e.preventDefault();
    }
  }
}
