import { expireNotices } from '../../shared/expire-notices';
import { computed, effect, inject, Injectable, signal, untracked } from '@angular/core';
import { describeFsError, errorText, toFsError } from '../../core/fs/fs-error';
import { SessionApi } from '../../core/session/session-api';
import {
  AdjustedPath,
  DEFAULT_SHELL_SESSION,
  DEFAULT_TERMINAL_SESSION,
  PanelSession,
  Session,
  ShellSession,
  TerminalSession,
  Side,
  TabSession,
} from '../../core/session/session.models';
import type { FileBrowserStore } from '../browser/file-browser.store';
import { createTabMemory, TabMemory } from '../browser/tab-memory';
import type { FileListController } from '../browser/file-list/file-list-controller';
import { TEXTS } from './texts';
import { isUsageChartKey } from '../diskusage/usage-rows';
import { SettingsStore } from '../../core/settings/settings.store';
import { DISPLAY } from '../../core/settings/display';
import { MAX_TABS, placeIndex, tabDropCheck } from './tab-drag-logic';
import { FolderMemoryApi } from '../../core/memory/folder-memory-api';
import {
  EMPTY_FOLDER_MEMORY,
  LoadedFolderMemory,
  SavedTabFolders,
} from '../../core/memory/folder-memory.models';
import { folderMemoryFile, seedTabMemory } from '../browser/folder-memory-logic';

export { MAX_TABS };

/** What a panel offers to window-wide actions (registered by `FilePanel`). */
export interface PanelHandle {
  readonly store: FileBrowserStore;
  /** Undefined until the table is ready. */
  controller(): FileListController | undefined;
  /** Gives up the folder being opened (design 029 E4); false if nothing loads. */
  cancelLoading?(): boolean;
  /** Turns the flat view of the active tab on or off (design 038). */
  toggleFlat?(): Promise<void>;
  /** "Show folders" of the flat view (design 038 E4). */
  setFlatDirs?(show: boolean): void;
  /** Opens or extends Quick Search in the panel's list; false when no list is shown. */
  quickSearch?(char: string): boolean;
}

/** A result tab of a search (design 009 E4): points to a result in the root `SearchStore`. */
export interface SearchTabRef {
  readonly key: string;
  /** Shown in the tab and the header (`Search: "<label>"`). */
  readonly label: string;
  /** Title of the folder the tab falls back to when saved (paths are opaque here). */
  readonly rootTitle?: string;
  /** Set when the tab shows its folder as a flat view (design 038 E1) – same tab, Mod+B. */
  readonly flat?: FlatRef;
}

/** The flat view of a tab's folder (design 038 E1): what comes back when it is turned off. */
export interface FlatRef {
  /** The folder listed (= `tab.path`, opaque). */
  readonly root: string;
  /** Cursor of the normal view – restored when the flat view is turned off. */
  readonly cursorBefore: string | null;
  /** Column widths and sorting of the normal view. */
  readonly tableBefore: TabSession['table'];
  /** "Show folders" (design 038 E4). */
  readonly showDirs: boolean;
}

/** A tab: a folder, or (with `search`) the result of a search – never saved as such. */
export type TabState = TabSession & { readonly search?: SearchTabRef | null };

export interface PanelTabs {
  readonly activeTab: number;
  readonly tabs: readonly TabState[];
}

export interface Panels {
  readonly left: PanelTabs;
  readonly right: PanelTabs;
}

export const SPLITTER_MIN = 0.15;
export const SPLITTER_MAX = 0.85;
export const MAX_HISTORY = 15;
export const MAX_RECENT = 20;
/** Delay before a changed state is written (Rust writes atomically). */
export const SAVE_DEBOUNCE_MS = 400;
/** Delay before the folder memory is written (design 027) – cursor moves are frequent. */
export const MEMORY_SAVE_DEBOUNCE_MS = 1500;

export function otherSide(side: Side): Side {
  return side === 'left' ? 'right' : 'left';
}

