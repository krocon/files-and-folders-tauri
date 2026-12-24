import { computed, inject, Injectable, signal } from '@angular/core';
import { detectPlatform, Platform } from '../../../core/actions/platform';
import { strokeFromEvent, strokeToString } from '../../../core/actions/shortcut';
import { Language, LANGUAGES, setLanguage } from '../../../core/i18n/i18n';
import { tokenValueOk } from '../../../core/theme/theme-logic';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import {
  HostMsg,
  PickItem,
  PickMode,
  RelayEvent,
  Scheme,
  StudioMsg,
} from '../../../core/themestudio/theme-studio.models';
import {
  applyStep,
  changedTokens,
  draftOf,
  EMPTY_HISTORY,
  History,
  isDirty,
  ListFilter,
  pushStep,
  stepBetween,
  StudioDraft,
} from '../shared/studio-logic';
import { STUDIO_TEXTS } from '../shared/studio-texts';

export interface StudioMessage {
  readonly kind: 'ok' | 'error' | 'info';
  readonly text: string;
}

const NO_DRAFT: StudioDraft = { name: '', dark: false, tokens: {} };

/**
 * State of the live colour editor's window (design 084 E4): the draft lives here, with
 * its history; the main window only shows it. Every change goes there at once.
 */
@Injectable({ providedIn: 'root' })
export class StudioStore {
  private readonly api = inject(ThemeStudioApi);

  /** The scheme the draft started from (after saving: the saved one). */
  readonly base = signal<Scheme | null>(null);
  /** Its colours at the start of the session ("before" in the editor). */
  readonly start = signal<Scheme | null>(null);
  readonly draft = signal<StudioDraft>(NO_DRAFT);
  private readonly history = signal<History>(EMPTY_HISTORY);
  /** The colour in the editor. */
  readonly editing = signal<string | null>(null);
  /** What the list shows (the contrast count in the tools sets it, too). */
  readonly filter = signal<ListFilter>('all');
  readonly picked = signal<readonly PickItem[]>([]);
  readonly pick = signal<{ readonly mode: PickMode; readonly countdownMs: number }>({
    mode: 'off',
    countdownMs: 0,
  });
  readonly message = signal<StudioMessage | null>(null);
  /** The question about unsaved changes is on screen. */
  readonly confirming = signal(false);
  readonly platform = signal<Platform>(detectPlatform());
  readonly pickShortcut = signal<string | null>(null);
  /** Counts up when the search field should get the focus. */
  readonly searchRequest = signal(0);

  readonly changed = computed(() => {
    const base = this.base();
    return base ? changedTokens(this.draft(), base) : [];
  });
  readonly dirty = computed(() => {
    const base = this.base();
    return base !== null && isDirty(this.draft(), base);
  });
  readonly canUndo = computed(() => this.history().past.length > 0);
  readonly canRedo = computed(() => this.history().future.length > 0);
  private readonly request = signal<{ readonly id: number; readonly draft: StudioDraft } | null>(
    null,
  );
  readonly saving = computed(() => this.request() !== null);
  /** A copy needs a name only (it may be a plain duplicate). */
  readonly canCopy = computed(
    () => this.base() !== null && !this.saving() && this.draft().name.trim() !== '',
  );
  /** The main button: a copy of a built-in scheme, or the changes of an own one. */
  readonly canSave = computed(
    () => this.canCopy() && (this.base()?.builtIn === true || this.dirty()),
  );

  /** The draft before a drag that has not ended yet. */
  private dragged: { readonly token: string; readonly before: StudioDraft } | null = null;
  private requests = 0;
  private closeAfterSave = false;
  private closed = false;
  private takenNames: readonly string[] = [];

  async connect(): Promise<void> {
    await this.api.subscribe((e) => this.onEvent(e));
  }

  // ---- editing ----

