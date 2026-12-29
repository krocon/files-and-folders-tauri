import { expireNotices } from '../../shared/expire-notices';
import { computed, inject, Injectable, signal } from '@angular/core';
import { errorText, toFsError } from '../fs/fs-error';
import { ACTIONS, ActionId, isActionId, shortLabel } from './action-catalog';
import { ACTION_TEXTS } from './action-texts';
import { KeymapApi } from './keymap-api';
import { HOST } from '../host/host';
import { describeProblem, hostKeymap, RawBindings } from './keymap';
import { detectPlatform, Platform } from './platform';
import { formatShortcut } from './shortcut';
import { applyPatch, editState, indexExtras, OverridePatch } from './shortcut-edit';

export interface ActionHandler {
  run(): void | Promise<void>;
  /** Freigaberegel (mr §3); absent = always enabled. */
  enabled?(): boolean;
}

export type ActionState = 'ready' | 'disabled' | 'unavailable';

/**
 * An action that is not in the catalog – an external tool from `tools.json`
 * (design 011 E4). Id `tool:<id>`; its shortcut uses the keymap notation and
 * never wins over a keymap binding.
 */
export interface ExtraAction {
  readonly id: string;
  readonly label: string;
  readonly shortcut: string | null;
  /** Group in the command palette (default: tools). */
  readonly category?: string;
  /** Tooltip in menus, e.g. why the entry cannot run. */
  readonly hint?: string;
  enabled(): boolean;
  run(): void | Promise<unknown>;
}

/** A radio entry of a dynamic menu (the colour schemes, design 070): chosen by id. */
export interface MenuChoice {
  readonly id: string;
  readonly label: string;
  readonly checked: boolean;
  run(): void | Promise<unknown>;
}

/**
 * The starter menu as a tree (design 032): items point to extra actions by id,
 * submenus carry their own label.
 */
export type ExtraMenuNode =
  | { readonly kind: 'item'; readonly id: string }
  | { readonly kind: 'separator' }
  | { readonly kind: 'sub'; readonly label: string; readonly items: readonly ExtraMenuNode[] };

/**
 * Central place for actions: handlers registered by the features, the effective
 * keymap (defaults + override) and running an action by id. Root service.
 */
@Injectable({ providedIn: 'root' })
export class ActionService {
  private readonly api = inject(KeymapApi);
  private readonly host = inject(HOST);
  private readonly handlers = new Map<ActionId, ActionHandler>();
  private readonly registered = signal(0);

  /** The keyboard's platform: whose modifier keys and notation apply. */
  readonly platform = signal<Platform>(detectPlatform());
  /** Where the files are: in a browser that is the server, whatever the computer in front of it. */
  readonly filePlatform = computed<Platform>(() => (this.host.web ? 'linux' : this.platform()));
  readonly override = signal<RawBindings>({});
  /** Messages for the user (problems in keymaps, failed actions). */
  readonly messages = signal<readonly string[]>([]);
  // messages go by themselves after some seconds (or are dismissed before)
  private readonly expiring = expireNotices(this.messages);

  readonly keymap = computed(() => hostKeymap(this.platform(), this.host, this.override()));

  /** Extra actions per source (`tools` = tools.json, `starter` = starter.json). */
  private readonly extraSources = signal<ReadonlyMap<string, readonly ExtraAction[]>>(new Map());

  readonly extras = computed<readonly ExtraAction[]>(() =>
    [...this.extraSources().values()].flat(),
  );

  /** The starter menu (design 032); its items are extra actions of the source `starter`. */
  readonly starterTree = signal<readonly ExtraMenuNode[]>([]);
  /** The colour schemes as radio entries of the menu bar (design 070), set by the ThemeService. */
  readonly themeChoices = signal<readonly MenuChoice[]>([]);
  /** The columns of the file list as check entries (design 041 E8); set by the `ColumnsStore`. */
  readonly columnChoices = signal<readonly MenuChoice[]>([]);

  /** Canonical shortcut → extra action; taken or invalid shortcuts are left out (see `extraProblems`). */
  private readonly extraIndex = computed(() => {
    const platform = this.platform();
    const { lookup, lost } = indexExtras(platform, this.keymap(), this.extras());
    const labels = new Map([...lookup].map(([s, x]) => [x.id, formatShortcut(s, platform)]));
    return { lookup, labels, lost };
  });

  /** What the shortcut dialog checks and changes (design 092). */
  readonly editing = computed(() =>
    editState(this.platform(), this.host, this.override(), this.extras()),
  );

