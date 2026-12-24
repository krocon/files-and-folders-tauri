import { Injectable } from '@angular/core';
import { Channel, invoke, isTauri } from '@tauri-apps/api/core';
import { toFsError } from '../fs/fs-error';
import { mergeStates, Outbox } from './outbox';
import { HostMsg, RelayEvent, StudioMsg } from './theme-studio.models';

/**
 * Facade of the live colour editor's commands (Rust `commands/theme_studio.rs`, design
 * 084). Both windows use it; Rust lets the studio call only its own few commands
 * (`window_gate`). Messages arrive in the order they were sent. Rejects with an `FsError`.
 */
export abstract class ThemeStudioApi {
  /** Main window: opens the studio or brings it to the front. */
  abstract open(title: string): Promise<void>;
  /** Connects this window; `peerPresent` = the other one is there already. */
  abstract subscribe(onEvent: (event: RelayEvent) => void): Promise<{ peerPresent: boolean }>;
  /** Main window → studio. */
  abstract hostSend(msg: HostMsg): Promise<void>;
  /** Studio → main window. */
  abstract send(msg: StudioMsg): Promise<void>;
  /** Gives the main window the keyboard focus (the pointer works there). */
  abstract focusMain(): Promise<void>;
  /** Studio: height of its page in CSS pixels; Rust keeps the window on the screen. */
  abstract setHeight(height: number): Promise<void>;
  /** Studio, macOS: the system's eyedropper for the whole screen; `null` = cancelled. */
  abstract pickScreenColor(): Promise<string | null>;
  /** Studio: closes its window without a question. */
  abstract close(): Promise<void>;
}

@Injectable()
export class TauriThemeStudioApi extends ThemeStudioApi {
  private readonly toMain = new Outbox<StudioMsg>(
    (msg) => call('theme_studio_send', { msg }),
    mergeStates,
  );
  private readonly toStudio = new Outbox<HostMsg>((msg) => call('theme_studio_host_send', { msg }));

  open(title: string): Promise<void> {
    return call('theme_studio_open', { title });
  }

  subscribe(onEvent: (event: RelayEvent) => void): Promise<{ peerPresent: boolean }> {
    const channel = new Channel<RelayEvent>();
    channel.onmessage = onEvent;
    return call('theme_studio_subscribe', { onEvent: channel });
  }

  hostSend(msg: HostMsg): Promise<void> {
    return this.toStudio.send(msg);
  }

  send(msg: StudioMsg): Promise<void> {
    return this.toMain.send(msg);
  }

  focusMain(): Promise<void> {
    return call('theme_studio_focus_main', {});
  }

  setHeight(height: number): Promise<void> {
    return call('theme_studio_set_height', { height: Math.max(0, Math.round(height)) });
  }

  pickScreenColor(): Promise<string | null> {
    return call('theme_studio_pick_screen_color', {});
  }

  close(): Promise<void> {
    return call('theme_studio_close', {});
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
