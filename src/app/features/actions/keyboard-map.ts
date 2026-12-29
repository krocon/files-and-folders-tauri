import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { ActionService } from '../../core/actions/action.service';
import { ActionCategory, ActionId, CATEGORY_LABELS } from '../../core/actions/action-catalog';
import { KeyboardDispatcher } from '../../core/actions/keyboard-dispatcher';
import { LAYOUT_IDS, layoutName, shortcutLabel } from '../../core/actions/keyboard-layout';
import { KeyboardLayoutStore } from '../../core/actions/keyboard-layout.store';
import { HeldModifiers, NO_MODIFIERS } from '../../core/actions/shortcut';
import { checkShortcut } from '../../core/actions/shortcut-check';
import { SettingsStore } from '../../core/settings/settings.store';
import { SettingsValues } from '../../core/settings/settings.models';
import { Tips } from '../../shared/tooltip/tips';
import { ACT_TEXTS } from './actions-texts';
import { keyboardMap, MapEntry, MapKey, neighbour, Step } from './keyboard-map-logic';
import { describeRefusal, isRefusal } from './shortcut-refusal';

type Modifier = keyof HeldModifiers;

/** In the order they are written: ⌃⌥⇧⌘ on the Mac, Ctrl+Alt+Shift elsewhere. */
const MODIFIERS_MAC: readonly (readonly [Modifier, string])[] = [
  ['ctrl', '⌃'],
  ['alt', '⌥'],
  ['shift', '⇧'],
  ['mod', '⌘'],
];
const MODIFIERS_PC: typeof MODIFIERS_MAC = [
  ['mod', 'Ctrl'],
  ['alt', 'Alt'],
  ['shift', 'Shift'],
];

const CATEGORIES: readonly ActionCategory[] = ['navigation', 'selection', 'files', 'config'];
const STEPS: ReadonlySet<string> = new Set<Step>([
  'ArrowLeft',
  'ArrowRight',
  'ArrowUp',
  'ArrowDown',
  'Home',
  'End',
]);

/** The row of the list that has the focus. */
export interface MapFocus {
  readonly id: string;
  readonly label: string;
  readonly shortcuts: readonly string[];
}

/**
 * The drawn keyboard above the list of the shortcut dialog (design 092 phase 2): what every key does
 * on one layer (= the modifiers chosen, or held right now). It only shows and reports clicks; what
 * a click does is up to the dialog.
 */
