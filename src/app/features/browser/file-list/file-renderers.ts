import {
  AreaIdent,
  AreaModelIf,
  CellRendererIf,
  DomServiceIf,
  RendererCleanupFnType,
} from '@guiexpert/table';
import {
  FILE_TYPES,
  iconColorGroupForEntry,
  iconFor,
  iconNameForEntry,
} from '../../../core/file-icon/file-icon.service';
import { DirEntry, isArrivingRow, isNavigableDir, isParentRow } from '../../../core/fs/fs.models';
import type { ArrivingProgress } from '../arriving-logic';
import { formatModified, formatSize } from '../../../shared/format';
import { DISPLAY } from '../../../core/settings/display';
import { TEXTS } from '../../workspace/texts';
import { modeString } from '../../preview/permissions';

export { iconFor };

/**
 * Plain-DOM renderers (no Angular) for the file list. File names are user data:
 * they are only ever written as text nodes, never as HTML.
 */

function isMarked(areaModel: AreaModelIf, rowIndex: number): boolean {
  const model = areaModel as AreaModelIf & { isMarkedAt?: (row: number) => boolean };
  return model.isMarkedAt?.(rowIndex) ?? false;
}

function rowOf(areaModel: AreaModelIf, rowIndex: number): DirEntry | undefined {
  return areaModel.getRowByIndex(rowIndex) as DirEntry | undefined;
}

/** Own renderers bypass the table's label div – `fnf-cell` gives the same inner spacing. */
function setText(cellDiv: HTMLDivElement, domService: DomServiceIf, text: string): void {
  domService.addClass(cellDiv, 'fnf-cell');
  domService.appendChild(cellDiv, domService.createText(text));
}

export class NameCellRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _columnIndex: number,
    _areaIdent: AreaIdent,
    areaModel: AreaModelIf,
    cellValue: unknown,
    domService: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const entry = rowOf(areaModel, rowIndex);
    domService.addClass(cellDiv, 'fnf-cell');
    const icon = domService.createElement<HTMLSpanElement>('span');
    domService.addClass(icon, 'fnf-icon');
    domService.setAttribute(icon, 'aria-hidden', 'true');
    const marked = isMarked(areaModel, rowIndex);
    if (marked) {
      const i = domService.createElement<HTMLElement>('i');
      domService.addClass(i, 'fa');
      domService.addClass(i, 'fa-check');
      domService.appendChild(icon, i);
    } else if (entry && isArrivingRow(entry)) {
      // not a file yet: the sign of a download instead of the icon of its type
      const i = domService.createElement<HTMLElement>('i');
      domService.addClass(i, 'fa');
      domService.addClass(i, 'fa-download');
      domService.appendChild(icon, i);
    } else if (entry) {
      const i = domService.createElement<HTMLElement>('i');
      domService.addClass(i, 'fa');
      domService.addClass(i, iconNameForEntry(entry));
      domService.appendChild(icon, i);
      const group = iconColorGroupForEntry(entry);
      if (group) {
        domService.addClass(icon, `fnf-icon-${group}`);
      }
    }
    domService.appendChild(cellDiv, icon);
    if (marked) {
      const srText = domService.createElement<HTMLSpanElement>('span');
      domService.addClass(srText, 'ge-table-sr-only');
      domService.appendChild(srText, domService.createText(TEXTS.marked));
      domService.appendChild(cellDiv, srText);
    }
    const name = domService.createElement<HTMLSpanElement>('span');
    domService.addClass(name, 'fnf-name');
    domService.appendChild(
      name,
      domService.createText(entry ? displayName(entry) : String(cellValue ?? '')),
    );
    domService.appendChild(cellDiv, name);
    if (entry?.lossyName) {
      domService.setAttribute(cellDiv, 'title', TEXTS.lossyName);
    } else if (entry && isArrivingRow(entry)) {
      domService.setAttribute(cellDiv, 'title', TEXTS.arriving.row);
    }
    return undefined;
  }
}

/** `42 %`, the bytes so far while the total is unknown, nothing while ffmpeg works. */
export function arrivingText(p: ArrivingProgress): string {
  if (p.processing) {
    return '';
  }
  return p.percent === null ? formatSize(p.bytesDone) : `${p.percent} %`;
}

