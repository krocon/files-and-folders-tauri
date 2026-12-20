import { Injectable } from '@angular/core';
import { invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { LocalServerInfo } from './local-server.models';

/**
 * Facade for starting, inspecting, opening and stopping local loopback static web servers.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriLocalServerApi() })
export abstract class LocalServerApi {
  abstract start(path: string): Promise<LocalServerInfo>;
  abstract openBrowser(id: string): Promise<void>;
  abstract stop(id: string): Promise<readonly LocalServerInfo[]>;
  abstract stopAll(): Promise<void>;
  abstract list(): Promise<readonly LocalServerInfo[]>;
}

@Injectable()
export class TauriLocalServerApi extends LocalServerApi {
  private ensureTauri(): void {
    if (!isTauri()) {
      throw toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
    }
  }

  async start(path: string): Promise<LocalServerInfo> {
    this.ensureTauri();
    try {
      return await invoke<LocalServerInfo>('local_server_start', { path });
    } catch (err) {
      throw toFsError(err);
    }
  }

  async openBrowser(id: string): Promise<void> {
    this.ensureTauri();
    try {
      await invoke<void>('local_server_open_browser', { id });
    } catch (err) {
      throw toFsError(err);
    }
  }

  async stop(id: string): Promise<readonly LocalServerInfo[]> {
    this.ensureTauri();
    try {
      return await invoke<LocalServerInfo[]>('local_server_stop', { id });
    } catch (err) {
      throw toFsError(err);
    }
  }

  async stopAll(): Promise<void> {
    this.ensureTauri();
    try {
      await invoke<void>('local_server_stop_all');
    } catch (err) {
      throw toFsError(err);
    }
  }

  async list(): Promise<readonly LocalServerInfo[]> {
    this.ensureTauri();
    try {
      return await invoke<LocalServerInfo[]>('local_server_list');
    } catch (err) {
      throw toFsError(err);
    }
  }
}
