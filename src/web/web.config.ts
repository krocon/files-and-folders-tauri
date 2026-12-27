import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { KeymapApi, TauriKeymapApi } from '../app/core/actions/keymap-api';
import { DiskUsageApi, TauriDiskUsageApi } from '../app/core/diskusage/disk-usage-api';
import { FoldersApi, TauriFoldersApi } from '../app/core/folders/folders-api';
import { FsApi } from '../app/core/fs/fs-api';
import { HOST } from '../app/core/host/host';
import { JobsApi, TauriJobsApi } from '../app/core/jobs/jobs-api';
import { FolderMemoryApi } from '../app/core/memory/folder-memory-api';
import { MenuApi } from '../app/core/menu/menu-api';
import { ClipboardApi, WebClipboardApi } from '../app/core/os/clipboard';
import { FileClipboardApi, TauriFileClipboardApi } from '../app/core/os/file-clipboard-api';
import { OsApi, TauriOsApi } from '../app/core/os/os-api';
import { PreviewApi, TauriPreviewApi } from '../app/core/preview/preview-api';
import { RenameApi, TauriRenameApi } from '../app/core/rename/rename-api';
import { SessionApi } from '../app/core/session/session-api';
import { SettingsApi, TauriSettingsApi } from '../app/core/settings/settings-api';
import { ThemeApi } from '../app/core/theme/theme-api';
import { TauriThemeStudioApi, ThemeStudioApi } from '../app/core/themestudio/theme-studio-api';
import { TauriWatchApi, WatchApi } from '../app/core/watch/watch-api';
import { WebFsApi, WebMenuApi, WebThemeApi } from './web-apis';
import { WEB } from './web-host';
import { WebFolderMemoryApi, WebSessionApi } from './web-storage';

/**
 * The browser version (design 089 E9): the facades of the desktop app over HTTP
 * (`tauri-core.ts`), and its own where a browser differs. Dragging to and from other programs
 * (`DragDropApi`, `OsDragApi`, `DragImageApi`) is not provided: the features do without.
 */
export const webConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: HOST, useValue: WEB },
    { provide: FsApi, useClass: WebFsApi },
    { provide: SessionApi, useClass: WebSessionApi },
    { provide: FolderMemoryApi, useClass: WebFolderMemoryApi },
    { provide: MenuApi, useClass: WebMenuApi },
    { provide: ThemeApi, useClass: WebThemeApi },
    { provide: KeymapApi, useClass: TauriKeymapApi },
    { provide: JobsApi, useClass: TauriJobsApi },
    { provide: RenameApi, useClass: TauriRenameApi },
    { provide: FoldersApi, useClass: TauriFoldersApi },
    { provide: OsApi, useClass: TauriOsApi },
    { provide: ClipboardApi, useClass: WebClipboardApi },
    { provide: FileClipboardApi, useClass: TauriFileClipboardApi },
    { provide: PreviewApi, useClass: TauriPreviewApi },
    { provide: DiskUsageApi, useClass: TauriDiskUsageApi },
    { provide: ThemeStudioApi, useClass: TauriThemeStudioApi },
    { provide: WatchApi, useClass: TauriWatchApi },
    { provide: SettingsApi, useClass: TauriSettingsApi },
  ],
};
