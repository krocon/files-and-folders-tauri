import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import type { EdCaret } from 'editlicious-editor';
import { ActionService } from '../../../core/actions/action.service';
import { formatShortcut, strokeFromEvent } from '../../../core/actions/shortcut';
import { EditorApi } from '../../../core/editor/editor-api';
import { errorText } from '../../../core/fs/fs-error';
import { HOST } from '../../../core/host/host';
import { language } from '../../../core/i18n/i18n';
import { ENCODINGS, EncodingId } from '../../../core/preview/preview.models';
import { SettingsStore } from '../../../core/settings/settings.store';
import { ThemeService } from '../../../core/theme/theme.service';
import { keepsWebViewMenu } from '../../../shared/webview-menu';
import { ContextMenu, MenuCloseReason, MenuItem } from '../../workspace/context-menu';
import { EDITOR_TEXTS } from '../editor-texts';
import { EditorArea } from './editor-area';
import { editorLook } from './editor-look';
import { EditorQuestion } from './editor-question';
import { EditorStore } from './editor.store';
import { LINE_ENDINGS, LineEnding } from './line-ending';

const ENCODING_NAMES: Readonly<Record<EncodingId, string>> = {
  'utf-8': 'UTF-8',
  'utf-16le': 'UTF-16 LE',
  'utf-16be': 'UTF-16 BE',
  'windows-1252': 'Windows-1252',
  'latin-1': 'Latin-1',
};