let idSeq = 0;
const ID_PREFIX = Math.random().toString(36).slice(2, 7);
function newId(): string {
  return `t${ID_PREFIX}${(++idSeq).toString(36)}`;
}

export function newTab(path: string | null, title = ''): TabState {
  return {
    id: newId(),
    path,
    title,
    history: [],
    cursor: null,
    // default of new tabs (setting `view.showHidden`, design 015)
    hiddenVisible: DISPLAY.showHidden(),
    filterActive: false,
    filterText: '',
    table: null,
  };
}

const EMPTY_PANELS: Panels = {
  left: { activeTab: 0, tabs: [newTab(null)] },
  right: { activeTab: 0, tabs: [newTab(null)] },
};

/**
 * Global window state (root service): both sides with their tabs, the active
 * side (source) and the other one (target), splitter, favourites. Loaded from
 * and saved to the session file (debounced). Panels read their active tab here
 * and write path, title, cursor and table state back.
 */
@Injectable({ providedIn: 'root' })
export class WorkspaceStore {
  private readonly api = inject(SessionApi);
  private readonly settings = inject(SettingsStore);
  private readonly memoryApi = inject(FolderMemoryApi);
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private memoryTimer: ReturnType<typeof setTimeout> | null = null;
  /** What `folder-memory.json` held for tabs not opened yet this session (design 027). */
  private savedFolders = new Map<string, SavedTabFolders>();
  /** Off when loading failed – never overwrite a file we could not read. */
  private memorySaveEnabled = false;
  /** JSON last written – unchanged memory is not written again. */
  private memoryWritten = '';
  /** Off when loading failed – never overwrite a session we could not read. */
  private saveEnabled = false;

  readonly ready = signal(false);
  readonly activeSide = signal<Side>('left');
  readonly splitter = signal(0.5);
  /** Shell bar visibility and output area (design 021), kept in the session. */
  readonly shell = signal<ShellSession>(DEFAULT_SHELL_SESSION);
  /** Terminal field: shown and height (design 080 E14), kept in the session. */
  readonly terminal = signal<TerminalSession>(DEFAULT_TERMINAL_SESSION);
  readonly favorites = signal<ReadonlySet<string>>(new Set());
  /** Recently visited folders, newest first (design 003 E3). */
  readonly recent = signal<readonly string[]>([]);
  /** Archive files shown as folders in this session (their paths are never targets, review 016 #7). */
  readonly archiveRoots = signal<ReadonlySet<string>>(new Set());
  readonly panels = signal<Panels>(EMPTY_PANELS);
  /** Messages for the user (session warnings, replaced folders, save errors). */
  readonly notices = signal<readonly string[]>([]);
  // notices go by themselves after some seconds (or are dismissed before)
  private readonly expiring = expireNotices(this.notices);
  /** Asks a panel to focus its list (`seq` makes repeated requests distinct). */
  readonly focusRequest = signal<{ side: Side; seq: number } | null>(null);
  /** Asks a panel to reload its folder. */
  readonly reloadRequest = signal<{ side: Side; seq: number } | null>(null);
  /** Asks a panel to open a folder (menu ▾). */
  readonly navigateRequest = signal<{
    side: Side;
    path: string | null;
    /** The cursor goes here once the folder is shown (palette "Go to location", design 043). */
    cursor?: string | null;
    seq: number;
  } | null>(null);
  /** Asks a panel to show the path input (Strg/⌘+L). */
  readonly pathEditRequest = signal<{ side: Side; seq: number } | null>(null);
  /** Asks a panel to open its folder menu ▾ (Alt+F1/F2). */
  readonly folderMenuRequest = signal<{ side: Side; seq: number } | null>(null);
  private readonly memories = new Map<string, TabMemory>();

  readonly source = computed(() => this.activeSide());
  readonly target = computed(() => otherSide(this.activeSide()));
  readonly leftActiveTab = computed(() => activeTabOf(this.panels().left));
  readonly rightActiveTab = computed(() => activeTabOf(this.panels().right));

  private seq = 0;
  private readonly handles = new Map<Side, PanelHandle>();
  /** Bumped on (un)registering: computeds that read `panel()` early see panels that come later. */
  private readonly handlesVersion = signal(0);

