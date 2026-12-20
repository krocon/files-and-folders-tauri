/**
 * Pure logic of the terminal field (design 080): the model of tabs and panes,
 * which keys the field keeps for itself, how a paste is cut, and the ANSI
 * colours for a background. No Angular, no backend.
 */

/** As many panes as Rust allows sessions (`terminal::MAX_SESSIONS`). */
export const MAX_PANES = 8;
export const MAX_PANES_PER_TAB = 2;
export const HEIGHT_MIN = 120;
export const HEIGHT_MAX = 1200;
/** Largest piece of one `terminal_write` (Rust allows 64 KiB; a UTF-16 unit is ≤ 3 bytes). */
export const WRITE_CHUNK = 16_000;

export type PaneState = 'starting' | 'running' | 'exited' | 'failed';

export interface TerminalPane {
  readonly id: string;
  /** Wanted profile; missing = the default shell. */
  readonly profileId?: string;
  /** Folder the shell starts in; missing = home. Opaque path from the backend. */
  readonly startDir?: string;
  readonly state: PaneState;
  /** Title set by the shell (cleaned by Rust), `''` = none yet. */
  readonly title: string;
  /** Profile Rust chose. */
  readonly shell: string;
  /** Folder the shell reported last (OSC 7). Display only. */
  readonly cwd?: string;
  readonly exitCode?: number;
  /** User-facing reason of a failed start. */
  readonly error?: string;
}

export interface TerminalTab {
  readonly id: string;
  readonly panes: readonly TerminalPane[];
  readonly activePane: string;
}

export interface TerminalModel {
  readonly tabs: readonly TerminalTab[];
  /** Id of the shown tab, `null` without tabs. */
  readonly activeTab: string | null;
}

export const EMPTY_MODEL: TerminalModel = { tabs: [], activeTab: null };

export interface NewPane {
  readonly id: string;
  readonly profileId?: string;
  readonly startDir?: string;
  /** Optional initial tab label until the shell sets its own OSC title. */
  readonly title?: string;
}

function pane(p: NewPane): TerminalPane {
  return { ...p, state: 'starting', title: p.title ?? '', shell: p.profileId ?? '' };
}

export function paneCount(model: TerminalModel): number {
  return model.tabs.reduce((n, t) => n + t.panes.length, 0);
}

export function allPanes(model: TerminalModel): readonly TerminalPane[] {
  return model.tabs.flatMap((t) => t.panes);
}

export function activeTab(model: TerminalModel): TerminalTab | null {
  return model.tabs.find((t) => t.id === model.activeTab) ?? null;
}

export function activePane(model: TerminalModel): TerminalPane | null {
  const tab = activeTab(model);
  return tab?.panes.find((p) => p.id === tab.activePane) ?? null;
}

/** A new tab after the active one; unchanged when the limit is reached. */
export function addTab(model: TerminalModel, tabId: string, p: NewPane): TerminalModel {
  if (paneCount(model) >= MAX_PANES) {
    return model;
  }
  const tab: TerminalTab = { id: tabId, panes: [pane(p)], activePane: p.id };
  const at = model.tabs.findIndex((t) => t.id === model.activeTab) + 1;
  const tabs = [...model.tabs];
  tabs.splice(at === 0 ? tabs.length : at, 0, tab);
  return { tabs, activeTab: tabId };
}

export function canSplit(model: TerminalModel): boolean {
  const tab = activeTab(model);
  return tab !== null && tab.panes.length < MAX_PANES_PER_TAB && paneCount(model) < MAX_PANES;
}

/** A second pane beside the active one, which gets the focus. */
export function splitActive(model: TerminalModel, p: NewPane): TerminalModel {
  if (!canSplit(model)) {
    return model;
  }
  return {
    ...model,
    tabs: model.tabs.map((t) =>
      t.id === model.activeTab ? { ...t, panes: [...t.panes, pane(p)], activePane: p.id } : t,
    ),
  };
}

