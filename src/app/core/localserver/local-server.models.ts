/**
 * DTOs for the local loopback static web server. Keep in sync with
 * `src-tauri/src/local_server.rs`.
 */
export interface LocalServerInfo {
  readonly id: string;
  /** Served folder – opaque path from Rust. */
  readonly rootDir: string;
  /** Basename of `rootDir` for compact UI chips. */
  readonly folderName: string;
  readonly port: number;
  /** Base loopback URL (`http://127.0.0.1:<port>/`). */
  readonly url: string;
  /** Most recently opened URL on this server (e.g. `http://127.0.0.1:<port>/index.html`). */
  readonly lastUrl: string;
}
