import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { defaultSession } from '../app/core/session/session-api';
import { toFsError } from '../app/core/fs/fs-error';
import { fakeTauri } from '../testing/fake-tauri';
import { FOLDERS_KEY, SESSION_KEY, WebFolderMemoryApi, WebSessionApi } from './web-storage';

const invoke = vi.fn();

describe('the session of a browser', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    fakeTauri(invoke);
    invoke.mockReset();
    invoke.mockImplementation(async (_cmd: string, args: { session: unknown }) => ({
      session: args.session ?? defaultSession(),
      warning: null,
      adjusted: [],
    }));
  });
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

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

  /** What another tab of the same browser does: the same `localStorage`, its own session. */
  async function otherTab<T>(run: () => Promise<T>): Promise<T> {
    const mine = { ...sessionStorage };
    sessionStorage.clear();
    try {
      return await run();
    } finally {
      sessionStorage.clear();
      Object.entries(mine).forEach(([k, v]) => sessionStorage.setItem(k, v as string));
    }
  }

  // review 089 B #6
  it('is one per tab: a second one starts like the last and does not change the first', async () => {
    const first = new WebSessionApi();
    await first.load();
    await first.save({ ...defaultSession(), splitter: 0.3 });
    await otherTab(async () => {
      const second = new WebSessionApi();
      await expect(second.load()).resolves.toMatchObject({ session: { splitter: 0.3 } });
      await second.save({ ...defaultSession(), splitter: 0.7 });
    });
    await expect(first.load()).resolves.toMatchObject({ session: { splitter: 0.3 } });
    await otherTab(async () => {
      await expect(new WebSessionApi().load()).resolves.toMatchObject({
        session: { splitter: 0.7 },
      });
    });
  });

  it('shares the favourites: what one tab adds or removes, the others leave alone', async () => {
    const favorites = (...f: string[]) => ({ ...defaultSession(), favorites: f });
    const stored = async () =>
      otherTab(async () => (await new WebSessionApi().load()).session.favorites);
    const first = new WebSessionApi();
    await first.load();
    await first.save(favorites('/a', '/b'));
    const second = new WebSessionApi();
    await otherTab(() => second.load());
    await first.save(favorites('/a', '/b', '/c'));
    // the second tab only moves around …
    await otherTab(() => second.save(favorites('/a', '/b')));
    expect(await stored()).toEqual(['/a', '/b', '/c']);
    // … then removes one and adds one
    await otherTab(() => second.save(favorites('/b', '/d')));
    expect(await stored()).toEqual(['/b', '/c', '/d']);
    // the first one sees them when it is loaded again
    expect((await first.load()).session.favorites).toEqual(['/b', '/c', '/d']);
    // its own order counts when nobody else changed anything
    await first.save(favorites('/d', '/c', '/b'));
    expect(await stored()).toEqual(['/d', '/c', '/b']);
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
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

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
