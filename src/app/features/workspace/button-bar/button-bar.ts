import { ACT_TEXTS } from '../../actions/actions-texts';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';
import { ActionService } from '../../../core/actions/action.service';
import { ACTIONS, ActionId, shortLabel } from '../../../core/actions/action-catalog';
import { KeyboardDispatcher } from '../../../core/actions/keyboard-dispatcher';
import { badgeFor } from '../../../core/actions/shortcut';
import { isFinished } from '../../../core/jobs/jobs.models';
import { JobsStore } from '../../../core/jobs/jobs.store';
import { ActionsMenu } from '../../actions/actions-menu';
import { resolveMenu, STARTER_POPUP } from '../../menus/menu-model';
import { MENU_TEXTS } from '../../menus/menu-texts';
import { ContextMenu, MenuCloseReason } from '../context-menu';
import { TEXTS } from '../texts';
import { modifierSet } from './button-config';
import { ButtonConfigStore } from '../../config/button-config.store';
import { McpStatusService } from '../../../core/mcp/mcp-status.service';
import { McpGuardService } from '../../../core/mcp/mcp-guard.service';
import { MCP_TEXTS } from '../../mcp/mcp-texts';
import { buildServerMenuItems } from '../../localserver/local-server-logic';
import { LocalServerStore } from '../../localserver/local-server.store';
import { LOCAL_SERVER_TEXTS } from '../../localserver/local-server-texts';
import { TerminalStore } from '../../terminal/terminal.store';

interface ToolButton {
  readonly id: ActionId;
  readonly label: string;
  readonly icon: string;
  readonly showLabel: boolean;
}

/**
 * Button bar (row 6): function buttons of the set for the held modifiers
 * (Total Commander principle) with the shortcut badge without those modifiers;
 * terminal toggle, Start ▴ and Actions ▴ menus; Tasks, theme and shortcut buttons.
 * Buttons whose action is missing or not allowed right now are dimmed
 * (`aria-disabled`, still focusable).
 */
