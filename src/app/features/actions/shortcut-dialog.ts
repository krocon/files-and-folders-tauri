import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  Injector,
  signal,
} from '@angular/core';
import { ActionService } from '../../core/actions/action.service';
import { ACTION_IDS, ACTIONS, ActionId, CATEGORY_LABELS } from '../../core/actions/action-catalog';
import { describeProblem } from '../../core/actions/keymap';
import { capOf, shortcutLabel } from '../../core/actions/keyboard-layout';
import { KeyboardLayoutStore } from '../../core/actions/keyboard-layout.store';
import { formatShortcut, strokeFromEvent, strokeToString } from '../../core/actions/shortcut';
import { checkShortcut, Owner } from '../../core/actions/shortcut-check';
import {
  addShortcut,
  MAX_SHORTCUTS,
  OverridePatch,
  removeShortcut,
  resetShortcuts,
  sameKeys,
} from '../../core/actions/shortcut-edit';
import { SettingsStore } from '../../core/settings/settings.store';
import { DialogService } from '../../shared/dialog/dialog.service';
import { Modal } from '../../shared/dialog/modal';
import { DialogKey } from '../../shared/dialog/dialog-key';
import { DIALOG_KEY_TEXTS } from '../../shared/dialog/dialog-key-texts';
import { Tips } from '../../shared/tooltip/tips';
import { TOOL_PREFIX } from '../osintegration/os.store';
import { ACT_TEXTS } from './actions-texts';
import { fuzzyMatch } from './fuzzy';
import { KeyboardMapView, MapFocus } from './keyboard-map';
import { codeOf, MapKey } from './keyboard-map-logic';
import { describeRefusal } from './shortcut-refusal';

/** The one row that is being changed. */
type Edit =
  /** Waits for a key; `why` = the reason why the last one was refused, `tries` = how many were. */
  | { readonly kind: 'record'; readonly id: ActionId; readonly why: string; readonly tries: number }
  /** Asks before a shortcut moves; `patch` is what "Use here" writes. */
  | {
      readonly kind: 'ask';
      readonly id: ActionId;
      readonly patch: OverridePatch;
      readonly taken: readonly { readonly shortcut: string; readonly owner: Owner }[];
      /** The key that was pressed; none for "Reset". */
      readonly recorded?: string;
    };

/**
 * ⌨ Keyboard shortcuts: every action with its shortcuts on this OS; add one, remove one, back to
 * the defaults. Every change is checked first (`checkShortcut`) and saved at once (merged per
 * action, design 002 D4/D5); the states of a row: design 092 §3.6.
 */
