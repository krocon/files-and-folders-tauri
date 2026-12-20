import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { errorText, toFsError } from '../../core/fs/fs-error';
import { TerminalApi } from '../../core/terminal/terminal-api';
import { TerminalChunk } from '../../core/terminal/terminal.models';
import { HEIGHT_MAX, HEIGHT_MIN, tabLabel, TerminalPane, writeChunks } from './terminal-logic';
import { TERMINAL_TEXTS } from './terminal-texts';
import { TerminalCommand, TerminalSearchStatus, TerminalSize, TerminalView } from './terminal-view';
import { TerminalStore } from './terminal.store';

const HEIGHT_STEP = 24;

/**
 * The terminal field (design 080): a row over the full width between the panels
 * and the shell bar – tabs, up to two shells side by side, search.
 *
 * **The only importer of `TerminalApi`** (design 080 E5, a spec scans the sources).
 * It makes the backend follow the store's model: a `starting` pane gets a shell
 * once its screen knows its size, a pane that left the model gets its shell
 * closed. Bytes go to a shell from exactly two places here: the keyboard of a
 * screen (`onData`) and the quoted `cd` line of `TERMINAL_CD_HERE` (no line end).
 */
@Component({
  selector: 'app-terminal-panel',
  imports: [TerminalView],
  templateUrl: './terminal-panel.html',
  styleUrl: './terminal-panel.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'region',
    '[attr.aria-label]': 't.region',
    '[style.height.px]': 'store.height()',
    '[class.hidden]': '!store.visible()',
    '[class.resizing]': 'dragging()',
  },
})
export class TerminalPanel {
  protected readonly t = TERMINAL_TEXTS;
  protected readonly store = inject(TerminalStore);
  private readonly api = inject(TerminalApi);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private readonly views = viewChildren(TerminalView);
  private readonly viewIds = viewChildren(TerminalView, { read: ElementRef });
  private readonly findField = viewChild<ElementRef<HTMLInputElement>>('findField');

  /** Pane → running session. */
  private readonly sessions = new Map<string, string>();
  /** Panes whose spawn is on its way. */
  private readonly spawning = new Set<string>();
  /** Size each screen reported last. */
  private readonly sizes = new Map<string, TerminalSize>();
  /** Panes whose shell ended before its start was answered (review 080 #6). */
  private readonly endedEarly = new Set<string>();
  /** Panes whose shell has already emitted at least one output chunk. */
  private readonly seenOutput = new Set<string>();
  /** Quoted package-script commands waiting for their fresh shell to finish startup. */
  private readonly pendingCommands = new Map<
    string,
    {
      sessionId: string;
      line: string;
      timer: ReturnType<typeof setTimeout> | null;
      settled: boolean;
    }
  >();
  private destroyed = false;

  protected readonly dragging = signal(false);
  protected readonly findText = signal('');
  protected readonly findStatus = signal<TerminalSearchStatus>({ index: 0, count: 0 });
  protected readonly available = computed(() => this.store.profiles().filter((p) => p.available));
  protected readonly heightMin = HEIGHT_MIN;
  protected readonly heightMax = HEIGHT_MAX;

  constructor() {
    void this.api
      .profiles()
      .then((list) => this.store.profiles.set(list))
      .catch(() => undefined);

    // panes that left the model: end their shells
    effect(() => {
      const alive = new Set(this.store.panes().map((p) => p.id));
      for (const [paneId, sessionId] of this.sessions) {
        if (!alive.has(paneId)) {
          this.sessions.delete(paneId);
          this.sizes.delete(paneId);
          this.seenOutput.delete(paneId);
          this.clearPendingCommand(paneId);
          void this.api.close(sessionId).catch(() => undefined);
        }
      }
    });
    // a pane was asked to start again (after its shell ended or failed)
    effect(() => {
      for (const p of this.store.panes()) {
        const size = this.sizes.get(p.id);
        if (p.state === 'starting' && size && !this.sessions.has(p.id)) {
          untracked(() => this.spawn(p, size));
        }
      }
    });
    effect(() => {
      if (this.store.focusRequest() > 0) {
        // after the tab switch has rendered
        queueMicrotask(() => this.focusActive());
      }
    });
    effect(() => {
      // shown again, another tab, a split: the visible screens measure anew
      this.store.visible();
      this.store.model();
      queueMicrotask(() => this.views().forEach((v) => v.fitNow()));
    });
    effect(() => {
      if (this.store.clearRequest() > 0) {
        untracked(() => this.activeView()?.clear());
      }
    });
    effect(() => {
      const req = this.store.cdRequest();
      if (req) {
        untracked(() => this.cd(req.paneId, req.path));
      }
    });
    effect(() => {
      if (this.store.findOpen()) {
        queueMicrotask(() => this.findField()?.nativeElement.select());
      } else {
        untracked(() => {
          this.views().forEach((v) => v.clearFind());
          this.findStatus.set({ index: 0, count: 0 });
        });
      }
    });
    // the field goes away (terminal switched off): no shell may stay behind
    inject(DestroyRef).onDestroy(() => {
      this.destroyed = true;
      for (const paneId of [...this.pendingCommands.keys()]) {
        this.clearPendingCommand(paneId);
      }
      this.seenOutput.clear();
      for (const sessionId of this.sessions.values()) {
        void this.api.close(sessionId).catch(() => undefined);
      }
      this.sessions.clear();
    });
  }

