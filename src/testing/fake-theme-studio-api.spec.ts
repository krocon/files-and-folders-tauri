import { describe, expect, it } from 'vitest';
import { RelayEvent } from '../app/core/themestudio/theme-studio.models';
import { FakeStudioRelay } from './fake-theme-studio-api';

describe('FakeStudioRelay', () => {
  it('connects both sides like the hub in Rust', async () => {
    const relay = new FakeStudioRelay();
    const main: RelayEvent[] = [];
    const studio: RelayEvent[] = [];
    expect(await relay.main.subscribe((e) => main.push(e))).toEqual({ peerPresent: false });
    expect(await relay.studio.subscribe((e) => studio.push(e))).toEqual({ peerPresent: true });
    expect(main).toEqual([{ type: 'peerReady' }]);
    await relay.main.hostSend({ type: 'language', language: 'de' });
    relay.askClose(true);
    expect(studio).toEqual([
      { type: 'host', msg: { type: 'language', language: 'de' } },
      { type: 'closeRequested', quit: true },
    ]);
    await relay.studio.send({ type: 'keepOpen' });
    await relay.studio.send({ type: 'end' });
    await relay.studio.close();
    expect(main.slice(1)).toEqual([
      { type: 'studio', msg: { type: 'end' } },
      { type: 'peerClosed' },
    ]);
  });
});