  /** Problems with the shortcuts of the extra actions. */
  readonly extraProblems = computed(() =>
    this.extraIndex().lost.map(({ extra }) => this.extraProblem(extra.id)),
  );

  /** Why the shortcut of this extra action does nothing, `''` if it works; `show` writes it. */
  extraProblem(id: string, show = (s: string) => formatShortcut(s, this.platform())): string {
    const found = this.extraIndex().lost.find(({ extra }) => extra.id === id);
    if (!found) {
      return '';
    }
    const { extra, owner } = found;
    return owner === null
      ? ACTION_TEXTS.extraInvalid(extra.label, extra.shortcut!)
      : ACTION_TEXTS.extraTaken(
          extra.label,
          show(extra.shortcut!),
          typeof owner === 'string' ? ACTIONS[owner].label : owner.label,
        );
  }

  /** Replaces the extra actions of one source (default: the tools). */
  setExtras(list: readonly ExtraAction[], source = 'tools'): void {
    this.extraSources.update((m) => new Map(m).set(source, list));
  }

  extraFor(canonical: string): ExtraAction | null {
    return this.extraIndex().lookup.get(canonical) ?? null;
  }

  extraShortcutLabel(id: string): string {
    return this.extraIndex().labels.get(id) ?? '';
  }

  /**
   * Why an action cannot run right now, whatever its handler says (`null` =
   * extra actions/tools) – e.g. a panel inside an archive is read-only (design 016),
   * or shows an unchecked listing from the cache (design 030 E4). The first reason wins.
   */
  private vetoes: ((id: ActionId | null) => string | null)[] = [];

  private veto(id: ActionId | null): string | null {
    for (const v of this.vetoes) {
      const why = v(id);
      if (why !== null) {
        return why;
      }
    }
    return null;
  }

  /** Adds a veto; returns a function that removes it. */
  setVeto(fn: (id: ActionId | null) => string | null): () => void {
    this.vetoes = [...this.vetoes, fn];
    this.registered.update((n) => n + 1);
    return () => {
      if (this.vetoes.includes(fn)) {
        this.vetoes = this.vetoes.filter((v) => v !== fn);
        this.registered.update((n) => n + 1);
      }
    };
  }

  /** An extra action (tool) can run now: enabled and not vetoed (menus, design 016). */
  extraReady(id: string): boolean {
    this.registered();
    const x = this.extras().find((e) => e.id === id);
    return !!x && x.enabled() && this.veto(null) === null;
  }

  /** Runs an extra action; errors become a message. Returns true if it ran. */
  async runExtra(id: string): Promise<boolean> {
    const x = this.extras().find((e) => e.id === id);
    if (!x || !x.enabled()) {
      return false;
    }
    const vetoed = this.veto(null);
    if (vetoed !== null) {
      this.report(`${x.label}: ${vetoed}`);
      return false;
    }
    try {
      await x.run();
      return true;
    } catch (err) {
      this.report(ACTION_TEXTS.failed(x.label, errorText(toFsError(err))));
      return false;
    }
  }

  /** Loads the user's override and reports its problems. */
  async init(): Promise<void> {
    try {
      const loaded = await this.api.load();
      this.override.set(loaded.bindings ?? {});
      if (loaded.warning) {
        this.report(loaded.warning);
      }
    } catch (err) {
      this.report(ACTION_TEXTS.loadFailed(errorText(toFsError(err))));
    }
    for (const p of this.keymap().problems) {
      this.report(describeProblem(p, this.platform()));
    }
  }

  /** Registers handlers; returns a function that removes them again. */
  register(handlers: Partial<Record<ActionId, ActionHandler>>): () => void {
    const ids = (Object.keys(handlers) as ActionId[]).filter((id) => this.offered(id));
    for (const id of ids) {
      this.handlers.set(id, handlers[id]!);
    }
    this.registered.update((n) => n + 1);
    return () => {
      for (const id of ids) {
        if (this.handlers.get(id) === handlers[id]) {
          this.handlers.delete(id);
        }
      }
      this.registered.update((n) => n + 1);
    };
  }

  /** This host has the action (design 089 E9); the others are listed nowhere. */
  offered(id: ActionId): boolean {
    return !this.host.offActions.has(id);
  }

  /** The words on a button: without "…", and the host's shorter name if it has one. */
  buttonLabel(id: ActionId): string {
    const name = this.host.buttonNames[id];
    return name ? shortLabel(name.like) + name.mark : shortLabel(id);
  }

  /** The name in the tooltip of a button: the full one where the button only has a mark. */
  buttonTitle(id: ActionId): string {
    return this.host.buttonNames[id]?.mark ? shortLabel(id) : this.buttonLabel(id);
  }