  protected label(pane: TerminalPane): string {
    return pane.title || pane.shell || this.t.fallbackTab;
  }

  protected tabLabel = tabLabel;

  // ---- screens ----

  protected onReady(pane: TerminalPane, size: TerminalSize): void {
    this.sizes.set(pane.id, size);
    if (pane.state === 'starting' && !this.sessions.has(pane.id)) {
      this.spawn(pane, size);
    }
  }

  private spawn(pane: TerminalPane, size: TerminalSize): void {
    if (this.spawning.has(pane.id)) {
      return;
    }
    this.spawning.add(pane.id);
    const paneId = pane.id;
    this.api
      .spawn(
        { profileId: pane.profileId, cwd: pane.startDir, cols: size.cols, rows: size.rows },
        (chunk) => this.onChunk(paneId, chunk),
      )
      .then((info) => {
        this.spawning.delete(paneId);
        const endedEarly = this.endedEarly.delete(paneId);
        if (this.destroyed || endedEarly || !this.store.panes().some((p) => p.id === paneId)) {
          // closed (or the field went, or the shell died at once) while it was starting
          void this.api.close(info.sessionId).catch(() => undefined);
          return;
        }
        this.sessions.set(paneId, info.sessionId);
        this.store.started(paneId, info.profileId);
        const pendingScript = this.store.consumePendingScript(paneId);
        if (pendingScript) {
          this.runPendingScript(
            paneId,
            info.sessionId,
            pendingScript.manifestPath,
            pendingScript.scriptName,
          );
          if (this.store.activePane()?.id === paneId) {
            this.focusActive();
          }
        }
        // the screen may have changed size meanwhile
        const now = this.sizes.get(paneId);
        if (now && (now.cols !== info.cols || now.rows !== info.rows)) {
          void this.api.resize(info.sessionId, now.cols, now.rows).catch(() => undefined);
        }
      })
      .catch((err) => {
        this.spawning.delete(paneId);
        this.endedEarly.delete(paneId);
        this.store.consumePendingScript(paneId);
        this.store.failed(paneId, errorText(toFsError(err)));
      });
  }

  private onChunk(paneId: string, chunk: TerminalChunk): void {
    if (chunk.data) {
      this.viewOf(paneId)?.write(chunk.data);
      this.seenOutput.add(paneId);
      const pending = this.pendingCommands.get(paneId);
      if (pending && !pending.settled) {
        pending.settled = true;
        if (pending.timer !== null) {
          clearTimeout(pending.timer);
        }
        pending.timer = setTimeout(() => this.flushPendingCommand(paneId), 60);
      }
    }
    if (chunk.title !== undefined || chunk.cwd !== undefined) {
      this.store.reported(paneId, { title: chunk.title, cwd: chunk.cwd });
    }
    if (chunk.exited) {
      this.clearPendingCommand(paneId);
      this.seenOutput.delete(paneId);
      const sessionId = this.sessions.get(paneId);
      if (sessionId) {
        this.sessions.delete(paneId);
        void this.api.close(sessionId).catch(() => undefined);
      } else if (this.spawning.has(paneId)) {
        this.endedEarly.add(paneId);
      }
      this.store.exited(paneId, chunk.exitCode ?? null);
    }
  }

  /** Keyboard of the user in a screen – the one way input reaches a shell. */
  protected onData(pane: TerminalPane, data: string): void {
    const sessionId = this.sessions.get(pane.id);
    if (!sessionId) {
      return;
    }
    void this.send(sessionId, data);
  }

  private async send(sessionId: string, data: string): Promise<void> {
    try {
      for (const part of writeChunks(data)) {
        await this.api.write(sessionId, part);
      }
    } catch {
      // the shell is gone: its exit chunk says so
    }
  }

  protected onResized(pane: TerminalPane, size: TerminalSize): void {
    this.sizes.set(pane.id, size);
    const sessionId = this.sessions.get(pane.id);
    if (sessionId) {
      void this.api.resize(sessionId, size.cols, size.rows).catch(() => undefined);
    }
  }

  protected onFocus(pane: TerminalPane, focused: boolean): void {
    if (focused) {
      this.store.selectPane(pane.id);
      this.store.focused.set(true);
    } else if (this.store.activePane()?.id === pane.id) {
      this.store.focused.set(false);
    }
  }

  protected onCommand(command: TerminalCommand): void {
    switch (command) {
      case 'newTab':
        this.store.newTab();
        break;
      case 'closeTab':
        this.store.closeActive();
        break;
      case 'split':
        this.store.split();
        break;
      case 'find':
        this.store.openFind();
        break;
      case 'clear':
        this.store.clear();
        break;
      case 'nextTab':
        this.store.stepTab(1);
        break;
      case 'prevTab':
        this.store.stepTab(-1);
        break;
    }
  }

