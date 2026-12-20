import { inject, Injectable, signal } from '@angular/core';
import { DirEntry } from '../../core/fs/fs.models';
import { McpGuardService } from '../../core/mcp/mcp-guard.service';
import { PackageScriptsApi } from '../../core/packagescripts/package-scripts-api';
import {
  isPackageJsonEntry,
  PackageScripts,
} from '../../core/packagescripts/package-scripts.models';
import { DialogService } from '../../shared/dialog/dialog.service';
import { TerminalStore } from '../terminal/terminal.store';

/**
 * Root store for the `package.json` scripts popup: reads scripts from Rust when
 * opening a local `package.json`, falls back to normal opening if none exist or
 * reading fails, and runs the chosen script in the built-in terminal.
 */
@Injectable({ providedIn: 'root' })
export class PackageScriptsStore {
  private readonly api = inject(PackageScriptsApi);
  private readonly dialogs = inject(DialogService);
  private readonly terminal = inject(TerminalStore);
  private readonly mcpGuard = inject(McpGuardService);

  readonly current = signal<PackageScripts | null>(null);
  readonly terminalEnabled = this.terminal.enabled;

  private openNormally: (() => Promise<void>) | null = null;
  private openSeq = 0;

  /**
   * Attempts to show the scripts popup for a local `package.json`.
   * Returns `true` when the popup took over (or a newer request superseded this one),
   * and `false` when the caller should fall back to opening the file normally.
   */
  async open(entry: DirEntry, fallback: () => Promise<void>): Promise<boolean> {
    if (!isPackageJsonEntry(entry) || this.mcpGuard.locked()) {
      return false;
    }
    const seq = ++this.openSeq;
    let info: PackageScripts;
    try {
      info = await this.api.read(entry.path);
    } catch {
      return false;
    }
    if (seq !== this.openSeq || this.mcpGuard.locked()) {
      return true;
    }
    if (info.scripts.length === 0) {
      return false;
    }
    this.current.set(info);
    this.openNormally = fallback;
    this.dialogs.show('package-scripts');
    return true;
  }

  /** Runs `scriptName` in the built-in terminal in `package.json`'s folder and closes the popup. */
  runScript(scriptName: string): void {
    const info = this.current();
    if (!info || !this.terminal.enabled()) {
      return;
    }
    this.openSeq++;
    this.current.set(null);
    this.openNormally = null;
    this.dialogs.close({ restoreFocus: false });
    this.terminal.runPackageScript(info.manifestPath, info.cwd, scriptName);
  }

  /** Closes the popup and opens `package.json` with the default application. */
  openFile(): void {
    const fallback = this.openNormally;
    this.openSeq++;
    this.current.set(null);
    this.openNormally = null;
    this.dialogs.close();
    if (fallback) {
      void fallback();
    }
  }

  close(): void {
    this.openSeq++;
    this.current.set(null);
    this.openNormally = null;
    this.dialogs.close();
  }
}
