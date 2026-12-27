import type { Platform } from '../app/core/actions/platform';

/**
 * Keys with which a browser loads the page again or leaves it. In the list the app has its own
 * use for them (F5 = copy); while a dialog is open or a field has the focus nobody took them, and
 * a second F5 after the copy dialog appeared threw everything away. `Mod+Shift+R` and the
 * buttons of the browser still work.
 */
export function keepBrowserKeys(target: Window, platform: Platform): () => void {
  const keep = (evt: KeyboardEvent) => {
    if (losesPage(evt, platform)) {
      evt.preventDefault();
    }
  };
  // first in line: a table or a dialog may keep the event to itself
  target.addEventListener('keydown', keep, true);
  return () => target.removeEventListener('keydown', keep, true);
}

function losesPage(e: KeyboardEvent, platform: Platform): boolean {
  const mac = platform === 'macos';
  if (e.key === 'F5') {
    return true;
  }
  const mod = mac ? e.metaKey && !e.ctrlKey : e.ctrlKey && !e.metaKey;
  if (mod && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'r') {
    return true;
  }
  const arrow = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
  if (!mac) {
    return arrow && e.altKey && !e.ctrlKey && !e.metaKey;
  }
  // ⌘← moves the caret in a text field: there it does not leave the page
  return mod && !e.altKey && (e.key === '[' || e.key === ']' || (arrow && !isTextField(e.target)));
}

/** Something is typed here. */
export function isTextField(target: EventTarget | null): boolean {
  if (target instanceof HTMLInputElement) {
    return !['button', 'checkbox', 'radio', 'submit', 'reset', 'range'].includes(target.type);
  }
  return (
    target instanceof HTMLTextAreaElement ||
    (target instanceof HTMLElement && target.isContentEditable === true)
  );
}
