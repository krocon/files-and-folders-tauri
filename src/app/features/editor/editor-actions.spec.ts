import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FakeEditorApi } from '../../../testing/fake-editor-api';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { dir, entry, FakeFsApi, listing } from '../../../testing/fs-fixtures';
import { ActionService } from '../../core/actions/action.service';
import { DEFAULT_KEYMAPS } from '../../core/actions/keymap';
import { KeymapApi } from '../../core/actions/keymap-api';
import { EditorApi } from '../../core/editor/editor-api';
import { FsApi } from '../../core/fs/fs-api';
import { JobsApi } from '../../core/jobs/jobs-api';
import { SessionApi } from '../../core/session/session-api';
import { OFF_IN_ARCHIVE } from '../archive/archive-actions';
import { FileBrowserStore } from '../browser/file-browser.store';
import { FileListController } from '../browser/file-list/file-list-controller';
import { OFF_ON_SERVER } from '../remote/remote-actions';
import { WorkspaceStore } from '../workspace/workspace.store';
import { registerEditorActions } from './editor-actions';

const files = [
  dir('sub', { path: '/l/sub' }),
  entry('a.txt', { path: '/l/a.txt' }),
  entry('link', { path: '/l/link', kind: 'symlink', targetKind: 'file' }),
  entry('dirlink', { path: '/l/dirlink', kind: 'symlink', targetKind: 'directory' }),
];

describe('OPEN_INTERNAL_EDITOR (design 090 E3)', () => {
  let api: FakeEditorApi;
  let actions: ActionService;
  let store: FileBrowserStore;

  beforeEach(async () => {
    api = new FakeEditorApi();
    const fs = new FakeFsApi();
    fs.handler = () => Promise.resolve(listing('/l', files));
    TestBed.configureTestingModule({
      providers: [
        FileBrowserStore,
        { provide: EditorApi, useValue: api },
        { provide: FsApi, useValue: fs },
        { provide: JobsApi, useClass: FakeJobsApi },
        { provide: KeymapApi, useClass: FakeKeymapApi },
        { provide: SessionApi, useClass: FakeSessionApi },
      ],
    });
    actions = TestBed.inject(ActionService);
    store = TestBed.inject(FileBrowserStore);
    await store.load('/l');
    const ws = TestBed.inject(WorkspaceStore);
    ws.registerPanel('left', { store, controller: () => null as unknown as FileListController });
    ws.activeSide.set('left');
    registerEditorActions(actions, ws, api);
  });

  it('opens the file under the cursor, whatever is marked', async () => {
    store.setCursor('/l/a.txt');
    store.setMarked(['/l/sub'], true);
    expect(await actions.run('OPEN_INTERNAL_EDITOR')).toBe(true);
    store.setCursor('/l/link');
    await actions.run('OPEN_INTERNAL_EDITOR');
    expect(api.opened).toEqual(['/l/a.txt', '/l/link']);
  });

  it('is off on folders', async () => {
    for (const path of ['/l/sub', '/l/dirlink', null]) {
      store.setCursor(path);
      expect(actions.state('OPEN_INTERNAL_EDITOR'), String(path)).toBe('disabled');
    }
    await actions.run('OPEN_INTERNAL_EDITOR');
    expect(api.opened).toEqual([]);
  });

  it('is off in archives and on servers', () => {
    expect(OFF_IN_ARCHIVE.has('OPEN_INTERNAL_EDITOR')).toBe(true);
    expect(OFF_ON_SERVER.has('OPEN_INTERNAL_EDITOR')).toBe(true);
  });

  it('says why a file cannot be opened', async () => {
    store.setCursor('/l/a.txt');
    api.fail.set('open', { code: 'too_many_editors', message: '', path: null });
    await actions.run('OPEN_INTERNAL_EDITOR');
    expect(actions.messages().at(-1)).toMatch(/editor/i);
  });

  it('has Mod+F4 everywhere; macOS takes ⌃F4 itself unless that is switched off', () => {
    expect(DEFAULT_KEYMAPS.windows['OPEN_INTERNAL_EDITOR']).toEqual(['Mod+F4']);
    expect(DEFAULT_KEYMAPS.linux['OPEN_INTERNAL_EDITOR']).toEqual(['Mod+F4']);
    expect(DEFAULT_KEYMAPS.macos['OPEN_INTERNAL_EDITOR']).toEqual(['Mod+F4', 'Ctrl+F4']);
  });
});
