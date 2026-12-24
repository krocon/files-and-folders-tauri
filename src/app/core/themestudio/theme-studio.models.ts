/**
 * What the main window and the live colour editor say to each other (design 084 §3).
 * Keep in sync with Rust `src-tauri/src/theme_studio/messages.rs`; both sides test
 * against `src-tauri/src/theme_studio/testdata/messages.json`.
 */

export type Tokens = Readonly<Record<string, string>>;

/** `token`: find the colour of the scheme; `color`: take the colour itself (eyedropper). */
export type PickMode = 'off' | 'token' | 'color';

export type PickRole =
  'text' | 'icon' | 'background' | 'border' | 'outline' | 'fill' | 'stroke' | 'declared';

/** One colour of the spot the user pointed at. */
export interface PickItem {
  readonly role: PickRole;
  /** `null`: not a colour of the scheme. */
  readonly token: string | null;
  readonly value: string;
  /** Mixed from this token and others. */
  readonly mixed: boolean;
}

export interface Scheme {
  readonly id: string;
  readonly name: string;
  readonly dark: boolean;
  readonly builtIn: boolean;
  /** The complete tokens of the catalog – no others. */
  readonly tokens: Tokens;
}

/** Unsaved changes, for a studio whose page was loaded again. */
export interface DraftState {
  readonly name: string;
  readonly dark: boolean;
  readonly tokens: Tokens;
}

/** Studio → main window. */
export type StudioMsg =
  | {
      readonly type: 'draft';
      readonly name: string;
      readonly dark: boolean;
      readonly tokens: Tokens;
      readonly dirty: boolean;
    }
  | { readonly type: 'patch'; readonly tokens: Tokens; readonly dirty: boolean }
  | { readonly type: 'pick'; readonly mode: PickMode; readonly delayMs: number }
  | { readonly type: 'editing'; readonly token: string | null }
  | { readonly type: 'flash'; readonly token: string }
  | {
      readonly type: 'save';
      readonly requestId: number;
      readonly name: string;
      readonly asCopy: boolean;
    }
  /** Answer to `closeRequested`: go on editing (for Rust, never forwarded). */
  | { readonly type: 'keepOpen' }
  /** Drop the draft, the session is over. */
  | { readonly type: 'end' };

/** Main window → studio. */
export type HostMsg =
  | {
      readonly type: 'init';
      readonly scheme: Scheme;
      readonly draft?: DraftState | null;
      readonly takenNames: readonly string[];
      readonly language: string;
      readonly platform: string;
      /** Shortcut of the pointer in the main window, canonical notation. */
      readonly pickShortcut: string | null;
    }
  | { readonly type: 'pickState'; readonly mode: PickMode; readonly countdownMs: number }
  | {
      readonly type: 'picked';
      readonly purpose: PickMode;
      readonly items: readonly PickItem[];
      readonly selected: number;
    }
  | {
      readonly type: 'saved';
      readonly requestId: number;
      readonly id: string;
      readonly name: string;
    }
  | { readonly type: 'saveFailed'; readonly requestId: number; readonly message: string }
  | { readonly type: 'language'; readonly language: string };

/** What a window hears on its channel. */
export type RelayEvent =
  | { readonly type: 'peerReady' }
  | { readonly type: 'peerClosed' }
  | { readonly type: 'closeRequested'; readonly quit: boolean }
  /** To the main window: the studio has (lost) the keyboard focus (E21). */
  | { readonly type: 'studioFocus'; readonly focused: boolean }
  | { readonly type: 'studio'; readonly msg: StudioMsg }
  | { readonly type: 'host'; readonly msg: HostMsg };

export const MAX_SAVE_MESSAGE = 300;