  constructor() {
    effect(() => {
      const snapshot = this.snapshot();
      if (!this.ready()) {
        return;
      }
      untracked(() => {
        this.scheduleSave(snapshot);
        this.scheduleMemorySave();
      });
    });
    // marks change without moving the cursor (mark all, by pattern): the memory follows
    effect(() => {
      for (const side of ['left', 'right'] as const) {
        this.panel(side)?.store.marked();
      }
      if (this.ready()) {
        untracked(() => this.scheduleMemorySave());
      }
    });
    // switched off: what was kept is forgotten at once (design 027 E4)
    effect(() => {
      const on = this.rememberFolders();
      if (!this.ready()) {
        return;
      }
      untracked(() => {
        if (!on) {
          this.savedFolders.clear();
        }
        this.scheduleMemorySave(0);
      });
    });
  }

  private rememberFolders(): boolean {
    return this.settings.get('behavior.rememberFolders') !== false;
  }

  /** Loads the saved session; without one both sides show the home folder. */
  async init(): Promise<void> {
    try {
      const [loaded, memory] = await Promise.all([
        this.api.load(),
        this.loadFolderMemory(),
        this.settings.init(),
      ]);
      this.restore(loaded.session);
      if (this.settings.get('general.startFolder') === 'home') {
        // design 015: both sides start in the home folder (favourites, splitter stay)
        this.panels.set({
          left: { activeTab: 0, tabs: [newTab(null)] },
          right: { activeTab: 0, tabs: [newTab(null)] },
        });
      }
      const notices: string[] = [];
      if (loaded.warning) {
        notices.push(loaded.warning);
      }
      notices.push(...loaded.adjusted.map(describeAdjusted));
      if (memory !== null) {
        notices.push(memory);
      }
      this.notices.set(notices);
      this.saveEnabled = true;
    } catch (err) {
      this.notices.set([`${TEXTS.sessionLoadFailed} ${describeFsError(toFsError(err))}`]);
    }
    this.ready.set(true);
    this.requestFocus(this.activeSide());
  }

  registerPanel(side: Side, handle: PanelHandle): () => void {
    this.handles.set(side, handle);
    this.handlesVersion.update((v) => v + 1);
    return () => {
      if (this.handles.get(side) === handle) {
        this.handles.delete(side);
        this.handlesVersion.update((v) => v + 1);
      }
    };
  }

  panel(side: Side = this.activeSide()): PanelHandle | undefined {
    this.handlesVersion();
    return this.handles.get(side);
  }

  activeTab(side: Side): TabState {
    return activeTabOf(this.panels()[side]);
  }

  /**
   * Default target folder: the folder of the selected tab on the other side (the side that
   * is not `from`, by default not the active one) – for Copy, Move, Pack, Group, tools.
   * A result tab gives the folder it searched in; `null` inside an archive (virtual path)
   * or before a home tab has its first listing.
   */
  targetDir(from: Side = this.activeSide()): string | null {
    const side = otherSide(from);
    const tab = this.activeTab(side);
    if (isUsageChartKey(tab.search?.key)) {
      // a chart tab has no folder (design 047 E4): the nearest real folder tab of that side –
      // not one inside an archive (review 047 #2: like the rule below)
      const path = this.nearestFolderTab(side)?.path ?? null;
      const inArchive =
        path !== null && [...this.archiveRoots()].some((root) => path.startsWith(root));
      return inArchive ? null : path;
    }
    const store = this.panel(side)?.store;
    if (store?.archive()) {
      return null;
    }
    return tab.path ?? store?.path() ?? null;
  }

  /** The folder tab closest to the selected one on `side` (left neighbours first), if any. */
  nearestFolderTab(side: Side): TabState | null {
    const { tabs, activeTab } = this.panels()[side];
    for (let d = 1; d < tabs.length; d++) {
      for (const i of [activeTab - d, activeTab + d]) {
        const t = tabs[i];
        if (t && !t.search && t.path !== null) {
          return t;
        }
      }
    }
    return null;
  }

