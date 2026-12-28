import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { EditorApi } from '../app/core/editor/editor-api';
import type { EditorEvent, SaveRequest } from '../app/core/editor/editor.models';
import { errorText } from '../app/core/fs/fs-error';
import type { FsError } from '../app/core/fs/fs.models';
import { fakeTauri } from '../testing/fake-tauri';
import { WebSettingsApi, WebThemeApi } from './web-apis';
import { editorPath, editorUrl, WebEditorApi } from './web-editor';

const invoke = vi.fn();
const PATH = '/mnt/user/appdata/Größe #1 & 50%.yml';

describe('the editor in a browser tab (design 090 E2)', () => {
  beforeEach(() => {
    fakeTauri(invoke);
    invoke.mockReset();
    invoke.mockResolvedValue(null);
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    history.replaceState(null, '', '/');
  });

  it('the address says which file it is, whatever its name', () => {
    const url = new URL(editorUrl(PATH), 'http://tower:8090');
    expect(url.pathname + url.search).toBe('/'); // nothing of it reaches the server or its log
    expect(editorPath(url.hash)).toBe(PATH);
    for (const hash of [
      '',
      '#',
      '#editor=',
      '#editor',
      '#x=/a',
      '#editor=%E0%A4%A',
      '#editors=/a',
    ]) {
      expect(editorPath(hash), hash).toBeNull();
    }
  });

  it('opens one tab per file and brings it to the front', async () => {
    const focus = vi.fn();
    const open = vi.spyOn(window, 'open').mockReturnValue({ focus } as unknown as Window);
    const api = new WebEditorApi();
    await api.open(PATH);
    await api.open(PATH);
    await api.open('/mnt/user/other.txt');
    expect(open.mock.calls[0][0]).toBe(editorUrl(PATH));
    const names = open.mock.calls.map((c) => c[1]);
    expect(names[0]).toBe(names[1]);
    expect(names[0]).not.toBe(names[2]);
    expect(focus).toHaveBeenCalledTimes(3);
    expect(invoke).not.toHaveBeenCalled();
  });

  it('opens the tab right in the key press – later a browser blocks it', () => {
    const open = vi.spyOn(window, 'open').mockReturnValue({ focus: vi.fn() } as unknown as Window);
    void new WebEditorApi().open(PATH);
    expect(open).toHaveBeenCalledTimes(1);
  });

  it('says so when the browser blocked it', async () => {
    vi.spyOn(window, 'open').mockReturnValue(null);
    const error = await new WebEditorApi().open(PATH).then(
      () => null,
      (e: FsError) => e,
    );
    expect(error?.code).toBe('tab_blocked');
    expect(errorText(error!)).toMatch(/^The browser blocked the new tab[^(]*$/);
  });

  it('names the file of its address in every call', async () => {
    history.replaceState(null, '', editorUrl(PATH));
    const api = new WebEditorApi();
    const req = { text: 'x' } as SaveRequest;
    await api.load('latin-1');
    await api.save(req);
    await api.check();
    expect(invoke.mock.calls).toEqual([
      ['editor_load', { path: PATH, encoding: 'latin-1' }],
      ['editor_save', { path: PATH, req }],
      ['editor_check', { path: PATH }],
    ]);
  });

  it('has nobody to tell of unsaved text: the browser asks when the tab closes', async () => {
    const api: EditorApi = new WebEditorApi();
    await api.state(true, false);
    expect(invoke).not.toHaveBeenCalled();
  });

  it('hears of new colours and settings of the other tabs', async () => {
    const heard: EditorEvent[] = [];
    await new WebEditorApi().subscribe((e) => heard.push(e));
    await new WebThemeApi().save({} as never);
    await vi.waitFor(() => expect(heard).toEqual([{ type: 'lookChanged' }]));
    invoke.mockResolvedValue([]);
    const settings = new WebSettingsApi();
    await settings.save({ 'general.language': 'de' });
    await vi.waitFor(() => expect(heard).toHaveLength(2));
    await settings.save({ 'general.language': 'de' }); // nothing new
    await new Promise((r) => setTimeout(r, 30));
    expect(heard).toHaveLength(2);
  });
});
