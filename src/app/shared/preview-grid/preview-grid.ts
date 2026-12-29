import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
  OnInit,
  output,
  signal,
  untracked,
} from '@angular/core';
import { TableSignalComponent } from '@guiexpert/angular-table';
import {
  AreaIdent,
  AreaModelIf,
  AreaModelObjectArrayWithColumndefs,
  CellRendererIf,
  ColumnDef,
  ColumnDefIf,
  DomServiceIf,
  RendererCleanupFnType,
  SelectionModel,
  Size,
  TableApi,
  TableFactory,
  TableModelIf,
  TableOptions,
  TableOptionsIf,
} from '@guiexpert/table';
import { TIP_ATTR } from '../tooltip/tips';

const ROW_HEIGHT = 24;
const px = (v: number) => new Size(v, 'px');

/** A column of the grid: `width` in px, or `null` = takes the rest (weight 1). */
export interface GridColumn {
  readonly property: string;
  readonly label: string;
  /** At least so wide: a longer label or one of `words` in another language widens the column. */
  readonly width: number | null;
  /** The few words the cells show ("goes", "stays"), so that none of them is cut. */
  readonly words?: readonly string[];
  readonly align?: 'start' | 'end';
  /** The cells carry their full text as `data-tip` (shown by `[appTips]` around the grid). */
  readonly tooltip?: boolean;
}

/** Padding of a cell on both sides and its border (ge-table-theme.css). */
const CELL_SPACE = 22;

/** Width of a fixed column: `width`, or what its label and words need (design 091). */
export function fixedWidth(column: GridColumn, measure: (text: string) => number): number {
  const needed = [column.label, ...(column.words ?? [])]
    .filter((text) => text !== '')
    .map((text) => Math.ceil(measure(text)) + CELL_SPACE);
  return Math.max(column.width ?? 0, ...needed);
}

/** Row class per row (e.g. `fnf-mr-error`, `fnf-mr-unchanged` from the table theme). */
export type RowClassFn<T> = (row: T) => string | null;
/** Class of one cell: the row and the `property` of its column. */
export type CellClassFn<T> = (row: T, column: string) => string | null;

/** One cut line with its full text as tooltip – a text node, never markup. */
export class TipCellRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    _rowIndex: number,
    _columnIndex: number,
    _area: AreaIdent,
    _areaModel: AreaModelIf,
    value: unknown,
    dom: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    dom.addClass(cellDiv, 'fnf-cell');
    const text = String(value ?? '');
    const span = dom.createElement<HTMLSpanElement>('span');
    dom.addClass(span, 'fnf-cell-tip');
    dom.appendChild(span, dom.createText(text));
    dom.setAttribute(span, TIP_ATTR, text);
    dom.appendChild(cellDiv, span);
    return undefined;
  }
}

class GridBodyModel<T> extends AreaModelObjectArrayWithColumndefs<T> {
  constructor(
    columnDefs: ColumnDefIf[],
    private readonly rowClass: () => RowClassFn<T> | null,
    private readonly activeIndex: () => number,
    private readonly cellClass: () => CellClassFn<T> | null = () => null,
  ) {
    super('body', [], columnDefs, ROW_HEIGHT);
  }

  override getCustomClassesAt(rowIndex: number, columnIndex: number): string[] {
    const row = this.getRowByIndex(rowIndex) as T | undefined;
    if (row === undefined) {
      return []; // G13: never ask the core for a missing row
    }
    const classes = super.getCustomClassesAt(rowIndex, columnIndex);
    const extra = this.rowClass()?.(row);
    if (extra) {
      classes.push(extra);
    }
    const property = this.columnDefs[columnIndex]?.property;
    const cell = property === undefined ? null : this.cellClass()?.(row, String(property));
    if (cell) {
      classes.push(cell);
    }
    if (rowIndex === this.activeIndex()) {
      classes.push('fnf-grid-active');
    }
    return classes;
  }
}

/**
 * Read-only GuiExpert Table for previews (design 008 E5): columns and row
 * class as inputs, the model is built once (columns are read on creation),
 * new rows are swapped in with `setRows` + `repaintHard`. Cell texts are
 * rendered as text by the core – file names never go into `innerHTML`.
 */