@Component({
  selector: 'app-button-bar',
  imports: [ActionsMenu, ContextMenu],
  template: `
    <div class="functions" role="toolbar" [attr.aria-label]="t.functions">
      @for (b of buttons(); track $index) {
        <button
          type="button"
          class="fbtn"
          [attr.aria-disabled]="b.ready ? null : 'true'"
          [attr.title]="b.title"
          (click)="onFunctionClick($event, b.id, b.ready)"
          (contextmenu)="onFunctionMenu($event, b.id, b.ready)"
        >
          @if (b.badge) {
            <kbd class="badge">{{ b.badge }}</kbd>
          }
          <span>{{ b.label }}</span>
        </button>
      }
    </div>
    <div class="tools" role="toolbar" [attr.aria-label]="t.tools">
      @if (localServerShown(); as srv) {
        <span class="server-group" data-testid="local-server-indicator">
          <button
            type="button"
            class="fbtn attention server-toggle"
            aria-haspopup="menu"
            [attr.aria-expanded]="serverMenu() !== null"
            [attr.title]="srv.title"
            [attr.aria-label]="srv.title"
            (click)="toggleServerMenu($event)"
          >
            <i class="fa fa-globe" aria-hidden="true"></i>
            <span class="server-name">{{ srv.label }}</span>
            <i class="fa fa-caret-up" aria-hidden="true"></i>
          </button>
          @if (srv.single; as one) {
            <button
              type="button"
              class="fbtn attention server-stop"
              data-testid="local-server-stop"
              [attr.title]="srv.stopTitle"
              [attr.aria-label]="srv.stopTitle"
              (click)="stopSingleServer(one.id)"
            >
              <i class="fa fa-stop" aria-hidden="true"></i>
            </button>
          }
        </span>
      }
      @if (mcpShown(); as m) {
        <!-- design 071, rule 3: visible as long as an MCP client is connected -->
        <button
          type="button"
          class="fbtn attention mcp"
          [class.changed]="m.changed"
          data-testid="mcp-indicator"
          [attr.title]="m.title"
          [attr.aria-label]="m.title"
          (click)="run('MCP_SHOW_LOG', true)"
        >
          <i class="fa fa-exchange" aria-hidden="true"></i>
          <span class="mcp-name">{{ m.label }}</span>
        </button>
      }
      @if (hasTerminal) {
        <button
          type="button"
          class="fbtn terminal-toggle"
          [attr.aria-disabled]="terminalToggle().ready ? null : 'true'"
          [attr.aria-pressed]="terminal.visible()"
          [attr.aria-label]="terminalToggle().label"
          [attr.aria-keyshortcuts]="terminalToggle().shortcut || null"
          [attr.title]="terminalToggle().title"
          (click)="run('TOGGLE_TERMINAL', terminalToggle().ready)"
        >
          <i class="fa fa-terminal" aria-hidden="true"></i>
        </button>
      }
      @if (hasStarter) {
        <button
          type="button"
          class="fbtn start-toggle"
          aria-haspopup="menu"
          [attr.aria-expanded]="startMenu() !== null"
          [attr.aria-keyshortcuts]="startShortcut() || null"
          [attr.title]="startTitle()"
          (click)="toggleStartMenu($event)"
        >
          @if (startShortcut(); as k) {
            <kbd class="badge">{{ k }}</kbd>
          }
          <span>{{ t.start }}</span> <i class="fa fa-caret-up" aria-hidden="true"></i>
        </button>
      }
      <button
        type="button"
        class="fbtn actions-toggle"
        aria-haspopup="menu"
        [attr.aria-expanded]="menuOpen()"
        [attr.aria-keyshortcuts]="actionsShortcut().label || null"
        [attr.title]="actionsTitle()"
        (click)="menuOpen.set(!menuOpen())"
      >
        @if (actionsShortcut().badge; as k) {
          <kbd class="badge">{{ k }}</kbd>
        }
        <span>{{ t.actions }}</span> <i class="fa fa-caret-up" aria-hidden="true"></i>
      </button>
      @for (t of tools(); track t.id) {
        <button
          type="button"
          class="fbtn"
          [attr.aria-disabled]="t.ready ? null : 'true'"
          [attr.aria-label]="t.label"
          [attr.title]="t.title"
          [attr.aria-haspopup]="t.id === 'OPEN_THEME_PICKER' ? 'dialog' : null"
          [class.theme-toggle]="t.id === 'OPEN_THEME_PICKER'"
          (click)="run(t.id, t.ready)"
          [class.attention]="t.status?.waiting"
        >
          <i [class]="t.icon" [class.fa-spin]="t.status?.spinning" aria-hidden="true"></i>
          @if (t.showLabel) {
            <span class="label-word" [class.pulse]="t.status?.spinning" aria-hidden="true">{{
              t.word
            }}</span>
          }
          @if (t.status; as st) {
            <span class="count-badge" aria-hidden="true">{{ st.open }}</span>
            <span class="task-bar" aria-hidden="true"
              ><span [style.width.%]="st.percent"></span
            ></span>
          }
        </button>
      }
    </div>
    @if (menuOpen()) {
      <app-actions-menu (closed)="onMenuClosed($event)" />
    }
    @if (startMenu(); as pos) {
      <app-context-menu
        [items]="startItems()"
        [x]="pos.x"
        [y]="pos.y"
        [label]="menuTexts.starterMenu"
        [anchor]="pos.anchor"
        (chosen)="onStartChosen($event)"
        (closed)="onStartMenuClosed($event)"
      />
    }
    @if (serverMenu(); as pos) {
      @if (serverItems().length > 0) {
        <app-context-menu
          [items]="serverItems()"
          [x]="pos.x"
          [y]="pos.y"
          [label]="localServerTexts.menuLabel"
          [anchor]="pos.anchor"
          (chosen)="onServerChosen($event)"
          (closed)="onServerMenuClosed($event)"
        />
      }
    }
  `,
  styleUrl: './button-bar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonBar {
  protected readonly t = ACT_TEXTS;
  private readonly actions = inject(ActionService);
  private readonly keys = inject(KeyboardDispatcher);
  private readonly jobs = inject(JobsStore);
  private readonly config = inject(ButtonConfigStore);
  protected readonly menuOpen = signal(false);
  protected readonly terminal = inject(TerminalStore);
  /** Not in every host (design 089 E9). */
  protected readonly hasTerminal = this.actions.offered('TOGGLE_TERMINAL');
  protected readonly hasStarter = this.actions.offered('OPEN_STARTER_MENU');
  private readonly localServer = inject(LocalServerStore);
  protected readonly localServerTexts = LOCAL_SERVER_TEXTS;
  private readonly mcp = inject(McpStatusService);
  private readonly mcpGuard = inject(McpGuardService);

  /** Running local static web server(s): hidden while none run. */
  protected readonly localServerShown = computed(() => {
    const list = this.localServer.servers();
    if (list.length === 0) {
      return null;
    }
    if (list.length === 1) {
      const one = list[0];
      return {
        label: LOCAL_SERVER_TEXTS.chipOne(one.folderName, one.port),
        title: LOCAL_SERVER_TEXTS.chipTitleOne(one.folderName, one.lastUrl, one.rootDir),
        single: one,
        stopTitle: LOCAL_SERVER_TEXTS.stopQuickTitle(one.folderName, one.port),
      };
    }
    return {
      label: LOCAL_SERVER_TEXTS.chipMany(list.length),
      title: LOCAL_SERVER_TEXTS.chipTitleMany(list.length),
      single: null,
      stopTitle: '',
    };
  });

  protected readonly serverMenu = signal<{ x: number; y: number; anchor: Element } | null>(null);
  protected readonly serverItems = computed(() =>
    buildServerMenuItems(this.localServer.servers(), LOCAL_SERVER_TEXTS),
  );
  /** The connected MCP clients (design 071): one name, or how many. */
  protected readonly mcpShown = computed(() => {
    // marks, cursor or folder still stand as a client set them (review #2): say so
    const changedBy = this.mcpGuard.client();
    if (changedBy !== null) {
      return {
        label: MCP_TEXTS.indicatorChanged(changedBy),
        title: MCP_TEXTS.indicatorChangedTitle(changedBy),
        changed: true,
      };
    }
    const clients = this.mcp.clients();
    if (clients.length === 0) {
      return null;
    }
    const names = clients.map((c) => c.name);
    return {
      label:
        names.length === 1 ? MCP_TEXTS.indicator(names[0]) : MCP_TEXTS.indicatorMany(names.length),
      title: MCP_TEXTS.indicatorTitle(names.join(', ')),
      changed: false,
    };
  });

  constructor() {
    // mr OPEN_MENU: the Actions menu by keyboard (018 J7)
    inject(DestroyRef).onDestroy(
      this.actions.register({ OPEN_ACTIONS_MENU: { run: () => this.menuOpen.set(true) } }),
    );
  }
  /** Terminal toggle button left of Start ▴: icon-only, reflects visibility via `aria-pressed`. */
  protected readonly terminalToggle = computed(() => {
    this.actions.keymap();
    const state = this.actions.state('TOGGLE_TERMINAL');
    const shortcut = this.actions.shortcutLabel('TOGGLE_TERMINAL');
    return {
      label: shortLabel('TOGGLE_TERMINAL'),
      shortcut,
      ready: state === 'ready',
      title: this.title('TOGGLE_TERMINAL', state, shortcut),
    };
  });

  /** Start ▴ (design 032): the starter menu above its button – position or closed. */
  protected readonly startMenu = signal<{ x: number; y: number; anchor: Element } | null>(null);
  protected readonly menuTexts = MENU_TEXTS;
  /** Live entries (states, shortcuts, the tree may change while it is open). */
  protected readonly startItems = computed(() =>
    resolveMenu(STARTER_POPUP, this.actions, this.actions.platform()),
  );
  /** Badge of the menu's own shortcut (Alt+S, keymap). */
  protected readonly startShortcut = computed(() => this.menuShortcut('OPEN_STARTER_MENU').badge);
  protected readonly startTitle = computed(() =>
    this.menuTitle(MENU_TEXTS.starterMenu, 'OPEN_STARTER_MENU'),
  );
  /** Actions ▴ like Start (050): Alt+A as a badge, the chords of mr only in the tooltip. */
  protected readonly actionsShortcut = computed(() => this.menuShortcut('OPEN_ACTIONS_MENU'));
  protected readonly actionsTitle = computed(() =>
    this.menuTitle(this.t.actions, 'OPEN_ACTIONS_MENU'),
  );

  /** First shortcut of a menu button: shown as a badge unless it is a chord (two strokes). */
  private menuShortcut(id: ActionId): { label: string; badge: string } {
    this.actions.keymap();
    const label = this.actions.shortcutLabel(id);
    const chord = (this.actions.shortcuts(id)[0] ?? '').includes(' ');
    return { label, badge: chord ? '' : label };
  }

  private menuTitle(name: string, id: ActionId): string {
    const k = this.menuShortcut(id).label;
    return k ? `${name} (${k})` : name;
  }

  private readonly toolDefs: readonly Omit<ToolButton, 'label'>[] = [
    { id: 'OPEN_TASK_DLG', icon: 'fa fa-cog', showLabel: true },
    { id: 'OPEN_THEME_PICKER', icon: 'fa fa-paint-brush', showLabel: false },
    { id: 'OPEN_SHORTCUT_DLG', icon: 'fa fa-keyboard-o', showLabel: false },
  ];

  protected readonly buttons = computed(() => {
    const held = this.keys.held();
    const platform = this.actions.platform();
    this.actions.keymap();
    const ids = this.config.sets()[modifierSet(held, platform)];
    return ids
      .filter((id) => this.actions.offered(id))
      .map((id) => {
        const state = this.actions.state(id);
        const shortcut = this.actions.shortcutLabel(id);
        return {
          id,
          label: this.actions.buttonLabel(id),
          badge: badgeFor(this.actions.shortcuts(id), held, platform),
          ready: state === 'ready',
          title: this.title(id, state, shortcut),
        };
      });
  });

  /**
   * While any task runs: "finished / total" of the visible tasks (mr, spoken in the label),
   * the unfinished ones as a badge, the overall progress as a bar.
   */
  private readonly taskStatus = computed(() => {
    if (this.jobs.active().length === 0) {
      return null;
    }
    const visible = this.jobs.visible();
    const finished = visible.filter((j) => isFinished(j.state)).length;
    const waiting = visible.some((j) => j.state === 'waitingForDecision');
    // the gear turns and the word pulses while a task really works – not while all wait for an
    // answer or are paused
    const spinning = this.jobs.active().some((j) => j.state === 'running');
    const progress = this.jobs.overallProgress();
    return {
      text: `${finished} / ${visible.length}`,
      // the badge: tasks not finished yet (Marc 2026-10-24)
      open: this.jobs.active().length,
      percent: progress === null ? 0 : Math.round(progress * 100),
      waiting,
      spinning,
    };
  });

  protected readonly tools = computed(() =>
    this.toolDefs.map((t) => {
      const state = this.actions.state(t.id);
      const status = t.id === 'OPEN_TASK_DLG' ? this.taskStatus() : null;
      const label = shortLabel(t.id);
      return {
        ...t,
        word: label,
        label: status ? `${label} ${status.text}` : label,
        status,
        ready: state === 'ready',
        title: this.title(t.id, state, this.actions.shortcutLabel(t.id)),
      };
    }),
  );

  /** A ⌃ click has already run its button (see {@link onFunctionMenu}). */
  private ranByMenu = false;

  protected onFunctionClick(evt: MouseEvent, id: ActionId, ready: boolean): void {
    const again = this.ranByMenu && evt.ctrlKey;
    this.ranByMenu = false;
    if (!again) {
      this.run(id, ready);
    }
  }

  /**
   * On macOS a click with ⌃ held is a right click, and whether a `click` follows is up to the
   * engine. The bar shows buttons for ⌃, so they run right here – and only once.
   */
  protected onFunctionMenu(evt: MouseEvent, id: ActionId, ready: boolean): void {
    if (this.actions.platform() === 'macos' && evt.ctrlKey && evt.button === 0) {
      evt.preventDefault();
      this.ranByMenu = true;
      this.run(id, ready);
    }
  }

  protected run(id: ActionId, ready: boolean): void {
    if (ready) {
      void this.actions.run(id);
    }
  }

  protected toggleStartMenu(evt: MouseEvent): void {
    if (this.startMenu()) {
      this.startMenu.set(null);
      return;
    }
    const anchor = evt.currentTarget as HTMLElement;
    const rect = anchor.getBoundingClientRect();
    this.startMenu.set({ x: rect.left, y: rect.top, anchor });
  }

  protected onStartChosen(id: string): void {
    this.startMenu.set(null);
    // like every menu: the action runs after the menu is gone (a dialog gets the focus)
    setTimeout(() => void this.actions.runAny(id));
  }

  protected onStartMenuClosed(reason: MenuCloseReason): void {
    this.startMenu.set(null);
    if (reason !== 'outside') {
      setTimeout(() => document.querySelector<HTMLElement>('.start-toggle')?.focus());
    }
  }

  protected toggleServerMenu(evt: MouseEvent): void {
    if (this.serverMenu()) {
      this.serverMenu.set(null);
      return;
    }
    const anchor = evt.currentTarget as HTMLElement;
    const rect = anchor.getBoundingClientRect();
    this.serverMenu.set({ x: rect.left, y: rect.top, anchor });
  }

  protected onServerChosen(id: string): void {
    this.serverMenu.set(null);
    setTimeout(() => void this.localServer.runMenuChoice(id));
  }

  protected onServerMenuClosed(reason: MenuCloseReason): void {
    this.serverMenu.set(null);
    if (reason !== 'outside') {
      setTimeout(() => document.querySelector<HTMLElement>('.server-toggle')?.focus());
    }
  }

  protected stopSingleServer(id: string): void {
    this.serverMenu.set(null);
    void this.localServer.stop(id);
  }

  protected onMenuClosed(reason: 'key' | 'outside' | 'chosen'): void {
    this.menuOpen.set(false);
    if (reason === 'key') {
      setTimeout(() => document.querySelector<HTMLElement>('.actions-toggle')?.focus());
    }
  }

  private title(id: ActionId, state: string, shortcut: string): string {
    const label = this.actions.buttonTitle(id);
    if (state === 'unavailable') {
      return `${label} – ${TEXTS.comingIn(ACTIONS[id].availableIn)}`;
    }
    return shortcut ? `${label} (${shortcut})` : label;
  }
}
