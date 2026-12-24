import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  DOCUMENT,
  effect,
  EnvironmentInjector,
  inject,
  Injectable,
  signal,
  untracked,
} from '@angular/core';
import { ActionService } from '../../../core/actions/action.service';
import { errorText, toFsError } from '../../../core/fs/fs-error';
import { FsError } from '../../../core/fs/fs.models';
import { language } from '../../../core/i18n/i18n';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { Rgba } from '../../../core/theme/color';
import { completeTokens, resolveColor } from '../../../core/theme/theme-logic';
import { Theme } from '../../../core/theme/theme.models';
import { MAX_USER_THEMES, ThemeDraft, ThemeService } from '../../../core/theme/theme.service';
import { TOKEN_NAMES } from '../../../core/theme/tokens';
import { StudioFocus } from '../../../core/themestudio/studio-focus';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import {
  HostMsg,
  MAX_SAVE_MESSAGE,
  PickMode,
  RelayEvent,
  StudioMsg,
  Tokens,
} from '../../../core/themestudio/theme-studio.models';
import { STUDIO_TEXTS } from '../shared/studio-texts';
import { PickOverlay } from './pick/pick-overlay';
import { swallowClicks } from './pick/swallow-clicks';
import { STUDIO_FRAME } from './studio-frame';

const PICK_OFF = { mode: 'off', countdownMs: 0 } as const;
const FLASHES = 3;
const FLASH_MS = 150;

/** A colour that stands out from `current`. */
export function flashColour(current: Rgba | null): string {
  const pink = { r: 255, g: 0, b: 212 };
  const far =
    !current ||
    Math.abs(current.r - pink.r) + Math.abs(current.g - pink.g) + Math.abs(current.b - pink.b) >
      150;
  return far ? '#ff00d4' : '#00e5ff';
}

/**
 * The main window's end of the live colour editor (design 084 E4): sends the active
 * scheme, shows the draft of the studio live, saves it and keeps other ways to change the
 * scheme away meanwhile. The draft itself lives in the studio window. Loaded on demand.
 */
@Injectable({ providedIn: 'root' })
export class ThemeStudioHost {
  private readonly api = inject(ThemeStudioApi);
  private readonly theme = inject(ThemeService);
  private readonly actions = inject(ActionService);
  private readonly focus = inject(StudioFocus);
  private readonly frame = inject(STUDIO_FRAME);
  private readonly app = inject(ApplicationRef);
  private readonly injector = inject(EnvironmentInjector);
  private readonly doc = inject(DOCUMENT);

  /** A session runs (from opening the window until it is gone). */
  readonly active = signal(false);
  /** The studio has unsaved colours. */
  readonly dirty = signal(false);

  readonly pick = signal<{ readonly mode: PickMode; readonly countdownMs: number }>(PICK_OFF);
  /** The pointer over the app while it is on. */
  overlay: ComponentRef<PickOverlay> | null = null;
  private countdown: ReturnType<typeof setInterval> | undefined;
  private pickWhenReady = false;
  private stopSwallowing: (() => void) | null = null;
  private editing: string | null = null;
  private flashing: ReturnType<typeof setInterval> | undefined;

  /** The scheme the studio works on, `null` until it was sent. */
  private readonly base = signal<Theme | null>(null);
  private readonly saving = signal(false);
  private draft: ThemeDraft | null = null;
  /** Counts the sessions: what comes back from a save of an older one is ignored. */
  private session = 0;
  private subscribed = false;
  private framePending = false;
  private toldLanguage = '';
  private unblock: (() => void) | null = null;

  constructor() {
    // another scheme was chosen (menu, system light/dark) while nothing is unsaved
    effect(() => {
      const active = this.theme.active();
      const base = this.base();
      if (base && !this.dirty() && !this.saving() && active !== base) {
        untracked(() => this.sendInit());
      }
    });
    effect(() => {
      this.theme.lock.set(this.dirty() ? () => STUDIO_TEXTS.lockedUnsaved : null);
    });
    effect(() => {
      const lang = language();
      if (untracked(this.base) && lang !== this.toldLanguage) {
        this.toldLanguage = lang;
        this.post({ type: 'language', language: lang });
      }
    });
  }

  /** Opens the studio window, or brings it to the front. */
  async open(): Promise<void> {
    if (!this.active()) {
      if (this.theme.preview() !== null) {
        this.actions.report(STUDIO_TEXTS.previewBusy);
        return;
      }
      this.begin();
    }
    try {
      if (!this.subscribed) {
        const { peerPresent } = await this.api.subscribe((e) => this.onEvent(e));
        this.subscribed = true;
        if (peerPresent) {
          this.sendInit();
        }
      }
      await this.api.open(STUDIO_TEXTS.title);
    } catch (err) {
      if (!this.base()) {
        this.end();
      }
      throw err;
    }
  }

