import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { PackageScripts } from './package-scripts.models';

/**
 * Facade for reading scripts and package manager of a local `package.json`.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriPackageScriptsApi() })
export abstract class PackageScriptsApi {
  abstract read(path: string): Promise<PackageScripts>;
}

@Injectable()
export class TauriPackageScriptsApi extends PackageScriptsApi {
  async read(path: string): Promise<PackageScripts> {
    if (!isTauri()) {
      throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
    }
    try {
      return await invoke<PackageScripts>('read_package_scripts', { path });
    } catch (err) {
      throw toFsError(err);
    }
  }
}
