import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FitAddon } from '@xterm/addon-fit';
import { SearchAddon } from '@xterm/addon-search';
import { ITheme, Terminal } from '@xterm/xterm';
import { ActionService } from '../../core/actions/action.service';
import { ClipboardApi } from '../../core/os/clipboard';
import { ThemeService } from '../../core/theme/theme.service';
import {
  ansiPaletteFor,
  classifyKey,
  cssColorToHex,
  pasteLines,
  TerminalKey,
} from './terminal-logic';
import { TERMINAL_TEXTS } from './terminal-texts';

export interface TerminalSize {
  readonly cols: number;
  readonly rows: number;
}

export interface TerminalSearchStatus {
  /** 1-based, 0 = none. */
  readonly index: number;
  readonly count: number;
}

/** What the screen asks its panel to do (keys of the field, design 080 E12). */
export type TerminalCommand = Exclude<TerminalKey, 'copy' | 'paste' | 'pty'>;

const DEFAULT_SIZE: TerminalSize = { cols: 80, rows: 24 };

function isJsdom(): boolean {
  return typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent);
}

/**
 * One terminal screen: xterm.js in a box (design 080). It knows no backend – it
 * shows what `write()` gets and reports keys, size and focus to the panel.
 *
 * Adapted from `packages/shell-console/src/terminal-pane-viewport.component.ts` of
 * <https://github.com/krocon/dev-commander> (MIT, commit f457f7f). Changes: colours
 * from this app's tokens with a palette chosen by the background, no link
 * providers (output is hostile: nothing in it is clickable, design 080 E9), no
 * clipboard access by escape sequence, keys classified by `terminal-logic`.
 */
@Component({
  selector: 'app-terminal-view',
  template: `
    <div
      #screen
      class="screen"
      data-terminal-screen
      data-theme-tokens="--color-terminal-text --color-terminal-bg --color-terminal-cursor --color-terminal-selection"
      (pointerdown)="onPointerDown()"
    ></div>
    <span #probe class="probe" aria-hidden="true"></span>
    @if (pendingPaste(); as p) {
      <!-- a shell without bracketed paste runs every pasted line at once (design 080 E10) -->
      <div class="paste" role="alertdialog" [attr.aria-label]="t.pasteAsk(p.lines)">
        <span class="paste-text">{{ t.pasteAsk(p.lines) }}</span>
        <button #pasteYes type="button" class="btn" data-no-dialog-key (click)="confirmPaste()">
          {{ t.paste }}
        </button>
        <button type="button" class="btn" data-no-dialog-key (click)="cancelPaste()">
          {{ t.pasteCancel }}
        </button>
      </div>
    }
  `,
  styleUrl: './terminal-view.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'group', '[attr.aria-label]': 'label()' },
})
export class TerminalView {
  protected readonly t = TERMINAL_TEXTS;
  private readonly destroyRef = inject(DestroyRef);
  private readonly clipboard = inject(ClipboardApi);
  private readonly actions = inject(ActionService);
  private readonly theme = inject(ThemeService);
  private readonly screen = viewChild.required<ElementRef<HTMLElement>>('screen');
  private readonly probe = viewChild.required<ElementRef<HTMLElement>>('probe');

  readonly label = input('');
  readonly fontSize = input(13);
  readonly scrollback = input(5000);
  /** The shell has ended: keys no longer go anywhere. */
  readonly ended = input(false);

  /** The screen is up and knows its size: the shell can start. */
  readonly ready = output<TerminalSize>();
  /** Keyboard input (and pastes) for the shell. */
  readonly typed = output<string>();
  readonly resized = output<TerminalSize>();
  readonly shortcut = output<TerminalCommand>();
  readonly focusChange = output<boolean>();
  readonly searchStatus = output<TerminalSearchStatus>();

  /** xterm does not run in jsdom (no layout, no canvas metrics): specs get a plain screen. */
  readonly plain = signal(isJsdom());
  /** A paste of several lines that waits for the user's yes. */
  protected readonly pendingPaste = signal<{ text: string; lines: number } | null>(null);
  private terminal: Terminal | null = null;
  private fit: FitAddon | null = null;
  private search: SearchAddon | null = null;
  private observer: ResizeObserver | null = null;
  private pending: string[] = [];
  private last: TerminalSize = { cols: 0, rows: 0 };
  private query = '';
  private destroyed = false;