  /** THEME_STUDIO_PICK: switches the pointer, opens the studio for it if need be. */
  async togglePick(): Promise<void> {
    if (!this.active()) {
      this.pickWhenReady = true;
      await this.open();
      this.pickWhenReady &&= this.active();
    } else {
      this.setPick(this.pick().mode === 'off' ? 'token' : 'off', 0);
    }
  }

  private begin(): void {
    this.session++;
    this.active.set(true);
    this.unblock = this.actions.setVeto((id) =>
      id === 'OPEN_THEMES_DLG' || id === 'OPEN_THEME_PICKER' ? STUDIO_TEXTS.closeStudioFirst : null,
    );
  }

  private end(): void {
    this.session++;
    this.pickWhenReady = false;
    this.editing = null;
    this.stopFlash();
    this.removeOverlay();
    this.stopSwallowing?.();
    this.stopSwallowing = null;
    this.active.set(false);
    this.dirty.set(false);
    this.base.set(null);
    this.draft = null;
    this.theme.preview.set(null);
    this.theme.lock.set(null);
    this.focus.focused.set(false);
    this.unblock?.();
    this.unblock = null;
  }

  private onEvent(event: RelayEvent): void {
    switch (event.type) {
      case 'peerReady':
        if (!this.active()) {
          this.begin();
        }
        this.sendInit();
        break;
      case 'peerClosed':
        this.end();
        break;
      case 'studioFocus':
        this.focus.focused.set(event.focused);
        break;
      case 'studio':
        if (this.active()) {
          this.onMessage(event.msg);
        }
        break;
    }
  }

  private onMessage(msg: StudioMsg): void {
    switch (msg.type) {
      case 'draft':
        this.draft = { name: msg.name, dark: msg.dark, tokens: msg.tokens };
        this.changed(msg.dirty);
        if (this.pickWhenReady) {
          this.pickWhenReady = false;
          this.setPick('token', 0);
        }
        break;
      case 'patch':
        if (this.draft) {
          this.draft = { ...this.draft, tokens: { ...this.draft.tokens, ...msg.tokens } };
          this.changed(msg.dirty);
        }
        break;
      case 'pick':
        this.setPick(msg.mode, msg.delayMs);
        break;
      case 'editing':
        this.editing = msg.token;
        this.overlay?.setInput('editing', msg.token);
        break;
      case 'flash':
        this.flash(msg.token);
        break;
      case 'save':
        void this.save(msg.requestId, msg.name, msg.asCopy);
        break;
      case 'end':
        this.end();
        break;
    }
  }

  /** Shows the newest state with the next frame – however many changes come until then. */
  private changed(dirty: boolean): void {
    this.stopFlash();
    this.dirty.set(dirty);
    if (this.framePending) {
      return;
    }
    this.framePending = true;
    this.frame(() => {
      this.framePending = false;
      this.show();
    });
  }

  private show(): void {
    this.theme.preview.set(this.dirty() ? this.draft : null);
  }

  // ---- pointer ----

  private setPick(mode: PickMode, delayMs: number): void {
    this.removeOverlay();
    if (mode === 'off') {
      this.tellPick(mode, 0);
      return;
    }
    const ref = createComponent(PickOverlay, { environmentInjector: this.injector });
    this.overlay = ref;
    const mac = this.actions.platform() === 'macos';
    let seconds = Math.ceil(delayMs / 1000);
    ref.setInput('mode', mode);
    ref.setInput('seconds', seconds);
    ref.setInput('editing', this.editing);
    ref.setInput('platform', this.actions.platform());
    ref.setInput('shortcut', this.pickShortcut());
    ref.setInput('alt', mac ? '⌥' : 'Alt');
    ref.instance.picked.subscribe((p) => {
      this.post({ type: 'picked', purpose: mode, ...p });
      if (mode === 'color') {
        this.setPick('off', 0); // the eyedropper takes one colour
        this.stopSwallowing?.();
        this.stopSwallowing = swallowClicks(this.doc.defaultView!, () => this.focusStudio());
        this.focusStudio();
      }
    });
    ref.instance.stopped.subscribe(() => {
      this.setPick('off', 0);
      if (mode === 'color') {
        this.focusStudio();
      }
    });
    this.doc.body.append(ref.location.nativeElement);
    this.app.attachView(ref.hostView);
    // pointing works in the main window; so does opening a menu during the countdown
    this.api.focusMain().catch(() => undefined);
    this.tellPick(mode, seconds * 1000);
    if (seconds > 0) {
      this.countdown = setInterval(() => {
        seconds--;
        ref.setInput('seconds', seconds);
        this.tellPick(mode, seconds * 1000);
        if (seconds === 0) {
          clearInterval(this.countdown);
        }
      }, 1000);
    }
  }

