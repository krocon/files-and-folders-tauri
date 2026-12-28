import { Injectable } from '@angular/core';
import { Channel, invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import type { EncodingId } from '../preview/preview.models';
import { Outbox } from '../themestudio/outbox';
import type { EditorEvent, EditorFile, SaveRequest, Stamp } from './editor.models';

/**
 * Facade of the built-in editor (Rust `commands/editor.rs`, design 090). The file manager
 * calls only {@link open}; everything else belongs to an editor window and means *its* file –
 * the page never names one. Rejects with an `FsError`.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriEditorApi() })
export abstract class EditorApi {
  /** File manager: opens a window for a text file, or brings the one it has to the front. */
  abstract open(path: string): Promise<void>;
  abstract subscribe(onEvent: (event: EditorEvent) => void): Promise<void>;
  /** `encoding` null = find out. */
  abstract load(encoding: EncodingId | null): Promise<EditorFile>;
  abstract save(req: SaveRequest): Promise<Stamp>;
  /** The stamp of the file as it is now; null = it is gone. */
  abstract check(): Promise<Stamp | null>;
  /** Unsaved text? Does the user see the question about it? */
  abstract state(dirty: boolean, asking: boolean): Promise<void>;
  /** Closes the window without a question. */
  abstract close(): Promise<void>;
}

@Injectable()
export class TauriEditorApi extends EditorApi {
  // the newest state is the one that counts
  private readonly states = new Outbox<{ dirty: boolean; asking: boolean }>(
    (state) => call('editor_state', state),
    (_, newer) => newer,
  );

  open(path: string): Promise<void> {
    return call('editor_open', { path });
  }

  subscribe(onEvent: (event: EditorEvent) => void): Promise<void> {
    const channel = new Channel<EditorEvent>();
    channel.onmessage = onEvent;
    return call('editor_subscribe', { onEvent: channel });
  }

  load(encoding: EncodingId | null): Promise<EditorFile> {
    return call('editor_load', { encoding });
  }

  save(req: SaveRequest): Promise<Stamp> {
    return call('editor_save', { req });
  }

  check(): Promise<Stamp | null> {
    return call('editor_check', {});
  }

  state(dirty: boolean, asking: boolean): Promise<void> {
    return this.states.send({ dirty, asking });
  }

  close(): Promise<void> {
    return call('editor_close', {});
  }
}

async function call<T>(command: string, args: Record<string, unknown>): Promise<T> {
  if (!isTauri()) {
    throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
  }
  try {
    return await invoke<T>(command, args);
  } catch (err) {
    throw toFsError(err);
  }
}