  state(id: ActionId): ActionState {
    this.registered();
    const h = this.handlers.get(id);
    if (!h) {
      return 'unavailable';
    }
    if (this.veto(id) !== null) {
      return 'disabled';
    }
    return h.enabled && !h.enabled() ? 'disabled' : 'ready';
  }

  /** Runs an action; unavailable/disabled ones only explain why. Returns true if it ran. */
  async run(id: ActionId): Promise<boolean> {
    if (!this.offered(id)) {
      return false;
    }
    const h = this.handlers.get(id);
    if (!h) {
      this.report(
        ACTION_TEXTS.comingIn(ACTIONS[id].label.replace(/…$/, ''), ACTIONS[id].availableIn),
      );
      return false;
    }
    if (h.enabled && !h.enabled()) {
      return false;
    }
    const vetoed = this.veto(id);
    if (vetoed !== null) {
      this.report(`${ACTIONS[id].label.replace(/…$/, '')}: ${vetoed}`);
      return false;
    }
    try {
      await h.run();
      return true;
    } catch (err) {
      this.report(ACTION_TEXTS.failed(ACTIONS[id].label, errorText(toFsError(err))));
      return false;
    }
  }

  /** Runs a catalog action or an extra action (tool) by id – what every menu item does. */
  runAny(id: string): Promise<boolean> {
    const choice =
      this.themeChoices().find((c) => c.id === id) ?? this.columnChoices().find((c) => c.id === id);
    if (choice) {
      return Promise.resolve(choice.run()).then(() => true);
    }
    return isActionId(id) ? this.run(id) : this.runExtra(id);
  }

  private lastKey: { id: string; at: number } | null = null;

  /** The keyboard dispatcher started `id` (native menus ignore their echo, design 014 E6). */
  noteKeyRun(id: string, now = Date.now()): void {
    this.lastKey = { id, at: now };
  }

  /** True if the keyboard started `id` less than `windowMs` ago. */
  ranByKeyRecently(id: string, windowMs = 400, now = Date.now()): boolean {
    return this.lastKey !== null && this.lastKey.id === id && now - this.lastKey.at < windowMs;
  }

  private lastSuppressed: { id: string; at: number } | null = null;

  /**
   * The dispatcher held the shortcut of `id` back on purpose (text input, focus-scoped
   * key): a native accelerator for the same key must not run it either (review 014 #1).
   */
  noteKeySuppressed(id: string, now = Date.now()): void {
    this.lastSuppressed = { id, at: now };
  }

  /** True if the keyboard ran `id` or held it back less than `windowMs` ago. */
  handledByKeyRecently(id: string, windowMs = 400, now = Date.now()): boolean {
    const s = this.lastSuppressed;
    return (
      this.ranByKeyRecently(id, windowMs, now) ||
      (s !== null && s.id === id && now - s.at < windowMs)
    );
  }

  shortcuts(id: ActionId): readonly string[] {
    return this.keymap().bindings[id] ?? [];
  }

  /** First shortcut for display (`⌘⇧P`, `Ctrl+Shift+P`), `''` if none. */
  shortcutLabel(id: ActionId): string {
    const first = this.shortcuts(id)[0];
    return first ? formatShortcut(first, this.platform()) : '';
  }

  /** Why the last change of the shortcuts was not saved, `null` once one is (design 092 §3.6). */
  readonly saveError = signal<string | null>(null);
  private saving: Promise<void> = Promise.resolve();

  /** Changes the entries of several actions in one step and saves them. */
  changeOverrides(patch: OverridePatch): Promise<void> {
    return this.replaceOverrides(applyPatch(this.override(), patch));
  }

  /** All shortcuts back to the defaults of this OS (design 015). */
  resetAllOverrides(): Promise<void> {
    return this.replaceOverrides({});
  }

  private replaceOverrides(next: RawBindings): Promise<void> {
    this.override.set(next);
    // one after the other: the file must end up as the last change, not as the slowest save
    this.saving = this.saving.then(async () => {
      try {
        await this.api.save(next);
        this.saveError.set(null);
      } catch (err) {
        const text = ACTION_TEXTS.saveFailed(errorText(toFsError(err)));
        this.saveError.set(text);
        this.report(text);
      }
    });
    return this.saving;
  }

  report(text: string): void {
    this.messages.update((m) => (m.includes(text) ? m : [...m, text]));
  }

  dismiss(index: number): void {
    this.messages.update((m) => m.filter((_, i) => i !== index));
  }
}
