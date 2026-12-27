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
import { SessionApi } from '../app/core/session/session-api';
import { LoadedSession, Session } from '../app/core/session/session.models';

/**
 * What belongs to one browser and not to the server (design 089 E9): the tabs with their
 * folders, and where the cursor was in them. Two people can use the server side by side.
 */
export const SESSION_KEY = 'fnf.session';
export const FOLDERS_KEY = 'fnf.folder-memory';

/** The stored value, `null` if there is none or it cannot be read. */
function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') as unknown;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw toFsError({ code: 'io', message, path: null });
  }
}

@Injectable()
export class WebSessionApi extends SessionApi {
  /** The server looks at the stored tabs: folders can be gone, or locked since. */
  async load(): Promise<LoadedSession> {
    try {
      return await invoke<LoadedSession>('resolve_session', { session: read(SESSION_KEY) });
    } catch (err) {
      throw toFsError(err);
    }
  }

  async save(session: Session): Promise<void> {
    write(SESSION_KEY, session);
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
