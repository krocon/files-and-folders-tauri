import { describe, expect, it } from 'vitest';
import { windowKind } from './window-kind';

const withLabel = (label: unknown) => ({
  __TAURI_INTERNALS__: { metadata: { currentWindow: { label } } },
});

describe('windowKind', () => {
  it('knows the window of the live colour editor by its label', () => {
    expect(windowKind(withLabel('theme-studio'))).toBe('theme-studio');
  });

  it('is the main window otherwise – also in a browser and with a strange label', () => {
    for (const scope of [{}, { __TAURI_INTERNALS__: {} }, withLabel('main'), withLabel('x')]) {
      expect(windowKind(scope)).toBe('main');
    }
  });
});