/** Removes a pane; a tab without panes goes, and the neighbour becomes active. */
export function removePane(model: TerminalModel, paneId: string): TerminalModel {
  const index = model.tabs.findIndex((t) => t.panes.some((p) => p.id === paneId));
  if (index < 0) {
    return model;
  }
  const tab = model.tabs[index];
  const panes = tab.panes.filter((p) => p.id !== paneId);
  if (panes.length > 0) {
    const next: TerminalTab = {
      ...tab,
      panes,
      activePane: tab.activePane === paneId ? panes[panes.length - 1].id : tab.activePane,
    };
    return { ...model, tabs: model.tabs.map((t) => (t === tab ? next : t)) };
  }
  const tabs = model.tabs.filter((t) => t !== tab);
  if (model.activeTab !== tab.id) {
    return { ...model, tabs };
  }
  const neighbour = tabs[Math.min(index, tabs.length - 1)] ?? null;
  return { tabs, activeTab: neighbour?.id ?? null };
}

export function removeTab(model: TerminalModel, tabId: string): TerminalModel {
  const tab = model.tabs.find((t) => t.id === tabId);
  return tab ? tab.panes.reduce((m, p) => removePane(m, p.id), model) : model;
}

export function selectTab(model: TerminalModel, tabId: string): TerminalModel {
  return model.tabs.some((t) => t.id === tabId) ? { ...model, activeTab: tabId } : model;
}

/** The tab `step` places further, wrapping around. */
export function stepTab(model: TerminalModel, step: number): TerminalModel {
  const n = model.tabs.length;
  const at = model.tabs.findIndex((t) => t.id === model.activeTab);
  if (n < 2 || at < 0) {
    return model;
  }
  return { ...model, activeTab: model.tabs[(((at + step) % n) + n) % n].id };
}

/** Makes a pane (and its tab) the active one. */
export function selectPane(model: TerminalModel, paneId: string): TerminalModel {
  const tab = model.tabs.find((t) => t.panes.some((p) => p.id === paneId));
  if (!tab || (tab.activePane === paneId && model.activeTab === tab.id)) {
    return model;
  }
  return {
    activeTab: tab.id,
    tabs: model.tabs.map((t) => (t === tab ? { ...t, activePane: paneId } : t)),
  };
}

export function patchPane(
  model: TerminalModel,
  paneId: string,
  patch: Partial<Omit<TerminalPane, 'id'>>,
): TerminalModel {
  if (!allPanes(model).some((p) => p.id === paneId)) {
    return model;
  }
  return {
    ...model,
    tabs: model.tabs.map((t) => ({
      ...t,
      panes: t.panes.map((p) => (p.id === paneId ? { ...p, ...patch } : p)),
    })),
  };
}

/**
 * What a tab shows: the title of its active pane, else the shell's name. The
 * title comes from the shell's output – it is only ever bound as text.
 */
export function tabLabel(tab: TerminalTab, fallback: string): string {
  const p = tab.panes.find((x) => x.id === tab.activePane) ?? tab.panes[0];
  return p?.title || p?.shell || fallback;
}

export function clampHeight(px: number, windowHeight = Number.POSITIVE_INFINITY): number {
  // the lists above keep at least a third of the window
  const max = Math.max(HEIGHT_MIN, Math.min(HEIGHT_MAX, Math.floor(windowHeight * 0.66)));
  return Math.round(Math.min(max, Math.max(HEIGHT_MIN, px)));
}

// ---- keys -------------------------------------------------------------

export type TerminalKey =
  | 'copy'
  | 'paste'
  | 'newTab'
  | 'closeTab'
  | 'split'
  | 'find'
  | 'clear'
  | 'nextTab'
  | 'prevTab'
  /** The key belongs to the shell. */
  | 'pty';

export interface KeyLike {
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
  readonly altKey: boolean;
}

/**
 * Which keys the terminal field keeps for itself (design 080 E11/E12). Everything
 * else – F-keys, Esc, Tab, Ctrl+R … – goes to the shell. macOS uses ⌘ (free in a
 * terminal), Windows/Linux Ctrl+Shift (plain Ctrl is the shell's).
 */