/** The tooltip of the size cell of an arriving row. */
export function arrivingTitle(p: ArrivingProgress): string {
  if (p.processing) {
    return TEXTS.arriving.processing;
  }
  return p.bytesTotal > 0
    ? TEXTS.arriving.of(formatSize(p.bytesDone), formatSize(p.bytesTotal))
    : TEXTS.arriving.sofar(formatSize(p.bytesDone));
}

/**
 * The size cell of the row of a file a download is writing: a bar growing from the
 * left with the percent on it, a spinner while ffmpeg works on what arrived.
 */
function renderArriving(
  cellDiv: HTMLDivElement,
  domService: DomServiceIf,
  p: ArrivingProgress | undefined,
): void {
  domService.addClass(cellDiv, 'fnf-cell');
  if (!p) {
    return; // the download just ended: the row goes with the next listing
  }
  domService.setAttribute(cellDiv, 'title', arrivingTitle(p));
  if (p.processing) {
    const spinner = domService.createElement<HTMLSpanElement>('span');
    domService.addClass(spinner, 'fnf-size-spinner');
    domService.setAttribute(spinner, 'aria-label', TEXTS.arriving.processing);
    domService.setStyle(spinner, 'animation-delay', `-${Date.now() % 750}ms`);
    domService.appendChild(cellDiv, spinner);
    return;
  }
  if (p.percent !== null) {
    domService.addClass(cellDiv, 'fnf-arriving-bar');
    cellDiv.style.setProperty('--fnf-arriving-share', `${p.percent}%`);
  }
  const span = domService.createElement<HTMLSpanElement>('span');
  domService.addClass(span, 'fnf-arriving-progress');
  domService.appendChild(span, domService.createText(arrivingText(p)));
  domService.appendChild(cellDiv, span);
}

/**
 * The name as shown (design 015): folders as `[Name]`, files without extension –
 * if chosen in the settings. Sorting and operations keep the real name.
 */
export function displayName(entry: DirEntry): string {
  if (isParentRow(entry)) {
    return entry.name;
  }
  if (isNavigableDir(entry)) {
    return DISPLAY.folderBrackets() ? `[${entry.name}]` : entry.name;
  }
  if (DISPLAY.hideExtension()) {
    const dot = entry.name.lastIndexOf('.');
    if (dot > 0 && dot < entry.name.length - 1) {
      return entry.name.slice(0, dot);
    }
  }
  return entry.name;
}

/** Unix permissions as `rwxr-xr-x`, Windows attributes as letters (design 041 E2); '' if unknown. */
export function attrsText(entry: DirEntry): string {
  if (entry.mode !== undefined) {
    return modeString(entry.mode);
  }
  if (entry.winAttrs !== undefined) {
    const a = entry.winAttrs;
    // FILE_ATTRIBUTE_READONLY, _HIDDEN, _SYSTEM, _ARCHIVE
    return [
      a & 0x1 ? 'R' : '-',
      a & 0x2 ? 'H' : '-',
      a & 0x4 ? 'S' : '-',
      a & 0x20 ? 'A' : '-',
    ].join('');
  }
  return '';
}

/**
 * What kind of thing the entry is (design 041 E2), from what the listing has: folder,
 * link, the category of `filetypes.json`, else the extension in capitals.
 */
export function typeText(entry: DirEntry): string {
  if (isParentRow(entry)) {
    return '';
  }
  if (entry.kind === 'symlink') {
    return TEXTS.types.link;
  }
  if (isNavigableDir(entry)) {
    return TEXTS.types.folder;
  }
  const dot = entry.name.lastIndexOf('.');
  const ext = dot > 0 && dot < entry.name.length - 1 ? entry.name.slice(dot + 1) : '';
  if (ext === '') {
    return entry.kind === 'unknown' ? '' : TEXTS.types.file;
  }
  return FILE_TYPES().byExtension.get(ext.toLowerCase())?.label ?? ext.toUpperCase();
}

/** `<DIR>` for folders until their size was calculated (Space, design 003 E7); nothing for "..". */
export function sizeText(entry: DirEntry): string {
  if (isParentRow(entry)) {
    return '';
  }
  if (isNavigableDir(entry) && entry.size === null) {
    return '<DIR>';
  }
  return formatSize(entry.size);
}