  /**
   * The folder an action of `side` works in: the folder the panel shows, or – in a
   * result tab (design 009 E4) – the folder the search ran in. Result tabs have no
   * `store.path()`, but actions on their (absolute) hits still need a base folder.
   */
  actionDir(side: Side = this.activeSide()): string | null {
    const store = this.panel(side)?.store;
    if (!store) {
      return null;
    }
    return store.searchKey() !== null ? (this.activeTab(side).path ?? null) : store.path();
  }

  // ---- sides ----

  setActive(side: Side): void {
    this.activeSide.set(side);
  }

  /** `Tab`: the other side becomes active and gets the focus. */
  toggleActive(): void {
    const next = otherSide(this.activeSide());
    this.activeSide.set(next);
    this.requestFocus(next);
  }

  requestFocus(side: Side): void {
    this.focusRequest.set({ side, seq: ++this.seq });
  }

  requestNavigate(side: Side, path: string | null, cursor: string | null = null): void {
    this.navigateRequest.set({ side, path, cursor, seq: ++this.seq });
  }

  requestPathEdit(side: Side): void {
    this.pathEditRequest.set({ side, seq: ++this.seq });
  }

  requestFolderMenu(side: Side): void {
    this.folderMenuRequest.set({ side, seq: ++this.seq });
  }

  /**
   * Navigation state of a tab (back/forward, per-folder cursor/marks/scroll); a tab
   * opened the first time this session starts with its folders from the file (027).
   */
  memory(tabId: string): TabMemory {
    let m = this.memories.get(tabId);
    if (!m) {
      m = createTabMemory();
      if (this.rememberFolders()) {
        seedTabMemory(m, this.savedFolders.get(tabId));
      }
      this.savedFolders.delete(tabId);
      this.memories.set(tabId, m);
    }
    return m;
  }

  /** Reads `folder-memory.json`; returns a notice for the user or null. */
  private async loadFolderMemory(): Promise<string | null> {
    let loaded: LoadedFolderMemory;
    try {
      loaded = await this.memoryApi.load();
    } catch {
      return TEXTS.folderMemoryUnreadable;
    }
    // never let this file stop the session from starting: an odd answer counts as unreadable
    if (!Array.isArray(loaded?.value?.tabs)) {
      return TEXTS.folderMemoryUnreadable;
    }
    this.savedFolders = new Map(loaded.value.tabs.map((t) => [t.tabId, t]));
    this.memoryWritten = JSON.stringify(loaded.value);
    const w = loaded.warning;
    // a file that stayed in place (unreadable, or broken and not moved aside) is never written over
    this.memorySaveEnabled = w === null || (w.code === 'broken' && w.path !== null);
    if (w === null) {
      return null;
    }
    return w.code === 'unreadable'
      ? TEXTS.folderMemoryUnreadable
      : TEXTS.folderMemoryBroken(w.path);
  }

  /**
   * The content of `folder-memory.json` now (design 027): the open tabs with the
   * folders they remember, the shown folder of each panel as the newest one.
   */
  folderMemorySnapshot() {
    if (!this.rememberFolders()) {
      return EMPTY_FOLDER_MEMORY;
    }
    const shown = new Map<string, Side>([
      [this.activeTab('left').id, 'left'],
      [this.activeTab('right').id, 'right'],
    ]);
    const { left, right } = this.panels();
    return folderMemoryFile(
      [...left.tabs, ...right.tabs].map((t) => {
        const side = shown.get(t.id);
        const store = side ? this.panel(side)?.store : undefined;
        // only while the panel really shows this tab's folder (not one still loading)
        const current =
          store && t.path !== null && store.path() === t.path ? store.currentFolderState() : null;
        return {
          tabId: t.id,
          memory: this.memories.get(t.id),
          current,
          saved: this.savedFolders.get(t.id),
        };
      }),
    );
  }