  private cd(paneId: string, path: string): void {
    const sessionId = this.sessions.get(paneId);
    if (!sessionId) {
      return;
    }
    if (this.viewOf(paneId)?.fullScreenProgram()) {
      // vim, less, htop: the line would arrive there as keystrokes
      this.store.notice.set(this.t.cdBusy);
      return;
    }
    this.api
      .quoteCd(sessionId, path)
      // no line end: nothing runs until the user presses Enter (design 080 E13)
      .then((line) => this.api.write(sessionId, line))
      .catch((err) => this.store.notice.set(errorText(toFsError(err))));
  }

  private runPendingScript(
    paneId: string,
    sessionId: string,
    manifestPath: string,
    scriptName: string,
  ): void {
    this.api
      .quotePackageScript(sessionId, manifestPath, scriptName)
      .then((line) => {
        if (this.destroyed || this.sessions.get(paneId) !== sessionId) {
          return;
        }
        if (this.viewOf(paneId)?.plain() || this.seenOutput.has(paneId)) {
          void this.send(sessionId, `${line}\r`);
          return;
        }
        const timer = setTimeout(() => this.flushPendingCommand(paneId), 500);
        this.pendingCommands.set(paneId, { sessionId, line, timer, settled: false });
      })
      .catch((err) => this.store.notice.set(errorText(toFsError(err))));
  }

  private flushPendingCommand(paneId: string): void {
    const entry = this.pendingCommands.get(paneId);
    if (!entry) {
      return;
    }
    this.clearPendingCommand(paneId);
    if (this.destroyed || this.sessions.get(paneId) !== entry.sessionId) {
      return;
    }
    void this.send(entry.sessionId, `${entry.line}\r`);
  }

  private clearPendingCommand(paneId: string): void {
    const entry = this.pendingCommands.get(paneId);
    if (!entry) {
      return;
    }
    if (entry.timer !== null) {
      clearTimeout(entry.timer);
    }
    this.pendingCommands.delete(paneId);
  }

  private viewOf(paneId: string): TerminalView | undefined {
    const at = this.viewIds().findIndex((el) => el.nativeElement.dataset['pane'] === paneId);
    return at < 0 ? undefined : this.views()[at];
  }

  private activeView(): TerminalView | undefined {
    const p = this.store.activePane();
    return p ? this.viewOf(p.id) : undefined;
  }

  private focusActive(): void {
    if (this.store.visible()) {
      const view = this.activeView();
      view?.fitNow();
      view?.focus();
    }
  }

  // ---- tabs (APG tablist: arrows move, Delete closes) ----

  protected onTabKey(evt: KeyboardEvent, tabId: string): void {
    const step =
      evt.key === 'ArrowRight' ? 1 : evt.key === 'ArrowLeft' ? -1 : evt.key === 'Home' ? 0 : null;
    if (evt.key === 'Delete') {
      evt.preventDefault();
      this.store.closeTab(tabId);
    } else if (evt.key === 'Enter' || evt.key === ' ') {
      evt.preventDefault();
      this.store.selectTab(tabId);
    } else if (step !== null) {
      evt.preventDefault();
      const tabs = this.store.tabs();
      const at = tabs.findIndex((t) => t.id === tabId);
      const next = step === 0 ? 0 : (at + step + tabs.length) % tabs.length;
      const el = this.host.nativeElement.querySelectorAll<HTMLElement>('[role="tab"]')[next];
      el?.focus();
    }
  }

  protected onProfile(select: HTMLSelectElement): void {
    const id = select.value;
    select.value = '';
    if (id) {
      this.store.newTab(id);
    }
  }

  // ---- search ----

  protected onFindInput(value: string): void {
    this.findText.set(value);
    this.activeView()?.find(value, true);
  }

  protected onFindKey(evt: KeyboardEvent): void {
    if (evt.key === 'Enter') {
      evt.preventDefault();
      this.activeView()?.find(this.findText(), !evt.shiftKey);
    } else if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      this.store.closeFind();
    }
  }

  protected findStep(forward: boolean): void {
    this.activeView()?.find(this.findText(), forward);
  }

  // ---- height ----

  protected onResizeDown(evt: PointerEvent): void {
    if (evt.button !== 0) {
      return;
    }
    (evt.currentTarget as HTMLElement).setPointerCapture(evt.pointerId);
    this.dragging.set(true);
    evt.preventDefault();
  }

  protected onResizeMove(evt: PointerEvent): void {
    if (this.dragging()) {
      const bottom = this.host.nativeElement.getBoundingClientRect().bottom;
      this.store.setHeight(bottom - evt.clientY, window.innerHeight);
    }
  }

  protected onResizeUp(): void {
    this.dragging.set(false);
  }

  protected onResizeKey(evt: KeyboardEvent): void {
    const step = evt.key === 'ArrowUp' ? HEIGHT_STEP : evt.key === 'ArrowDown' ? -HEIGHT_STEP : 0;
    if (step !== 0) {
      evt.preventDefault();
      this.store.setHeight(this.store.height() + step, window.innerHeight);
    }
  }
}
