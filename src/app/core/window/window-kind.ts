/** The windows of the app: the main window, the live colour editor (design 084 E1), text files (090). */
export type WindowKind = 'main' | 'theme-studio' | 'editor';

interface TauriInternals {
  readonly metadata?: { readonly currentWindow?: { readonly label?: unknown } };
}

/** Which window this page runs in – from the label Tauri puts into the page, no IPC. */
export function windowKind(scope: object = globalThis): WindowKind {
  const internals = (scope as { __TAURI_INTERNALS__?: TauriInternals }).__TAURI_INTERNALS__;
  const label = internals?.metadata?.currentWindow?.label;
  if (label === 'theme-studio') {
    return label;
  }
  return typeof label === 'string' && /^editor-\d+$/.test(label) ? 'editor' : 'main';
}
