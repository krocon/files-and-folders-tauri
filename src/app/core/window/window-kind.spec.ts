import { describe, expect, it } from 'vitest';
import { windowKind } from './window-kind';

const withLabel = (label: unknown) => ({
  __TAURI_INTERNALS__: { metadata: { currentWindow: { label } } },
});

describe('windowKind', () => {
  it('knows the window of the live colour editor by its label', () => {
    expect(windowKind(withLabel('theme-studio'))).toBe('theme-studio');
  });

  it('knows the windows of the built-in editor (design 090)', () => {
    expect(windowKind(withLabel('editor-1'))).toBe('editor');
    expect(windowKind(withLabel('editor-27'))).toBe('editor');
    for (const label of ['editor-', 'editor-x', 'editor', 'my-editor-1', 'editor-1 ']) {
      expect(windowKind(withLabel(label)), label).toBe('main');
    }
  });

  it('is the main window otherwise – also in a browser and with a strange label', () => {
    for (const scope of [{}, { __TAURI_INTERNALS__: {} }, withLabel('main'), withLabel('x')]) {
      expect(windowKind(scope)).toBe('main');
    }
  });
});
