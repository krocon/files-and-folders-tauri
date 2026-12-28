/**
 * Stands in for `<editlicious-editor>` (jsdom has no layout, no worker, no WebAssembly):
 * the methods and events the window uses, with the real one's order – `ed-ready` some time
 * after it is in the page; `ed-change` some time after the edit, but before anything that asks
 * for the text gets it; revisions start again with every text that is loaded.
 */
export class FakeEditlicious extends HTMLElement {
  /** How the next elements behave. */
  static mode: 'works' | 'never-starts' | 'fails' | 'loses-text' = 'works';
  static created: FakeEditlicious[] = [];

  content = '';
  language = '';
  readOnly = false;
  wordWrap = false;
  uiLanguage = 'auto';
  colorScheme: string | null = null;
  fontFamily = '';
  readonly commands: unknown[] = [];
  readonly jumps: [number, number][] = [];
  focused = 0;
  private revision = 0;
  private original = '';
  private untold = false;

  static define(): void {
    if (!customElements.get('editlicious-editor')) {
      customElements.define('editlicious-editor', FakeEditlicious);
    }
  }

  connectedCallback(): void {
    FakeEditlicious.created.push(this);
    if (FakeEditlicious.mode === 'fails') {
      const detail = { message: 'no WebAssembly' };
      setTimeout(() => this.dispatchEvent(new CustomEvent('ed-error', { detail })));
    } else if (FakeEditlicious.mode !== 'never-starts') {
      setTimeout(() => this.dispatchEvent(new CustomEvent('ed-ready')));
    }
  }

  async loadText(text: string, options: { language?: string } = {}): Promise<void> {
    this.language = options.language ?? this.language;
    if (FakeEditlicious.mode !== 'loses-text') {
      this.content = this.original = text;
    }
    this.revision = 0;
    this.tell();
  }

  async getValue(): Promise<string> {
    this.tell();
    return this.content;
  }

  async getRange(): Promise<string> {
    this.tell();
    return '';
  }

  async runCommand(command: { type: string; lineEnding?: string }): Promise<void> {
    this.commands.push(command);
    if (command.type === 'setLineEnding') {
      const eol = { lf: '\n', crlf: '\r\n', cr: '\r' }[command.lineEnding ?? ''] ?? '?';
      this.type(this.content.replace(/\r\n|\r|\n/g, eol));
      this.tell();
    }
  }

  async goTo(line: number, ch = 1): Promise<void> {
    this.jumps.push([line, ch]);
  }

  /** As in a browser (jsdom does not know it): nothing inert takes the focus. */
  override focus(): void {
    if (!this.closest('[inert]')) {
      this.focused++;
    }
  }

  /** The user edits. */
  type(content: string): void {
    this.content = content;
    this.revision++;
    this.untold = true;
    setTimeout(() => this.untold && this.tell());
  }

  caret(line: number, ch: number, selChars = 0): void {
    this.dispatchEvent(new CustomEvent('ed-caret', { detail: { line, ch, selChars } }));
  }

  private tell(): void {
    this.untold = false;
    const detail = { revision: this.revision, dirty: this.content !== this.original };
    this.dispatchEvent(new CustomEvent('ed-change', { detail }));
  }
}