  /** `live` while a slider moves, `commit` for the end of it. `false`: not a colour. */
  setColor(token: string, value: string, step: 'live' | 'commit'): boolean {
    if (!tokenValueOk(token, value)) {
      return false;
    }
    if (this.dragged && this.dragged.token !== token) {
      this.finishDrag();
    }
    this.dragged ??= { token, before: this.draft() };
    this.draft.update((d) => ({ ...d, tokens: { ...d.tokens, [token]: value } }));
    if (step === 'commit') {
      this.finishDrag();
    }
    this.message.set(null);
    this.post({ type: 'patch', tokens: { [token]: value }, dirty: this.dirty() });
    return true;
  }

  private finishDrag(): void {
    const before = this.dragged?.before;
    this.dragged = null;
    const step = before && stepBetween(before, this.draft());
    if (step) {
      this.history.update((h) => pushStep(h, step));
    }
  }

  /** One undoable change of the whole draft. */
  private change(next: StudioDraft): void {
    this.finishDrag();
    const step = stepBetween(this.draft(), next);
    this.draft.set(next);
    if (step) {
      this.history.update((h) => pushStep(h, step));
    }
    this.message.set(null);
    this.sendDraft();
  }

  setName(name: string): void {
    this.draft.update((d) => ({ ...d, name }));
    this.sendDraft();
  }

  setDark(dark: boolean): void {
    this.change({ ...this.draft(), dark });
  }

  resetToken(token: string): void {
    const value = this.base()?.tokens[token];
    if (value !== undefined) {
      this.change({ ...this.draft(), tokens: { ...this.draft().tokens, [token]: value } });
    }
  }

  resetAll(): void {
    const base = this.base();
    if (base) {
      this.change({ ...this.draft(), dark: base.dark, tokens: base.tokens });
    }
  }

  undo(): void {
    this.travel('undo');
  }

  redo(): void {
    this.travel('redo');
  }

  private travel(dir: 'undo' | 'redo'): void {
    this.finishDrag();
    const { past, future } = this.history();
    const step = dir === 'undo' ? past.at(-1) : future[0];
    if (!step) {
      return;
    }
    this.history.set(
      dir === 'undo'
        ? { past: past.slice(0, -1), future: [step, ...future] }
        : { past: [...past, step], future: future.slice(1) },
    );
    this.draft.update((d) => applyStep(d, step, dir));
    this.message.set(null);
    this.sendDraft();
  }

  // ---- pointer ----

  edit(token: string | null): void {
    this.finishDrag();
    this.editing.set(token);
    this.post({ type: 'editing', token });
  }

  startPick(mode: 'token' | 'color', delayMs = 0): void {
    this.post({ type: 'pick', mode, delayMs });
    this.focusMain();
  }

  stopPick(): void {
    this.post({ type: 'pick', mode: 'off', delayMs: 0 });
  }

  togglePick(): void {
    if (this.pick().mode === 'off') {
      this.startPick('token');
    } else {
      this.stopPick();
    }
  }

  focusMain(): void {
    this.api.focusMain().catch(() => undefined); // no focus is no harm
  }

  // ---- saving and closing ----

  save(asCopy: boolean): void {
    if (asCopy ? !this.canCopy() : !this.canSave()) {
      return;
    }
    this.finishDrag();
    const id = ++this.requests;
    const draft = this.draft();
    this.request.set({ id, draft });
    this.post({ type: 'save', requestId: id, name: draft.name.trim(), asCopy });
  }

  saveAndClose(): void {
    this.closeAfterSave = true;
    this.save(false);
    if (!this.saving()) {
      this.closeAfterSave = false;
      this.message.set({ kind: 'error', text: STUDIO_TEXTS.nameMissing });
    }
  }

  requestClose(): void {
    if (this.dirty()) {
      this.confirming.set(true);
    } else {
      this.finish();
    }
  }

  keepEditing(): void {
    this.confirming.set(false);
    this.post({ type: 'keepOpen' });
  }

  discard(): void {
    this.finish();
  }

  private finish(): void {
    this.closed = true;
    void this.api
      .send({ type: 'end' })
      .catch(() => undefined)
      .then(() => this.api.close())
      .catch(() => undefined);
  }

  // ---- keys (design 084 E21) ----