  constructor() {
    afterNextRender(() => {
      if (!this.destroyed) {
        this.mount();
      }
    });
    effect(() => {
      const size = this.fontSize();
      const scrollback = this.scrollback();
      if (this.terminal) {
        this.terminal.options.fontSize = size;
        this.terminal.options.scrollback = scrollback;
        this.fitNow();
      }
    });
    effect(() => {
      // a colour scheme (or its preview) changed
      this.theme.applied();
      if (this.terminal) {
        // the custom properties land on <html> in the same turn – read them after it
        queueMicrotask(() => {
          if (this.terminal) {
            this.terminal.options.theme = this.readTheme();
          }
        });
      }
    });
    this.destroyRef.onDestroy(() => {
      this.destroyed = true;
      this.observer?.disconnect();
      this.terminal?.dispose();
      this.terminal = null;
    });
  }

  /** Output of the shell. Never interpreted here – xterm draws it. */
  write(data: string): void {
    if (!data || this.destroyed) {
      return;
    }
    if (this.terminal) {
      this.terminal.write(data);
    } else if (!this.plain()) {
      this.pending.push(data);
    }
  }

  focus(): void {
    if (this.terminal) {
      this.terminal.focus();
    } else {
      this.screen().nativeElement.focus();
    }
  }

  clear(): void {
    this.terminal?.clear();
  }

  /** Fits the grid to the box (after the field or a split changed size, or was shown). */
  fitNow(): void {
    const term = this.terminal;
    const box = this.screen().nativeElement;
    if (!term || !this.fit || box.clientWidth < 16 || box.clientHeight < 16) {
      return;
    }
    try {
      this.fit.fit();
    } catch {
      return; // detached or hidden
    }
    const size = { cols: term.cols, rows: term.rows };
    if (size.cols !== this.last.cols || size.rows !== this.last.rows) {
      const first = this.last.cols === 0;
      this.last = size;
      if (first) {
        this.ready.emit(size);
      } else {
        this.resized.emit(size);
      }
    }
  }

  find(query: string, forward: boolean): void {
    this.query = query;
    if (!this.search || !query) {
      this.clearFind();
      return;
    }
    const options = { incremental: false, decorations: this.findColours() };
    if (forward) {
      this.search.findNext(query, options);
    } else {
      this.search.findPrevious(query, options);
    }
  }

  clearFind(): void {
    this.query = '';
    this.search?.clearDecorations();
    this.searchStatus.emit({ index: 0, count: 0 });
  }

  protected onPointerDown(): void {
    this.focusChange.emit(true);
  }

  private mount(): void {
    const box = this.screen().nativeElement;
    if (this.plain()) {
      // specs: a focusable box that reports a size, so the panel's flow can be tested
      box.tabIndex = 0;
      box.addEventListener('focus', () => this.focusChange.emit(true));
      box.addEventListener('blur', () => this.focusChange.emit(false));
      this.last = DEFAULT_SIZE;
      this.ready.emit(DEFAULT_SIZE);
      return;
    }
    const term = new Terminal({
      allowProposedApi: true,
      convertEol: false,
      cursorBlink: true,
      cursorStyle: 'bar',
      fontFamily: this.fontFamily(),
      fontSize: this.fontSize(),
      lineHeight: 1.2,
      scrollback: this.scrollback(),
      smoothScrollDuration: 0,
      // every colour stays readable on the scheme's background (design 080 E15)
      minimumContrastRatio: 4.5,
      macOptionIsMeta: false,
      // output is hostile (design 080 E9): an OSC 8 hyperlink is drawn, but a click does
      // nothing – xterm's default would ask and then open the address
      linkHandler: { activate: () => undefined, allowNonHttpProtocols: false },
      theme: this.readTheme(),
    });
    const fit = new FitAddon();
    const search = new SearchAddon({ highlightLimit: 1000 });
    term.loadAddon(fit);
    term.loadAddon(search);
    term.open(box);
    this.terminal = term;
    this.fit = fit;
    this.search = search;

    search.onDidChangeResults((ev) => {
      this.searchStatus.emit(
        this.query ? { index: ev.resultIndex + 1, count: ev.resultCount } : { index: 0, count: 0 },
      );
    });
    term.onData((data) => {
      if (!this.ended()) {
        this.typed.emit(data);
      }
    });
    term.attachCustomKeyEventHandler((event) => this.onKey(term, event));
    // every paste (Edit ▸ Paste, ⌘V, middle click) passes the same check
    box.addEventListener(
      'paste',
      (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.paste(event.clipboardData?.getData('text/plain') ?? '');
      },
      true,
    );
    term.textarea?.addEventListener('focus', () => this.focusChange.emit(true));
    term.textarea?.addEventListener('blur', () => this.focusChange.emit(false));

    if (typeof ResizeObserver !== 'undefined') {
      this.observer = new ResizeObserver(() => this.fitNow());
      this.observer.observe(box);
    }
    for (const data of this.pending) {
      term.write(data);
    }
    this.pending = [];
    requestAnimationFrame(() => {
      if (!this.destroyed) {
        this.fitNow();
      }
    });
  }

