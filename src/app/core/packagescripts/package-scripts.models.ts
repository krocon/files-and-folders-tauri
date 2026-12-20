import { DirEntry } from '../fs/fs.models';

/**
 * DTOs for reading a local `package.json`'s scripts. Keep in sync with
 * `src-tauri/src/package_scripts.rs`.
 */

export type PackageManagerKind = 'pnpm' | 'npm' | 'yarn' | 'bun';

export interface PackageScript {
  readonly name: string;
  readonly command: string;
}

export interface PackageScripts {
  readonly manifestPath: string;
  /** Parent folder of `package.json` – opaque path from Rust. */
  readonly cwd: string;
  /** Display label like `tool-commander/package.json`. */
  readonly label: string;
  readonly packageName?: string | null;
  readonly packageManager: PackageManagerKind;
  readonly scripts: readonly PackageScript[];
}

/** True when `entry` is a `package.json` file (or symlink pointing to a file). */
export function isPackageJsonEntry(entry: DirEntry): boolean {
  if (entry.lossyName) {
    return false;
  }
  const isFile = entry.kind === 'file' || (entry.kind === 'symlink' && entry.targetKind === 'file');
  return isFile && entry.name.toLowerCase() === 'package.json';
}
