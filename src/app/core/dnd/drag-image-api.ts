import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';

/** The picture of a drag from a browser (Rust `commands::web_image::DraggedImage`). */
export interface DraggedImage {
  /** A checked `http`/`https` address – the job `fetchImage` loads it. */
  readonly url: string;
}

/**
 * Facade for "which picture does the drag from another program carry" (design 088).
 * Tauri reports only file paths for a drag; a picture dragged out of a browser arrives
 * with an empty list, and Rust looks at the drag itself (macOS only so far).
 */
export abstract class DragImageApi {
  /** The picture of the last drag from another program, null when it carried none. */
  abstract dragged(): Promise<DraggedImage | null>;
}

@Injectable()
export class TauriDragImageApi extends DragImageApi {
  async dragged(): Promise<DraggedImage | null> {
    if (!isTauri()) {
      return null;
    }
    try {
      return await invoke<DraggedImage | null>('dragged_image');
    } catch (err) {
      throw toFsError(err);
    }
  }
}