/**
 * Width of the size bar in percent of the column (0–100, one decimal): linear, the
 * largest size shown is 100. 0 = no bar (unknown or empty, nothing to compare with).
 */
export function sizeBarPercent(size: number | null, max: number): number {
  if (size === null || !(size > 0) || !(max > 0)) {
    return 0;
  }
  return Math.round(Math.min(size / max, 1) * 1000) / 10;
}

function renderSizeSpinner(cellDiv: HTMLDivElement, domService: DomServiceIf): void {
  domService.addClass(cellDiv, 'fnf-cell');
  const spinner = domService.createElement<HTMLSpanElement>('span');
  domService.addClass(spinner, 'fnf-size-spinner');
  domService.setAttribute(spinner, 'aria-label', TEXTS.calculating(1));
  domService.setAttribute(spinner, 'title', TEXTS.calculating(1));
  domService.appendChild(cellDiv, spinner);
}

export class SizeCellRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _columnIndex: number,
    _areaIdent: AreaIdent,
    areaModel: AreaModelIf,
    _cellValue: unknown,
    domService: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const entry = rowOf(areaModel, rowIndex);
    // the table may hand in a cell it drew before (`rerenderCellContent` keeps the classes)
    cellDiv.classList.remove('fnf-size-bar', 'fnf-arriving-bar');
    if (entry) {
      const model = areaModel as AreaModelIf & {
        isCalculatingSize?: (path: string) => boolean;
        removingOf?: (path: string) => number | null | undefined;
        arrivingOf?: (path: string) => ArrivingProgress | undefined;
        maxSize?: () => number;
      };
      const removing = model.removingOf?.(entry.path);
      if (isArrivingRow(entry)) {
        renderArriving(cellDiv, domService, model.arrivingOf?.(entry.path));
      } else if (removing !== undefined) {
        // being removed (design 033 follow-up): the job's progress instead of the size
        domService.addClass(cellDiv, 'fnf-cell');
        domService.setAttribute(cellDiv, 'title', TEXTS.removing);
        const spinner = domService.createElement<HTMLSpanElement>('span');
        domService.addClass(spinner, 'fnf-size-spinner');
        domService.setAttribute(spinner, 'aria-hidden', 'true');
        // cells are drawn anew on every repaint: keep the turn in phase with the clock
        domService.setStyle(spinner, 'animation-delay', `-${Date.now() % 750}ms`);
        domService.appendChild(cellDiv, spinner);
        const span = domService.createElement<HTMLSpanElement>('span');
        domService.addClass(span, 'fnf-removing-progress');
        domService.appendChild(
          span,
          domService.createText(removing === null ? '…' : `${Math.floor(removing * 100)} %`),
        );
        domService.appendChild(cellDiv, span);
      } else if (
        isNavigableDir(entry) &&
        entry.size === null &&
        model.isCalculatingSize?.(entry.path)
      ) {
        renderSizeSpinner(cellDiv, domService);
      } else {
        setText(cellDiv, domService, sizeText(entry));
        if (DISPLAY.sizeBars() && !isParentRow(entry)) {
          // behind the text, growing from the right like the right-aligned number; the
          // colours are CSS (`.fnf-size-bar`), here only the share
          const percent = sizeBarPercent(entry.size, model.maxSize?.() ?? 0);
          if (percent > 0) {
            domService.addClass(cellDiv, 'fnf-size-bar');
            cellDiv.style.setProperty('--fnf-size-share', `${percent}%`);
          }
        }
      }
    }
    return undefined;
  }
}

/** A date of the entry in the chosen format; the tooltip has the seconds. */
export class DateCellRenderer implements CellRendererIf {
  constructor(
    private readonly value: (entry: DirEntry) => number | null = (entry) => entry.modifiedMs,
  ) {}

  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _columnIndex: number,
    _areaIdent: AreaIdent,
    areaModel: AreaModelIf,
    _cellValue: unknown,
    domService: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const entry = rowOf(areaModel, rowIndex);
    if (entry) {
      const ms = this.value(entry);
      setText(cellDiv, domService, formatModified(ms));
      cellDiv.title = ms !== null ? new Date(ms).toLocaleString() : '';
    }
    return undefined;
  }
}
