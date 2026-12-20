import { TerminalApi } from '../app/core/terminal/terminal-api';
import {
  TerminalChunk,
  TerminalInfo,
  TerminalProfile,
  TerminalSpawn,
} from '../app/core/terminal/terminal.models';

/** A terminal backend for tests: records the calls, lets the test send output. */
export class FakeTerminalApi extends TerminalApi {
  profileList: TerminalProfile[] = [
    { id: 'zsh', label: 'zsh', available: true, default: true },
    { id: 'bash', label: 'bash', available: true, default: false },
    { id: 'fish', label: 'fish', available: false, default: false },
  ];
  readonly spawned: TerminalSpawn[] = [];
  readonly written: { sessionId: string; data: string }[] = [];
  readonly resized: { sessionId: string; cols: number; rows: number }[] = [];
  readonly closed: string[] = [];
  /** Rejects the next spawn with this. */
  spawnError: unknown = null;
  private readonly sinks = new Map<string, (chunk: TerminalChunk) => void>();
  private next = 1;

  profiles(): Promise<TerminalProfile[]> {
    return Promise.resolve(this.profileList);
  }

  spawn(request: TerminalSpawn, onChunk: (chunk: TerminalChunk) => void): Promise<TerminalInfo> {
    this.spawned.push(request);
    if (this.spawnError) {
      const err = this.spawnError;
      this.spawnError = null;
      return Promise.reject(err);
    }
    const sessionId = `pty-${this.next++}`;
    this.sinks.set(sessionId, onChunk);
    return Promise.resolve({
      sessionId,
      profileId: request.profileId ?? 'zsh',
      cwd: request.cwd ?? '/home/me',
      cols: request.cols,
      rows: request.rows,
    });
  }

  write(sessionId: string, data: string): Promise<void> {
    this.written.push({ sessionId, data });
    return Promise.resolve();
  }

  resize(sessionId: string, cols: number, rows: number): Promise<void> {
    this.resized.push({ sessionId, cols, rows });
    return Promise.resolve();
  }

  close(sessionId: string): Promise<number | null> {
    this.closed.push(sessionId);
    this.sinks.delete(sessionId);
    return Promise.resolve(null);
  }

  /** Package manager used by `quotePackageScript` in tests. */
  packageManager: 'pnpm' | 'npm' | 'yarn' | 'bun' = 'pnpm';

  quoteCd(_sessionId: string, path: string): Promise<string> {
    return Promise.resolve(`cd '${path}'`);
  }

  quotePackageScript(
    _sessionId: string,
    _manifestPath: string,
    scriptName: string,
  ): Promise<string> {
    return Promise.resolve(`${this.packageManager} run ${scriptName}`);
  }

  /** Output (or the end) of a session, as Rust would send it. */
  emit(sessionId: string, chunk: Partial<TerminalChunk>): void {
    this.sinks.get(sessionId)?.({ seq: 0, data: '', exited: false, ...chunk });
  }
}
