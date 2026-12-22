import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { MetaRecord, MetaTool, ReadSlot } from './metadata.models';

/**
 * Facade of the metadata commands (Rust `commands/metadata.rs`, design 083). Lists of
 * files are the job `metadata` (`JobsStore.start`). Nothing sends a program or an
 * argument. Rejects with an `FsError`.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriMetadataApi() })
export abstract class MetadataApi {
  /** Whether ExifTool is there and new enough (runs `-ver`). */
  abstract status(): Promise<MetaTool>;
  /**
   * All tags of one file. It ends a read still running in the same `slot`; that one
   * rejects with `metadata_failed`.
   */
  abstract read(path: string, slot: ReadSlot): Promise<MetaRecord>;
  /** ExifTool's project page in the browser; the address is Rust's. */
  abstract openHomepage(): Promise<void>;
}

@Injectable()
export class TauriMetadataApi extends MetadataApi {
  private async call<T>(cmd: string, args?: Record<string, unknown>): Promise<T> {
    if (!isTauri()) {
      throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
    }
    try {
      return await invoke<T>(cmd, args);
    } catch (err) {
      throw toFsError(err);
    }
  }

  status(): Promise<MetaTool> {
    return this.call('metadata_status');
  }

  read(path: string, slot: ReadSlot): Promise<MetaRecord> {
    return this.call('read_metadata', { path, slot });
  }

  openHomepage(): Promise<void> {
    return this.call('metadata_open_homepage');
  }
}
