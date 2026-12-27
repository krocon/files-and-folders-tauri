/**
 * How the page talks to the server (design 089 E2/E7), in place of Tauri's IPC: every command is
 * a `POST /api/<command>`, everything Rust would send through a `Channel` comes over one event
 * stream per page. The stream is read with `fetch`, not `EventSource`: only `fetch` can send the
 * header the server asks for.
 */

import { WEB_TEXTS } from './web-texts';

/** `lost`: the server no longer knows this page – only loading it again helps. */
export type Connection = 'online' | 'offline' | 'lost';

/** The server says something at least every 15 s; quiet for this long = the line is dead. */
export const SILENCE_MS = 40_000;
/**
 * A page in the background gives its stream back after a moment and asks now and then: a browser
 * opens six connections to a server at most, for all its tabs together. (Browsers slow the timers
 * of such pages down to one a minute; the server forgets a page after ten.)
 */
export const HIDE_AFTER_MS = 10_000;
export const POLL_MS = 20_000;
const FIRST_RETRY_MS = 500;
const LAST_RETRY_MS = 8_000;
/** The body of a call that may outlive the page (browsers allow 64 KiB for all of them). */
const KEEPALIVE_MAX = 32 * 1024;

/** Dialogs show the message as it is. */
function unreachable(status?: number) {
  const t = WEB_TEXTS;
  const message =
    status === 401
      ? t.password
      : status === 429
        ? t.wait
        : status === undefined
          ? t.noAnswer
          : t.badAnswer(status);
  return { code: 'server_unreachable', message, path: null };
}

const bytes = (text: string) => new TextEncoder().encode(text).length;

/** Random and new for every page load; `randomUUID` exists only on https pages. */
export function pageId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export class Transport {
  private readonly handlers = new Map<number, (data: unknown) => void>();
  private readonly listeners = new Set<(state: Connection) => void>();
  private nextChannel = 1;
  private lastSeq = 0;
  private state: Connection | null = null;
  private listening = false;
  private closed = false;
  /** Ends the running stream. */
  private abort: AbortController | null = null;
  /** Ends the pause before the next try. */
  private hurry: (() => void) | null = null;
  private lastByte = 0;
  /** The server knew this page: if it does not any more, it was restarted. */
  private known = false;
  private hidden = false;
  private hiding: ReturnType<typeof setTimeout> | undefined;

  constructor(
    private readonly send: typeof fetch = (...a) => fetch(...a),
    private readonly client = pageId(),
  ) {}

  onConnection(listener: (state: Connection) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  /** A new channel; its events go to `handler`. */
  channel(handler: (data: unknown) => void): number {
    const id = this.nextChannel++;
    this.handlers.set(id, handler);
    if (!this.listening) {
      this.listening = true;
      void this.listen();
    }
    return id;
  }

  async invoke<T>(command: string, args: unknown = {}): Promise<T> {
    const body = JSON.stringify(args);
    let answer: Response;
    try {
      answer = await this.send(this.url(`/api/${encodeURIComponent(command)}`), {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-fnf-request': '1',
          'x-fnf-client': this.client,
        },
        body,
        cache: 'no-store',
        // the last settings are saved while the page goes away
        keepalive: document.visibilityState === 'hidden' && bytes(body) < KEEPALIVE_MAX,
      });
    } catch {
      throw unreachable();
    }
    let value: unknown;
    try {
      value = await answer.json();
    } catch {
      throw unreachable(answer.status);
    }
    if (!answer.ok) {
      throw value;
    }
    return value as T;
  }

  /** The computer woke up or the page came to the front: look at the line now. */
  wake(): void {
    this.hurry?.();
    if (this.abort && Date.now() - this.lastByte > SILENCE_MS / 2) {
      this.abort.abort();
    }
  }

  /** The page is not seen any more, or again. */
  background(hidden: boolean): void {
    clearTimeout(this.hiding);
    if (hidden) {
      this.hiding = setTimeout(() => {
        this.hidden = true;
        this.abort?.abort();
      }, HIDE_AFTER_MS);
    } else if (this.hidden) {
      this.hidden = false;
      this.hurry?.();
    }
  }

  close(): void {
    this.closed = true;
    clearTimeout(this.hiding);
    this.hurry?.();
    this.abort?.abort();
  }

  /** Absolute: a page opened as `http://name:password@host` may not fetch relative addresses. */
  private url(path: string): string {
    return location.origin + path;
  }

  private set(state: Connection): void {
    if (this.state !== state) {
      this.state = state;
      this.listeners.forEach((l) => l(state));
    }
  }

  private async listen(): Promise<void> {
    let pause = FIRST_RETRY_MS;
    while (!this.closed) {
      const before = this.lastByte;
      const once = this.hidden;
      if ((await this.readStream(once)) === 'lost') {
        this.set('lost');
        return;
      }
      if (this.closed) {
        return;
      }
      if (this.hidden !== once) {
        continue; // seen again or not any more: the other way, at once
      }
      if (this.lastByte !== before) {
        pause = FIRST_RETRY_MS; // it had worked
        if (once) {
          await this.wait(POLL_MS);
          continue;
        }
      }
      this.set('offline');
      await this.wait(pause);
      pause = Math.min(pause * 2, LAST_RETRY_MS);
    }
  }

  private wait(ms: number): Promise<void> {
    return new Promise((resolve) => {
      const done = () => {
        clearTimeout(timer);
        this.hurry = null;
        resolve();
      };
      const timer = setTimeout(done, ms);
      this.hurry = done;
    });
  }

  /** One stream until it ends; `once` = only what there is now. */
  private async readStream(once: boolean): Promise<'lost' | 'ended'> {
    const abort = new AbortController();
    this.abort = abort;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const alive = () => {
      clearTimeout(quiet);
      quiet = setTimeout(() => abort.abort(), SILENCE_MS);
    };
    alive();
    try {
      const answer = await this.send(
        this.url(
          `/api/events?client=${this.client}&after=${this.lastSeq}` +
            (this.known ? '&known=1' : '') +
            (once ? '&once=1' : ''),
        ),
        { headers: { 'x-fnf-request': '1' }, cache: 'no-store', signal: abort.signal },
      );
      if (answer.status === 401) {
        return 'lost'; // asking again would open the browser's password box again and again
      }
      if (!answer.ok || !answer.body) {
        return 'ended';
      }
      const reader = answer.body.pipeThrough(new TextDecoderStream()).getReader();
      let text = '';
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          return 'ended';
        }
        this.lastByte = Date.now();
        this.known = true;
        alive();
        this.set('online');
        const parts = (text + value).split('\n\n');
        text = parts.pop()!;
        for (const part of parts) {
          if (!this.take(part)) {
            abort.abort();
            return 'lost';
          }
        }
      }
    } catch {
      return 'ended';
    } finally {
      clearTimeout(quiet);
      if (this.abort === abort) {
        this.abort = null;
      }
    }
  }

  /** One block of the stream; `false` = the server starts over with this page. */
  private take(block: string): boolean {
    if (block.startsWith('event: reset')) {
      return false;
    }
    if (!block.startsWith('data: ')) {
      return true; // a comment
    }
    const e = JSON.parse(block.slice(6)) as { seq: number; channel: number; data: unknown };
    if (e.seq <= this.lastSeq) {
      return true;
    }
    this.lastSeq = e.seq;
    try {
      this.handlers.get(e.channel)?.(e.data);
    } catch (err) {
      console.error(err);
    }
    return true;
  }
}

/** The one of this page. */
export const transport = new Transport();