/** Root of an editor window – on the desktop and in a browser tab (design 090 E2). */
@Component({
  selector: 'app-root',
  imports: [ContextMenu, EditorArea, EditorQuestion],
  templateUrl: './editor-app.html',
  styleUrl: './editor-app.css',
  providers: [EditorStore],
  // the class gives fields and buttons the look they have in every dialog (controls.css)
  host: {
    class: 'dialog',
    '(document:keydown)': 'onKey($event)',
    '(document:contextmenu)': 'onContextMenu($event)',
    '(window:focus)': 'store.look()',
    '(window:beforeunload)': 'onLeave($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditorApp {
  private readonly api = inject(EditorApi);
  private readonly host = inject(HOST);
  private readonly settings = inject(SettingsStore);
  private readonly themes = inject(ThemeService);
  private readonly platform = inject(ActionService).platform;
  protected readonly store = inject(EditorStore);
  protected readonly t = EDITOR_TEXTS;
  protected readonly errorText = errorText;
  protected readonly encodingName = ENCODING_NAMES;
  protected readonly lineEndings = LINE_ENDINGS;
  private readonly area = viewChild.required(EditorArea);

  protected readonly caret = signal<EdCaret | null>(null);
  protected readonly wrap = signal(false);
  protected readonly encodingMenu = signal<{ x: number; y: number } | null>(null);
  protected readonly encodingItems = computed<MenuItem[]>(() => {
    const group = (what: 'read' | 'save', label: string): MenuItem[] => [
      { id: what, label, heading: true },
      ...ENCODINGS.map((e) => ({ id: `${what}:${e}`, label: ENCODING_NAMES[e] })),
    ];
    const canWrite = this.store.phase() === 'ready' && !this.store.readOnly();
    return [
      ...group('read', EDITOR_TEXTS.readAs),
      ...(canWrite ? group('save', EDITOR_TEXTS.saveAs) : []),
    ];
  });
  protected readonly questions = computed(() => {
    const question = this.store.question();
    return question ? [question] : [];
  });
  protected readonly language = language;
  protected readonly dark = computed(() => this.themes.applied().dark);
  protected readonly look = computed(() => {
    const { tokens, dark } = this.themes.applied();
    return editorLook(tokens, dark);
  });
  protected readonly canSave = computed(
    () =>
      this.store.phase() === 'ready' &&
      !this.store.readOnly() &&
      !this.store.saving() &&
      (this.store.dirty() || this.store.disk() !== 'same'),
  );
  protected readonly saveKey = computed(() => formatShortcut('Mod+S', this.platform()));

  constructor() {
    const doc = inject(DOCUMENT);
    effect(() => {
      const name = this.store.file()?.name;
      doc.title = `${this.store.dirty() ? '● ' : ''}${name ? `${name} — ` : ''}Files and Folders`;
    });
    // only when it is rendered: until then the area is inert and takes no focus
    afterRenderEffect(() => {
      if (this.store.phase() === 'ready') {
        untracked(() => this.area().focus());
      }
    });
    // before the component: it would switch only its own wrapping
    const onWrapKey = (e: KeyboardEvent) => this.onWrapKey(e);
    doc.addEventListener('keydown', onWrapKey, true);
    inject(DestroyRef).onDestroy(() => doc.removeEventListener('keydown', onWrapKey, true));
    void this.settings.init();
    void this.themes.init();
    this.api
      .subscribe((e) => {
        if (e.type === 'closeRequested') {
          void this.store.close();
        } else {
          void this.settings.load();
          void this.themes.init();
        }
      })
      .catch(() => undefined); // reading the file says what is wrong
    afterNextRender(() => void this.store.open(this.area()));
  }

  /** From a button: the caret goes back into the text – at once, later it could be elsewhere. */
  protected saveAndBack(): void {
    void this.store.save();
    this.area().focus();
  }

  protected saveAsUtf8(): void {
    this.store.saveAs('utf-8');
    this.saveAndBack();
  }

  protected toggleEncodings(button: HTMLElement): void {
    const { left: x, bottom: y } = button.getBoundingClientRect();
    this.encodingMenu.update((open) => (open ? null : { x, y }));
  }

  /** `read:<encoding>` or `save:<encoding>`. */
  protected chooseEncoding(id: string): void {
    const [what, encoding] = id.split(':') as ['read' | 'save', EncodingId];
    this.encodingMenu.set(null);
    this.area().focus();
    if (what === 'read') {
      this.store.readAs(encoding);
    } else {
      this.store.saveAs(encoding);
    }
  }

  protected closeEncodings(reason: MenuCloseReason, button: HTMLElement): void {
    this.encodingMenu.set(null);
    if (reason !== 'outside') {
      button.focus();
    }
  }

  protected chooseLineEnding(select: HTMLSelectElement): void {
    void this.store.setLineEnding(select.value as LineEnding);
  }

  protected onKey(e: KeyboardEvent): void {
    const stroke = strokeFromEvent(e, this.platform());
    if (!stroke || stroke.alt || stroke.ctrl) {
      return;
    }
    // loading the page again would drop the text
    if (stroke.key === 'F5' || (stroke.mod && stroke.key === 'R')) {
      e.preventDefault();
      return;
    }
    if (!stroke.mod || stroke.shift) {
      return;
    }
    if (stroke.key === 'S') {
      e.preventDefault();
      if (!e.repeat && this.store.question() === null) {
        void this.store.save(); // the focus stays: it may be in the find bar
      }
    } else if (stroke.key === 'W' && !this.host.web) {
      e.preventDefault();
      if (!e.repeat && this.store.question() === null) {
        void this.store.close();
      }
    }
  }

  private onWrapKey(e: KeyboardEvent): void {
    const stroke = strokeFromEvent(e, this.platform());
    if (stroke?.key === 'Z' && stroke.alt && !stroke.mod && !stroke.ctrl && !stroke.shift) {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (!e.repeat) {
        this.wrap.update((on) => !on);
      }
    }
  }

  /** The WebView's own menu has "Reload" – that would drop the text. A browser asks before. */
  protected onContextMenu(e: MouseEvent): void {
    if (!this.host.web && !keepsWebViewMenu(e.target instanceof Element ? e.target : null)) {
      e.preventDefault();
    }
  }

  /** Closing a tab: the browser asks with its own words. */
  protected onLeave(e: BeforeUnloadEvent): void {
    if (this.host.web && this.store.dirty()) {
      e.preventDefault();
    }
  }
}
