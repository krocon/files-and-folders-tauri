import { describe, expect, it } from 'vitest';
import {
  activePane,
  addTab,
  ANSI_DARK,
  ANSI_LIGHT,
  ansiPaletteFor,
  canSplit,
  clampHeight,
  classifyKey,
  cssColorToHex,
  EMPTY_MODEL,
  HEIGHT_MIN,
  KeyLike,
  MAX_PANES,
  paneCount,
  patchPane,
  removePane,
  removeTab,
  selectPane,
  splitActive,
  stepTab,
  tabLabel,
  TerminalModel,
  pasteLines,
  writeChunks,
} from './terminal-logic';

function tabs(n: number): TerminalModel {
  let m = EMPTY_MODEL;
  for (let i = 1; i <= n; i++) {
    m = addTab(m, `t${i}`, { id: `p${i}` });
  }
  return m;
}

const key = (k: string, mods: Partial<KeyLike> = {}): KeyLike => ({
  key: k,
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  altKey: false,
  ...mods,
});

describe('terminal model', () => {
  it('adds a tab after the active one and makes it active', () => {
    let m = tabs(2);
    m = { ...m, activeTab: 't1' };
    m = addTab(m, 't3', { id: 'p3', profileId: 'bash', startDir: '/x' });
    expect(m.tabs.map((t) => t.id)).toEqual(['t1', 't3', 't2']);
    expect(m.activeTab).toBe('t3');
    expect(activePane(m)).toMatchObject({ id: 'p3', state: 'starting', shell: 'bash' });
  });

  it('never grows beyond the number of sessions Rust allows', () => {
    const m = tabs(MAX_PANES);
    expect(addTab(m, 'more', { id: 'px' })).toBe(m);
    expect(canSplit(m)).toBe(false);
    expect(splitActive(m, { id: 'px' })).toBe(m);
    expect(paneCount(m)).toBe(MAX_PANES);
  });

  it('splits a tab once', () => {
    let m = tabs(1);
    expect(canSplit(m)).toBe(true);
    m = splitActive(m, { id: 'p2' });
    expect(m.tabs[0].panes.map((p) => p.id)).toEqual(['p1', 'p2']);
    expect(m.tabs[0].activePane).toBe('p2');
    expect(canSplit(m)).toBe(false);
  });

  it('removing the last pane removes the tab and activates the neighbour', () => {
    let m = tabs(3);
    m = { ...m, activeTab: 't2' };
    m = removePane(m, 'p2');
    expect(m.tabs.map((t) => t.id)).toEqual(['t1', 't3']);
    expect(m.activeTab).toBe('t3');
    m = removePane(m, 'p3');
    expect(m.activeTab).toBe('t1');
    m = removeTab(m, 't1');
    expect(m).toEqual(EMPTY_MODEL);
  });

  it('removing one of two panes keeps the tab', () => {
    let m = splitActive(tabs(1), { id: 'p2' });
    m = removePane(m, 'p2');
    expect(m.tabs[0].panes.map((p) => p.id)).toEqual(['p1']);
    expect(m.tabs[0].activePane).toBe('p1');
    expect(removePane(m, 'nope')).toBe(m);
  });

  it('steps through the tabs and wraps', () => {
    let m = tabs(3);
    m = stepTab(m, 1);
    expect(m.activeTab).toBe('t1');
    m = stepTab(m, -1);
    expect(m.activeTab).toBe('t3');
    expect(stepTab(tabs(1), 1).activeTab).toBe('t1');
  });

  it('selecting a pane selects its tab', () => {
    const m = selectPane(tabs(2), 'p1');
    expect(m.activeTab).toBe('t1');
  });

  it('labels a tab by the title, else by the shell', () => {
    let m = tabs(1);
    expect(tabLabel(m.tabs[0], 'Terminal')).toBe('Terminal');
    m = patchPane(m, 'p1', { shell: 'zsh', state: 'running' });
    expect(tabLabel(m.tabs[0], 'Terminal')).toBe('zsh');
    m = patchPane(m, 'p1', { title: 'vim a.txt' });
    expect(tabLabel(m.tabs[0], 'Terminal')).toBe('vim a.txt');
    expect(patchPane(m, 'gone', { title: 'x' })).toBe(m);
  });

  it('keeps the height in range and leaves room for the lists', () => {
    expect(clampHeight(10)).toBe(HEIGHT_MIN);
    expect(clampHeight(5000)).toBe(1200);
    expect(clampHeight(700, 900)).toBe(594);
    expect(clampHeight(300.4, 900)).toBe(300);
  });
});

