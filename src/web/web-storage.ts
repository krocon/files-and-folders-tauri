import { Injectable } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { toFsError } from '../app/core/fs/fs-error';
import { FolderMemoryApi } from '../app/core/memory/folder-memory-api';
import {
  EMPTY_FOLDER_MEMORY,
  FolderMemoryFile,
  LoadedFolderMemory,
  SavedFolder,
  SavedTabFolders,
} from '../app/core/memory/folder-memory.models';
import { sameValue } from '../app/core/settings/settings.models';
import { SessionApi } from '../app/core/session/session-api';
import { LoadedSession, Session } from '../app/core/session/session.models';

/**
 * What belongs to one browser and not to the server (design 089 E9): the tabs with their
 * folders, and where the cursor was in them. Two people can use the server side by side.
 *
 * Two pages of one browser as well: each has its own in `sessionStorage`, which also survives
 * loading the page again; a new page starts with what was stored last (`localStorage`). Only the
 * favourites are common to all.
 */
export const SESSION_KEY = 'fnf.session';
export const FOLDERS_KEY = 'fnf.folder-memory';

/** The stored value, `null` if there is none or it cannot be read. */
function parse(storage: Storage, key: string): unknown {
  try {
    return JSON.parse(storage.getItem(key) ?? 'null') as unknown;
  } catch {
    return null;
  }
}

/** Of this page, else of the last one. */
const read = (key: string) => parse(sessionStorage, key) ?? parse(localStorage, key);

function write(key: string, own: unknown, common = own): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(own));
    localStorage.setItem(key, JSON.stringify(common));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw toFsError({ code: 'io', message, path: null });
  }
}

function commonFavorites(): readonly string[] | null {
  const list = (parse(localStorage, SESSION_KEY) as Partial<Session> | null)?.favorites;
  return Array.isArray(list) && list.every((f) => typeof f === 'string') ? list : null;
}

@Injectable()
export class WebSessionApi extends SessionApi {
  /** The favourites this page last loaded or stored. */
  private known: readonly string[] = [];

  /** The server looks at the stored tabs: folders can be gone, or locked since. */
  async load(): Promise<LoadedSession> {
    const own = read(SESSION_KEY);
    const favorites = commonFavorites();
    const session = own && favorites ? { ...own, favorites } : own;
    try {
      const loaded = await invoke<LoadedSession>('resolve_session', { session });
      this.known = loaded.session.favorites;
      return loaded;
    } catch (err) {
      throw toFsError(err);
    }
  }

  async save(session: Session): Promise<void> {
    const own = session.favorites;
    const { known } = this;
    let favorites = own;
    const common = commonFavorites();
    if (common && !sameValue(common, known)) {
      // another page changed them: only what is new or gone here is taken over
      const added = own.filter((f) => !known.includes(f) && !common.includes(f));
      favorites = [...common.filter((f) => own.includes(f) || !known.includes(f)), ...added];
    }
    write(SESSION_KEY, session, { ...session, favorites });
    this.known = own;
  }
}

@Injectable()
export class WebFolderMemoryApi extends FolderMemoryApi {
  async load(): Promise<LoadedFolderMemory> {
    const value = read(FOLDERS_KEY);
    return { value: isMemory(value) ? value : EMPTY_FOLDER_MEMORY, warning: null };
  }

  async save(memory: FolderMemoryFile): Promise<void> {
    write(FOLDERS_KEY, memory);
  }
}

function isMemory(v: unknown): v is FolderMemoryFile {
  const file = v as FolderMemoryFile | null;
  return file?.version === 1 && Array.isArray(file.tabs) && file.tabs.every(isTab);
}

function isTab(t: SavedTabFolders | null): boolean {
  return typeof t?.tabId === 'string' && Array.isArray(t.folders) && t.folders.every(isFolder);
}

function isFolder(f: SavedFolder | null): boolean {
  return (
    typeof f?.path === 'string' &&
    (f.cursor === null || typeof f.cursor === 'string') &&
    Array.isArray(f.marks) &&
    f.marks.every((m) => typeof m === 'string') &&
    typeof f.scrollTop === 'number'
  );
}
