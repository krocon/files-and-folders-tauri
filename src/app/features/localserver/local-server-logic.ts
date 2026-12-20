import { DirEntry, isNavigableDir, isParentRow } from '../../core/fs/fs.models';
import { LocalServerInfo } from '../../core/localserver/local-server.models';
import { isRemotePath } from '../../core/remote/remote-path';
import { ContextKind } from '../menus/menu-model';
import { MenuItem } from '../workspace/context-menu';

export const SERVER_MENU_OPEN_PREFIX = 'localserver:open:';
export const SERVER_MENU_COPY_PREFIX = 'localserver:copy:';
export const SERVER_MENU_GOTO_PREFIX = 'localserver:goto:';
export const SERVER_MENU_STOP_PREFIX = 'localserver:stop:';
export const SERVER_MENU_STOP_ALL = 'localserver:stopAll';

/** Resolved path to send to Rust plus the known folder path to match running servers. */
export interface ServerTarget {
  /** Opaque path sent to `local_server_start` (HTML file or folder). */
  readonly path: string;
  /** Served folder path when known without splitting `path` in the frontend. */
  readonly matchRootDir: string | null;
}

export interface ServerMenuTexts {
  readonly openInBrowser: string;
  readonly copyUrl: string;
  readonly openFolder: string;
  readonly stopServer: string;
  readonly stopAll: string;
  readonly chipOne: (name: string, port: number) => string;
}

export type ServerMenuChoice =
  | { readonly kind: 'open' | 'copy' | 'goto' | 'stop'; readonly id: string }
  | { readonly kind: 'stopAll' };

/** True when `entry` is a local `.html` or `.htm` file (or symlink to a file). */
export function isHtmlEntry(entry: DirEntry): boolean {
  if (entry.lossyName || isParentRow(entry)) {
    return false;
  }
  const isFile = entry.kind === 'file' || (entry.kind === 'symlink' && entry.targetKind === 'file');
  if (!isFile) {
    return false;
  }
  const lower = entry.name.toLowerCase();
  return lower.endsWith('.html') || lower.endsWith('.htm');
}

/**
 * Target for `LOCAL_SERVER_OPEN` from the menu bar, command palette, or shortcut:
 * - Cursor on a local folder → serves that folder.
 * - Cursor on a local `.html`/`.htm` file → serves its parent folder and opens that file.
 * - Otherwise → serves the active panel's current local folder.
 */
export function resolveServerTarget(input: {
  readonly entry: DirEntry | null;
  readonly currentDir: string | null;
  readonly isResultTab: boolean;
  readonly inArchive: boolean;
}): ServerTarget | null {
  if (input.inArchive) {
    return null;
  }
  const { entry, currentDir, isResultTab } = input;
  if (entry && !isParentRow(entry) && !isRemotePath(entry.path)) {
    if (isNavigableDir(entry)) {
      return { path: entry.path, matchRootDir: entry.path };
    }
    if (isHtmlEntry(entry)) {
      const parentDir = !isResultTab && currentDir && !isRemotePath(currentDir) ? currentDir : null;
      return { path: entry.path, matchRootDir: parentDir };
    }
  }
  if (currentDir && !isRemotePath(currentDir)) {
    return { path: currentDir, matchRootDir: currentDir };
  }
  return null;
}

/**
 * Target for the context menu: shown only on local `.html`/`.htm` files and local folders
 * (never on unrelated files like images/PDFs, never inside archives or on remote servers).
 */
export function contextServerTarget(input: {
  readonly kind: ContextKind;
  readonly entry: DirEntry | null;
  readonly currentDir: string | null;
  readonly inArchive: boolean;
}): ServerTarget | null {
  if (input.inArchive || !input.entry || isParentRow(input.entry)) {
    return null;
  }
  if (isRemotePath(input.entry.path)) {
    return null;
  }
  if (input.kind === 'folder' || input.kind === 'resultFolder') {
    return isNavigableDir(input.entry)
      ? { path: input.entry.path, matchRootDir: input.entry.path }
      : null;
  }
  if (input.kind === 'file' || input.kind === 'result') {
    if (isNavigableDir(input.entry)) {
      return { path: input.entry.path, matchRootDir: input.entry.path };
    }
    if (isHtmlEntry(input.entry)) {
      const parentDir =
        input.kind === 'file' && input.currentDir && !isRemotePath(input.currentDir)
          ? input.currentDir
          : null;
      return { path: input.entry.path, matchRootDir: parentDir };
    }
  }
  return null;
}

/** Finds a running server whose root matches `rootDir`. */
export function findServerForRoot(
  servers: readonly LocalServerInfo[],
  rootDir: string | null,
): LocalServerInfo | null {
  if (!rootDir) {
    return null;
  }
  return servers.find((s) => s.rootDir === rootDir) ?? null;
}

/** Builds the popup menu items for the button-bar server indicator. */
export function buildServerMenuItems(
  servers: readonly LocalServerInfo[],
  texts: ServerMenuTexts,
): MenuItem[] {
  if (servers.length === 0) {
    return [];
  }
  if (servers.length === 1) {
    const s = servers[0];
    return [
      { id: `h:localserver:${s.id}`, label: `${s.folderName} · :${s.port}`, heading: true },
      ...actionsForServer(s, texts),
    ];
  }
  const items: MenuItem[] = servers.map((s) => ({
    id: `sub:localserver:${s.id}`,
    label: texts.chipOne(s.folderName, s.port),
    icon: 'globe',
    hint: s.rootDir,
    children: actionsForServer(s, texts),
  }));
  items.push({ id: '-localserver:all', label: '', separator: true });
  items.push({ id: SERVER_MENU_STOP_ALL, label: texts.stopAll, icon: 'stop' });
  return items;
}

function actionsForServer(s: LocalServerInfo, texts: ServerMenuTexts): MenuItem[] {
  return [
    {
      id: `${SERVER_MENU_OPEN_PREFIX}${s.id}`,
      label: texts.openInBrowser,
      icon: 'external-link',
      hint: s.lastUrl,
    },
    {
      id: `${SERVER_MENU_COPY_PREFIX}${s.id}`,
      label: texts.copyUrl,
      icon: 'clipboard',
      hint: s.lastUrl,
    },
    {
      id: `${SERVER_MENU_GOTO_PREFIX}${s.id}`,
      label: texts.openFolder,
      icon: 'folder-open-o',
      hint: s.rootDir,
    },
    { id: `-localserver:${s.id}`, label: '', separator: true },
    {
      id: `${SERVER_MENU_STOP_PREFIX}${s.id}`,
      label: texts.stopServer,
      icon: 'stop',
    },
  ];
}

/** Parses an item id emitted by the button-bar server menu. */
export function parseServerMenuChoice(id: string): ServerMenuChoice | null {
  if (id === SERVER_MENU_STOP_ALL) {
    return { kind: 'stopAll' };
  }
  if (id.startsWith(SERVER_MENU_OPEN_PREFIX)) {
    return { kind: 'open', id: id.slice(SERVER_MENU_OPEN_PREFIX.length) };
  }
  if (id.startsWith(SERVER_MENU_COPY_PREFIX)) {
    return { kind: 'copy', id: id.slice(SERVER_MENU_COPY_PREFIX.length) };
  }
  if (id.startsWith(SERVER_MENU_GOTO_PREFIX)) {
    return { kind: 'goto', id: id.slice(SERVER_MENU_GOTO_PREFIX.length) };
  }
  if (id.startsWith(SERVER_MENU_STOP_PREFIX)) {
    return { kind: 'stop', id: id.slice(SERVER_MENU_STOP_PREFIX.length) };
  }
  return null;
}
