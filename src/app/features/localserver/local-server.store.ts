import { inject, Injectable, signal } from '@angular/core';
import { ACTIONS } from '../../core/actions/action-catalog';
import { ActionService } from '../../core/actions/action.service';
import { errorText, toFsError } from '../../core/fs/fs-error';
import { DirEntry } from '../../core/fs/fs.models';
import { LocalServerApi } from '../../core/localserver/local-server-api';
import { LocalServerInfo } from '../../core/localserver/local-server.models';
import { ClipboardApi } from '../../core/os/clipboard';
import { ContextKind } from '../menus/menu-model';
import { MenuItem } from '../workspace/context-menu';
import { WorkspaceStore } from '../workspace/workspace.store';
import {
  contextServerTarget,
  findServerForRoot,
  parseServerMenuChoice,
  resolveServerTarget,
  ServerTarget,
} from './local-server-logic';
import { LOCAL_SERVER_TEXTS } from './local-server-texts';

/**
 * Manages running local loopback static web servers (root): starts/reuses servers for
 * local HTML files or folders, exposes their status to the button bar and context menu,
 * and stops individual or all servers.
 */
@Injectable({ providedIn: 'root' })
export class LocalServerStore {
  private readonly api = inject(LocalServerApi);
  private readonly ws = inject(WorkspaceStore);
  private readonly clipboard = inject(ClipboardApi);
  private readonly actions = inject(ActionService);

  readonly servers = signal<readonly LocalServerInfo[]>([]);
  /** Last status message for screen-reader live regions. */
  readonly status = signal('');

  /** Syncs the list of already-running servers on startup (silent without Tauri backend). */
  async init(): Promise<void> {
    try {
      this.servers.set(await this.api.list());
    } catch (err) {
      const e = toFsError(err);
      if (e.code !== 'no_backend') {
        this.actions.report(errorText(e));
      }
    }
  }

  /** Target resolved from the active panel's cursor/folder, or `null` if unavailable. */
  activeTarget(): ServerTarget | null {
    const panel = this.ws.panel();
    if (!panel) {
      return null;
    }
    const store = panel.store;
    const entry = panel.controller()?.cursorEntry() ?? null;
    const isResultTab = store.searchKey() !== null;
    const currentDir = isResultTab ? this.ws.actionDir() : (store.listing()?.path ?? null);
    return resolveServerTarget({
      entry,
      currentDir,
      isResultTab,
      inArchive: store.archive() !== null,
    });
  }

  canStart(): boolean {
    return this.activeTarget() !== null;
  }

  canStop(): boolean {
    return this.servers().length > 0;
  }

  /** Running server matching the active target folder, if any. */
  runningForActive(): LocalServerInfo | null {
    return findServerForRoot(this.servers(), this.activeTarget()?.matchRootDir ?? null);
  }

  /** Dynamic context-menu entries for `@localServer`. */
  contextItems(input: {
    readonly kind: ContextKind;
    readonly entry: DirEntry | null;
    readonly currentDir: string | null;
    readonly inArchive: boolean;
  }): MenuItem[] {
    const target = contextServerTarget(input);
    if (!target) {
      return [];
    }
    const running = findServerForRoot(this.servers(), target.matchRootDir);
    const openState = this.actions.state('LOCAL_SERVER_OPEN');
    const items: MenuItem[] = [
      {
        id: 'LOCAL_SERVER_OPEN',
        label: running
          ? LOCAL_SERVER_TEXTS.openRunning(running.port)
          : ACTIONS.LOCAL_SERVER_OPEN.label,
        shortcut: this.actions.shortcutLabel('LOCAL_SERVER_OPEN'),
        disabled: openState !== 'ready',
      },
    ];
    if (running) {
      items.push({
        id: 'LOCAL_SERVER_STOP',
        label: LOCAL_SERVER_TEXTS.stopRunning(running.port),
        shortcut: this.actions.shortcutLabel('LOCAL_SERVER_STOP'),
        disabled: this.actions.state('LOCAL_SERVER_STOP') !== 'ready',
      });
    }
    return items;
  }

  /** Starts (or reuses) a local web server for the active cursor/folder and opens it. */
  async startActive(): Promise<void> {
    const target = this.activeTarget();
    if (!target) {
      return;
    }
    await this.start(target.path);
  }

  async start(path: string): Promise<LocalServerInfo | null> {
    try {
      const info = await this.api.start(path);
      this.servers.update((list) => {
        const idx = list.findIndex((s) => s.id === info.id);
        return idx >= 0 ? list.map((s, i) => (i === idx ? info : s)) : [...list, info];
      });
      this.status.set(LOCAL_SERVER_TEXTS.started(info.lastUrl));
      return info;
    } catch (err) {
      // Keep the indicator in sync if the server started before browser launch failed.
      await this.refreshQuietly();
      throw err;
    }
  }

  async openBrowser(id: string): Promise<void> {
    try {
      await this.api.openBrowser(id);
    } catch (err) {
      const e = toFsError(err);
      if (e.code === 'not_found') {
        await this.refreshQuietly();
      }
      this.actions.report(errorText(e));
    }
  }

  async copyUrl(id: string): Promise<void> {
    const server = this.servers().find((s) => s.id === id);
    if (!server) {
      return;
    }
    try {
      await this.clipboard.writeText(server.lastUrl);
      this.status.set(LOCAL_SERVER_TEXTS.copiedUrl(server.lastUrl));
    } catch (err) {
      this.actions.report(errorText(toFsError(err)));
    }
  }

  goToFolder(id: string): void {
    const server = this.servers().find((s) => s.id === id);
    if (!server) {
      return;
    }
    this.ws.requestNavigate(this.ws.activeSide(), server.rootDir);
  }

  async stop(id: string): Promise<void> {
    const prev = this.servers().find((s) => s.id === id);
    try {
      const remaining = await this.api.stop(id);
      this.servers.set(remaining);
      if (prev) {
        this.status.set(LOCAL_SERVER_TEXTS.stopped(prev.folderName, prev.port));
      }
    } catch (err) {
      this.actions.report(errorText(toFsError(err)));
    }
  }

  /** Stops the server matching the active folder, or the sole server, or all running servers. */
  async stopActive(): Promise<void> {
    const matching = this.runningForActive();
    if (matching) {
      await this.stop(matching.id);
      return;
    }
    const list = this.servers();
    if (list.length === 1) {
      await this.stop(list[0].id);
    } else if (list.length > 1) {
      await this.stopAll();
    }
  }

  async stopAll(): Promise<void> {
    try {
      await this.api.stopAll();
      this.servers.set([]);
      this.status.set(LOCAL_SERVER_TEXTS.stoppedAll);
    } catch (err) {
      this.actions.report(errorText(toFsError(err)));
    }
  }

  /** Executes an item chosen from the button-bar server popup menu. */
  async runMenuChoice(choiceId: string): Promise<void> {
    const choice = parseServerMenuChoice(choiceId);
    if (!choice) {
      return;
    }
    switch (choice.kind) {
      case 'open':
        await this.openBrowser(choice.id);
        break;
      case 'copy':
        await this.copyUrl(choice.id);
        break;
      case 'goto':
        this.goToFolder(choice.id);
        break;
      case 'stop':
        await this.stop(choice.id);
        break;
      case 'stopAll':
        await this.stopAll();
        break;
    }
  }

  private async refreshQuietly(): Promise<void> {
    try {
      this.servers.set(await this.api.list());
    } catch {
      // Ignore secondary refresh errors.
    }
  }
}
