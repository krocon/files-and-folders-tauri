import { effect, inject, Injectable, InjectionToken, signal, untracked } from '@angular/core';
import { ActionService } from '../../../core/actions/action.service';
import { errorText, toFsError } from '../../../core/fs/fs-error';
import { FsError } from '../../../core/fs/fs.models';
import { language } from '../../../core/i18n/i18n';
import { DARK, LIGHT } from '../../../core/theme/builtin-themes';
import { completeTokens } from '../../../core/theme/theme-logic';
import { Theme } from '../../../core/theme/theme.models';
import { MAX_USER_THEMES, ThemeDraft, ThemeService } from '../../../core/theme/theme.service';
import { TOKEN_NAMES } from '../../../core/theme/tokens';
import { StudioFocus } from '../../../core/themestudio/studio-focus';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import {
  HostMsg,
  MAX_SAVE_MESSAGE,
  RelayEvent,
  StudioMsg,
  Tokens,
} from '../../../core/themestudio/theme-studio.models';
import { STUDIO_TEXTS } from '../shared/studio-texts';

/** Runs something with the next frame (tests replace it). */
export const STUDIO_FRAME = new InjectionToken<(run: () => void) => unknown>('STUDIO_FRAME', {
  providedIn: 'root',
  factory: () => (run) => requestAnimationFrame(run),
});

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

  /** A session runs (from opening the window until it is gone). */
  readonly active = signal(false);
  /** The studio has unsaved colours. */
  readonly dirty = signal(false);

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

  private begin(): void {
    this.session++;
    this.active.set(true);
    this.unblock = this.actions.setVeto((id) =>
      id === 'OPEN_THEMES_DLG' || id === 'OPEN_THEME_PICKER' ? STUDIO_TEXTS.closeStudioFirst : null,
    );
  }

  private end(): void {
    this.session++;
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
        break;
      case 'patch':
        if (this.draft) {
          this.draft = { ...this.draft, tokens: { ...this.draft.tokens, ...msg.tokens } };
          this.changed(msg.dirty);
        }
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
    try {
      const id = await this.theme.saveThemeChecked({ ...draft, name, tokens }, replace, true);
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
      takenNames: this.theme.themes().map((s) => s.name),
      language: this.toldLanguage,
      platform: this.actions.platform(),
      pickShortcut: null,
    });
  }

  private post(msg: HostMsg): void {
    this.api.hostSend(msg).catch((err) => this.actions.report(errorText(toFsError(err))));
  }
}

/** The tokens outside of the catalog. */
function without(tokens: Tokens): Tokens {
  return Object.fromEntries(Object.entries(tokens).filter(([k]) => !TOKEN_NAMES.has(k)));
}