  /** `false` = xterm must not handle the key (we did, or the app will). */
  private onKey(term: Terminal, event: KeyboardEvent): boolean {
    const mac = this.actions.platform() === 'macos';
    const kind = classifyKey(event, { mac, hasSelection: term.hasSelection() });
    if (kind === 'pty') {
      return true;
    }
    if (kind === 'paste' && mac) {
      // the system's paste event reaches xterm's text field (Edit ▸ Paste) – no clipboard read
      return true;
    }
    if (event.type !== 'keydown') {
      return false;
    }
    event.preventDefault();
    if (kind === 'copy') {
      const text = term.getSelection();
      if (text) {
        void this.clipboard.writeText(text).catch(() => undefined);
        term.clearSelection();
      }
    } else if (kind === 'paste') {
      void this.clipboard
        .readText()
        .then((text) => this.paste(text))
        .catch(() => undefined);
    } else {
      this.shortcut.emit(kind);
    }
    return false;
  }

  /** True while vim, less, htop … own the screen (xterm's alternate buffer). */
  fullScreenProgram(): boolean {
    return this.terminal?.buffer.active.type === 'alternate';
  }

  private paste(text: string): void {
    const term = this.terminal;
    if (!term || !text || this.ended()) {
      return;
    }
    const lines = pasteLines(text);
    if (lines > 1 && !term.modes.bracketedPasteMode) {
      this.pendingPaste.set({ text, lines });
      return;
    }
    term.paste(text);
  }

  protected confirmPaste(): void {
    const p = this.pendingPaste();
    this.pendingPaste.set(null);
    if (p) {
      this.terminal?.paste(p.text);
    }
    this.focus();
  }

  protected cancelPaste(): void {
    this.pendingPaste.set(null);
    this.focus();
  }

  private readTheme(): ITheme {
    const background = this.colour('var(--color-terminal-bg)') ?? '#1e1e1e';
    const foreground = this.colour('var(--color-terminal-text)');
    const p = ansiPaletteFor(background);
    return {
      background,
      foreground,
      cursor: this.colour('var(--color-terminal-cursor)') ?? foreground,
      cursorAccent: background,
      selectionBackground: this.colour('var(--color-terminal-selection)'),
      black: p[0],
      red: p[1],
      green: p[2],
      yellow: p[3],
      blue: p[4],
      magenta: p[5],
      cyan: p[6],
      white: p[7],
      brightBlack: p[8],
      brightRed: p[9],
      brightGreen: p[10],
      brightYellow: p[11],
      brightBlue: p[12],
      brightMagenta: p[13],
      brightCyan: p[14],
      brightWhite: p[15],
    };
  }

  private findColours() {
    const match = this.colour('var(--color-terminal-selection)') ?? '#555555';
    const active = this.colour('var(--color-accent)') ?? '#888888';
    return {
      matchBackground: match,
      matchOverviewRuler: match,
      activeMatchBackground: active,
      activeMatchColorOverviewRuler: active,
    };
  }

  /** A token as `#rrggbb` (xterm takes no `var()`): resolved through a hidden element. */
  private colour(expr: string): string | undefined {
    const probe = this.probe().nativeElement;
    probe.style.color = '';
    probe.style.color = expr;
    return cssColorToHex(getComputedStyle(probe).color);
  }

  private fontFamily(): string {
    const mono = getComputedStyle(document.documentElement).getPropertyValue('--font-mono').trim();
    return mono || 'monospace';
  }
}
