import { computed, inject, Injectable, signal } from '@angular/core';
import { detectPlatform, Platform } from '../../../core/actions/platform';
import { strokeFromEvent, strokeToString } from '../../../core/actions/shortcut';
import { errorText, toFsError } from '../../../core/fs/fs-error';
import { useLanguage } from '../../../core/i18n/i18n';
import { Language, LANGUAGES } from '../../../core/i18n/languages';
import { parseColor } from '../../../core/theme/color';
import { resolveColor, tokenValueOk } from '../../../core/theme/theme-logic';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import {
  HostMsg,
  PickItem,
  PickMode,
  RelayEvent,
  Scheme,
  StudioMsg,
} from '../../../core/themestudio/theme-studio.models';
import { formatColor } from '../shared/color-math';
import {
  applyStep,
  changedTokens,
  draftOf,
  EMPTY_HISTORY,
  follows,
  History,
  isDirty,
  linkOf,
  ListFilter,
  pushStep,
  sameColour,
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
  /** Colours that change with it: found (the list stays as it was found) and chosen. */
  readonly together = signal<{
    readonly list: readonly string[];
    readonly chosen: readonly string[];
  } | null>(null);
  /** What the list shows (the contrast count in the tools sets it, too). */
  readonly filter = signal<ListFilter>('all');
  readonly picked = signal<readonly PickItem[]>([]);
  readonly pick = signal<{ readonly mode: PickMode; readonly countdownMs: number }>({
    mode: 'off',
    countdownMs: 0,
  });
  readonly message = signal<StudioMessage | null>(null);
  /** How the editor shows numbers. */
  readonly notation = signal<'hex' | 'rgb' | 'hsl'>('hex');
  /** The question about unsaved changes is on screen. */
  readonly confirming = signal(false);
  readonly platform = signal<Platform>(detectPlatform());
  readonly pickShortcut = signal<string | null>(null);
  /** Counts up when the search field should get the focus. */
  readonly searchRequest = signal(0);
  readonly problemsRequest = signal(0);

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
  /** Takes over a value that is typed but not entered yet (set by the text field). */
  pending: (() => void) | null = null;
  private takenNames: readonly string[] = [];

  async connect(): Promise<void> {
    await this.api.subscribe((e) => this.onEvent(e));
  }

  /** The contrast count in the tools: the list shows only those, and comes into view. */
  showProblems(): void {
    this.filter.set('contrast');
    this.problemsRequest.update((n) => n + 1);
  }

  // ---- editing ----

  /**
   * `live` while a slider moves, `commit` for the end of it. `false`: not a colour. The
   * colours chosen in `together` change along, `alone` leaves them out.
   */
  setColor(token: string, value: string, step: 'live' | 'commit', alone = false): boolean {
    const tokens = Object.fromEntries(
      (alone ? [token] : this.written(token)).map((name) => [name, value]),
    );
    if (!Object.keys(tokens).every((name) => tokenValueOk(name, value))) {
      return false;
    }
    if (this.dragged && this.dragged.token !== token) {
      this.finishDrag();
    }
    const unlinks =
      !value.startsWith('var(') &&
      Object.keys(tokens).some((name) => linkOf(name, this.draft().tokens) !== null);
    const sameDrag = this.dragged !== null;
    this.dragged ??= { token, before: this.draft() };
    this.draft.update((d) => ({ ...d, tokens: { ...d.tokens, ...tokens } }));
    if (step === 'commit') {
      this.finishDrag();
    }
    if (unlinks) {
      this.message.set({ kind: 'info', text: STUDIO_TEXTS.unlinked });
    } else if (!sameDrag) {
      this.message.set(null); // a hint stays until the drag is over
    }
    void this.post({ type: 'patch', tokens, dirty: this.dirty() });
    this.settle();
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
    const plain = name.replace(/\p{Cc}/gu, ''); // a tab from a table is no part of a name
    this.draft.update((d) => ({ ...d, name: plain }));
    this.message.set(null);
    this.sendDraft();
  }

  setDark(dark: boolean): void {
    this.change({ ...this.draft(), dark });
  }

  resetToken(token: string): void {
    this.takeBack(token, this.base());
  }

  /** The colour from the start of the session, with its link if it had one. */
  restoreStart(token: string): void {
    this.takeBack(token, this.start());
  }

  private takeBack(token: string, scheme: Scheme | null): void {
    const tokens = { ...this.draft().tokens };
    for (const name of this.members(token)) {
      const value = scheme?.tokens[name];
      if (value !== undefined) {
        tokens[name] = value;
      }
    }
    this.change({ ...this.draft(), tokens });
  }

  // ---- several colours at once ----

  /** All that looked like the colour in the editor; the chosen ones change with it. */
  findSame(): void {
    const token = this.editing();
    const list = token === null ? [] : sameColour(token, this.draft().tokens);
    this.together.set(list.length > 0 ? { list, chosen: list } : null);
  }

  endTogether(): void {
    this.together.set(null);
  }

  choose(token: string, on: boolean): void {
    this.together.update(
      (t) => t && { ...t, chosen: t.list.filter((n) => (n === token ? on : t.chosen.includes(n))) },
    );
  }

  chooseAll(on: boolean): void {
    this.together.update((t) => t && { ...t, chosen: on ? t.list : [] });
  }

  /** The colour and what is chosen to change with it. */
  members(token: string): readonly string[] {
    return token === this.editing() ? [token, ...(this.together()?.chosen ?? [])] : [token];
  }

  /** Those that get the value: who follows another one of them has it by its link. */
  private written(token: string): readonly string[] {
    const members = this.members(token);
    const group = new Set(members);
    const own = members.filter((name) => !follows(name, group, this.draft().tokens));
    return own.length > 0 ? own : [token];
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
    this.takePending(); // it belongs to the colour before
    this.finishDrag();
    if (token !== this.editing()) {
      this.together.set(null);
    }
    this.editing.set(token);
    void this.post({ type: 'editing', token });
  }

  startPick(mode: 'token' | 'color', delayMs = 0): void {
    this.message.set(null);
    void this.post({ type: 'pick', mode, delayMs });
    this.focusMain();
  }

  stopPick(): void {
    void this.post({ type: 'pick', mode: 'off', delayMs: 0 });
  }

  togglePick(): void {
    if (this.pick().mode === 'off') {
      this.startPick('token');
    } else {
      this.stopPick();
    }
  }

  /** The system's eyedropper is open. */
  readonly sampling = signal(false);

  /** The system has an eyedropper for the whole screen (Linux has none for us). */
  readonly screenPicker = computed(() => this.platform() === 'macos' || webEyeDropper() !== null);

  /** Eyedropper in the main window: the value of a spot for the colour in the editor. */
  toggleEyedropper(): void {
    if (this.pick().mode === 'color') {
      this.stopPick();
    } else if (this.editing() !== null) {
      this.startPick('color');
    }
  }

  async pickFromScreen(): Promise<void> {
    const token = this.editing();
    if (token === null || this.sampling()) {
      return;
    }
    if (this.pick().mode !== 'off') {
      this.stopPick();
    }
    this.sampling.set(true);
    try {
      const EyeDropper = webEyeDropper();
      const value =
        this.platform() === 'macos' || !EyeDropper
          ? await this.api.pickScreenColor()
          : (await new EyeDropper().open()).sRGBHex;
      const before = resolveColor(token, this.draft().tokens)?.a ?? 1;
      // the screen knows no opacity: a dimmed background stays one
      this.take(token, value, before > 0 ? before : 1);
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) {
        this.message.set({ kind: 'error', text: errorText(toFsError(err)) });
      }
    } finally {
      this.sampling.set(false);
    }
  }

  /** A picked value, written like the editor writes it; one step. */
  private take(token: string | null, value: string | null, alpha?: number): void {
    const colour = value === null ? null : parseColor(value);
    if (token !== null && colour) {
      this.setColor(token, formatColor({ ...colour, a: alpha ?? colour.a }), 'commit');
    }
  }

  /** Lets a colour blink in the main window. */
  flash(token: string): void {
    void this.post({ type: 'flash', token });
  }

  focusMain(): void {
    this.api.focusMain().catch(() => undefined); // no focus is no harm
  }

  // ---- saving and closing ----

  /** The value in a text field counts, also when it was not entered yet. */
  takePending(): void {
    const take = this.pending;
    this.pending = null;
    take?.();
  }

  save(asCopy: boolean): void {
    this.takePending();
    if (asCopy ? !this.canCopy() : !this.canSave()) {
      return;
    }
    this.finishDrag();
    const id = ++this.requests;
    const draft = this.draft();
    this.request.set({ id, draft });
    void this.post({ type: 'save', requestId: id, name: draft.name.trim(), asCopy }).then((ok) => {
      if (!ok && this.request()?.id === id) {
        this.request.set(null);
        this.closeAfterSave = false;
      }
    });
  }

  saveAndClose(): void {
    this.takePending();
    if (!this.dirty()) {
      this.finish();
      return;
    }
    this.closeAfterSave = true;
    this.save(false);
    if (!this.saving()) {
      this.closeAfterSave = false;
      this.message.set({ kind: 'error', text: STUDIO_TEXTS.nameMissing });
    }
  }

  requestClose(): void {
    this.takePending();
    if (this.dirty()) {
      this.confirming.set(true);
    } else {
      this.finish();
    }
  }

  /** Undone or saved while the question is open: there is nothing left to ask. */
  private settle(): void {
    if (this.confirming() && !this.dirty()) {
      this.keepEditing();
    }
  }

  keepEditing(): void {
    this.confirming.set(false);
    void this.post({ type: 'keepOpen' });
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
      if (!e.repeat) {
        this.togglePick();
      }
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
        if (isTextField(e.target) && (this.pending || !isColourField(e.target))) {
          return false; // the field undoes its text; an entered colour is a step of ours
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
      case 'F5':
      case 'Mod+F5':
      case 'Shift+F5':
      case 'Mod+R':
      case 'Mod+Shift+R':
        return true; // WebView2 would load the page again, without its history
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
        this.onPicked(msg);
        break;
    }
  }

  private onPicked(msg: Extract<HostMsg, { type: 'picked' }>): void {
    if (msg.purpose === 'color') {
      this.take(this.editing(), msg.items[msg.selected]?.value ?? null);
      return;
    }
    this.picked.set(msg.items);
    const token = msg.items[msg.selected]?.token;
    if (token) {
      this.edit(token);
    }
  }

  /**
   * The same scheme again (a window was reloaded, or it was just saved) keeps the changes;
   * a page that knows nothing yet takes the unsaved ones the main window still has.
   */
  private onInit(msg: Extract<HostMsg, { type: 'init' }>): void {
    this.speak(msg.language);
    // what the old page of the main window did is over: the pointer (it says so if not) and
    // a save without an answer
    this.pick.set({ mode: 'off', countdownMs: 0 });
    this.request.set(null);
    this.closeAfterSave = false;
    this.platform.set(msg.platform as Platform);
    this.pickShortcut.set(msg.pickShortcut);
    this.takenNames = msg.takenNames;
    const known = this.base()?.id === msg.scheme.id;
    const keep = known && this.dirty();
    this.base.set(msg.scheme);
    if (!keep) {
      this.draft.set((!known && msg.draft) || draftOf(msg.scheme, this.takenNames));
    }
    if (!known) {
      this.start.set(msg.scheme);
      this.history.set(EMPTY_HISTORY);
      this.dragged = null;
      this.together.set(null);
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
    if (this.closeAfterSave && !this.dirty()) {
      this.finish();
      return;
    }
    if (this.closeAfterSave) {
      // something was changed while it was written: the question stays
      this.closeAfterSave = false;
      this.message.set(null);
    }
    this.settle();
  }

  private speak(lang: string): void {
    if (Object.hasOwn(LANGUAGES, lang)) {
      // without its texts the window keeps the language it has
      useLanguage(lang as Language).catch(() => undefined);
    }
  }

  private sendDraft(): void {
    const { name, dark, tokens } = this.draft();
    void this.post({ type: 'draft', name, dark, tokens, dirty: this.dirty() });
    this.settle();
  }

  /** `false`: it did not get through (and the message says why). */
  private post(msg: StudioMsg): Promise<boolean> {
    return this.api.send(msg).then(
      () => true,
      (err) => {
        this.message.set({ kind: 'error', text: errorText(toFsError(err)) });
        return false;
      },
    );
  }
}

interface WebEyeDropper {
  open(): Promise<{ readonly sRGBHex: string }>;
}

/** Chromium has one (WebView2 on Windows), WebKit has not. */
function webEyeDropper(): (new () => WebEyeDropper) | null {
  return (window as { EyeDropper?: new () => WebEyeDropper }).EyeDropper ?? null;
}

function isColourField(target: EventTarget | null): boolean {
  return target instanceof Element && target.closest('app-color-fields') !== null;
}

function isTextField(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLInputElement &&
    !['checkbox', 'radio', 'range', 'button', 'color'].includes(target.type)
  );
}
