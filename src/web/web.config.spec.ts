import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { EditorApi } from '../app/core/editor/editor-api';
import { FsApi } from '../app/core/fs/fs-api';
import { HOST } from '../app/core/host/host';
import { FolderMemoryApi } from '../app/core/memory/folder-memory-api';
import { MenuApi } from '../app/core/menu/menu-api';
import { SessionApi } from '../app/core/session/session-api';
import { SettingsApi } from '../app/core/settings/settings-api';
import { ThemeApi } from '../app/core/theme/theme-api';
import { WebFsApi, WebMenuApi, WebSettingsApi, WebThemeApi } from './web-apis';
import { WebEditorApi } from './web-editor';
import { editorHost, webConfig } from './web.config';
import { WebFolderMemoryApi, WebSessionApi } from './web-storage';

describe('webConfig', () => {
  // a class without its own `@Injectable()` would silently give the one it extends
  it('gives the facades of the browser version', () => {
    TestBed.configureTestingModule({ providers: webConfig.providers });
    expect(TestBed.inject(HOST).web).toBe(true);
    expect(TestBed.inject(FsApi)).toBeInstanceOf(WebFsApi);
    expect(TestBed.inject(MenuApi)).toBeInstanceOf(WebMenuApi);
    expect(TestBed.inject(ThemeApi)).toBeInstanceOf(WebThemeApi);
    expect(TestBed.inject(SettingsApi)).toBeInstanceOf(WebSettingsApi);
    expect(TestBed.inject(SessionApi)).toBeInstanceOf(WebSessionApi);
    expect(TestBed.inject(FolderMemoryApi)).toBeInstanceOf(WebFolderMemoryApi);
    expect(TestBed.inject(EditorApi)).toBeInstanceOf(WebEditorApi);
  });

  it('gives the tab of the editor its own (design 090)', () => {
    TestBed.configureTestingModule({ providers: [...editorHost] });
    expect(TestBed.inject(HOST).web).toBe(true);
    expect(TestBed.inject(EditorApi)).toBeInstanceOf(WebEditorApi);
    expect(TestBed.inject(ThemeApi)).toBeInstanceOf(WebThemeApi);
    expect(TestBed.inject(SettingsApi)).toBeInstanceOf(WebSettingsApi);
  });
});
