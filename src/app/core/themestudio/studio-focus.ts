import { Injectable, signal } from '@angular/core';

/**
 * Does the live colour editor's window have the keyboard focus (design 084 E21)? Set by
 * its host in the main window; the menu bar treats it like an open dialog. Kept apart
 * from the host, which is loaded only when the editor is used.
 */
@Injectable({ providedIn: 'root' })
export class StudioFocus {
  readonly focused = signal(false);
  /** The colour pointer is on: the app gets neither clicks nor keys, so no menu item either. */
  readonly pointing = signal(false);
}
