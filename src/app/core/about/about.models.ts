/** Keep in sync with `AppInfo` in `src-tauri/src/about.rs` (design 017). */
export interface AppInfo {
  readonly name: string;
  /** From tauri.conf.json, which reads package.json (one source of truth). */
  readonly version: string;
  /** Cargo.toml – equal to `version` unless the versions drifted apart. */
  readonly crateVersion: string;
  readonly tauriVersion: string;
  /** `macos`, `windows`, `linux`, … */
  readonly os: string;
  /** `x86_64`, `aarch64`, … */
  readonly arch: string;
  readonly debug: boolean;
}

/** The pages the About dialog links to; keep in sync with `link_url` in `src-tauri/src/about.rs`. */
export const ABOUT_LINKS = {
  author: 'https://krocon.de',
  website: 'https://krocon.de/products/fnf',
  source: 'https://github.com/krocon/files-and-folders-tauri',
  table: 'https://gui.expert',
} as const;

export type AboutLink = keyof typeof ABOUT_LINKS;
