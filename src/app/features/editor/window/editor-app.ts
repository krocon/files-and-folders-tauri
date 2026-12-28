import {
  afterNextRender,
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  computed,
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
import { ENCODINGS, EncodingId } from '../../../core/preview/preview.models';
import { SettingsStore } from '../../../core/settings/settings.store';
import { ThemeService } from '../../../core/theme/theme.service';
import { keepsWebViewMenu } from '../../../shared/webview-menu';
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
  imports: [EditorArea, EditorQuestion],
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
  protected readonly encodings = ENCODINGS;
  protected readonly encodingName = ENCODING_NAMES;
  protected readonly lineEndings = LINE_ENDINGS;
  private readonly area = viewChild.required(EditorArea);

  protected readonly caret = signal<EdCaret | null>(null);
  protected readonly wrap = signal(false);
  protected readonly language = this.settings.language;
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

  protected async save(): Promise<void> {
    await this.store.save();
    if (this.store.question() === null) {
      this.area().focus();
    }
  }

  protected async saveAsUtf8(): Promise<void> {
    this.store.saveAs('utf-8');
    await this.save();
  }

  /** One field, two meanings: `read:<encoding>` or `save:<encoding>`. */
  protected chooseEncoding(select: HTMLSelectElement): void {
    const [what, encoding] = select.value.split(':') as ['read' | 'save', EncodingId];
    select.value = '';
    if (what === 'read') {
      this.store.readAs(encoding);
    } else {
      this.store.saveAs(encoding);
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
        void this.save();
      }
    } else if (stroke.key === 'W' && !this.host.web) {
      e.preventDefault();
      if (!e.repeat && this.store.question() === null) {
        void this.store.close();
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
