/**
 * DTOs returned by the Rust backend. Keep in sync with `src-tauri/src/model.rs`
 * and `src-tauri/src/error.rs`.
 */

export type EntryKind = 'file' | 'directory' | 'symlink' | 'unknown';

export interface DirEntry {
  readonly name: string;
  /** Full platform path – treat as opaque, never split on '/' or '\\'. */
  readonly path: string;
  readonly kind: EntryKind;
  readonly targetKind: EntryKind | null;
  readonly size: number | null;
  readonly modifiedMs: number | null;
  readonly hidden: boolean;
  readonly lossyName: boolean;
  /** Creation time (design 041 E2); missing where it is unknown, in archives and on servers. */
  readonly createdMs?: number;
  /** Last access. */
  readonly accessedMs?: number;
  /** Unix permission bits (`st_mode & 0o7777`). */
  readonly mode?: number;
  /** Windows `FILE_ATTRIBUTE_*` bits. */
  readonly winAttrs?: number;
}

export interface PathSegment {
  readonly name: string;
  readonly path: string;
}

/** `sevenZ`/`rar` since design 025 (RAR: read and extract only). */
export type ArchiveFormat = 'zip' | 'tar' | 'tarGz' | 'sevenZ' | 'rar';

/** Set when a listing is a folder inside an archive (design 016 E1). Rust `archive::ArchiveInfo`. */
export interface ArchiveInfo {
  /** The archive file (a real path). */
  readonly path: string;
  /** Folder inside the archive, `/`-separated, `''` = root – display only. */
  readonly inner: string;
  readonly format: ArchiveFormat;
  /** Entries hidden because of an unsafe name (`..`, absolute, drive letter). */
  readonly unsafeEntries: number;
  readonly entries: number;
  /** Some entry (or the list of names) is encrypted (design 025 E4). */
  readonly encrypted?: boolean;
  /** A password for this archive was entered this session (kept in Rust only). */
  readonly passwordKnown?: boolean;
}

export interface DirectoryListing {
  readonly path: string;
  readonly parent: string | null;
  readonly segments: readonly PathSegment[];
  readonly entries: readonly DirEntry[];
  readonly unreadableEntries: number;
  /** Inside an archive: `path` and the entry paths are virtual (`…/a.zip/dir`). */
  readonly archive?: ArchiveInfo | null;
  /** On a network drive (design 030 E6): the listing is kept in the `ListingCache`. */
  readonly network?: boolean;
  /** A folder on a server (design 034 E1): `path` and entry paths are `remote://…`. */
  readonly remote?: RemoteInfo | null;
}

/** The server of a listing (Rust `model::RemoteInfo`, design 034). */
export interface RemoteInfo {
  readonly profileId: string;
  readonly name: string;
  readonly kind: 'ftp' | 'ftpsExplicit' | 'ftpsImplicit' | 'sftp';
  /** Password and data travel encrypted (not plain FTP). */
  readonly encrypted: boolean;
  /** `Name: /server/path` for the header. */
  readonly display: string;
}

export type FsErrorCode =
  | 'not_found'
  | 'permission_denied'
  | 'not_a_directory'
  | 'not_a_file'
  | 'executable'
  | 'target_inside_source'
  | 'same_source_target'
  | 'disk_full'
  | 'already_exists'
  | 'invalid_name'
  | 'dangerous_path'
  | 'trash_failed'
  /** The drive has no trash (Windows: network/removable drive); nothing was deleted. */
  | 'no_trash'
  /** Two entries of a multi-rename would get the same name. */
  | 'duplicate_target'
  /** Nothing to undo (anymore). */
  | 'undo_unavailable'
  /** A read or write did not finish in time (network drive, design 048 E4). */
  | 'timed_out'
  /** The task cannot be retried (any more, design 048). */
  | 'retry_unavailable'
  /** Update check (design 075 E6). */
  | 'server_unreachable'
  | 'tab_blocked'
  | 'update_offline'
  | 'update_rate_limited'
  | 'update_no_release'
  | 'update_invalid_response'
  | 'update_http'
  /** Download from URLs (design 078). */
  | 'download_tool_missing'
  | 'download_target_unsupported'
  | 'download_invalid_url'
  | 'download_invalid_template'
  | 'download_invalid_options'
  | 'download_failed'
  | 'download_sign_in_required'
  /** Picture from a browser (design 088). */
  | 'fetch_failed'
  | 'fetch_http'
  | 'fetch_not_image'
  | 'fetch_too_large'
  /** Metadata through ExifTool (design 083). */
  | 'metadata_tool_missing'
  | 'metadata_tool_too_old'
  | 'metadata_unsupported'
  | 'metadata_failed'
  /** Terminal field (design 080). */
  | 'terminal_disabled'
  | 'terminal_profile'
  | 'terminal_too_many'
  | 'terminal_closed'
  | 'terminal_spawn_failed'
  | 'terminal_invalid_input'
  /** Mole (design 082): the cleaner `mo clean` and its installation with Homebrew. */
  | 'mole_missing'
  | 'mole_too_old'
  | 'mole_busy'
  | 'mole_no_preview'
  | 'mole_admin_session'
  | 'mole_failed'
  | 'mole_not_protectable'
  | 'mole_unsupported'
  | 'brew_missing'
  | 'brew_failed'
  | 'brew_busy'
  /** Live colour editor (design 084): what its window may call, what the windows may say. */
  /** Server version (089): another page stored this file of the settings meanwhile. */
  | 'changed_elsewhere'
  | 'path_excluded'
  | 'mixed_disk_and_share'
  /** Editor (design 090); the message of `unmappable_char` is `€ (3:14)`. */
  | 'file_too_large'
  | 'not_text'
  | 'changed_on_disk'
  | 'unmappable_char'
  | 'save_interrupted'
  | 'save_incomplete'
  | 'too_many_editors'
  | 'window_not_allowed'
  | 'invalid_message'
  /** An external program (tool, terminal, file manager) is not installed. */
  | 'program_not_found'
  /** The tool id is not in the configuration (anymore). */
  | 'unknown_tool'
  /** More entries than the tool takes (`fileLimit`). */
  | 'too_many_files'
  /** More items than a command accepts (watched folders, dropped paths). */
  | 'too_many'
  /** A search pattern (regex, glob) is invalid (design 009). */
  | 'invalid_pattern'
  /** An archive is broken or uses an unsupported feature (design 016). */
  | 'archive_error'
  /** An archive entry would leave the target or is a link (zip slip, design 016 E3). */
  | 'unsafe_entry'
  /** An archive exceeds the limits (entries, size, ratio – zip bomb). */
  | 'archive_too_large'
  /** The archive is encrypted and no password is known (design 025 E4). */
  | 'archive_password_required'
  /** The known password does not fit. */
  | 'archive_password_wrong'
  | 'archive_read_only'
  | 'archive_busy'
  | 'invalid_menu'
  /** A file to import is no settings export (design 015). */
  | 'invalid_settings'
  /** Shell bar (design 021). */
  | 'shell_disabled'
  | 'shell_busy'
  | 'changed_since_listing'
  | 'invalid_command'
  | 'unquotable_name'
  /** A drag out of the window without a held mouse button (design 028 E2). */
  | 'drag_not_held'
  /** Symbolic links refused by the system; a relative link would miss the source (design 031 E9). */
  | 'link_not_permitted'
  | 'relative_link_impossible'
  /** A selected link was left unchanged (change attributes, design 024 E4). */
  | 'symlink_skipped'
  | 'scan_not_found'
  | 'scan_busy'
  /** Server connections (design 034). */
  | 'remote_not_connected'
  | 'remote_auth_failed'
  | 'remote_unreachable'
  | 'remote_timeout'
  | 'remote_connection_lost'
  | 'remote_host_key_changed'
  | 'remote_protocol'
  | 'remote_unsupported'
  | 'keychain_unavailable'
  | 'invalid_profile'
  | 'invalid_url'
  | 'unknown_profile'
  /** Duplicates (design 042): image not readable; kept file/copy changed since the search. */
  | 'unsupported_image'
  | 'duplicate_changed'
  | 'invalid_path'
  | 'no_home_directory'
  | 'io'
  /** Frontend-only: the Tauri runtime is not available (e.g. plain browser). */
  | 'no_backend'
  /** Frontend-only: the error had an unexpected shape. */
  | 'unknown';

