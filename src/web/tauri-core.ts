/**
 * Stands in for `@tauri-apps/api/core` in the browser version (`paths` in `tsconfig.web.json`):
 * the facades in `app/core/` stay as they are and reach the server instead of the Rust part of
 * the desktop app. Only what they import exists here.
 */
import { transport } from './transport';

/** What Rust calls a `Channel`: the argument travels as its number, events come back by it. */
export class Channel<T = unknown> {
  onmessage: (message: T) => void;
  readonly id: number;

  constructor(onmessage?: (message: T) => void) {
    this.onmessage = onmessage ?? (() => undefined);
    this.id = transport.channel((data) => this.onmessage(data as T));
  }

  toJSON(): string {
    return `__CHANNEL__:${this.id}`;
  }
}

export function invoke<T>(command: string, args?: Record<string, unknown>): Promise<T> {
  return transport.invoke<T>(command, args);
}

const ROUTES: Readonly<Record<string, string>> = { fnfpreview: '/preview/', fnfthumb: '/thumb/' };

/** The address of an image; the desktop app has a URL scheme for each kind. */
export function convertFileSrc(path: string, protocol = ''): string {
  const route = ROUTES[protocol];
  if (!route) {
    throw new Error(`no route for the scheme "${protocol}"`);
  }
  return route + encodeURIComponent(path);
}

/** "There is a backend" – that is what the facades ask. */
export function isTauri(): boolean {
  return true;
}