@Component({
  selector: 'app-keyboard-map',
  imports: [Tips],
  template: `
    <div class="bar">
      <div class="layers" role="group" [attr.aria-label]="t.modifiersLabel">
        @for (m of modifiers(); track m[0]) {
          <button
            type="button"
            aria-describedby="fnf-keyboard-count"
            [attr.aria-label]="mac() ? t.modifierNames[m[0]] : null"
            [attr.aria-pressed]="layer()[m[0]]"
            (click)="toggle(m[0])"
          >
            {{ m[1] }}
          </button>
        }
      </div>
      <span class="count" id="fnf-keyboard-count">{{ t.layer(layerName(), map().count) }}</span>
      <span class="where">{{ where() }}</span>
      <label class="layout inline">
        {{ t.layoutLabel }}
        <select (change)="choose($any($event.target).value)">
          <option value="auto" [selected]="chosenLayout() === 'auto'">
            {{ t.layoutAuto(nameOf(layouts.found())) }}
          </option>
          @for (id of layoutIds; track id) {
            <option [value]="id" [selected]="chosenLayout() === id">{{ nameOf(id) }}</option>
          }
        </select>
      </label>
    </div>
    <div
      appTips
      class="keys"
      role="group"
      [class.recording]="recording()"
      [attr.aria-label]="t.keyboardLabel"
      (keydown)="move($event)"
    >
      @for (row of rows(); track $index) {
        <div class="line">
          @for (k of row; track k.code) {
            <span class="cell" [style.flex-grow]="k.width">
              @if (k.key; as key) {
                <button
                  type="button"
                  [class]="k.look"
                  [class.lit]="focus() !== null && key.owner?.id === focus()?.id"
                  [attr.data-code]="k.code"
                  [attr.data-tip]="k.tip"
                  [attr.aria-label]="k.says"
                  [attr.aria-pressed]="recording() ? null : filter() === k.code"
                  [attr.aria-disabled]="recording() && k.locked ? 'true' : null"
                  [tabindex]="k.code === stop() ? 0 : -1"
                  (focus)="current.set(k.code)"
                  (click)="pick(key, $event)"
                >
                  <b>{{ k.cap }}</b>
                  @if (key.changed) {
                    <i class="dot" aria-hidden="true"></i>
                  }
                  @if (key.owner?.kind === 'extra') {
                    <i class="fa fa-wrench" aria-hidden="true"></i>
                  }
                  <span>{{ key.owner?.label }}</span>
                </button>
              } @else if (k.cap) {
                <span class="plain" aria-hidden="true">{{ k.cap }}</span>
              }
            </span>
          }
        </div>
      }
    </div>
    <div class="notes" appTips>
      <span class="legend" aria-hidden="true">
        @for (c of categories; track c) {
          <span><i class="edge" [class]="c"></i>{{ labels[c] }}</span>
        }
        <span><i class="edge locked"></i>{{ t.legendReserved }}</span>
        <span><i class="dot"></i>{{ t.changed }}</span>
        <span><i class="fa fa-wrench"></i>{{ t.legendTool }}</span>
      </span>
      @if (map().rest.length) {
        <span class="rest">
          {{ t.notOnKeyboard }}
          @for (e of map().rest; track e.shortcut) {
            <span [attr.data-tip]="line(e)">
              <kbd>{{ show(e.shortcut) }}</kbd>
              <span class="sr-only">: {{ e.label }}</span>
            </span>
          }
        </span>
      }
    </div>
  `,
  styleUrl: './keyboard-map.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KeyboardMapView {
  protected readonly t = ACT_TEXTS;
  protected readonly labels = CATEGORY_LABELS;
  protected readonly categories = CATEGORIES;
  protected readonly layoutIds = LAYOUT_IDS;
  protected readonly nameOf = layoutName;
  private readonly actions = inject(ActionService);
  private readonly keyboard = inject(KeyboardDispatcher);
  private readonly settings = inject(SettingsStore);
  protected readonly layouts = inject(KeyboardLayoutStore);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  readonly numpad = input(false);
  /** The action whose next key press is recorded: keys it cannot have are locked. */
  readonly recording = input<ActionId | null>(null);
  /** The key the list is filtered by. */
  readonly filter = input<string | null>(null);
  readonly focus = input<MapFocus | null>(null);
  readonly picked = output<MapKey>();

  /** The layer that is chosen; most shortcuts are on this one. */
  private readonly chosen = signal<HeldModifiers>({ ...NO_MODIFIERS, mod: true });
  /** The key the arrows are on. */
  protected readonly current = signal('Escape');

  protected readonly mac = computed(() => this.actions.platform() === 'macos');
  protected readonly modifiers = computed(() => (this.mac() ? MODIFIERS_MAC : MODIFIERS_PC));
  protected readonly layer = computed(() => {
    const held = this.keyboard.held();
    const onlyShift = held.shift && !held.mod && !held.ctrl && !held.alt;
    const typing = onlyShift && document.activeElement instanceof HTMLInputElement;
    return Object.values(held).some(Boolean) && !typing ? held : this.chosen();
  });
  protected readonly map = computed(() =>
    keyboardMap(this.actions.editing(), this.layouts.layout(), this.layer(), this.numpad()),
  );
  protected readonly chosenLayout = computed(() => this.settings.get('keyboard.layout'));

  protected readonly rows = computed(() =>
    this.map().rows.map((row) =>
      row.map((x, i) =>
        'code' in x
          ? { ...x, key: x.shortcut === null ? null : x, ...this.describe(x) }
          : {
              code: `gap${i}`,
              width: x.gap,
              cap: '',
              key: null,
              look: '',
              tip: '',
              says: '',
              locked: false,
            },
      ),
    ),
  );
  /** The one key Tab stops at. */
  protected readonly stop = computed(() => {
    const code = this.current();
    const drawn = this.rows().some((row) => row.some((k) => k.key && k.code === code));
    return drawn ? code : 'Escape';
  });

  protected readonly layerName = computed(() => {
    const names = this.modifiers().flatMap(([id, cap]) => (this.layer()[id] ? [cap] : []));
    const plus = this.mac() ? '' : '+';
    return names.length > 0 ? names.join(plus) : ACT_TEXTS.noModifier;
  });

  /** Where the shortcuts of the focused row are, unless all of them are lit. */
  protected readonly where = computed(() => {
    const focus = this.focus();
    const lit = new Set(
      this.map().rows.flatMap((row) => row.map((k) => ('owner' in k ? k.owner?.shortcut : null))),
    );
    return !focus || focus.shortcuts.every((s) => lit.has(s))
      ? ''
      : ACT_TEXTS.shortcutsOf(focus.label, focus.shortcuts.map((s) => this.show(s)).join(', '));
  });

  constructor() {
    void this.layouts.ask();
    // a plain listener: a move that changes nothing must not run change detection
    const moved = (evt: MouseEvent) => this.keyboard.correct(evt);
    this.host.addEventListener('pointermove', moved);
    inject(DestroyRef).onDestroy(() => this.host.removeEventListener('pointermove', moved));
  }

  protected toggle(id: Modifier): void {
    this.chosen.update((c) => ({ ...c, [id]: !c[id] }));
  }

  protected choose(layout: SettingsValues['keyboard.layout']): void {
    this.settings.set('keyboard.layout', layout);
  }

  protected pick(key: MapKey, evt: Event): void {
    evt.stopPropagation(); // what this click means is decided by the dialog, once
    (evt.currentTarget as HTMLElement).focus(); // WebKit on macOS focuses no button on a click
    this.picked.emit(key);
  }

  protected move(evt: KeyboardEvent): void {
    if (!STEPS.has(evt.key) || evt.metaKey || evt.ctrlKey || evt.altKey || evt.shiftKey) {
      return;
    }
    evt.preventDefault();
    const code = neighbour(this.map().rows, this.stop(), evt.key as Step);
    this.host.querySelector<HTMLElement>(`[data-code="${code}"]`)?.focus();
  }

  protected show(shortcut: string): string {
    return shortcutLabel(shortcut, this.actions.platform(), this.layouts.layout());
  }

  protected line(e: MapEntry): string {
    return `${this.show(e.shortcut)}: ${e.label}`;
  }

  private describe({ shortcut, check: now, owner, changed, others }: MapKey) {
    if (shortcut === null || now === null) {
      return { look: '', tip: null, says: null, locked: false };
    }
    const id = this.recording();
    const check = id ? checkShortcut(this.actions.editing(), id, shortcut) : now;
    const locked = isRefusal(check);
    const refusal = isRefusal(check)
      ? describeRefusal(check, shortcut, this.actions.platform(), (s) => this.show(s))
      : '';
    const head = owner
      ? this.line(owner)
      : refusal || `${this.show(shortcut)}: ${ACT_TEXTS.keyFree}`;
    const group =
      owner && (owner.category ? CATEGORY_LABELS[owner.category] : ACT_TEXTS.extrasGroup);
    const note = [...(changed ? [ACT_TEXTS.changed] : []), ...(owner && refusal ? [refusal] : [])];
    return {
      look: owner ? (owner.category ?? 'extra') : locked ? 'locked' : 'free',
      tip: [head, ...(group ? [group] : []), ...note, ...others.map((e) => this.line(e))].join(
        '\n',
      ),
      says: [head, ...note].join(', '),
      locked,
    };
  }
}
