import { LocalServerApi } from '../app/core/localserver/local-server-api';
import { LocalServerInfo } from '../app/core/localserver/local-server.models';

/** In-memory stub of {@link LocalServerApi} for unit tests. */
export class FakeLocalServerApi extends LocalServerApi {
  readonly startedPaths: string[] = [];
  readonly openedIds: string[] = [];
  readonly stoppedIds: string[] = [];
  stopAllCalls = 0;

  private seq = 0;
  private port = 51000;
  private active: LocalServerInfo[] = [];

  startError: unknown = null;
  openError: unknown = null;

  seed(servers: readonly LocalServerInfo[]): void {
    this.active = [...servers];
  }

  async start(path: string): Promise<LocalServerInfo> {
    this.startedPaths.push(path);
    if (this.startError) {
      throw this.startError;
    }
    const isFile = /\.(html?|htm)$/i.test(path);
    const idx = path.lastIndexOf('/');
    const rootDir = isFile && idx > 0 ? path.slice(0, idx) : path;
    const fileName = isFile && idx >= 0 ? path.slice(idx + 1) : null;
    const folderName = rootDir.slice(rootDir.lastIndexOf('/') + 1) || rootDir;

    const existingIdx = this.active.findIndex((s) => s.rootDir === rootDir);
    if (existingIdx >= 0) {
      const existing = this.active[existingIdx];
      const updated: LocalServerInfo = {
        ...existing,
        lastUrl: fileName
          ? `http://127.0.0.1:${existing.port}/${encodeURIComponent(fileName)}`
          : existing.url,
      };
      this.active[existingIdx] = updated;
      return updated;
    }

    const id = `srv-${++this.seq}`;
    const port = ++this.port;
    const url = `http://127.0.0.1:${port}/`;
    const info: LocalServerInfo = {
      id,
      rootDir,
      folderName,
      port,
      url,
      lastUrl: fileName ? `http://127.0.0.1:${port}/${encodeURIComponent(fileName)}` : url,
    };
    this.active.push(info);
    return info;
  }

  async openBrowser(id: string): Promise<void> {
    this.openedIds.push(id);
    if (this.openError) {
      throw this.openError;
    }
  }

  async stop(id: string): Promise<readonly LocalServerInfo[]> {
    this.stoppedIds.push(id);
    this.active = this.active.filter((s) => s.id !== id);
    return [...this.active];
  }

  async stopAll(): Promise<void> {
    this.stopAllCalls++;
    this.active = [];
  }

  async list(): Promise<readonly LocalServerInfo[]> {
    return [...this.active];
  }
}