  /** The eyedropper came from the studio: the next key belongs there, not to the files. */
  private focusStudio(): void {
    if (this.active()) {
      this.api.open(STUDIO_TEXTS.title).catch(() => undefined);
    }
  }

  private removeOverlay(): void {
    clearInterval(this.countdown);
    this.overlay?.destroy();
    this.overlay = null;
    this.pick.set(PICK_OFF);
    this.focus.pointing.set(false);
  }

  private tellPick(mode: PickMode, countdownMs: number): void {
    this.pick.set({ mode, countdownMs });
    this.focus.pointing.set(mode !== 'off' && countdownMs === 0);
    this.post({ type: 'pickState', mode, countdownMs });
  }

  /** The pointer's shortcut for the studio, which has no keymap; chords stay here. */
  private pickShortcut(): string | null {
    const first = this.actions.shortcuts('THEME_STUDIO_PICK')[0];
    return first && !first.includes(' ') ? first : null;
  }

  /** "Show in window": the colour blinks three times – in the preview, never in the draft. */
  private flash(token: string): void {
    this.stopFlash();
    const t = this.draft ?? this.theme.active();
    const now = completeTokens(t, LIGHT, DARK);
    const on: ThemeDraft = {
      name: t.name,
      dark: t.dark,
      tokens: { ...now, [token]: flashColour(resolveColor(token, now)) },
    };
    let phase = 0;
    this.theme.preview.set(on);
    this.flashing = setInterval(() => {
      phase++;
      if (phase % 2 === 0) {
        this.theme.preview.set(on);
      } else {
        this.show();
      }
      if (phase === 2 * FLASHES - 1) {
        this.stopFlash();
      }
    }, FLASH_MS);
  }

  private stopFlash(): void {
    if (this.flashing !== undefined) {
      clearInterval(this.flashing);
      this.flashing = undefined;
      this.show();
    }
  }

  private async save(requestId: number, name: string, asCopy: boolean): Promise<void> {
    const base = this.base();
    const draft = this.draft;
    const session = this.session;
    if (!base || !draft) {
      this.saveFailed(requestId, toFsError(null));
      return;
    }
    this.saving.set(true);
    // what the scheme has besides the catalog (old variables) is kept; last, because the
    // limit of tokens cuts the end
    const tokens: Tokens = { ...draft.tokens, ...without(base.tokens) };
    const replace = !base.builtIn && !asCopy ? base.id : undefined;
    // it is active already: "follow the system" goes on
    const select = replace === undefined || this.theme.active().id !== replace;
    try {
      const id = await this.theme.saveThemeChecked({ ...draft, name, tokens }, replace, select);
      if (session !== this.session) {
        return;
      }
      // the active scheme is the saved one – or what the user took instead right away
      const saved = this.theme.find(id) ?? this.theme.active();
      this.base.set(saved);
      this.dirty.set(false);
      this.show();
      this.post({ type: 'saved', requestId, id, name: saved.name });
      this.sendInit();
    } catch (err) {
      if (session === this.session) {
        this.saveFailed(requestId, toFsError(err));
      }
    } finally {
      this.saving.set(false);
    }
  }

  private saveFailed(requestId: number, e: FsError): void {
    const message =
      e.code === 'too_many' ? STUDIO_TEXTS.tooManySchemes(MAX_USER_THEMES) : errorText(e);
    this.post({
      type: 'saveFailed',
      requestId,
      message: [...message].slice(0, MAX_SAVE_MESSAGE).join(''),
    });
  }

  private sendInit(): void {
    const t = this.theme.active();
    const tokens = Object.fromEntries(
      Object.entries(completeTokens(t, LIGHT, DARK)).filter(([k]) => TOKEN_NAMES.has(k)),
    );
    this.base.set(t);
    this.toldLanguage = language();
    this.post({
      type: 'init',
      scheme: { id: t.id, name: t.name, dark: t.dark, builtIn: t.builtIn === true, tokens },
      // its page was loaded again: what is not saved is only here
      draft: this.dirty() ? this.draft : null,
      takenNames: this.theme.themes().map((s) => s.name),
      language: this.toldLanguage,
      platform: this.actions.platform(),
      pickShortcut: this.pickShortcut(),
    });
    // a studio that was reloaded does not know that the pointer is on
    const { mode, countdownMs } = this.pick();
    if (mode !== 'off') {
      this.post({ type: 'pickState', mode, countdownMs });
    }
  }

  private post(msg: HostMsg): void {
    this.api.hostSend(msg).catch((err) => this.actions.report(errorText(toFsError(err))));
  }
}

/** The tokens outside of the catalog. */
function without(tokens: Tokens): Tokens {
  return Object.fromEntries(Object.entries(tokens).filter(([k]) => !TOKEN_NAMES.has(k)));
}
