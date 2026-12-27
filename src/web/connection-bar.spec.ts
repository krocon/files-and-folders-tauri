import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DialogService } from '../app/shared/dialog/dialog.service';
import { ConnectionBar, RELOAD, SHOW_AFTER_MS, TRANSPORT } from './connection-bar';
import type { Connection } from './transport';

describe('ConnectionBar', () => {
  let tell: (state: Connection) => void;
  let fixture: ComponentFixture<ConnectionBar>;
  const reload = vi.fn();
  const text = () => (fixture.nativeElement as HTMLElement).textContent!.trim();

  beforeEach(() => {
    vi.useFakeTimers();
    reload.mockReset();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: TRANSPORT,
          useValue: {
            onConnection: (l: typeof tell) => {
              tell = l;
              return () => undefined;
            },
          },
        },
        { provide: RELOAD, useValue: reload },
      ],
    });
    fixture = TestBed.createComponent(ConnectionBar);
    fixture.detectChanges();
  });
  afterEach(() => vi.useRealTimers());

  function now(state: Connection): void {
    tell(state);
    fixture.detectChanges();
  }

  it('says nothing about a short gap', () => {
    now('online');
    now('offline');
    vi.advanceTimersByTime(SHOW_AFTER_MS - 100);
    now('online');
    vi.advanceTimersByTime(SHOW_AFTER_MS);
    fixture.detectChanges();
    expect(text()).toBe('');
  });

  it('tells that the server does not answer, and goes when it does again', () => {
    now('online');
    now('offline');
    vi.advanceTimersByTime(SHOW_AFTER_MS);
    fixture.detectChanges();
    expect(text()).toContain('No connection to the server');
    now('online');
    expect(text()).toBe('');
    expect(reload).not.toHaveBeenCalled();
  });

  it('loads the page again after a restart of the server', () => {
    now('online');
    now('lost');
    expect(reload).toHaveBeenCalledOnce();
  });

  it('waits for the user while a dialog is open', () => {
    TestBed.inject(DialogService).show('copy-move');
    now('online');
    now('lost');
    expect(reload).not.toHaveBeenCalled();
    fixture.nativeElement.querySelector('button').click();
    expect(reload).toHaveBeenCalledOnce();
  });

  it('waits while the user is typing, in the list as well', () => {
    const input = document.createElement('input');
    document.body.append(input);
    input.focus();
    now('online');
    now('lost');
    expect(reload).not.toHaveBeenCalled();
    expect(text()).toContain('Reload');
    input.remove();
  });

  it('does not load again and again when the page never worked', () => {
    now('lost');
    expect(reload).not.toHaveBeenCalled();
    expect(text()).toContain('Reload');
  });
});
