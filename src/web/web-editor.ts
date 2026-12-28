import { Injectable } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { EditorApi } from '../app/core/editor/editor-api';
import type { EditorEvent, EditorFile, SaveRequest, Stamp } from '../app/core/editor/editor.models';
import { toFsError } from '../app/core/fs/fs-error';
import type { EncodingId } from '../app/core/preview/preview.models';
import { onLookChanged } from './web-apis';
import { WEB_TEXTS } from './web-texts';

const HASH = '#editor=';

/** The page of a file. What follows the `#` is not sent: no log of the server names the file. */
export function editorUrl(path: string): string {
  return `/${HASH}${encodeURIComponent(path)}`;
}

/** The file a page is for; null = it is the file manager. */
export function editorPath(hash: string): string | null {
  if (!hash.startsWith(HASH)) {
    return null;
  }
  try {
    return decodeURIComponent(hash.slice(HASH.length)) || null;
  } catch {
    return null;
  }
}

/**
 * The built-in editor in a tab of the browser (design 090 E2/E5). The server knows no windows:
 * the page says which file it means, and the server checks it like every other path.
 */
@Injectable()
export class WebEditorApi extends EditorApi {
  private readonly path = editorPath(location.hash);

  // not `async`: a browser opens a tab only right in the key press
  open(path: string): Promise<void> {
    // the name finds the tab this file already has – with its text, nothing is loaded again
    const tab = window.open(editorUrl(path), `fnf-editor:${path}`);
    if (!tab) {
      const message = WEB_TEXTS.tabBlocked;
      return Promise.reject(toFsError({ code: 'window_not_allowed', message, path }));
    }
    tab.focus();
    return Promise.resolve();
  }

  async subscribe(onEvent: (event: EditorEvent) => void): Promise<void> {
    onLookChanged(() => onEvent({ type: 'lookChanged' }));
  }

  load(encoding: EncodingId | null): Promise<EditorFile> {
    return this.call('editor_load', { encoding });
  }

  save(req: SaveRequest): Promise<Stamp> {
    return this.call('editor_save', { req });
  }

  check(): Promise<Stamp | null> {
    return this.call('editor_check', {});
  }

  async state(): Promise<void> {
    // the browser asks before the tab closes (`beforeunload`)
  }

  async close(): Promise<void> {
    window.close();
  }

  private async call<T>(command: string, args: Record<string, unknown>): Promise<T> {
    try {
      return await invoke<T>(command, { path: this.path, ...args });
    } catch (err) {
      throw toFsError(err);
    }
  }
}