  private scheduleMemorySave(delay = MEMORY_SAVE_DEBOUNCE_MS): void {
    if (!this.memorySaveEnabled) {
      return;
    }
    if (this.memoryTimer !== null) {
      clearTimeout(this.memoryTimer);
    }
    this.memoryTimer = setTimeout(() => {
      this.memoryTimer = null;
      void this.saveMemory();
    }, delay);
  }

  private async saveMemory(): Promise<void> {
    if (!this.memorySaveEnabled) {
      return;
    }
    const file = this.folderMemorySnapshot();
    const json = JSON.stringify(file);
    if (json === this.memoryWritten) {
      return;
    }
    try {
      await this.memoryApi.save(file);
      this.memoryWritten = json;
    } catch (err) {
      const text = `${TEXTS.folderMemorySaveFailed} ${errorText(toFsError(err))}`;
      if (!this.notices().includes(text)) {
        this.notices.update((n) => [...n, text]);
      }
    }
  }

  requestReload(side: Side): void {
    this.reloadRequest.set({ side, seq: ++this.seq });
  }

  setSplitter(ratio: number): void {
    this.splitter.set(clampSplitter(ratio));
  }

  // ---- tabs ----

  selectTab(side: Side, index: number): void {
    this.updatePanel(side, (p) =>
      index >= 0 && index < p.tabs.length ? { ...p, activeTab: index } : p,
    );
  }

  /** Strg+Tab / Strg+Shift+Tab: next or previous tab, wrapping around. */
  cycleTab(side: Side, delta: number): void {
    this.updatePanel(side, (p) => ({
      ...p,
      activeTab: (p.activeTab + delta + p.tabs.length) % p.tabs.length,
    }));
  }

  /** `+`: clones a tab (default: the active one) next to it and selects the clone. */
  cloneTab(side: Side, index = this.panels()[side].activeTab): void {
    this.updatePanel(side, (p) => {
      const original = p.tabs[index];
      if (!original || p.tabs.length >= MAX_TABS) {
        return p;
      }
      if (isUsageChartKey(original.search?.key)) {
        // `+` on a chart tab (design 047): a folder tab, not a second chart
        const near = this.nearestFolderTab(side);
        return insertTab(p, index + 1, newTab(near?.path ?? null, near?.title ?? ''));
      }
      return insertTab(p, index + 1, { ...original, id: newId() });
    });
  }

  /** Strg/⌘+Enter: opens a folder in a new tab after the active one. */
  openInNewTab(side: Side, path: string | null, title = '', cursor: string | null = null): void {
    this.updatePanel(side, (p) =>
      p.tabs.length >= MAX_TABS
        ? p
        : insertTab(p, p.activeTab + 1, { ...newTab(path, title), cursor }),
    );
  }

  /**
   * Opens a search result tab after the active one (or turns tab `reuse` into it)
   * and selects it. `root` = folder the tab falls back to when saved. Returns the tab id.
   */
  openSearchTab(side: Side, ref: SearchTabRef, root: string | null, reuse?: string): string | null {
    if (reuse && this.findTab(reuse)) {
      this.updateTab(reuse, { search: ref, title: ref.label, cursor: null, path: root });
      return reuse;
    }
    if (this.panels()[side].tabs.length >= MAX_TABS) {
      return null;
    }
    const tab: TabState = { ...newTab(root, ref.label), search: ref };
    this.updatePanel(side, (p) => insertTab(p, p.activeTab + 1, tab));
    return tab.id;
  }

  /** Keys of the search results some tab shows (results without a tab are released). */
  readonly searchKeys = computed<ReadonlySet<string>>(() => {
    const { left, right } = this.panels();
    const keys = new Set<string>();
    for (const t of [...left.tabs, ...right.tabs]) {
      if (t.search) {
        keys.add(t.search.key);
      }
    }
    return keys;
  });

  /** `−`: closes a tab; the last tab of a side stays. */
  closeTab(side: Side, index = this.panels()[side].activeTab): void {
    this.updatePanel(side, (p) => {
      if (p.tabs.length <= 1 || !p.tabs[index]) {
        return p;
      }
      const tabs = p.tabs.filter((_, i) => i !== index);
      const activeTab =
        index < p.activeTab || (index === p.activeTab && index === tabs.length)
          ? p.activeTab - 1
          : p.activeTab;
      return { tabs, activeTab: Math.min(activeTab, tabs.length - 1) };
    });
  }