  /** Handles a key of the window; `true` = it was one of ours. */
  handleKey(e: KeyboardEvent): boolean {
    const stroke = strokeFromEvent(e, this.platform());
    if (!stroke) {
      return false;
    }
    const key = strokeToString(stroke);
    if (key === this.pickShortcut()) {
      this.togglePick();
      return true;
    }
    switch (key) {
      case 'Escape':
        if (this.pick().mode !== 'off') {
          this.stopPick();
          return true;
        }
        if (this.confirming()) {
          this.keepEditing();
          return true;
        }
        return false;
      case 'Mod+Z':
      case 'Mod+Shift+Z':
        if (isTextField(e.target)) {
          return false;
        }
        this.travel(stroke.shift ? 'redo' : 'undo');
        return true;
      case 'Mod+S':
        this.save(false);
        return true;
      case 'Mod+F':
        this.searchRequest.update((n) => n + 1);
        return true;
      case 'Mod+W':
        this.requestClose();
        return true;
      default:
        return false;
    }
  }

  // ---- relay ----

  private onEvent(event: RelayEvent): void {
    if (this.closed) {
      return;
    }
    if (event.type === 'host') {
      this.onMessage(event.msg);
    } else if (event.type === 'closeRequested') {
      this.requestClose();
    }
  }

  private onMessage(msg: HostMsg): void {
    switch (msg.type) {
      case 'init':
        this.onInit(msg);
        break;
      case 'saved':
        this.onSaved(msg.requestId, msg.id, msg.name);
        break;
      case 'saveFailed':
        this.request.set(null);
        this.closeAfterSave = false;
        this.message.set({ kind: 'error', text: STUDIO_TEXTS.saveFailed(msg.message) });
        break;
      case 'language':
        this.speak(msg.language);
        break;
      case 'pickState':
        this.pick.set({ mode: msg.mode, countdownMs: msg.countdownMs });
        break;
      case 'picked':
        break;
    }
  }

  /** The same scheme again (a window was reloaded, or it was just saved) keeps the changes. */
  private onInit(msg: Extract<HostMsg, { type: 'init' }>): void {
    this.speak(msg.language);
    this.platform.set(msg.platform as Platform);
    this.pickShortcut.set(msg.pickShortcut);
    this.takenNames = msg.takenNames;
    const known = this.base()?.id === msg.scheme.id;
    const keep = known && this.dirty();
    this.base.set(msg.scheme);
    if (!keep) {
      this.draft.set(draftOf(msg.scheme, this.takenNames));
    }
    if (!known) {
      this.start.set(msg.scheme);
      this.history.set(EMPTY_HISTORY);
      this.dragged = null;
      this.picked.set([]);
      this.message.set(null);
    }
    this.sendDraft();
  }

  private onSaved(requestId: number, id: string, name: string): void {
    const request = this.request();
    const base = this.base();
    if (!base || request?.id !== requestId) {
      return;
    }
    this.request.set(null);
    this.base.set({
      id,
      name,
      builtIn: false,
      dark: request.draft.dark,
      tokens: request.draft.tokens,
    });
    if (this.draft().name === request.draft.name) {
      this.draft.update((d) => ({ ...d, name }));
    }
    this.message.set({ kind: 'ok', text: STUDIO_TEXTS.saved(name) });
    if (this.closeAfterSave) {
      this.finish();
    }
  }

  private speak(lang: string): void {
    if ((LANGUAGES as readonly string[]).includes(lang)) {
      setLanguage(lang as Language);
    }
  }

  private sendDraft(): void {
    const { name, dark, tokens } = this.draft();
    this.post({ type: 'draft', name, dark, tokens, dirty: this.dirty() });
  }

  private post(msg: StudioMsg): void {
    this.api.send(msg).catch((err: { message?: string }) => {
      this.message.set({ kind: 'error', text: err.message ?? String(err) });
    });
  }
}

function isTextField(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement &&
    !['checkbox', 'radio', 'range', 'button', 'color'].includes(target.type)
  );
}