export function classifyKey(
  e: KeyLike,
  opts: { readonly mac: boolean; readonly hasSelection: boolean },
): TerminalKey {
  const key = e.key.toLowerCase();
  const chord = opts.mac
    ? e.metaKey && !e.ctrlKey && !e.altKey
    : e.ctrlKey && e.shiftKey && !e.metaKey && !e.altKey;
  if (!chord) {
    return 'pty';
  }
  if (opts.mac && e.shiftKey) {
    return key === ']' || key === '}' ? 'nextTab' : key === '[' || key === '{' ? 'prevTab' : 'pty';
  }
  switch (key) {
    case 'c':
      // without a selection ⌘C does nothing; Ctrl+Shift+C neither
      return opts.hasSelection ? 'copy' : opts.mac ? 'pty' : 'copy';
    case 'v':
      return 'paste';
    case 't':
      return 'newTab';
    case 'w':
      return 'closeTab';
    case 'd':
      return 'split';
    case 'f':
      return 'find';
    case 'k':
      return 'clear';
    case 'pagedown':
      return 'nextTab';
    case 'pageup':
      return 'prevTab';
    default:
      return 'pty';
  }
}

/** Cuts input into pieces Rust accepts, never inside a surrogate pair. */
/** How many lines a paste holds (a line end at the very end does not start one). */
export function pasteLines(text: string): number {
  const body = text.replace(/(\r\n|\r|\n)$/, '');
  return body === '' ? 0 : body.split(/\r\n|\r|\n/).length;
}

export function writeChunks(data: string, size = WRITE_CHUNK): string[] {
  const out: string[] = [];
  let at = 0;
  while (at < data.length) {
    let end = Math.min(data.length, at + size);
    const last = data.charCodeAt(end - 1);
    if (end < data.length && last >= 0xd800 && last <= 0xdbff) {
      end -= 1;
    }
    out.push(data.slice(at, end));
    at = end;
  }
  return out;
}

// ---- colours ------------------------------------------------------------

/** The 16 ANSI colours: black, red, green, yellow, blue, magenta, cyan, white, then bright. */
export type AnsiPalette = readonly string[];

/** For dark backgrounds. */
export const ANSI_DARK: AnsiPalette = [
  '#3b4252',
  '#e06c75',
  '#98c379',
  '#e5c07b',
  '#61afef',
  '#c678dd',
  '#56b6c2',
  '#d0d4dc',
  '#6b7386',
  '#ff8b94',
  '#b5e890',
  '#ffd98a',
  '#8cc8ff',
  '#e3a0f5',
  '#7fdbe6',
  '#ffffff',
];

/** For light backgrounds. */
export const ANSI_LIGHT: AnsiPalette = [
  '#1f2328',
  '#c5221f',
  '#1a7f37',
  '#8a6100',
  '#0b57d0',
  '#8e24aa',
  '#00707f',
  '#6e7781',
  '#57606a',
  '#a40e26',
  '#116329',
  '#6b4c00',
  '#0842a0',
  '#6a1b9a',
  '#005b66',
  '#8c959f',
];

/** Relative luminance (WCAG) of `#rrggbb`; `null` when it is no such colour. */
export function hexLuminance(hex: string): number | null {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  if (!m) {
    return null;
  }
  const [r, g, b] = [m[1], m[2], m[3]].map((h) => {
    const c = parseInt(h, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * The palette for a background: colour schemes only set background and text
 * (design 080 E15) – the 16 colours follow the background's brightness, and
 * xterm's minimum contrast keeps every one readable.
 */
export function ansiPaletteFor(backgroundHex: string): AnsiPalette {
  const l = hexLuminance(backgroundHex);
  return l !== null && l > 0.4 ? ANSI_LIGHT : ANSI_DARK;
}

/** `rgb(…)`/`#rgb`/`#rrggbb` as `#rrggbb`. */
export function cssColorToHex(color: string | undefined): string | undefined {
  const text = color?.trim() ?? '';
  if (/^#[0-9a-f]{6}$/i.test(text)) {
    return text.toLowerCase();
  }
  const short = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/i.exec(text);
  if (short) {
    return `#${short[1]}${short[1]}${short[2]}${short[2]}${short[3]}${short[3]}`.toLowerCase();
  }
  const rgb = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i.exec(text);
  if (rgb) {
    return `#${[rgb[1], rgb[2], rgb[3]]
      .map((n) =>
        Math.max(0, Math.min(255, Math.round(Number.parseFloat(n))))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')}`;
  }
  return undefined;
}
