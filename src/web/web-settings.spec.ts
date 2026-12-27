import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toFsError } from '../app/core/fs/fs-error';
import { fakeTauri } from '../testing/fake-tauri';
import { WebSettingsApi } from './web-apis';

const invoke = vi.fn();

/** Several pages store settings (review 089 B #3): each sends only what it changed itself. */
describe('the settings of a page', () => {
  let api: WebSettingsApi;

  beforeEach(async () => {
    fakeTauri(invoke);
    invoke.mockReset();
    invoke.mockResolvedValueOnce({
      settings: { 'view.showHidden': true, 'search.recent': ['a'], 'x.unknown': 1 },
      warnings: [],
      persist: true,
    });
    api = new WebSettingsApi();
    await api.load();
    invoke.mockReset();
    invoke.mockResolvedValue([]);
  });
  afterEach(() => vi.unstubAllGlobals());

  it('sends what is new, different or gone', async () => {
    await api.save({ 'search.recent': ['b', 'a'], 'general.language': 'de', 'x.unknown': 1 });
    expect(invoke.mock.calls).toEqual([
      [
        'change_settings',
        {
          set: { 'search.recent': ['b', 'a'], 'general.language': 'de' },
          remove: ['view.showHidden'],
        },
      ],
    ]);
    await api.save({ 'search.recent': ['b', 'a'], 'general.language': 'fr', 'x.unknown': 1 });
    expect(invoke).toHaveBeenLastCalledWith('change_settings', {
      set: { 'general.language': 'fr' },
      remove: [],
    });
  });

  it('sends nothing when nothing changed', async () => {
    await api.save({ 'x.unknown': 1, 'search.recent': ['a'], 'view.showHidden': true });
    expect(invoke).not.toHaveBeenCalled();
  });

  it('sends a change again that did not arrive', async () => {
    invoke.mockRejectedValueOnce({ code: 'server_unreachable', message: '', path: null });
    const next = { 'x.unknown': 1, 'search.recent': ['a'] };
    await expect(api.save(next).catch(toFsError)).resolves.toMatchObject({
      code: 'server_unreachable',
    });
    await api.save(next);
    expect(invoke).toHaveBeenLastCalledWith('change_settings', {
      set: {},
      remove: ['view.showHidden'],
    });
  });
});
