import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toFsError } from '../app/core/fs/fs-error';
import { Connection, HIDE_AFTER_MS, POLL_MS, SILENCE_MS, Transport } from './transport';

/** One event stream, written by the test. */
class Wire {
  private ctrl!: ReadableStreamDefaultController<Uint8Array>;
  readonly body = new ReadableStream<Uint8Array>({ start: (c) => (this.ctrl = c) });
  aborted = false;

  constructor(signal?: AbortSignal | null) {
    signal?.addEventListener('abort', () => {
      this.aborted = true;
      try {
        this.ctrl.error(new DOMException('aborted', 'AbortError'));
      } catch {
        // already closed
      }
    });
  }

  text(t: string): void {
    this.ctrl.enqueue(new TextEncoder().encode(t));
  }

  event(seq: number, channel: number, data: unknown): void {
    this.text(`data: ${JSON.stringify({ seq, channel, data })}\n\n`);
  }

  end(): void {
    this.ctrl.close();
  }
}

/** A server: answers calls from `reply`, opens a new {@link Wire} per event stream. */
class FakeServer {
  readonly calls: { url: string; init: RequestInit }[] = [];
  readonly wires: Wire[] = [];
  reply: () => Response | Promise<Response> = () => json(null);
  /** Answer of the event route; `null` = a stream. */
  streamReply: (() => Response) | null = null;

  readonly fetch = (async (input: RequestInfo | URL, init: RequestInit = {}) => {
    const url = String(input);
    this.calls.push({ url, init });
    if (url.includes('/api/events')) {
      if (this.streamReply) {
        return this.streamReply();
      }
      const wire = new Wire(init.signal);
      this.wires.push(wire);
      return new Response(wire.body);
    }
    return this.reply();
  }) as typeof fetch;

  streams(): string[] {
    return this.calls.map((c) => c.url).filter((u) => u.includes('/api/events'));
  }
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status });
}

const tick = () => vi.advanceTimersByTimeAsync(0);

