import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { McpGuardService } from '../../core/mcp/mcp-guard.service';
import { isRemotePath } from '../../core/remote/remote-path';
import { TerminalSession } from '../../core/session/session.models';
import { HOST } from '../../core/host/host';
import { SettingsStore } from '../../core/settings/settings.store';
import { TerminalProfile } from '../../core/terminal/terminal.models';
import { WorkspaceStore } from '../workspace/workspace.store';
import {
  activePane,
  activeTab,
  addTab,
  allPanes,
  canSplit,
  clampHeight,
  EMPTY_MODEL,
  MAX_PANES,
  NewPane,
  paneCount,
  patchPane,
  removePane,
  removeTab,
  selectPane,
  selectTab,
  splitActive,
  stepTab,
  TerminalModel,
  TerminalPane,
} from './terminal-logic';
import { TERMINAL_TEXTS } from './terminal-texts';

let nextId = 0;

export interface PendingPackageScript {
  readonly paneId: string;
  readonly manifestPath: string;
  readonly scriptName: string;
}

/**
 * State of the terminal field (design 080, root): shown and height (in the
 * session via `WorkspaceStore.terminal`), the tabs and panes, focus and search.
 *
 * It never talks to a shell: only `TerminalPanel` imports `TerminalApi`. The
 * store changes the model (a new pane is `starting`, a closed one is gone) and
 * the panel makes the backend follow.
 */
@Injectable({ providedIn: 'root' })
export class TerminalStore {
  private readonly ws = inject(WorkspaceStore);
  private readonly settings = inject(SettingsStore);
  private readonly mcpGuard = inject(McpGuardService);

  private readonly host = inject(HOST);
  readonly enabled = computed(() => !this.host.web && this.settings.get('terminal.enabled'));
  readonly visible = computed(() => this.enabled() && this.ws.terminal().visible);
  readonly height = computed(() => this.ws.terminal().height);
  readonly fontSize = computed(() => this.settings.get('terminal.fontSize'));
  readonly scrollback = computed(() => this.settings.get('terminal.scrollback'));

  readonly model = signal<TerminalModel>(EMPTY_MODEL);
  readonly tabs = computed(() => this.model().tabs);
  readonly activeTab = computed(() => activeTab(this.model()));
  readonly activePane = computed(() => activePane(this.model()));
  readonly panes = computed(() => allPanes(this.model()));
  /** The field stays in the DOM while shells run, so their screens survive hiding. */
  readonly mounted = computed(
    () => this.enabled() && (this.ws.terminal().visible || this.tabs().length > 0),
  );
  readonly canSplit = computed(() => canSplit(this.model()));
  readonly canAdd = computed(() => paneCount(this.model()) < MAX_PANES);

  readonly profiles = signal<readonly TerminalProfile[]>([]);
  /** The focus is in a terminal screen. */
  readonly focused = signal(false);
  /** Bumped to move the focus into the active screen. */
  readonly focusRequest = signal(0);
  readonly findOpen = signal(false);
  /** Bumped to empty the active screen. */
  readonly clearRequest = signal(0);
  /** "Go to this folder" for a pane; the panel asks Rust for the quoted line. */
  readonly cdRequest = signal<{ paneId: string; path: string; seq: number } | null>(null);
  /** Package script waiting to run as soon as its newly spawned pane is ready. */
  private readonly pendingScripts = new Map<string, PendingPackageScript>();
  /** A short message in the bar of the field (limit reached …). */
  readonly notice = signal('');
  /** For the live region. */
  readonly announcement = signal('');

  constructor() {
    // Switched off in the settings: the field goes and its panel ends the shells.
    // Nothing of them may stay here – no pane without a shell when it comes back.
    effect(() => {
      if (!this.enabled()) {
        untracked(() => {
          this.model.set(EMPTY_MODEL);
          this.pendingScripts.clear();
          this.focused.set(false);
          this.findOpen.set(false);
          this.cdRequest.set(null);
          this.notice.set('');
        });
      }
    });
  }