  /** Moves a tab to the other side (selected there); the last tab of a side stays. */
  moveTabToOther(side: Side, index: number): void {
    const tab = this.panels()[side].tabs[index];
    if (!tab || this.panels()[side].tabs.length <= 1) {
      return;
    }
    this.closeTab(side, index);
    this.appendAndSelect(otherSide(side), tab);
  }

  /** Clones a tab into the other side (selected there). */
  cloneTabToOther(side: Side, index: number): void {
    const tab = this.panels()[side].tabs[index];
    if (tab) {
      this.appendAndSelect(otherSide(side), { ...tab, id: newId() });
    }
  }

  /**
   * Total Commander Ctrl+U (design 040): the selected tabs of both sides change
   * places – with id, history, cursor, filter and result – so each panel shows the
   * other's folder. The active side stays the active one.
   */
  swapActiveTabs(): void {
    this.panels.update(({ left, right }) => {
      const l = activeTabOf(left);
      const r = activeTabOf(right);
      const replace = (p: PanelTabs, tab: TabState): PanelTabs => {
        const tabs = [...p.tabs];
        tabs[Math.min(p.activeTab, p.tabs.length - 1)] = tab;
        return { ...p, tabs };
      };
      return { left: replace(left, r), right: replace(right, l) };
    });
  }

  /** Total Commander Ctrl+Shift+U (design 040): both tab bars change sides as a whole. */
  swapSides(): void {
    this.panels.update(({ left, right }) => ({ left: right, right: left }));
  }

  /** Moves a tab one place to the left (`-1`) or right (`+1`) within its side. */
  moveTab(side: Side, index: number, delta: -1 | 1): void {
    this.updatePanel(side, (p) => {
      const target = index + delta;
      if (!p.tabs[index] || target < 0 || target >= p.tabs.length) {
        return p;
      }
      const tabs = [...p.tabs];
      [tabs[index], tabs[target]] = [tabs[target], tabs[index]];
      const activeId = p.tabs[p.activeTab].id;
      return { tabs, activeTab: tabs.findIndex((t) => t.id === activeId) };
    });
  }

  /**
   * Drag and drop of tabs (design 031 E4): puts tab `tabId` at insertion position
   * `index` of side `to` (counted before it is taken out), or a copy of it (new
   * id, same folder and view). The placed tab is selected. The last tab of a
   * side never moves away; a side holds at most `MAX_TABS`. Returns the id of the
   * placed tab, null when nothing happened.
   */
  placeTab(tabId: string, to: Side, index: number, copy: boolean): string | null {
    const panels = this.panels();
    const from = panels.left.tabs.some((t) => t.id === tabId) ? 'left' : 'right';
    const fromIndex = panels[from].tabs.findIndex((t) => t.id === tabId);
    if (fromIndex < 0) {
      return null;
    }
    const check = tabDropCheck({
      from,
      fromIndex,
      fromCount: panels[from].tabs.length,
      to,
      toCount: panels[to].tabs.length,
      index,
      copy,
    });
    if (check === 'noop') {
      this.selectTab(from, fromIndex);
      return tabId;
    }
    if (check !== null) {
      return null;
    }
    const tab = panels[from].tabs[fromIndex];
    const at = Math.max(0, Math.min(index, panels[to].tabs.length));
    if (copy) {
      const clone = { ...tab, id: newId() };
      this.updatePanel(to, (p) => insertTab(p, at, clone));
      return clone.id;
    }
    if (from === to) {
      this.updatePanel(from, (p) => {
        const tabs = p.tabs.filter((t) => t.id !== tabId);
        return insertTab({ ...p, tabs }, placeIndex(fromIndex, at), tab);
      });
      return tabId;
    }
    this.closeTab(from, fromIndex);
    this.updatePanel(to, (p) => insertTab(p, at, tab));
    return tabId;
  }