@Component({
  selector: 'app-preview-grid',
  imports: [TableSignalComponent],
  template: `
    @if (model) {
      <guiexpert-table-signal
        class="table"
        [tableModel]="model"
        [tableOptions]="options"
        [(tableApi)]="api"
      />
    }
  `,
  styles: `
    :host {
      display: flex;
      flex: 1;
      min-height: 0;
      min-width: 0;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      overflow: hidden;
      /* = defaultRowHeights: text vertically centred (ge-table-theme.css) */
      --fnf-row-height: 24px;
      --fnf-header-height: 26px;
    }
    .table {
      display: block;
      flex: 1;
      width: 100%;
      height: 100%;
      min-height: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewGrid<T extends object> implements OnInit {
  readonly columns = input.required<readonly GridColumn[]>();
  readonly rows = input.required<readonly T[]>();
  readonly rowClass = input<RowClassFn<T> | null>(null);
  /** Class of single cells (e.g. one coloured word), in addition to the row class. */
  readonly cellClass = input<CellClassFn<T> | null>(null);
  /** Id of the element that labels the grid. */
  readonly labelledBy = input<string | null>(null);
  /** Highlighted row (a list driven from an input field, design 009 folder finder); -1 = none. */
  readonly activeIndex = input<number>(-1);
  /** Click on a body row (displayed index) and the `property` of the clicked column. */
  readonly rowClick = output<{ index: number; clickCount: number; column: string | null }>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected options: TableOptionsIf = new TableOptions();
  protected model: TableModelIf | null = null;
  /** Set by `<guiexpert-table-signal>`; `undefined` before the table exists and after it is gone. */
  protected readonly api = signal<TableApi | undefined>(undefined);

  constructor() {
    // core event, not the debounced output: every click with its clickCount
    effect((onCleanup) => {
      const api = this.api();
      if (!api) {
        return;
      }
      const unsubscribe = api.subscribe({
        onMouseClicked: (evt) => {
          if (evt.areaIdent === 'body' && evt.rowIndex >= 0) {
            this.rowClick.emit({
              index: evt.rowIndex,
              clickCount: evt.clickCount,
              column: this.columns()[evt.columnIndex]?.property ?? null,
            });
          }
        },
      });
      onCleanup(unsubscribe);
    });
    effect(() => {
      const api = this.api();
      const rows = this.rows();
      if (api) {
        untracked(() => {
          api.setRows([...rows]);
          api.repaintHard();
        });
      }
    });
    effect(() => {
      const api = this.api();
      const index = this.activeIndex();
      untracked(() => {
        if (api && index >= 0) {
          api.ensureRowIsVisible(index);
        }
        api?.repaint();
      });
    });
  }

  /** Text width in the font of the cells; 0 without a canvas (tests): the fixed widths stay. */
  private measureText(): (text: string) => number {
    const ctx = document.createElement('canvas').getContext?.('2d');
    if (!ctx) {
      return () => 0;
    }
    const style = getComputedStyle(this.host.nativeElement);
    // the header is semi-bold: measured like that, a cell always fits too
    ctx.font = `600 ${style.fontSize} ${style.fontFamily}`;
    return (text) => ctx.measureText(text).width;
  }

  /** Inputs are set now – the model is built once, before the first render. */
  ngOnInit(): void {
    const measure = this.measureText();
    const columnDefs = this.columns().map((c) => {
      const align = [c.align === 'end' ? 'ge-table-text-align-end' : 'ge-table-text-align-start'];
      return ColumnDef.create({
        property: c.property,
        headerLabel: c.label,
        width: c.width === null ? new Size(1, 'weight') : px(fixedWidth(c, measure)),
        minWidth: c.width === null ? px(140) : undefined,
        headerClasses: align,
        bodyClasses: align,
        ...(c.tooltip ? { bodyRenderer: new TipCellRenderer() } : {}),
      });
    });
    this.options = {
      ...new TableOptions(),
      defaultRowHeights: { header: 26, body: ROW_HEIGHT, footer: 0 },
      hoverColumnVisible: false,
      hoverRowVisible: true,
      verticalBorderVisible: false,
      horizontalBorderVisible: false,
      headerSeparatorBorderVisible: true,
      getSelectionModel: () => new SelectionModel('none', 'single'),
      ariaLabelledBy: this.labelledBy() ?? undefined,
      overlayOptions: { noRowsText: '–', loadingText: '…', loadingDelayInMs: 150 },
    };
    const body = new GridBodyModel<T>(
      columnDefs,
      () => this.rowClass(),
      () => this.activeIndex(),
      () => this.cellClass(),
    );
    this.model = TableFactory.createTableModel({
      bodyAreaModel: body,
      columnDefs,
      tableOptions: this.options,
    });
  }
}