export interface FsError {
  readonly code: FsErrorCode;
  readonly message: string;
  readonly path: string | null;
}

/**
 * A row of the file list: a directory entry, the synthetic ".." row (design 003 E1) or
 * the row of a file a download is writing ({@link arrivingRow}).
 */
export type ListRow = DirEntry & { readonly parentLink?: true; readonly arriving?: true };

export function parentRow(parentPath: string): ListRow {
  return {
    name: '..',
    path: parentPath,
    kind: 'directory',
    targetKind: null,
    size: null,
    modifiedMs: null,
    hidden: false,
    lossyName: false,
    parentLink: true,
  };
}

/**
 * Synthetic rows that are no entry of the file system (the aggregates of the
 * disk-usage view, design 033) have paths starting with NUL – never a real path,
 * never sent to Rust, never marked or selected.
 */
export const VIRTUAL_PATH_PREFIX = '\u0000';

export function isVirtualPath(path: string): boolean {
  return path.startsWith(VIRTUAL_PATH_PREFIX);
}

export function isParentRow(entry: DirEntry): boolean {
  return (entry as ListRow).parentLink === true;
}

/**
 * The row of a file a download job is writing: it has the file's future name, but there
 * is no such entry yet. Its path is virtual – it is never marked, never the cursor,
 * never the object of an action and never sent to Rust.
 */
export function arrivingRow(jobId: string, name: string): ListRow {
  return {
    name,
    path: `${VIRTUAL_PATH_PREFIX}arriving:${jobId}`,
    kind: 'file',
    targetKind: null,
    size: null,
    modifiedMs: null,
    hidden: false,
    lossyName: false,
    arriving: true,
  };
}

export function isArrivingRow(entry: DirEntry): boolean {
  return (entry as ListRow).arriving === true;
}

/** Result of `calc_dir_size` (Rust `dirsize.rs`). */
export interface DirSize {
  readonly files: number;
  readonly dirs: number;
  readonly bytes: number;
  readonly unreadable: number;
  readonly cancelled: boolean;
}

/** Result of `resolve_location`: a folder, plus the file to select if a file was typed. */
export interface Location {
  readonly dir: string;
  readonly select: string | null;
}

/**
 * Why a folder is not there (Rust `missing.rs`): `gone` = deleted or renamed, `volume` =
 * its drive is not connected, `network` = missing on a mounted network drive.
 */
export type MissingReason = 'gone' | 'volume' | 'network';

export interface MissingPath {
  readonly reason: MissingReason;
  /** Nearest ancestor that exists; null for `volume`. */
  readonly nearest: string | null;
  readonly nearestName: string | null;
  /** Name of the missing volume (`volume` only). */
  readonly volume: string | null;
}

export function isNavigableDir(entry: DirEntry): boolean {
  return (
    entry.kind === 'directory' || (entry.kind === 'symlink' && entry.targetKind === 'directory')
  );
}

/** Why a path needs a second confirmation (Rust `paths::Danger`). */
export type Danger = 'root' | 'home' | 'system';

/** Result of `check_paths`. */
export interface PathCheck {
  readonly path: string;
  readonly danger: Danger | null;
}
