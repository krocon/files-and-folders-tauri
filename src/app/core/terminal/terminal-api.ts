import { Injectable } from '@angular/core';
import { Channel, invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { TerminalChunk, TerminalInfo, TerminalProfile, TerminalSpawn } from './terminal.models';

/**
 * The one way to a shell in a pseudo-terminal (design 080 E5). **Only
 * `TerminalPanel` may import this file** – a spec scans the sources: bytes reach
 * a shell from the keyboard in the terminal and from nowhere else.
 */
@Injectable({ providedIn: 'root', useFactory: () => new TauriTerminalApi() })
export abstract class TerminalApi {
  abstract profiles(): Promise<TerminalProfile[]>;
  /** Starts the shell of a profile; `onChunk` gets its output and, last, the end. */
  abstract spawn(
    request: TerminalSpawn,
    onChunk: (chunk: TerminalChunk) => void,
  ): Promise<TerminalInfo>;
  abstract write(sessionId: string, data: string): Promise<void>;
  abstract resize(sessionId: string, cols: number, rows: number): Promise<void>;
  /** Ends a session; an unknown id is fine. Resolves with the exit code, if known. */
  abstract close(sessionId: string): Promise<number | null>;
  /** The `cd` line for `path`, quoted for the session's shell, without a line end. */
  abstract quoteCd(sessionId: string, path: string): Promise<string>;
  /**
   * The `<pm> run <script>` line for a script declared in `manifestPath`,
   * validated and quoted for the session's shell by Rust, without a line end.
   */
  abstract quotePackageScript(
    sessionId: string,
    manifestPath: string,
    scriptName: string,
  ): Promise<string>;
}

@Injectable()
export class TauriTerminalApi extends TerminalApi {
  profiles(): Promise<TerminalProfile[]> {
    return call<TerminalProfile[]>('terminal_profiles', {});
  }

  spawn(request: TerminalSpawn, onChunk: (chunk: TerminalChunk) => void): Promise<TerminalInfo> {
    if (!isTauri()) {
      return Promise.reject(noBackend());
    }
    const channel = new Channel<TerminalChunk>();
    channel.onmessage = onChunk;
    return call<TerminalInfo>('terminal_spawn', { request, onChunk: channel });
  }

  write(sessionId: string, data: string): Promise<void> {
    return call<void>('terminal_write', { sessionId, data });
  }

  resize(sessionId: string, cols: number, rows: number): Promise<void> {
    return call<void>('terminal_resize', { sessionId, cols, rows });
  }

  close(sessionId: string): Promise<number | null> {
    return call<number | null>('terminal_close', { sessionId });
  }

  quoteCd(sessionId: string, path: string): Promise<string> {
    return call<string>('terminal_quote_cd', { sessionId, path });
  }

  quotePackageScript(sessionId: string, manifestPath: string, scriptName: string): Promise<string> {
    return call<string>('terminal_quote_package_script', { sessionId, manifestPath, scriptName });
  }
}

function noBackend(): unknown {
  return toFsError({ code: 'no_backend', message: 'Tauri runtime not detected', path: null });
}

async function call<T>(command: string, args: Record<string, unknown>): Promise<T> {
  if (!isTauri()) {
    throw noBackend();
  }
  try {
    return await invoke<T>(command, args);
  } catch (err) {
    throw toFsError(err);
  }
}
