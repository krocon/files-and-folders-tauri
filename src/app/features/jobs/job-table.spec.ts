import { TestBed } from '@angular/core/testing';
import { AreaModelIf, SimpleDomService } from '@guiexpert/table';
import { vi } from 'vitest';
import { BarRenderer, JobTable } from './job-table';
import { JobRow } from './job-rows';

const row = (amount: string): JobRow => ({
  id: 'j1',
  state: 'queued',
  status: 'Waiting',
  finished: false,
  problem: false,
  amount,
  speed: '',
  percent: null,
  action: 'Delete',
  tooltip: 'Delete',
  current: '',
  buttons: [],
});

/**
 * Every repaint rebuilds all cells. A button replaced between mouse down and mouse up gets
 * no `click` – with a running task (10 repaints a second) most clicks were lost.
 */
describe('JobTable', () => {
  function setup() {
    TestBed.overrideComponent(JobTable, {
      set: {
        imports: [],
        template: '<button type="button" data-job="j1" data-slot="start"></button>',
      },
    });
    const fixture = TestBed.createComponent(JobTable);
    fixture.componentRef.setInput('rows', [row('1 GB')]);
    const api = { setRows: vi.fn(), repaintHard: vi.fn(), subscribe: vi.fn(() => () => undefined) };
    (fixture.componentInstance as unknown as { api: { set(a: unknown): void } }).api.set(api);
    fixture.detectChanges();
    api.setRows.mockClear();
    const host = fixture.nativeElement as HTMLElement;
    const button = host.querySelector('button')!;
    const setRows = (amount: string) => {
      fixture.componentRef.setInput('rows', [row(amount)]);
      fixture.detectChanges();
    };
    const tick = () => new Promise((r) => setTimeout(r));
    return { api, host, button, setRows, tick };
  }

  it('repaints at once while no button is pressed', () => {
    const { api, setRows } = setup();
    setRows('2 GB');
    expect(api.setRows).toHaveBeenCalledTimes(1);
  });

  it('holds new rows from pressing a button until after the click, then shows the latest', async () => {
    const { api, button, setRows, tick } = setup();
    button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    setRows('2 GB');
    setRows('3 GB');
    expect(api.setRows).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('pointerup'));
    // the click comes right after the release: still the same button
    expect(api.setRows).not.toHaveBeenCalled();
    await tick();
    expect(api.setRows).toHaveBeenCalledTimes(1);
    expect(api.setRows.mock.calls[0][0][0].amount).toBe('3 GB');
    setRows('4 GB');
    expect(api.setRows).toHaveBeenCalledTimes(2);
  });

  it('pressing elsewhere in the table does not hold anything', () => {
    const { api, host, setRows } = setup();
    host.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    setRows('2 GB');
    expect(api.setRows).toHaveBeenCalledTimes(1);
  });

  it.each(['pointercancel', 'blur'])('%s ends the hold', async (type) => {
    const { api, button, setRows, tick } = setup();
    button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    setRows('2 GB');
    window.dispatchEvent(new Event(type));
    await tick();
    expect(api.setRows).toHaveBeenCalledTimes(1);
  });

  it('the focus leaving another element does not end the hold (only the window losing it)', async () => {
    const { api, button, setRows, tick } = setup();
    button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    // pressing moves the focus: the blur of the old element passes the window in the capture phase
    button.dispatchEvent(new FocusEvent('blur'));
    await tick();
    setRows('2 GB');
    expect(api.setRows).not.toHaveBeenCalled();
    window.dispatchEvent(new Event('pointerup'));
    await tick();
    expect(api.setRows).toHaveBeenCalledTimes(1);
  });

  it('Space activates on key up: holds from key down to key up', async () => {
    const { api, button, setRows, tick } = setup();
    button.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    setRows('2 GB');
    expect(api.setRows).not.toHaveBeenCalled();
    window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ' }));
    await tick();
    expect(api.setRows).toHaveBeenCalledTimes(1);
  });
});

describe('BarRenderer', () => {
  function renderBar(overrides: Partial<JobRow>): HTMLDivElement {
    const cell = document.createElement('div');
    const data: JobRow = { ...row(''), ...overrides };
    const areaModel = { getRowByIndex: () => data } as unknown as AreaModelIf;
    new BarRenderer().render(cell, 0, 2, 'body', areaModel, data.percent, new SimpleDomService());
    return cell;
  }

  it('shows an empty track with an hourglass icon for waiting tasks (no indeterminate fill)', () => {
    const cell = renderBar({ state: 'queued', status: 'Waiting', percent: null });
    const track = cell.querySelector('.fnf-job-track');
    expect(track?.classList.contains('fnf-job-idle')).toBe(true);
    expect(track?.getAttribute('role')).toBe('img');
    expect(track?.getAttribute('aria-label')).toBe('Waiting');
    expect(track?.getAttribute('data-tip')).toBe('Waiting');
    expect(cell.querySelector('.fnf-job-fill')).toBeNull();
    const icon = cell.querySelector('i.fa-hourglass-o');
    expect(icon?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows an empty track with a pause icon when paused before any progress', () => {
    const cell = renderBar({ state: 'paused', status: 'Paused', percent: null });
    const track = cell.querySelector('.fnf-job-track');
    expect(track?.classList.contains('fnf-job-idle')).toBe(true);
    expect(track?.getAttribute('aria-label')).toBe('Paused');
    expect(cell.querySelector('.fnf-job-fill')).toBeNull();
    expect(cell.querySelector('i.fa-pause')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('keeps the determinate progress bar when paused with known progress', () => {
    const cell = renderBar({ state: 'paused', status: 'Paused', percent: 40 });
    const track = cell.querySelector('.fnf-job-track');
    expect(track?.getAttribute('role')).toBe('progressbar');
    expect(track?.getAttribute('aria-valuenow')).toBe('40');
    expect(cell.querySelector<HTMLElement>('.fnf-job-fill')?.style.width).toBe('40%');
    expect(cell.querySelector('.fnf-job-pct')?.textContent).toBe('40 %');
  });

  it('keeps the indeterminate bar while actively preparing or running with unknown total', () => {
    for (const state of ['planning', 'running'] as const) {
      const cell = renderBar({ state, status: state, percent: null });
      const track = cell.querySelector('.fnf-job-track');
      expect(track?.getAttribute('role')).toBe('progressbar');
      expect(cell.querySelector('.fnf-job-fill.fnf-job-indeterminate')).not.toBeNull();
      expect(cell.querySelector('i')).toBeNull();
    }
  });

  it('renders nothing for finished tasks without a percentage', () => {
    const cell = renderBar({ state: 'failed', status: 'Failed', finished: true, percent: null });
    expect(cell.querySelector('.fnf-job-track')).toBeNull();
  });
});
