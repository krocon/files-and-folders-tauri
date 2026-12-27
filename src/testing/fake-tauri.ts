import { vi } from 'vitest';

/**
 * A backend behind the real `@tauri-apps/api/core`: `invoke` answers every command.
 * Not `vi.mock`: the spec files share their modules, so a mock does nothing once another
 * file has loaded the package – the test then fails only now and then. Undo it with
 * `vi.unstubAllGlobals()`.
 */
export function fakeTauri(invoke: (command: string, args: unknown) => unknown): void {
  vi.stubGlobal('isTauri', true);
  vi.stubGlobal('__TAURI_INTERNALS__', {
    invoke: (command: string, args: unknown) => invoke(command, args),
  });
}
