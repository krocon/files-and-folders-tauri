import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { MoleProtected, MoleRowLocation, MoleStatus } from './mole.models';

/**
 * Facade of the Mole dialog (Rust `commands/mole.rs`, design 082). Nothing here runs
 * Mole or Homebrew – those are the jobs `molePreview`, `moleClean` and `moleInstall`
 * (`JobsStore.start`), and they take no parameters. A row is addressed as (report id,
 * index): no path, program or argument ever travels to Rust. Rejects with an `FsError`.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriMoleApi() })
export abstract class MoleApi {
  /** What is installed (runs `mo --version`), which Mole job runs, the last preview. */
  abstract status(): Promise<MoleStatus>;
  /** Adds the path of a row to Mole's whitelist. */
  abstract protect(reportId: string, row: number): Promise<MoleProtected>;
  /** The folder and entry of a row, for "show in panel". */
  abstract locateRow(reportId: string, row: number): Promise<MoleRowLocation>;
  /** Opens Mole's project page (a fixed URL in Rust). */
  abstract openHomepage(): Promise<void>;
}

@Injectable()
export class TauriMoleApi extends MoleApi {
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

  status(): Promise<MoleStatus> {
    return this.call('mole_status');
  }

  protect(reportId: string, row: number): Promise<MoleProtected> {
    return this.call('mole_protect', { reportId, row });
  }

  locateRow(reportId: string, row: number): Promise<MoleRowLocation> {
    return this.call('mole_locate_row', { reportId, row });
  }

  openHomepage(): Promise<void> {
    return this.call('mole_open_homepage');
  }
}
