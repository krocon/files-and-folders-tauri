import { InjectionToken } from '@angular/core';
import type { ActionId } from '../actions/action-catalog';
import type { RawBindings } from '../actions/keymap';
import type { Platform } from '../actions/platform';
import type { ButtonSetsOverride } from '../config/config.models';
import type { SettingKey } from '../settings/settings.models';

/**
 * What the app runs in (design 089 E2/E9): its own window with a Rust backend beside it, or a
 * browser page served by the server version. Features ask for what they need here instead of
 * guessing the surroundings; what a host does not have is not shown – no dimmed entries.
 */
export interface Host {
  /** A browser page: the files are on the server, not on this computer. */
  readonly web: boolean;
  /** Actions this host cannot do: never registered, listed nowhere, without a shortcut. */
  readonly offActions: ReadonlySet<ActionId>;
  /** Settings that mean nothing here. */
  readonly offSettings: ReadonlySet<SettingKey>;
  /** Shortcuts in place of the defaults (a browser keeps some keys to itself). */
  readonly keys: RawBindings;
  /** Keys that never reach the app here (keymap notation), so nobody can bind them (design 092 E3). */
  readonly reservedKeys: (platform: Platform) => readonly string[];
  /** Sets of the button bar in place of the built-in ones; the user's own still win. */
  readonly buttons: ButtonSetsOverride;
  /** A button of the first action says the short name of another one, plus a mark. */
  readonly buttonNames: Partial<Record<ActionId, ButtonName>>;
  /** ExifTool can be used (design 083). */
  readonly metadata: boolean;
}

/** What a button says instead of the name of its action. */
export interface ButtonName {
  readonly like: ActionId;
  /** Tells it from the button of `like`; the tooltip then has the full name. */
  readonly mark: string;
}

/** The app in its own window: everything, unchanged. */
export const DESKTOP: Host = {
  web: false,
  offActions: new Set(),
  offSettings: new Set(),
  keys: {},
  reservedKeys: () => [],
  buttons: {},
  // F4 opens the tool `edit`, Ctrl/⌘+F4 the editor of the app: "Edit" and "Edit*"
  buttonNames: { OPEN_INTERNAL_EDITOR: { like: 'OPEN_EDIT_DLG', mark: '*' } },
  metadata: true,
};

/** Provided by `src/web/main.web.ts`; the desktop app never provides it. */
export const HOST = new InjectionToken<Host>('HOST', {
  providedIn: 'root',
  factory: () => DESKTOP,
});
