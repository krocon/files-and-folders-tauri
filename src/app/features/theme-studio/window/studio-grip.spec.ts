import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { FakeStudioRelay } from '../../../../testing/fake-theme-studio-api';
import { ThemeStudioApi } from '../../../core/themestudio/theme-studio-api';
import { StudioGrip } from './studio-grip';

const settle = () => new Promise((r) => setTimeout(r));

describe('StudioGrip', () => {
  let relay: FakeStudioRelay;
  let grip: HTMLElement;

  beforeEach(() => {
    relay = new FakeStudioRelay();
    TestBed.configureTestingModule({
      providers: [{ provide: ThemeStudioApi, useValue: relay.studio }],
    });
    const fixture = TestBed.createComponent(StudioGrip);
    fixture.detectChanges();
    grip = fixture.nativeElement as HTMLElement;
    document.body.append(grip);
  });

  const pointer = (type: string, screenY: number, more: PointerEventInit = {}) =>
    grip.dispatchEvent(
      new PointerEvent(type, { bubbles: true, cancelable: true, screenY, ...more }),
    );
  const key = (k: string, more: KeyboardEventInit = {}) =>
    grip.dispatchEvent(
      new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...more }),
    );

  it('makes the window as much taller as it is pulled down', async () => {
    const start = window.innerHeight;
    pointer('pointermove', 900);
    pointer('pointerdown', 700);
    pointer('pointermove', 750);
    await settle();
    pointer('pointermove', 690);
    pointer('pointerup', 690);
    await settle();
    pointer('pointermove', 950);
    await settle();
    expect(relay.heights).toEqual([start + 50, start - 10]);
  });

  it('only the last of many moves counts while the window is still busy', async () => {
    const start = window.innerHeight;
    pointer('pointerdown', 700);
    for (let y = 701; y <= 720; y++) {
      pointer('pointermove', y);
    }
    pointer('pointerup', 720);
    await settle();
    expect(relay.heights).toEqual([start + 1, start + 20]);
  });

  it('the right button does nothing, a double click takes all the room there is', async () => {
    pointer('pointerdown', 700, { button: 2 });
    pointer('pointermove', 800);
    await settle();
    expect(relay.heights).toEqual([]);
    grip.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    await settle();
    expect(relay.heights).toEqual([100_000]);
  });

  it('works with keys', async () => {
    const start = window.innerHeight;
    expect(grip.getAttribute('role')).toBe('separator');
    expect(grip.tabIndex).toBe(0);
    key('ArrowDown');
    await settle();
    key('ArrowUp', { shiftKey: true });
    await settle();
    key('End');
    await settle();
    key('Home');
    await settle();
    key('ArrowDown', { metaKey: true });
    await settle();
    expect(relay.heights).toEqual([start + 40, start - 10, 100_000, 0]);
  });
});
