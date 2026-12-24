/** The windows of the app: the main window and the live colour editor (design 084 E1). */
export type WindowKind = 'main' | 'theme-studio';

interface TauriInternals {
  readonly metadata?: { readonly currentWindow?: { readonly label?: unknown } };
}

/** Which window this page runs in – from the label Tauri puts into the page, no IPC. */
export function windowKind(scope: object = globalThis): WindowKind {
  const internals = (scope as { __TAURI_INTERNALS__?: TauriInternals }).__TAURI_INTERNALS__;
  return internals?.metadata?.currentWindow?.label === 'theme-studio' ? 'theme-studio' : 'main';
}