describe('Transport', () => {
  let server: FakeServer;
  let t: Transport;
  let states: Connection[];

  beforeEach(() => {
    vi.useFakeTimers();
    server = new FakeServer();
    t = new Transport(server.fetch, 'a'.repeat(32));
    states = [];
    t.onConnection((s) => states.push(s));
  });

  afterEach(() => {
    t.close();
    vi.useRealTimers();
  });

  it('sends a call as JSON with the page id and returns the answer', async () => {
    server.reply = () => json({ path: '/mnt/user' });
    await expect(t.invoke('list_directory', { path: null })).resolves.toEqual({
      path: '/mnt/user',
    });
    const { url, init } = server.calls[0];
    expect(url).toBe(`${location.origin}/api/list_directory`);
    expect(init.method).toBe('POST');
    expect(init.body).toBe('{"path":null}');
    expect(init.headers).toMatchObject({
      'content-type': 'application/json',
      'x-fnf-request': '1',
      'x-fnf-client': 'a'.repeat(32),
    });
  });

  it('rejects with the FsError of the server', async () => {
    const e = { code: 'path_excluded', message: 'locked', path: '/mnt/user/system' };
    server.reply = () => json(e, 403);
    await expect(t.invoke('list_directory').catch(toFsError)).resolves.toEqual(e);
  });

  it('says that the server does not answer: no network, or a proxy without it', async () => {
    server.reply = () => Promise.reject(new TypeError('Failed to fetch'));
    await expect(t.invoke('x').catch(toFsError)).resolves.toMatchObject({
      code: 'server_unreachable',
    });
    server.reply = () => new Response('<h1>502</h1>', { status: 502 });
    await expect(t.invoke('x').catch(toFsError)).resolves.toMatchObject({
      code: 'server_unreachable',
    });
  });

  // dialogs show the message as it is (review 089 B #12)
  it('says in words why there is no answer', async () => {
    const said = async (reply: () => Response | Promise<Response>) => {
      server.reply = reply;
      return (await t.invoke('x').catch(toFsError)) as { message: string };
    };
    const none = await said(() => Promise.reject(new TypeError('Failed to fetch')));
    expect(none.message).toBe('No connection to the server.');
    const password = await said(() => new Response('password', { status: 401 }));
    expect(password.message).toContain('Reload the page');
    const wait = await said(() => new Response('slow down', { status: 429 }));
    expect(wait.message).toContain('Too many wrong passwords');
    const proxy = await said(() => new Response('<h1>502</h1>', { status: 502 }));
    expect(proxy.message).toBe('No connection to the server (HTTP 502).');
  });

  it('counts the bytes of a call that must outlive the page, not its letters', async () => {
    vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
    await t.invoke('x', { v: 'a'.repeat(20_000) });
    await t.invoke('x', { v: '漢'.repeat(20_000) });
    expect(server.calls.map((c) => c.init.keepalive)).toEqual([true, false]);
    vi.restoreAllMocks();
  });

  it('opens no stream before the first channel', async () => {
    await t.invoke('load_settings');
    expect(server.streams()).toEqual([]);
  });

  it('hands events to their channel, also when an event arrives in pieces', async () => {
    const a: unknown[] = [];
    const b: unknown[] = [];
    const first = t.channel((x) => a.push(x));
    const second = t.channel((x) => b.push(x));
    expect(second).not.toBe(first);
    await tick();
    expect(server.streams()).toEqual([
      `${location.origin}/api/events?client=${'a'.repeat(32)}&after=0`,
    ]);
    const wire = server.wires[0];
    wire.text(': hello\n\n');
    wire.event(1, first, { n: 1 });
    wire.text(`data: {"seq":2,"channel":${second},"da`);
    await tick();
    expect(b).toEqual([]);
    wire.text('ta":"ä"}\n\n: ping\n\n');
    wire.event(3, 99, 'nobody listens');
    await tick();
    expect(a).toEqual([{ n: 1 }]);
    expect(b).toEqual(['ä']);
  });

  it('goes on after the last event when the stream breaks, and skips repeated ones', async () => {
    const got: unknown[] = [];
    const ch = t.channel((x) => got.push(x));
    await tick();
    server.wires[0].event(1, ch, 'one');
    server.wires[0].event(2, ch, 'two');
    await tick();
    server.wires[0].end();
    await vi.advanceTimersByTimeAsync(1000);
    expect(server.streams()[1]).toContain('&after=2');
    server.wires[1].event(2, ch, 'two');
    server.wires[1].event(3, ch, 'three');
    await tick();
    expect(got).toEqual(['one', 'two', 'three']);
  });

  it('a handler that throws does not stop the others', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const got: unknown[] = [];
    const bad = t.channel(() => {
      throw new Error('boom');
    });
    const good = t.channel((x) => got.push(x));
    await tick();
    server.wires[0].event(1, bad, 1);
    server.wires[0].event(2, good, 2);
    await tick();
    expect(got).toEqual([2]);
    expect(error).toHaveBeenCalledOnce();
    error.mockRestore();
  });

  it('tells offline and online, and waits longer after every failure', async () => {
    t.channel(() => undefined);
    await tick();
    server.wires[0].text(': hello\n\n');
    await tick();
    expect(states).toEqual(['online']);
    server.streamReply = () => new Response('', { status: 502 });
    server.wires[0].end();
    await tick();
    expect(states).toEqual(['online', 'offline']);
    await vi.advanceTimersByTimeAsync(60_000);
    const tries = server.streams().length;
    expect(tries).toBeGreaterThan(4);
    expect(tries).toBeLessThan(14);
    server.streamReply = null;
    await vi.advanceTimersByTimeAsync(10_000);
    server.wires.at(-1)!.text(': hello\n\n');
    await tick();
    expect(states).toEqual(['online', 'offline', 'online']);
  });

  it('is lost after "reset" – the subscriptions are gone – and tries no more', async () => {
    t.channel(() => undefined);
    await tick();
    server.wires[0].text('event: reset\ndata: {}\n\n');
    server.wires[0].end();
    await vi.advanceTimersByTimeAsync(60_000);
    expect(states.at(-1)).toBe('lost');
    expect(server.streams()).toHaveLength(1);
  });

  it('is lost when the password does not fit any more', async () => {
    server.streamReply = () => new Response('', { status: 401 });
    t.channel(() => undefined);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(states).toEqual(['lost']);
    expect(server.streams()).toHaveLength(1);
  });

  // after a restart the server would take a page that never heard anything for a new one
  it('says that it had a stream before', async () => {
    t.channel(() => undefined);
    await tick();
    expect(server.streams()[0]).not.toContain('known');
    server.wires[0].text(': hello\n\n');
    await tick();
    server.wires[0].end();
    await vi.advanceTimersByTimeAsync(1000);
    expect(server.streams()[1]).toContain('&after=0&known=1');
  });

  describe('in the background', () => {
    const hidden = async () => {
      t.background(true);
      await vi.advanceTimersByTimeAsync(HIDE_AFTER_MS);
    };

    it('gives its connection back and asks now and then', async () => {
      const got: unknown[] = [];
      const ch = t.channel((x) => got.push(x));
      await tick();
      server.wires[0].text(': hello\n\n');
      await tick();
      await hidden();
      expect(server.wires[0].aborted).toBe(true);
      expect(server.streams()).toHaveLength(2);
      expect(server.streams()[1]).toContain('&once=1');
      server.wires[1].text(': hello\n\n');
      server.wires[1].event(1, ch, 'one');
      server.wires[1].end();
      await vi.advanceTimersByTimeAsync(POLL_MS - 1000);
      expect(got).toEqual(['one']);
      expect(server.streams()).toHaveLength(2);
      await vi.advanceTimersByTimeAsync(1000);
      expect(server.streams()).toHaveLength(3);
      expect(server.streams()[2]).toContain('&after=1&known=1&once=1');
      expect(states).toEqual(['online']);
    });

    it('has a stream again as soon as it is seen', async () => {
      t.channel(() => undefined);
      await tick();
      await hidden();
      server.wires[1].text(': hello\n\n');
      server.wires[1].end();
      await tick();
      t.background(false);
      await tick();
      expect(server.streams()).toHaveLength(3);
      expect(server.streams()[2]).not.toContain('once');
      server.wires[2].text(': hello\n\n');
      await vi.advanceTimersByTimeAsync(5000);
      expect(server.wires[2].aborted).toBe(false);
      expect(states).toEqual(['online']);
    });

    it('keeps its stream when it was away for a moment only', async () => {
      t.channel(() => undefined);
      await tick();
      server.wires[0].text(': hello\n\n');
      t.background(true);
      await vi.advanceTimersByTimeAsync(HIDE_AFTER_MS / 2);
      t.background(false);
      await vi.advanceTimersByTimeAsync(HIDE_AFTER_MS);
      expect(server.streams()).toHaveLength(1);
      expect(server.wires[0].aborted).toBe(false);
    });

    it('notices there as well that the server is gone, or was restarted', async () => {
      t.channel(() => undefined);
      await tick();
      server.wires[0].text(': hello\n\n');
      await tick();
      await hidden();
      server.wires[1].text(': hello\n\n');
      server.wires[1].end();
      server.streamReply = () => new Response('', { status: 502 });
      await vi.advanceTimersByTimeAsync(POLL_MS);
      expect(states).toEqual(['online', 'offline']);
      server.streamReply = null;
      await vi.advanceTimersByTimeAsync(10_000);
      server.wires.at(-1)!.text('event: reset\ndata: {}\n\n');
      await tick();
      expect(states.at(-1)).toBe('lost');
    });
  });

  it('does not trust a silent stream', async () => {
    t.channel(() => undefined);
    await tick();
    server.wires[0].text(': hello\n\n');
    await vi.advanceTimersByTimeAsync(SILENCE_MS - 1000);
    server.wires[0].text(': ping\n\n');
    await vi.advanceTimersByTimeAsync(SILENCE_MS - 1000);
    expect(server.streams()).toHaveLength(1);
    await vi.advanceTimersByTimeAsync(5000);
    expect(server.wires[0].aborted).toBe(true);
    expect(server.streams()).toHaveLength(2);
  });

  it('wake() tries at once after sleep instead of waiting', async () => {
    t.channel(() => undefined);
    await tick();
    server.streamReply = () => new Response('', { status: 502 });
    server.wires[0].end();
    await vi.advanceTimersByTimeAsync(30_000);
    const before = server.streams().length;
    server.streamReply = null;
    t.wake();
    await tick();
    expect(server.streams()).toHaveLength(before + 1);
  });
});
