import { computed, inject, Injectable, signal } from '@angular/core';
import { SettingsStore } from '../settings/settings.store';
import { guessLayout, layoutEvidence, LayoutId } from './keyboard-layout';
import type { KeyEventLike } from './shortcut';

/** Chromium only, and only on a secure page (https, localhost, the app itself). */
interface LayoutNavigator {
  readonly keyboard?: { getLayoutMap?(): Promise<ReadonlyMap<string, string>> };
}

/**
 * Which keyboard is drawn (design 092 E5): the one chosen in the settings, else the one a typed key
 * proves, else what the browser says, else what the language suggests. Of the keys typed only the
 * layout is remembered, and only until the app ends.
 */
@Injectable({ providedIn: 'root' })
export class KeyboardLayoutStore {
  private readonly settings = inject(SettingsStore);
  private readonly typed = signal<LayoutId | null>(null);
  private readonly told = signal<LayoutId | null>(null);

  readonly layout = computed<LayoutId>(() => {
    const chosen = this.settings.get('keyboard.layout');
    return chosen === 'auto' ? this.found() : chosen;
  });
  /** What "Automatic" means now. */
  readonly found = computed<LayoutId>(
    () =>
      this.typed() ??
      this.told() ??
      guessLayout([this.settings.language(), ...(navigator.languages ?? [])]),
  );

  /** Every key press comes by here (`KeyboardDispatcher`). */
  observe(evt: KeyEventLike): void {
    const layout = layoutEvidence(evt);
    if (layout) {
      this.typed.set(layout);
    }
  }

  async ask(): Promise<void> {
    try {
      const map = await (navigator as LayoutNavigator).keyboard?.getLayoutMap?.();
      const key = map?.get('KeyY');
      this.told.set(key ? layoutEvidence({ key, code: 'KeyY' } as KeyEventLike) : null);
    } catch {
      // not allowed here: the language has to do
    }
  }
}
