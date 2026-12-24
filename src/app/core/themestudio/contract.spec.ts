// @ts-expect-error -- node types are not part of the app's tsconfig; vitest runs in node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HostMsg, RelayEvent, StudioMsg } from './theme-studio.models';

/** Every field of every message – the compiler keeps this list equal to the types. */
type Fields<M extends { type: string }> = {
  readonly [K in M['type']]: Readonly<Record<Exclude<keyof Extract<M, { type: K }>, 'type'>, true>>;
};
const STUDIO: Fields<StudioMsg> = {
  draft: { name: true, dark: true, tokens: true, dirty: true },
  patch: { tokens: true, dirty: true },
  pick: { mode: true, delayMs: true },
  editing: { token: true },
  flash: { token: true },
  save: { requestId: true, name: true, asCopy: true },
  keepOpen: {},
  end: {},
};
const HOST: Fields<HostMsg> = {
  init: {
    scheme: true,
    draft: true,
    takenNames: true,
    language: true,
    platform: true,
    pickShortcut: true,
  },
  pickState: { mode: true, countdownMs: true },
  picked: { purpose: true, items: true, selected: true },
  saved: { requestId: true, id: true, name: true },
  saveFailed: { requestId: true, message: true },
  language: { language: true },
};
const RELAY: Fields<RelayEvent> = {
  peerReady: {},
  peerClosed: {},
  closeRequested: { quit: true },
  studioFocus: { focused: true },
  studio: { msg: true },
  host: { msg: true },
};

describe('messages between the windows', () => {
  it('have the same types and fields as in Rust (messages.json)', () => {
    const fixture = JSON.parse(
      readFileSync('src-tauri/src/theme_studio/testdata/messages.json', 'utf8'),
    ) as Record<string, { type: string }[]>;
    for (const [side, fields] of Object.entries({ studio: STUDIO, host: HOST, relay: RELAY })) {
      const seen = Object.fromEntries(
        fixture[side].map((m) => [
          m.type,
          Object.keys(m)
            .filter((k) => k !== 'type')
            .sort(),
        ]),
      );
      const ours = Object.fromEntries(
        Object.entries(fields).map(([type, f]) => [type, Object.keys(f).sort()]),
      );
      expect(seen, side).toEqual(ours);
    }
  });
});
