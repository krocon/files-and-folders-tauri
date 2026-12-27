import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultSession } from '../app/core/session/session-api';
import { toFsError } from '../app/core/fs/fs-error';
import { FOLDERS_KEY, SESSION_KEY, WebFolderMemoryApi, WebSessionApi } from './web-storage';

const invoke = vi.hoisted(() => vi.fn());
vi.mock('@tauri-apps/api/core', () => ({ invoke, isTauri: () => true }));

describe('the session of a browser', () => {
  beforeEach(() => {
    localStorage.clear();
    invoke.mockReset();
    invoke.mockImplementation(async (_cmd: string, args: { session: unknown }) => ({
      session: args.session ?? defaultSession(),
      warning: null,
      adjusted: [],
    }));
  });
  afterEach(() => vi.restoreAllMocks());

  it('is kept in the browser and checked by the server when it is loaded', async () => {
    const api = new WebSessionApi();
    const session = { ...defaultSession(), splitter: 0.3 };
    await api.save(session);
    expect(invoke).not.toHaveBeenCalled();
    expect(JSON.parse(localStorage.getItem(SESSION_KEY)!)).toEqual(session);
    await expect(api.load()).resolves.toMatchObject({ session: { splitter: 0.3 } });
    expect(invoke).toHaveBeenCalledWith('resolve_session', { session });
  });

  it('starts with the defaults when nothing or nonsense is stored', async () => {
    const api = new WebSessionApi();
    await expect(api.load()).resolves.toMatchObject({ session: { version: 1 } });
    localStorage.setItem(SESSION_KEY, '{"version":');
    await expect(api.load()).resolves.toMatchObject({ session: { version: 1 } });
    expect(invoke).toHaveBeenLastCalledWith('resolve_session', { session: null });
  });

  it('says when the browser stores nothing', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const err = await new WebSessionApi().save(defaultSession()).catch(toFsError);
    expect(err).toMatchObject({ code: 'io' });
  });
});

describe('the folder memory of a browser', () => {
  beforeEach(() => localStorage.clear());

  const file = {
    version: 1 as const,
    tabs: [
      {
        tabId: 't1',
        folders: [{ path: '/mnt/user', cursor: null, marks: [], scrollTop: 4 }],
      },
    ],
  };

  it('comes back as it was saved', async () => {
    const api = new WebFolderMemoryApi();
    await api.save(file);
    await expect(api.load()).resolves.toEqual({ value: file, warning: null });
  });

  it('drops what does not have the form', async () => {
    const api = new WebFolderMemoryApi();
    for (const text of [
      '[]',
      '{"version":2,"tabs":[]}',
      '{"version":1,"tabs":[{"tabId":"t1","folders":[{"path":7}]}]}',
      'x',
    ]) {
      localStorage.setItem(FOLDERS_KEY, text);
      await expect(api.load()).resolves.toEqual({ value: { version: 1, tabs: [] }, warning: null });
    }
  });
});
