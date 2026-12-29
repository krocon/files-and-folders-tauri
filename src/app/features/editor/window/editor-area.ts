import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  effect,
  ElementRef,
  inject,
  InjectionToken,
  input,
  output,
  signal,
} from '@angular/core';
import type { EdCaret, EdChange, EditliciousEditorElement } from 'editlicious-editor';
import type { Language } from '../../../core/i18n/i18n';
import type { TextArea } from './editor.store';
import type { LineEnding } from './line-ending';

/** An unencrypted page in WebKit compiles the engine in about 4 s; a slow server adds to it. */
export const START_TIMEOUT_MS = 60_000;

/** Defines `<editlicious-editor>`; its files lie beside the app (`angular.json`), not in it. */
export const EDITLICIOUS = new InjectionToken<() => Promise<unknown>>('EDITLICIOUS', {
  providedIn: 'root',
  factory: () => {
    const base = inject(DOCUMENT).baseURI;
    return () => import(new URL('editlicious-editor/editlicious-editor.js', base).href);
  },
});

/** The languages the component speaks; it has its own texts (find bar, menus). */
const SPOKEN = ['en', 'de', 'fr', 'es', 'pl', 'ru'] as const;
const componentLanguage = (lang: Language) => SPOKEN.find((l) => l === lang) ?? 'en';

/**
 * The text component in the page (design 090 E1). It fails loudly: a component that does not
 * run, or shows another text than it was given, must never look like an empty file – saving
 * would write that.
 */
@Component({
  selector: 'app-editor-area',
  template: '',
  styles: `
    :host {
      display: block;
      min-height: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditorArea implements TextArea {
  /** CSS variables (`editor-look.ts`). */
  readonly look = input<Readonly<Record<string, string>>>({});
  readonly dark = input(false);
  readonly readOnly = input(false);
  readonly wordWrap = input(false);
  readonly language = input<Language>('en');
  readonly label = input('');
  readonly changed = output<EdChange>();
  readonly caret = output<EdCaret>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly define = inject(EDITLICIOUS);
  private readonly editor = signal<EditliciousEditorElement | null>(null);
  private starting: Promise<EditliciousEditorElement> | null = null;
  /** The caret in the text shown; null = nothing loaded yet. */
  private place: { line: number; ch: number } | null = null;
  private loaded = false;

  constructor() {
    let names: string[] = [];
    effect(() => {
      const el = this.editor();
      const look = this.look();
      if (!el) {
        return;
      }
      names.filter((n) => !(n in look)).forEach((n) => el.style.removeProperty(n));
      names = Object.keys(look);
      names.forEach((n) => el.style.setProperty(n, look[n]));
      el.colorScheme = this.dark() ? 'dark' : 'light';
    });
    effect(() => {
      const el = this.editor();
      if (el) {
        el.readOnly = this.readOnly();
        el.wordWrap = this.wordWrap();
        el.uiLanguage = componentLanguage(this.language());
        el.setAttribute('aria-label', this.label());
      }
    });
  }

  async load(text: string, name: string): Promise<void> {
    const again = this.loaded ? this.place : null;
    this.loaded = false;
    const el = await this.running();
    await el.loadText(text, { language: name });
    if ((await el.getValue()) !== text) {
      throw new Error('The text component does not show the text of the file');
    }
    if (again) {
      await el.goTo(again.line, again.ch);
    }
    this.loaded = true;
  }

  async text(): Promise<string> {
    const el = this.editor();
    if (!el || !this.loaded) {
      throw new Error('No text is loaded');
    }
    return el.getValue();
  }

  /** The component hands out text only after it has told of every edit before. */
  async settled(): Promise<void> {
    if (this.loaded) {
      const start = { line: 1, ch: 1 };
      await this.editor()?.getRange(start, start);
    }
  }

  async setLineEnding(to: LineEnding): Promise<void> {
    await this.editor()?.runCommand({ type: 'setLineEnding', lineEnding: to });
  }

  focus(): void {
    this.editor()?.focus();
  }

  private running(): Promise<EditliciousEditorElement> {
    this.starting ??= this.start().catch((e) => {
      this.starting = null;
      this.editor.set(null);
      this.host.replaceChildren();
      throw e;
    });
    return this.starting;
  }

  private async start(): Promise<EditliciousEditorElement> {
    await this.define();
    const el = this.host.ownerDocument.createElement('editlicious-editor');
    el.setAttribute('scheme', 'none');
    el.setAttribute('role', 'group'); // for the name
    el.style.height = '100%'; // no `display`: it is a flex box
    el.addEventListener('ed-change', (e) => this.changed.emit(e.detail));
    el.addEventListener('ed-caret', (e) => {
      this.place = { line: e.detail.line, ch: e.detail.ch };
      this.caret.emit(e.detail);
    });
    this.editor.set(el);
    await new Promise<void>((resolve, reject) => {
      const failed = (why: string) => {
        clearTimeout(timer);
        reject(new Error(why));
      };
      const timer = setTimeout(() => failed('The text component did not start'), START_TIMEOUT_MS);
      el.addEventListener('ed-error', (e) => failed(e.detail.message));
      el.addEventListener('ed-ready', () => {
        clearTimeout(timer);
        resolve();
      });
      this.host.append(el);
    });
    return el;
  }
}