  /**
   * The folder a new shell starts in: the local folder of the active panel.
   * `undefined` (server, archive, no folder) lets Rust use the home folder.
   */
  startDir(): string | undefined {
    const dir = this.ws.actionDir();
    const inArchive = this.ws.panel()?.store.archive() != null;
    return dir === null || inArchive || isRemotePath(dir) ? undefined : dir;
  }

  // ---- visibility and focus ----

  /** `TOGGLE_TERMINAL`: shows the field (starting a shell if none runs) or hides it. */
  toggle(): void {
    if (this.visible()) {
      this.hide();
    } else {
      this.show();
    }
  }

  show(): void {
    if (!this.enabled()) {
      return;
    }
    this.patch({ visible: true });
    if (this.tabs().length === 0) {
      this.newTab();
    }
    this.announcement.set(TERMINAL_TEXTS.announceOpen);
    this.focusRequest.update((n) => n + 1);
  }

  /** Hides the field; the shells keep running. */
  hide(): void {
    this.patch({ visible: false });
    this.findOpen.set(false);
    this.focused.set(false);
    this.announcement.set(TERMINAL_TEXTS.announceHidden);
    this.focusList();
  }

  focusList(): void {
    this.ws.requestFocus(this.ws.activeSide());
  }

  /** `FOCUS_TERMINAL`: between the file list and the terminal. */
  switchFocus(): void {
    if (this.visible() && this.focused()) {
      this.focusList();
    } else if (!this.visible()) {
      this.show();
    } else {
      if (this.tabs().length === 0) {
        this.newTab();
      }
      this.focusRequest.update((n) => n + 1);
    }
  }

  setHeight(px: number, windowHeight?: number): void {
    const height = clampHeight(px, windowHeight);
    if (height !== this.height()) {
      this.patch({ height });
    }
  }

  private patch(p: Partial<TerminalSession>): void {
    this.ws.terminal.update((s) => ({ ...s, ...p }));
  }

  // ---- tabs and panes ----

  /** A new tab with the shell of `profileId` (default shell without one). */
  newTab(profileId?: string): void {
    const p = this.newPane(profileId);
    if (!p) {
      return;
    }
    this.model.update((m) => addTab(m, `tt${++nextId}`, p));
    this.afterAdd();
  }

  /** A second shell beside the active one. */
  split(): void {
    if (!this.canSplit()) {
      return;
    }
    const p = this.newPane(this.activePane()?.profileId);
    if (!p) {
      return;
    }
    this.model.update((m) => splitActive(m, p));
    this.afterAdd();
  }

  private newPane(profileId?: string): NewPane | null {
    // an MCP client just changed the view (maybe the folder the shell would start in)
    if (!this.enabled() || this.mcpGuard.locked()) {
      return null;
    }
    if (!this.canAdd()) {
      this.notice.set(TERMINAL_TEXTS.tooMany);
      return null;
    }
    this.notice.set('');
    return { id: `tp${++nextId}`, profileId, startDir: this.startDir() };
  }

  private afterAdd(): void {
    this.patch({ visible: true });
    this.focusRequest.update((n) => n + 1);
  }

  /** Starts the shell of an ended or failed pane again, in the same place. */
  restart(paneId: string): void {
    this.model.update((m) =>
      patchPane(m, paneId, {
        state: 'starting',
        exitCode: undefined,
        error: undefined,
        title: '',
        cwd: undefined,
      }),
    );
    this.focusRequest.update((n) => n + 1);
  }

  selectTab(tabId: string): void {
    this.model.update((m) => selectTab(m, tabId));
    this.focusRequest.update((n) => n + 1);
  }

  stepTab(step: number): void {
    this.model.update((m) => stepTab(m, step));
    this.focusRequest.update((n) => n + 1);
  }

  /** The user clicked into a pane. */
  selectPane(paneId: string): void {
    this.model.update((m) => selectPane(m, paneId));
  }

  closeTab(tabId: string): void {
    this.model.update((m) => removeTab(m, tabId));
    this.afterRemove();
  }

  /** `TERMINAL_CLOSE_TAB`: the active pane – and with its last pane the tab. */
  closeActive(): void {
    const p = this.activePane();
    if (p) {
      this.closePane(p.id);
    }
  }

  closePane(paneId: string): void {
    this.model.update((m) => removePane(m, paneId));
    this.afterRemove();
  }

