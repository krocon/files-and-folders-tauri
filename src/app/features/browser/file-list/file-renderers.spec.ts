import { AreaModelIf, SimpleDomService } from '@guiexpert/table';
import { DirEntry } from '../../../core/fs/fs.models';
import { dir, entry } from '../../../../testing/fs-fixtures';
import {
  arrivingText,
  arrivingTitle,
  attrsText,
  DateCellRenderer,
  iconFor,
  NameCellRenderer,
  SizeCellRenderer,
  sizeBarPercent,
  typeText,
} from './file-renderers';
import { DISPLAY } from '../../../core/settings/display';
import { afterEach } from 'vitest';
import { arrivingRow, parentRow } from '../../../core/fs/fs.models';
import { ArrivingProgress } from '../arriving-logic';

function render(
  renderer: { render: NameCellRenderer['render'] },
  row: DirEntry,
  value: unknown,
): HTMLDivElement {
  const cell = document.createElement('div');
  const areaModel = { getRowByIndex: () => row } as unknown as AreaModelIf;
  renderer.render(cell, 0, 0, 'body', areaModel, value, new SimpleDomService());
  return cell;
}

describe('file renderers', () => {
  it('renders the name as text – no HTML injection', () => {
    const name = '<img src=x onerror=alert(1)>.txt';
    const cell = render(new NameCellRenderer(), entry(name), name);
    expect(cell.querySelector('img')).toBeNull();
    expect(cell.querySelector('.fnf-name')?.textContent).toBe(name);
    expect(cell.querySelector('.fnf-icon')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows a check mark and a screen-reader hint for marked rows', () => {
    const cell = document.createElement('div');
    const areaModel = {
      getRowByIndex: () => entry('m'),
      isMarkedAt: () => true,
    } as unknown as AreaModelIf;
    new NameCellRenderer().render(cell, 0, 0, 'body', areaModel, 'm', new SimpleDomService());
    expect(cell.querySelector('.fnf-icon i')?.className).toBe('fa fa-check');
    expect(cell.querySelector('.ge-table-sr-only')?.textContent).toBe('marked, ');
  });

  it('gives the icon a colour class by file type, not to marked rows', () => {
    const icon = (row: DirEntry) =>
      render(new NameCellRenderer(), row, row.name).querySelector('.fnf-icon');
    expect(icon(dir('src'))?.classList.contains('fnf-icon-folder')).toBe(true);
    expect(icon(entry('film.mkv'))?.classList.contains('fnf-icon-video')).toBe(true);
    expect(icon(entry('plain.unknown'))?.className).toBe('fnf-icon');
    const cell = document.createElement('div');
    const areaModel = {
      getRowByIndex: () => entry('film.mkv'),
      isMarkedAt: () => true,
    } as unknown as AreaModelIf;
    new NameCellRenderer().render(cell, 0, 0, 'body', areaModel, 'm', new SimpleDomService());
    expect(cell.querySelector('.fnf-icon')?.className).toBe('fnf-icon');
  });

  it('renders unicode names unchanged', () => {
    const name = 'Übersicht März 日本語 😀.md';
    expect(render(new NameCellRenderer(), entry(name), name).textContent).toContain(name);
  });

  it('marks lossy names with a tooltip', () => {
    const cell = render(new NameCellRenderer(), entry('bad�', { lossyName: true }), 'bad�');
    expect(cell.getAttribute('title')).toContain('invalid characters');
  });

  it('shows <DIR> for folders and a formatted size for files', () => {
    expect(render(new SizeCellRenderer(), dir('d'), null).textContent).toBe('<DIR>');
    expect(render(new SizeCellRenderer(), entry('f', { size: 1536 }), 1536).textContent).toBe(
      '1.5 KB',
    );
    expect(render(new SizeCellRenderer(), dir('d'), null).querySelector('*')).toBeNull();
  });

  describe('size bars', () => {
    const sizeCell = (row: DirEntry, max: number, extra: object = {}): HTMLDivElement => {
      const cell = document.createElement('div');
      const areaModel = {
        getRowByIndex: () => row,
        maxSize: () => max,
        ...extra,
      } as unknown as AreaModelIf;
      new SizeCellRenderer().render(
        cell,
        0,
        0,
        'body',
        areaModel,
        row.size,
        new SimpleDomService(),
      );
      return cell;
    };
    const share = (cell: HTMLDivElement) => cell.style.getPropertyValue('--fnf-size-share');

    afterEach(() => DISPLAY.sizeBars.set(true));

    it('scales linearly: the largest size shown is 100 %, one decimal', () => {
      expect(sizeBarPercent(2048, 2048)).toBe(100);
      expect(sizeBarPercent(512, 2048)).toBe(25);
      expect(sizeBarPercent(1, 3)).toBe(33.3);
      // a row larger than the scale (stale maximum) never overflows the column
      expect(sizeBarPercent(4096, 2048)).toBe(100);
    });

    it('has no bar for unknown or empty sizes and without a scale', () => {
      expect(sizeBarPercent(null, 2048)).toBe(0);
      expect(sizeBarPercent(0, 2048)).toBe(0);
      expect(sizeBarPercent(10, 0)).toBe(0);
      expect(sizeBarPercent(10, Number.NaN)).toBe(0);
    });

    it('gives the size cell the share of the largest entry, the text stays', () => {
      const cell = sizeCell(entry('f', { size: 512 }), 2048);
      expect(cell.classList.contains('fnf-size-bar')).toBe(true);
      expect(share(cell)).toBe('25%');
      expect(cell.textContent).toBe('512 B');
      expect(cell.querySelector('*')).toBeNull();
    });

    it('draws folders only once their size is known, never ".."', () => {
      expect(sizeCell(dir('d'), 2048).classList.contains('fnf-size-bar')).toBe(false);
      expect(share(sizeCell(dir('d', { size: 1024 }), 2048))).toBe('50%');
      const up = { ...parentRow('/'), size: 2048 } as DirEntry;
      expect(sizeCell(up, 2048).classList.contains('fnf-size-bar')).toBe(false);
    });

    it('draws nothing when switched off (view.sizeBars)', () => {
      DISPLAY.sizeBars.set(false);
      const cell = sizeCell(entry('f', { size: 512 }), 2048);
      expect(cell.classList.contains('fnf-size-bar')).toBe(false);
      expect(share(cell)).toBe('');
      expect(cell.textContent).toBe('512 B');
    });

    it('leaves the bar away while the entry is being removed, also in a reused cell', () => {
      const row = entry('f', { size: 512, path: '/f' });
      const cell = sizeCell(row, 2048);
      const areaModel = {
        getRowByIndex: () => row,
        maxSize: () => 2048,
        removingOf: () => 0.5,
      } as unknown as AreaModelIf;
      cell.textContent = '';
      new SizeCellRenderer().render(cell, 0, 0, 'body', areaModel, 512, new SimpleDomService());
      expect(cell.classList.contains('fnf-size-bar')).toBe(false);
    });
  });

  describe('the row of a file a download is writing (view.downloadRows)', () => {
    const row = arrivingRow('j1', 'Film <b>.mp4');
    const sizeCell = (p: ArrivingProgress | undefined, cell = document.createElement('div')) => {
      const areaModel = {
        getRowByIndex: () => row,
        arrivingOf: () => p,
        maxSize: () => 1000,
      } as unknown as AreaModelIf;
      new SizeCellRenderer().render(cell, 0, 0, 'body', areaModel, null, new SimpleDomService());
      return cell;
    };
    const at = (bytesDone: number, bytesTotal: number): ArrivingProgress => ({
      percent: bytesTotal > 0 ? Math.floor((bytesDone / bytesTotal) * 100) : null,
      bytesDone,
      bytesTotal,
      processing: false,
    });

    it('has the sign of a download, its future name as text and a hint', () => {
      const cell = render(new NameCellRenderer(), row, row.name);
      expect(cell.querySelector('.fnf-icon i')?.className).toBe('fa fa-download');
      expect(cell.querySelector('.fnf-icon')?.className).toBe('fnf-icon');
      expect(cell.querySelector('.fnf-name')?.textContent).toBe('Film <b>.mp4');
      expect(cell.querySelector('b')).toBeNull();
      expect(cell.title).toBe('Being downloaded – not a file yet');
    });

    it('shows the percent on a bar of that share, the bytes in the tooltip', () => {
      const cell = sizeCell(at(1024 * 420, 1024 * 1000));
      expect(cell.textContent).toBe('42 %');
      expect(cell.classList.contains('fnf-arriving-bar')).toBe(true);
      expect(cell.style.getPropertyValue('--fnf-arriving-share')).toBe('42%');
      expect(cell.title).toBe('420 KB of 1000 KB');
      // never the size bar of an entry
      expect(cell.classList.contains('fnf-size-bar')).toBe(false);
    });

    it('shows the bytes so far and no bar while the total is unknown', () => {
      const cell = sizeCell(at(2048, 0));
      expect(cell.textContent).toBe('2.0 KB');
      expect(cell.classList.contains('fnf-arriving-bar')).toBe(false);
      expect(cell.title).toBe('2.0 KB so far');
      expect(arrivingText(at(0, 0))).toBe('0 B');
    });

    it('shows a spinner while ffmpeg works on what arrived', () => {
      const p = { ...at(10, 10), processing: true };
      const cell = sizeCell(p);
      expect(cell.querySelector('.fnf-size-spinner')).not.toBeNull();
      expect(cell.textContent).toBe('');
      expect(cell.classList.contains('fnf-arriving-bar')).toBe(false);
      expect(arrivingTitle(p)).toBe('Downloaded – being processed…');
    });

    it('drops the bar in a reused cell and stays empty once the download is gone', () => {
      const cell = sizeCell(at(5, 10));
      expect(cell.classList.contains('fnf-arriving-bar')).toBe(true);
      cell.replaceChildren();
      sizeCell(undefined, cell);
      expect(cell.classList.contains('fnf-arriving-bar')).toBe(false);
      expect(cell.textContent).toBe('');
    });
  });

  it('shows a spinner animation in size cell when directory size is being calculated', () => {
    const d = dir('d', { path: '/home/d' });
    const cell = document.createElement('div');
    const areaModel = {
      getRowByIndex: () => d,
      isCalculatingSize: (path: string) => path === '/home/d',
    } as unknown as AreaModelIf;
    new SizeCellRenderer().render(cell, 0, 0, 'body', areaModel, null, new SimpleDomService());
    expect(cell.querySelector('.fnf-size-spinner')).not.toBeNull();
    expect(cell.textContent).toBe('');
  });

  it('formats dates and leaves missing dates empty', () => {
    expect(render(new DateCellRenderer(), entry('f', { modifiedMs: 0 }), 0).textContent).not.toBe(
      '',
    );
    expect(render(new DateCellRenderer(), entry('f', { modifiedMs: null }), null).textContent).toBe(
      '',
    );
  });

  it('chooses icons per kind and extension', () => {
    expect(iconFor(dir('d'))).toBe('fa fa-folder');
    expect(iconFor(entry('l', { kind: 'symlink', targetKind: 'directory' }))).toBe('fa fa-folder');
    expect(iconFor(entry('l.pdf', { kind: 'symlink', targetKind: 'file' }))).toBe(
      'fa fa-file-pdf-o',
    );
    expect(iconFor(entry('l', { kind: 'symlink', targetKind: null }))).toBe('fa fa-chain-broken');
    expect(iconFor(entry('u', { kind: 'unknown' }))).toBe('fa fa-question-circle');
    expect(iconFor(entry('video.mp4'))).toBe('fa fa-file-video-o');
    expect(iconFor(entry('track.mp3'))).toBe('fa fa-file-audio-o');
    expect(iconFor(entry('f.unknown'))).toBe('fa fa-file-o');
  });

  // design 041 E2
  it('shows permissions (Unix) or attributes (Windows), nothing where they are unknown', () => {
    expect(attrsText(entry('a', { mode: 0o640 }))).toBe('rw-r-----');
    expect(attrsText(entry('a', { mode: 0o4755 }))).toBe('rwsr-xr-x');
    expect(attrsText(entry('a', { winAttrs: 0x21 }))).toBe('R--A');
    expect(attrsText(entry('a', { winAttrs: 0x6 }))).toBe('-HS-');
    expect(attrsText(entry('in-archive.txt'))).toBe('');
  });

  it('names the type: folder, link, the category of the file types, else the extension', () => {
    expect(typeText(dir('src'))).toBe('Folder');
    expect(typeText(entry('l', { kind: 'symlink', targetKind: 'directory' }))).toBe('Link');
    expect(typeText(entry('README'))).toBe('File');
    expect(typeText(entry('x.unknownext'))).toBe('UNKNOWNEXT');
    expect(typeText(entry('.bashrc'))).toBe('File');
    expect(typeText(parentRow('/'))).toBe('');
    // a known extension shows its category, whatever the case of the name
    const category = typeText(entry('film.MKV'));
    expect(category).not.toBe('MKV');
    expect(category).toBe(typeText(entry('film.mkv')));
  });

  it('renders any date of the entry; an unknown one stays empty', () => {
    const created = new DateCellRenderer((e) => e.createdMs ?? null);
    const known = render(created, entry('a', { createdMs: Date.UTC(2026, 0, 2, 3, 4) }), null);
    expect(known.textContent).toMatch(/2026/);
    expect(known.title).not.toBe('');
    const unknown = render(created, entry('a'), null);
    expect(unknown.textContent).toBe('');
    expect(unknown.title).toBe('');
  });
});