@Component({
  selector: 'app-shortcut-dialog',
  imports: [Modal, DialogKey, Tips, KeyboardMapView],
  template: `
    <app-modal
      [heading]="t.shortcutsTitle"
      [width]="numpad() ? '82rem' : '66rem'"
      [compact]="true"
      [fill]="true"
      [compact]="true"
      (closed)="dialogs.close()"
    >
      @if (drawn()) {
        <app-keyboard-map
          [numpad]="numpad()"
          [recording]="recordingId()"
          [filter]="filter()"
          [focus]="focused()"
          (picked)="onKey($event)"
        />
      }
      <div class="find">
        <input
          data-autofocus
          class="search"
          type="search"
          [attr.aria-label]="t.searchActionsLabel"
          [placeholder]="t.searchPlaceholder"
          [value]="query()"
          (input)="search($any($event.target).value)"
        />
        @if (filterName(); as key) {
          <span class="chip">
            {{ t.filterKey(key) }}
            <button
              data-no-dialog-key
              type="button"
              [attr.aria-label]="t.clearFilter(key)"
              (click)="clearFilter()"
            >
              <i class="fa fa-times" aria-hidden="true"></i>
            </button>
          </span>
        }
        @if (roomy()) {
          <button appDialogKey="secondary:K" type="button" class="btn" (click)="toggleKeyboard()">
            {{ drawn() ? t.hideKeyboard : t.showKeyboard }}
          </button>
        } @else {
          <span class="no-room">{{ t.keyboardNoRoom }}</span>
        }
      </div>
      <div class="scroll" appTips>
        <table>
          <thead>
            <tr>
              <th scope="col">{{ t.colAction }}</th>
              <th scope="col">{{ t.colShortcuts }}</th>
              <th scope="col">
                <span class="sr-only">{{ t.colChange }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            @for (row of rows(); track row.id) {
              @let state = edit()?.id === row.id ? edit() : null;
              <tr [class.unavailable]="!row.ready" [attr.data-row]="row.id">
                <th scope="row">
                  {{ row.label }}
                  <span class="cat">{{ row.category }}</span>
                  @if (row.overridden) {
                    <span class="changed">{{ t.changed }}</span>
                  }
                </th>
                <td>
                  <div class="keys">
                    @for (s of row.shortcuts; track s) {
                      <span class="key">
                        <kbd [attr.data-tip]="usLabel(s)">{{ show(s) }}</kbd>
                        <button
                          data-no-dialog-key
                          type="button"
                          [attr.aria-label]="t.removeOne(show(s), row.label)"
                          (click)="remove(row.id, s, $index)"
                        >
                          <i class="fa fa-times" aria-hidden="true"></i>
                        </button>
                      </span>
                    } @empty {
                      <span class="none">–</span>
                    }
                  </div>
                  @if (state?.kind === 'record') {
                    <p class="message">
                      <em>{{ t.pressShortcut }}</em>
                      @if (refused()) {
                        <strong>{{ refused() }}</strong>
                      } @else {
                        {{ drawn() ? t.systemKeysMap : t.systemKeys }}
                      }
                    </p>
                  } @else if (state?.kind === 'ask') {
                    <div class="question" role="group" aria-labelledby="fnf-shortcut-question">
                      <p class="message" id="fnf-shortcut-question">{{ question() }}</p>
                      <div class="answers">
                        <button data-no-dialog-key type="button" class="btn" (click)="cancel()">
                          {{ t.cancel }}
                        </button>
                        <button
                          appDialogKey="primary"
                          data-use
                          type="button"
                          class="btn primary"
                          (click)="useHere()"
                        >
                          {{ t.useHere }}
                        </button>
                      </div>
                    </div>
                  }
                </td>
                <td class="actions">
                  <!-- one button for both, or the focus would be gone -->
                  <button
                    data-no-dialog-key
                    data-add
                    type="button"
                    class="btn"
                    [attr.aria-label]="recording(row.id) ? null : t.addShortcutFor(row.label)"
                    [attr.aria-disabled]="row.full ? 'true' : null"
                    [attr.data-tip]="row.full ? t.shortcutLimit(max) : null"
                    (click)="recording(row.id) ? cancel() : record(row.id, row.full)"
                  >
                    {{ recording(row.id) ? t.cancel : t.addShortcut }}
                  </button>
                  <button
                    data-no-dialog-key
                    type="button"
                    class="btn"
                    [attr.aria-label]="t.resetFor(row.label)"
                    [disabled]="!row.overridden"
                    (click)="reset(row.id)"
                  >
                    {{ t.reset }}
                  </button>
                </td>
              </tr>
            }
          </tbody>
          @if (extras().length) {
            <tbody>
              <tr class="group">
                <th scope="rowgroup" colspan="3">{{ t.extrasGroup }}</th>
              </tr>
              @for (x of extras(); track x.id) {
                <tr [attr.data-row]="x.id">
                  <th scope="row">
                    {{ x.label }}
                    <span class="cat">{{ x.category }}</span>
                  </th>
                  <td>
                    @if (x.shortcut; as s) {
                      <kbd [attr.data-tip]="usLabel(s)">{{ show(s) }}</kbd>
                    } @else {
                      <span class="lost">{{ x.problem }}</span>
                    }
                  </td>
                  <td class="actions">
                    <button
                      data-no-dialog-key
                      type="button"
                      class="btn"
                      [attr.aria-label]="x.change + ' ' + x.label"
                      (click)="dialogs.show(x.dialog)"
                    >
                      {{ x.change }}
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          }
        </table>
        @if (!rows().length && !extras().length) {
          <p class="nothing">{{ query() ? t.noAction : t.nothingOnKey }}</p>
        }
      </div>
      @if (problems().length) {
        <div class="problems" role="status">
          <ul [attr.aria-label]="t.shortcutProblems">
            @for (p of problems(); track p) {
              <li>{{ p }}</li>
            }
          </ul>
        </div>
      }
      @if (actions.saveError(); as error) {
        <p class="problems" role="alert">{{ error }}</p>
      }
      <p class="sr-only" aria-live="assertive">{{ live() }}</p>
      <div class="buttons">
        <details class="in-dialogs">
          <summary>{{ k.inDialogs }}</summary>
          <dl>
            @for (row of dialogKeys(); track row.keys) {
              <dt>
                <kbd>{{ row.keys }}</kbd>
              </dt>
              <dd>{{ row.text }}</dd>
            }
          </dl>
        </details>
        <button appDialogKey="cancel" type="button" class="btn" (click)="dialogs.close()">
          {{ t.close }}
        </button>
      </div>
    </app-modal>
  `,
  styleUrl: './shortcut-dialog.css',
  host: {
    '(click)': 'onClick($event)',
    '(focusin)': 'onFocus($event)',
    '(window:resize)': 'resized()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShortcutDialog {
  protected readonly t = ACT_TEXTS;
  protected readonly k = DIALOG_KEY_TEXTS;
  protected readonly max = MAX_SHORTCUTS;
  protected readonly actions = inject(ActionService);
  protected readonly dialogs = inject(DialogService);
  private readonly settings = inject(SettingsStore);
  private readonly layouts = inject(KeyboardLayoutStore);
  private readonly injector = inject(Injector);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly query = signal('');
  /** Only what is on this key (`KeyboardEvent.code`), on all layers. */
  protected readonly filter = signal<string | null>(null);
  protected readonly edit = signal<Edit | null>(null);
  /** The row that records or asks: always in the list, whatever it is filtered by. */
  private readonly editedId = computed(() => this.edit()?.id ?? null);
  protected readonly recordingId = computed(() => {
    const e = this.edit();
    return e?.kind === 'record' ? e.id : null;
  });
  /** What the last recording did, for screen readers. */
  private readonly done = signal('');
  /** The key this dialog took last: as long as it is held, its repeats belong to it, too. */
  private held = '';

  protected readonly windowSize = () => ({ width: innerWidth, height: innerHeight });
  protected readonly size = signal(this.windowSize());
  /** The keyboard fits: keys wide enough for two lines, and five rows of the list below it. */
  protected readonly roomy = computed(() => this.size().width >= 1000 && this.size().height >= 700);
  protected readonly numpad = computed(() => this.roomy() && this.size().width >= 1360);
  protected readonly drawn = computed(() => this.roomy() && this.settings.get('keyboard.showMap'));
  private readonly focusedRow = signal<string | null>(null);
  /** The row with the focus, for the keyboard. */
  protected readonly focused = computed<MapFocus | null>(() => {
    const id = this.focusedRow();
    const extra = this.extras().find((x) => x.id === id);
    return extra
      ? { ...extra, shortcuts: extra.shortcut ? [extra.shortcut] : [] }
      : (this.rows().find((r) => r.id === id) ?? null);
  });
  protected readonly filterName = computed(() => {
    const code = this.filter();
    return code && capOf(this.layouts.layout(), code, this.actions.platform());
  });

  protected readonly rows = computed(() => {
    const override = this.actions.override();
    const { defaults } = this.actions.editing();
    return ACTION_IDS.filter(
      (id) =>
        this.actions.offered(id) &&
        (id === this.editedId() ||
          (this.found(ACTIONS[id].label) && this.onKeyFilter(this.actions.shortcuts(id)))),
    ).map((id) => {
      const shortcuts = this.actions.shortcuts(id);
      return {
        id,
        label: ACTIONS[id].label,
        category: CATEGORY_LABELS[ACTIONS[id].category],
        shortcuts,
        full: shortcuts.length >= MAX_SHORTCUTS,
        // also without an entry: a file may give a default of this action to another one
        overridden:
          Object.prototype.hasOwnProperty.call(override, id) ||
          !sameKeys(shortcuts, defaults[id] ?? []),
        ready: this.actions.state(id) !== 'unavailable',
      };
    });
  });

  /** Tools and Start menu entries with a shortcut: shown here, changed in their own dialogs. */
  protected readonly extras = computed(() => {
    const works = new Map([...this.actions.editing().extras].map(([s, x]) => [x.id, s]));
    return this.actions
      .extras()
      .filter((x) => x.shortcut && this.found(x.label) && this.onKeyFilter([x.shortcut]))
      .map((x) => {
        const tool = x.id.startsWith(TOOL_PREFIX);
        return {
          id: x.id,
          label: x.label,
          category: x.category ?? ACT_TEXTS.tools,
          shortcut: works.get(x.id) ?? '',
          problem: this.actions.extraProblem(x.id, (s) => this.show(s)),
          dialog: tool ? ('tool-config' as const) : ('starter-config' as const),
          change: tool ? ACT_TEXTS.changeInTools : ACT_TEXTS.changeInStarter,
        };
      });
  });

  protected readonly problems = computed(() => {
    const platform = this.actions.platform();
    const show = (s: string) => this.show(s);
    const { problems } = this.actions.keymap();
    return [...new Set(problems.map((p) => describeProblem(p, platform, show)))];
  });

  /** Why the last key was refused, `''` if none was. */
  protected readonly refused = computed(() => {
    const e = this.edit();
    return e?.kind === 'record' ? e.why : '';
  });

  /** "F5 belongs to “Copy…”. “Copy…” keeps ⌃⌘C." */
  protected readonly question = computed(() => {
    const e = this.edit();
    return e?.kind === 'ask' ? this.describe(e) : '';
  });

  /** What a screen reader is told right away; the same refusal twice must be two texts. */
  protected readonly live = computed(() => {
    const e = this.edit();
    if (e?.kind === 'record') {
      return e.why ? e.why + (e.tries % 2 ? '' : '\u00a0') : ACT_TEXTS.pressShortcut;
    }
    return this.question() || this.done();
  });

  constructor() {
    // before the frame around it, which would take Esc, Enter and Tab for the dialog (L6), and on
    // the document: after a mouse click WebKit on macOS leaves the focus on the page, not here
    const listener = (evt: KeyboardEvent) => this.onKeydown(evt);
    document.addEventListener('keydown', listener, { capture: true });
    inject(DestroyRef).onDestroy(() =>
      document.removeEventListener('keydown', listener, { capture: true }),
    );
  }

  protected search(query: string): void {
    this.stop(); // the row of a question may be filtered away
    this.query.set(query);
  }

  protected show(shortcut: string): string {
    return shortcutLabel(shortcut, this.actions.platform(), this.layouts.layout());
  }

  /** The rest of the app writes ⌘[ for what is ⌘Ü here. */
  protected usLabel(shortcut: string): string | null {
    const us = formatShortcut(shortcut, this.actions.platform());
    return us === this.show(shortcut) ? null : ACT_TEXTS.usKeyboard(us);
  }

  protected toggleKeyboard(): void {
    this.settings.set('keyboard.showMap', !this.drawn());
  }

  /** A click on the keyboard: a press while recording, else the filter of the list. */
  protected onKey(key: MapKey): void {
    const e = this.edit();
    if (e?.kind === 'record' && key.shortcut) {
      this.pressed(e.id, e.tries, key.shortcut);
      return;
    }
    this.stop();
    const code = key.code === 'NumpadEnter' ? 'Enter' : key.code;
    this.filter.update((f) => (f === code ? null : code));
  }

  protected clearFilter(): void {
    this.filter.set(null);
    this.host.querySelector<HTMLElement>('.search')?.focus();
  }

  /** Section "In dialogs" (design 057): the one key rule of all dialogs. */
  protected dialogKeys(): { keys: string; text: string }[] {
    return [
      { keys: this.show('Enter'), text: this.k.enterKey },
      { keys: this.show('Escape'), text: this.k.escKey },
      { keys: this.show('Mod+O'), text: this.k.modKey },
      { keys: this.show('Mod+Shift+D'), text: this.k.modShiftKey },
    ];
  }

  protected recording(id: ActionId): boolean {
    const e = this.edit();
    return e?.kind === 'record' && e.id === id;
  }

  protected record(id: ActionId, full: boolean): void {
    if (!full) {
      this.stop();
      this.edit.set({ kind: 'record', id, why: '', tries: 0 });
      this.focusIn(id);
    }
  }

  protected remove(id: ActionId, shortcut: string, index: number): void {
    this.stop();
    void this.actions.changeOverrides(removeShortcut(this.actions.editing(), id, shortcut));
    // the next one has moved to this place
    this.focusIn(id, `.key:nth-child(${index + 1}) button`);
  }

  protected reset(id: ActionId): void {
    const { patch, taken } = resetShortcuts(this.actions.editing(), id);
    if (taken.length > 0) {
      this.ask({ kind: 'ask', id, patch, taken });
    } else {
      this.write(id, patch);
    }
  }

  protected useHere(): void {
    const e = this.edit();
    if (e?.kind === 'ask') {
      this.write(e.id, e.patch, e.recorded);
    }
  }

  protected cancel(): void {
    const e = this.edit();
    this.stop();
    if (e) {
      this.focusIn(e.id);
    }
  }

  /**
   * A click somewhere else ends it; the focus goes where the click goes. Not on `pointerdown`:
   * the rows below move up when the message goes, and the button would miss its click.
   */
  protected onClick(evt: Event): void {
    const e = this.edit();
    this.keepFocus(evt.target instanceof Element ? evt.target.closest('button') : null);
    if (evt.target instanceof Element && evt.target.closest('app-keyboard-map')) {
      return; // choosing a layer is part of the recording
    }
    this.onFocus(evt); // WebKit on macOS moves no focus with a click
    // a button that this click has replaced is not in its row any more
    if (e && evt.target instanceof Element && evt.target.isConnected) {
      if (evt.target.closest('[data-row]')?.getAttribute('data-row') !== e.id) {
        this.stop();
      }
    }
  }

  protected resized(): void {
    this.size.set(this.windowSize());
    this.keepFocus();
  }

  /**
   * On the page the focus is lost for the dialog: it would hear neither Esc nor ⌘K. It gets there
   * when the focused key is no longer drawn, and in WebKit on macOS with every click on a button.
   */
  private keepFocus(button: HTMLElement | null = null): void {
    afterNextRender(
      () => {
        if (document.activeElement === document.body) {
          const search = this.host.querySelector<HTMLElement>('.search');
          (button?.isConnected ? button : search)?.focus();
        }
      },
      { injector: this.injector },
    );
  }

  protected onFocus(evt: Event): void {
    if (evt.target instanceof Element && evt.target.isConnected) {
      this.focusedRow.set(evt.target.closest('[data-row]')?.getAttribute('data-row') ?? null);
    }
  }

  private stop(): void {
    this.edit.set(null);
    this.done.set('');
  }

  private onKeydown(evt: KeyboardEvent): void {
    const target = evt.target instanceof Element ? evt.target : document.body;
    if (target !== document.body && !this.host.contains(target)) {
      return;
    }
    const e = this.edit();
    const code = evt.code || evt.key;
    const take = () => {
      evt.preventDefault();
      evt.stopPropagation();
      this.held = code;
    };
    if (evt.repeat) {
      // a held key records nothing, and it must not press the button that got the focus meanwhile
      const presses = (evt.key === 'Enter' || evt.key === ' ') && target.closest('button');
      if (e?.kind === 'record' || code === this.held || presses) {
        take();
      }
      return;
    }
    this.held = '';
    if (!e) {
      return;
    }
    const plain = !evt.metaKey && !evt.ctrlKey && !evt.altKey && !evt.shiftKey;
    if (evt.key === 'Escape' && (plain || e.kind === 'ask')) {
      take();
      this.cancel();
      return;
    }
    if (e.kind !== 'record') {
      return;
    }
    take();
    const stroke = evt.isComposing ? null : strokeFromEvent(evt, this.actions.platform());
    if (stroke) {
      this.pressed(e.id, e.tries, strokeToString(stroke));
    } // else a modifier alone: wait for the key
  }

  private pressed(id: ActionId, tries: number, shortcut: string): void {
    const state = this.actions.editing();
    const check = checkShortcut(state, id, shortcut);
    switch (check.kind) {
      case 'free':
        this.write(id, addShortcut(state, id, shortcut), shortcut);
        break;
      case 'taken': {
        const taken = [{ shortcut, owner: check.owner }];
        const patch = addShortcut(state, id, shortcut);
        this.ask({ kind: 'ask', id, patch, taken, recorded: shortcut });
        break;
      }
      default:
        this.edit.set({
          kind: 'record',
          id,
          why: describeRefusal(check, shortcut, state.platform, (s) => this.show(s)),
          tries: tries + 1,
        });
        this.focusIn(id);
    }
  }

  private describe({ patch, taken }: Extract<Edit, { kind: 'ask' }>): string {
    const { defaults } = this.actions.editing();
    const sentences: string[] = [];
    const after = new Map<string, string>();
    for (const { shortcut, owner } of taken) {
      const label = owner.kind === 'action' ? ACTIONS[owner.id].label : owner.label;
      sentences.push(ACT_TEXTS.belongsTo(this.show(shortcut), label));
      // what the action has when all of this is written, not only this shortcut
      const left = owner.kind === 'action' ? (patch[owner.id] ?? defaults[owner.id] ?? []) : [];
      after.set(
        owner.id,
        left.length > 0
          ? ACT_TEXTS.keeps(label, left.map((s) => this.show(s)).join(', '))
          : ACT_TEXTS.keepsNone(label),
      );
    }
    return [...sentences, ...after.values()].join(' ');
  }

  private ask(edit: Extract<Edit, { kind: 'ask' }>): void {
    this.edit.set(edit);
    this.focusIn(edit.id, '[data-use]');
  }

  private write(id: ActionId, patch: OverridePatch, recorded?: string): void {
    this.stop();
    if (recorded) {
      this.done.set(ACT_TEXTS.nowRuns(this.show(recorded), ACTIONS[id].label));
    }
    void this.actions.changeOverrides(patch);
    this.focusIn(id);
  }

  /** The button of a row that is there after the change, else its "Add". */
  private focusIn(id: ActionId, selector = '[data-add]'): void {
    afterNextRender(
      () => {
        const row = this.host.querySelector(`[data-row="${id}"]`);
        const button =
          row?.querySelector<HTMLElement>(selector) ??
          row?.querySelector<HTMLElement>('[data-add]');
        (button ?? this.host.querySelector<HTMLElement>('.search'))?.focus(); // filtered away
        row?.scrollIntoView?.({ block: 'nearest' }); // the message below the button, too
      },
      { injector: this.injector },
    );
  }

  private onKeyFilter(shortcuts: readonly string[]): boolean {
    const code = this.filter();
    const { platform } = this.actions.editing();
    const layout = this.layouts.layout();
    return code === null || shortcuts.some((s) => codeOf(s, platform, layout) === code);
  }

  private found(label: string): boolean {
    return fuzzyMatch(this.query(), label) !== null;
  }
}