  /** `TERMINAL_KILL_ALL`. */
  closeAll(): void {
    this.model.set(EMPTY_MODEL);
    this.afterRemove();
  }

  private afterRemove(): void {
    this.notice.set('');
    const alive = new Set(this.panes().map((p) => p.id));
    for (const id of this.pendingScripts.keys()) {
      if (!alive.has(id)) {
        this.pendingScripts.delete(id);
      }
    }
    if (this.tabs().length === 0) {
      // nothing left to show: the field goes, the list has the focus again
      if (this.ws.terminal().visible) {
        this.hide();
      }
    } else if (this.visible()) {
      this.focusRequest.update((n) => n + 1);
    }
  }

  // ---- what the panel reports ----

  started(paneId: string, shell: string): void {
    this.model.update((m) => patchPane(m, paneId, { state: 'running', shell }));
  }

  failed(paneId: string, error: string): void {
    this.model.update((m) => patchPane(m, paneId, { state: 'failed', error }));
  }

  /** Title and folder from the shell's output – both only ever shown as text. */
  reported(paneId: string, info: { title?: string; cwd?: string }): void {
    const patch: Partial<TerminalPane> = {
      ...(info.title !== undefined ? { title: info.title } : {}),
      ...(info.cwd !== undefined ? { cwd: info.cwd } : {}),
    };
    this.model.update((m) => patchPane(m, paneId, patch));
  }

  /** The shell ended: a clean exit closes the pane, anything else stays to be read. */
  exited(paneId: string, exitCode: number | null): void {
    if (exitCode === 0) {
      this.closePane(paneId);
    } else {
      this.model.update((m) =>
        patchPane(m, paneId, { state: 'exited', exitCode: exitCode ?? undefined }),
      );
    }
  }

  // ---- actions on the active pane ----

  openFind(): void {
    if (this.activePane()) {
      this.patch({ visible: true });
      this.findOpen.set(true);
    }
  }

  closeFind(): void {
    this.findOpen.set(false);
    this.focusRequest.update((n) => n + 1);
  }

  clear(): void {
    this.clearRequest.update((n) => n + 1);
  }

  readonly canCdHere = computed(
    () => this.activePane()?.state === 'running' && this.startDir() !== undefined,
  );

  /**
   * `TERMINAL_CD_HERE` (design 080 E13): puts `cd <folder of the active panel>`
   * on the command line of the active shell – without Enter.
   */
  cdHere(): void {
    const p = this.activePane();
    const path = this.startDir();
    if (!p || p.state !== 'running' || this.mcpGuard.locked()) {
      return;
    }
    if (path === undefined) {
      this.notice.set(TERMINAL_TEXTS.noFolder);
      return;
    }
    this.notice.set('');
    this.patch({ visible: true });
    this.cdRequest.set({ paneId: p.id, path, seq: ++nextId });
    this.focusRequest.update((n) => n + 1);
  }

  /**
   * Opens the terminal field with a new tab in `cwd` and queues the chosen
   * `package.json` script to execute once the shell has started.
   */
  runPackageScript(manifestPath: string, cwd: string, scriptName: string): boolean {
    if (!this.enabled() || this.mcpGuard.locked()) {
      return false;
    }
    if (!this.canAdd()) {
      this.notice.set(TERMINAL_TEXTS.tooMany);
      this.patch({ visible: true });
      return false;
    }
    this.notice.set('');
    const p: NewPane = { id: `tp${++nextId}`, startDir: cwd, title: scriptName };
    this.pendingScripts.set(p.id, { paneId: p.id, manifestPath, scriptName });
    this.model.update((m) => addTab(m, `tt${++nextId}`, p));
    this.announcement.set(TERMINAL_TEXTS.announceOpen);
    this.afterAdd();
    return true;
  }

  /** Called by `TerminalPanel` when `paneId`'s shell starts (or fails to start). */
  consumePendingScript(paneId: string): PendingPackageScript | null {
    const entry = this.pendingScripts.get(paneId) ?? null;
    if (entry) {
      this.pendingScripts.delete(paneId);
    }
    return entry;
  }
}