  /** Writes fields of a tab (by id, wherever it is now). Unknown ids are ignored. */
  updateTab(id: string, patch: Partial<Omit<TabState, 'id'>>): void {
    this.panels.update((panels) => {
      for (const side of ['left', 'right'] as const) {
        const p = panels[side];
        const i = p.tabs.findIndex((t) => t.id === id);
        if (i >= 0) {
          const tabs = [...p.tabs];
          tabs[i] = { ...tabs[i], ...patch };
          return { ...panels, [side]: { ...p, tabs } };
        }
      }
      return panels;
    });
  }

  /**
   * A tab navigated to `path`: update path/title, remember the old folder in the
   * history. A result tab that navigates becomes a folder tab (review 009 #3):
   * its search goes, the `SearchStore` releases the result.
   */
  navigated(id: string, path: string, title: string): void {
    const tab = this.findTab(id);
    if (!tab) {
      return;
    }
    if (tab.search) {
      this.updateTab(id, { path, title, search: null, table: null });
      this.addRecent(path);
      return;
    }
    if (tab.path === path && tab.title === title) {
      return;
    }
    const history =
      tab.path && tab.path !== path
        ? [tab.path, ...tab.history.filter((h) => h !== tab.path && h !== path)].slice(
            0,
            MAX_HISTORY,
          )
        : tab.history;
    this.updateTab(id, { path, title, history });
    this.addRecent(path);
  }

  // ---- favourites ----

  noteArchive(path: string): void {
    if (!this.archiveRoots().has(path)) {
      this.archiveRoots.update((s) => new Set([...s, path]));
    }
  }

  addRecent(path: string): void {
    this.recent.update((r) => [path, ...r.filter((p) => p !== path)].slice(0, MAX_RECENT));
  }

  /** A folder that is gone for good leaves the recent list (it stays a favourite until removed). */
  forgetRecent(path: string): void {
    if (this.recent().includes(path)) {
      this.recent.update((r) => r.filter((p) => p !== path));
    }
  }

  isFavorite(path: string | null): boolean {
    return path !== null && this.favorites().has(path);
  }

  toggleFavorite(path: string): void {
    const next = new Set(this.favorites());
    if (!next.delete(path)) {
      next.add(path);
    }
    this.favorites.set(next);
  }

  dismissNotice(index: number): void {
    this.notices.update((n) => n.filter((_, i) => i !== index));
  }

  // ---- session ----

  /** The persistent part of the state, in the format of the session file. */
  readonly snapshot = computed<Session>(() => ({
    version: 1,
    activeSide: this.activeSide(),
    splitter: this.splitter(),
    favorites: [...this.favorites()],
    recent: this.recent(),
    panels: {
      left: toPanelSession(this.panels().left),
      right: toPanelSession(this.panels().right),
    },
    shell: this.shell(),
    terminal: this.terminal(),
  }));

  restore(session: Session): void {
    this.activeSide.set(session.activeSide === 'right' ? 'right' : 'left');
    this.splitter.set(clampSplitter(session.splitter));
    this.favorites.set(new Set(session.favorites));
    this.recent.set((session.recent ?? []).slice(0, MAX_RECENT));
    this.shell.set({ ...DEFAULT_SHELL_SESSION, ...session.shell });
    this.terminal.set({ ...DEFAULT_TERMINAL_SESSION, ...session.terminal });
    const ids = new Set<string>();
    this.panels.set({
      left: fromPanelSession(session.panels.left, ids),
      right: fromPanelSession(session.panels.right, ids),
    });
  }

  /** Writes pending changes now (e.g. when the window is hidden). */
  flush(): Promise<void> {
    // the folder memory is written on every flush: marks of the shown folders count (027)
    if (this.memoryTimer !== null) {
      clearTimeout(this.memoryTimer);
      this.memoryTimer = null;
    }
    const memory = this.ready() ? this.saveMemory() : Promise.resolve();
    if (this.saveTimer === null) {
      return memory;
    }
    clearTimeout(this.saveTimer);
    this.saveTimer = null;
    return Promise.all([this.save(this.snapshot()), memory]).then(() => undefined);
  }