describe('terminal keys', () => {
  const mac = { mac: true, hasSelection: false };
  const pc = { mac: false, hasSelection: false };

  it('leaves the keys of the shell alone', () => {
    for (const k of ['F5', 'Escape', 'Tab', 'Enter', 'a', 'ArrowUp']) {
      expect(classifyKey(key(k), mac)).toBe('pty');
      expect(classifyKey(key(k), pc)).toBe('pty');
    }
    // Ctrl+C, Ctrl+R, Ctrl+D, Ctrl+W are the shell's on every platform
    for (const k of ['c', 'r', 'd', 'w', 'f', 't']) {
      expect(classifyKey(key(k, { ctrlKey: true }), mac)).toBe('pty');
      expect(classifyKey(key(k, { ctrlKey: true }), pc)).toBe('pty');
    }
  });

  it('macOS: ⌘ keys of the field', () => {
    const cmd = (k: string) => classifyKey(key(k, { metaKey: true }), mac);
    expect(cmd('t')).toBe('newTab');
    expect(cmd('w')).toBe('closeTab');
    expect(cmd('d')).toBe('split');
    expect(cmd('f')).toBe('find');
    expect(cmd('k')).toBe('clear');
    expect(cmd('v')).toBe('paste');
    expect(cmd('c')).toBe('pty');
    expect(classifyKey(key('c', { metaKey: true }), { mac: true, hasSelection: true })).toBe(
      'copy',
    );
    expect(classifyKey(key(']', { metaKey: true, shiftKey: true }), mac)).toBe('nextTab');
    expect(classifyKey(key('[', { metaKey: true, shiftKey: true }), mac)).toBe('prevTab');
    // not the app's own shortcuts
    expect(cmd('j')).toBe('pty');
  });

  it('Windows/Linux: Ctrl+Shift keys of the field', () => {
    const cs = (k: string) => classifyKey(key(k, { ctrlKey: true, shiftKey: true }), pc);
    expect(cs('T')).toBe('newTab');
    expect(cs('W')).toBe('closeTab');
    expect(cs('D')).toBe('split');
    expect(cs('F')).toBe('find');
    expect(cs('V')).toBe('paste');
    expect(cs('C')).toBe('copy');
    expect(cs('PageDown')).toBe('nextTab');
    expect(classifyKey(key('t', { metaKey: true }), pc)).toBe('pty');
  });
});

describe('pasteLines', () => {
  it('counts the lines a shell would run', () => {
    expect(pasteLines('')).toBe(0);
    expect(pasteLines('ls')).toBe(1);
    expect(pasteLines('ls\n')).toBe(1);
    expect(pasteLines('a\r\nb\rc\n')).toBe(3);
  });
});

describe('writeChunks', () => {
  it('cuts long input and never splits a surrogate pair', () => {
    expect(writeChunks('')).toEqual([]);
    expect(writeChunks('abc', 2)).toEqual(['ab', 'c']);
    const text = 'a😀b😀';
    const parts = writeChunks(text, 2);
    expect(parts.join('')).toBe(text);
    for (const p of parts) {
      expect(/^[\udc00-\udfff]|[\ud800-\udbff]$/.test(p)).toBe(false);
    }
  });
});

describe('terminal colours', () => {
  it('picks the palette by the brightness of the background', () => {
    expect(ansiPaletteFor('#ffffff')).toBe(ANSI_LIGHT);
    expect(ansiPaletteFor('#fdf6e3')).toBe(ANSI_LIGHT);
    expect(ansiPaletteFor('#000000')).toBe(ANSI_DARK);
    expect(ansiPaletteFor('#0000a8')).toBe(ANSI_DARK);
    expect(ansiPaletteFor('nonsense')).toBe(ANSI_DARK);
    expect(ANSI_DARK).toHaveLength(16);
    expect(ANSI_LIGHT).toHaveLength(16);
  });

  it('reads computed colours', () => {
    expect(cssColorToHex('rgb(255, 0, 16)')).toBe('#ff0010');
    expect(cssColorToHex('rgba(1 2 3 / 0.5)')).toBe('#010203');
    expect(cssColorToHex('#AbC')).toBe('#aabbcc');
    expect(cssColorToHex('#A1B2C3')).toBe('#a1b2c3');
    expect(cssColorToHex('red')).toBeUndefined();
    expect(cssColorToHex(undefined)).toBeUndefined();
  });
});