  private scheduleSave(snapshot: Session): void {
    if (!this.saveEnabled) {
      return;
    }
    if (this.saveTimer !== null) {
      clearTimeout(this.saveTimer);
    }
    this.saveTimer = setTimeout(() => {
      this.saveTimer = null;
      void this.save(snapshot);
    }, SAVE_DEBOUNCE_MS);
  }

  private async save(snapshot: Session): Promise<void> {
    try {
      await this.api.save(snapshot);
    } catch (err) {
      const text = `${TEXTS.sessionSaveFailed} ${errorText(toFsError(err))}`;
      if (!this.notices().includes(text)) {
        this.notices.update((n) => [...n, text]);
      }
    }
  }

  private appendAndSelect(side: Side, tab: TabState): void {
    this.updatePanel(side, (p) =>
      p.tabs.length >= MAX_TABS ? p : insertTab(p, p.tabs.length, tab),
    );
  }

  findTab(id: string): TabState | undefined {
    const { left, right } = this.panels();
    return left.tabs.find((t) => t.id === id) ?? right.tabs.find((t) => t.id === id);
  }

  private updatePanel(side: Side, fn: (p: PanelTabs) => PanelTabs): void {
    this.panels.update((panels) => {
      const next = fn(panels[side]);
      return next === panels[side] ? panels : { ...panels, [side]: next };
    });
  }
}

function activeTabOf(p: PanelTabs): TabState {
  return p.tabs[Math.min(p.activeTab, p.tabs.length - 1)];
}

function insertTab(p: PanelTabs, index: number, tab: TabState): PanelTabs {
  const tabs = [...p.tabs];
  tabs.splice(index, 0, tab);
  return { tabs, activeTab: index };
}

function clampSplitter(ratio: number): number {
  return Number.isFinite(ratio) ? Math.min(SPLITTER_MAX, Math.max(SPLITTER_MIN, ratio)) : 0.5;
}

/**
 * Search tabs are not saved: they become a tab of their first folder (design 009 E4);
 * a flat view becomes its folder in the normal view (design 038 E1).
 */
function toPanelSession(panel: PanelTabs): PanelSession {
  // chart tabs (design 047) belong to a scan in memory: they are not saved; the selected tab
  // moves to a remaining one, a side with nothing else keeps a home tab
  const chart = (t: TabState) => isUsageChartKey(t.search?.key);
  const kept = panel.tabs.filter((t) => !chart(t));
  if (kept.length === 0) {
    return { activeTab: 0, tabs: [newTab(null)] };
  }
  const before = panel.tabs.slice(0, panel.activeTab + 1).filter((t) => !chart(t)).length;
  const p: PanelTabs = { tabs: kept, activeTab: Math.max(0, before - 1) };
  return {
    activeTab: p.activeTab,
    tabs: p.tabs.map((t) => {
      const { search, ...tab } = t;
      if (search?.flat) {
        const f = search.flat;
        return {
          ...tab,
          title: search.rootTitle ?? '',
          cursor: f.cursorBefore,
          table: f.tableBefore,
        };
      }
      return search ? { ...tab, title: search.rootTitle ?? '', cursor: null, table: null } : tab;
    }),
  };
}

/** Tabs are found by id – empty or duplicate ids (never from Rust, but cheap to guard) get new ones. */
function fromPanelSession(p: PanelSession | undefined, ids: Set<string>): PanelTabs {
  const tabs = (p && p.tabs.length > 0 ? p.tabs : [newTab(null)]).map((t) => {
    const tab = !t.id || ids.has(t.id) ? { ...t, id: newId() } : t;
    ids.add(tab.id);
    return tab;
  });
  const activeTab = Math.min(Math.max(0, p?.activeTab ?? 0), tabs.length - 1);
  return { tabs, activeTab };
}

function describeAdjusted(a: AdjustedPath): string {
  return TEXTS.folderReplaced(a.from, a.to ?? TEXTS.homeFolder);
}
