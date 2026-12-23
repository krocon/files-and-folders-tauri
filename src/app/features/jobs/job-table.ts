import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  signal,
  untracked,
  ViewEncapsulation,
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
import { TIP_ATTR, Tips } from '../../shared/tooltip/tips';
import { JOB_TEXTS } from './job-format';
import { JobAct, JobRow } from './job-rows';

/** Two lines of text per row (amount + speed, task + current file). */
const ROW_HEIGHT = 46;
const px = (v: number) => new Size(v, 'px');

function rowAt(areaModel: AreaModelIf, rowIndex: number): JobRow | undefined {
  return areaModel.getRowByIndex(rowIndex) as JobRow | undefined;
}

/** One line of a cell; `tip` is its tooltip (`Tips` shows it – not where the line says it all). */
function line(
  dom: DomServiceIf,
  parent: HTMLElement,
  text: string,
  clazz: string,
  tip = text,
): void {
  const span = dom.createElement<HTMLSpanElement>('span');
  dom.addClass(span, clazz);
  dom.appendChild(span, dom.createText(text));
  dom.setAttribute(span, TIP_ATTR, tip);
  dom.appendChild(parent, span);
}

/** Column 1: the state word, coloured for problems and questions (never colour alone). */
class StatusRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _c: number,
    _a: AreaIdent,
    areaModel: AreaModelIf,
    _v: unknown,
    dom: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const row = rowAt(areaModel, rowIndex);
    dom.addClass(cellDiv, 'fnf-cell');
    if (!row) {
      return undefined;
    }
    dom.addClass(cellDiv, `fnf-job-state-${row.state}`);
    if (row.problem) {
      dom.addClass(cellDiv, 'fnf-job-problem');
    }
    dom.appendChild(cellDiv, dom.createText(row.status));
    return undefined;
  }
}

/** Two lines: `first` above, `second` small below (text nodes only – paths are user data). */
class TwoLineRenderer implements CellRendererIf {
  constructor(
    private readonly first: (r: JobRow) => string,
    private readonly second: (r: JobRow) => string,
    private readonly mono = false,
    /** Tooltip of the first line (and of an empty second one); default: the line itself. */
    private readonly tip?: (r: JobRow) => string,
  ) {}

  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _c: number,
    _a: AreaIdent,
    areaModel: AreaModelIf,
    _v: unknown,
    dom: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const row = rowAt(areaModel, rowIndex);
    dom.addClass(cellDiv, 'fnf-cell');
    dom.addClass(cellDiv, 'fnf-job-2l');
    if (!row) {
      return undefined;
    }
    const first = this.first(row);
    const tip = this.tip?.(row) ?? first;
    line(dom, cellDiv, first, 'fnf-job-l1', tip);
    // a running task keeps its second line when there is nothing to say for a moment
    // (no rate yet, between two files): the first line must not jump to the middle
    const said = this.second(row);
    const second = said || (row.finished ? '' : '\u00a0');
    if (second) {
      const clazz = this.mono ? 'fnf-job-l2 fnf-job-mono' : 'fnf-job-l2';
      // the placeholder line belongs to the first one: same tooltip, no gap under the pointer
      line(dom, cellDiv, second, clazz, said ? second : tip);
    }
    return undefined;
  }
}

/** Column 3: a progress bar as high as the row, the percentage inside (or an idle icon). */
export class BarRenderer implements CellRendererIf {
  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _c: number,
    _a: AreaIdent,
    areaModel: AreaModelIf,
    _v: unknown,
    dom: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const row = rowAt(areaModel, rowIndex);
    dom.addClass(cellDiv, 'fnf-job-barcell');
    if (!row || (row.finished && row.percent === null)) {
      return undefined;
    }
    const track = dom.createElement<HTMLDivElement>('div');
    dom.addClass(track, 'fnf-job-track');
    // queued or paused before any progress: empty track with a calm icon (no misleading fill)
    if (row.percent === null && (row.state === 'queued' || row.state === 'paused')) {
      dom.addClass(track, 'fnf-job-idle');
      dom.setAttribute(track, 'role', 'img');
      dom.setAttribute(track, 'aria-label', row.status);
      dom.setAttribute(track, TIP_ATTR, row.status);
      const icon = dom.createElement<HTMLElement>('i');
      dom.addClass(icon, 'fa');
      dom.addClass(icon, row.state === 'queued' ? 'fa-hourglass-o' : 'fa-pause');
      dom.addClass(icon, 'fnf-job-idle-icon');
      dom.setAttribute(icon, 'aria-hidden', 'true');
      dom.appendChild(track, icon);
      dom.appendChild(cellDiv, track);
      return undefined;
    }
    dom.setAttribute(track, 'role', 'progressbar');
    dom.setAttribute(track, 'aria-label', row.action);
    dom.setAttribute(track, 'aria-valuemin', '0');
    dom.setAttribute(track, 'aria-valuemax', '100');
    const fill = dom.createElement<HTMLDivElement>('div');
    dom.addClass(fill, 'fnf-job-fill');
    if (row.percent === null) {
      dom.addClass(fill, 'fnf-job-indeterminate');
    } else {
      dom.setAttribute(track, 'aria-valuenow', String(row.percent));
      dom.setStyle(fill, 'width', `${row.percent}%`);
    }
    dom.appendChild(track, fill);
    if (row.percent !== null) {
      // twice: in the text colour over the empty part, in the accent text colour clipped to the
      // filled part – readable on both
      for (const on of [false, true]) {
        const label = dom.createElement<HTMLSpanElement>('span');
        dom.addClass(label, 'fnf-job-pct');
        dom.setAttribute(label, 'aria-hidden', 'true');
        if (on) {
          dom.addClass(label, 'fnf-job-pct-on');
          dom.setStyle(label, 'clip-path', `inset(0 ${100 - row.percent}% 0 0)`);
        }
        dom.appendChild(label, dom.createText(`${row.percent} %`));
        dom.appendChild(track, label);
      }
    }
    dom.appendChild(cellDiv, track);
    return undefined;
  }
}

/** Column 5: the buttons of a task; clicks go to `act`. */
class ButtonsRenderer implements CellRendererIf {
  constructor(private readonly act: (id: string, act: JobAct) => void) {}

  render(
    cellDiv: HTMLDivElement,
    rowIndex: number,
    _c: number,
    _a: AreaIdent,
    areaModel: AreaModelIf,
    _v: unknown,
    dom: DomServiceIf,
  ): RendererCleanupFnType | undefined {
    const row = rowAt(areaModel, rowIndex);
    dom.addClass(cellDiv, 'fnf-job-buttons');
    if (!row) {
      return undefined;
    }
    const cleanups: (() => void)[] = [];
    for (const b of row.buttons) {
      const btn = dom.createElement<HTMLButtonElement>('button');
      dom.setAttribute(btn, 'type', 'button');
      dom.addClass(btn, 'btn');
      dom.addClass(btn, 'small');
      if (b.look !== 'normal') {
        dom.addClass(btn, b.look);
      }
      dom.setAttribute(btn, 'aria-label', b.ariaLabel);
      dom.setAttribute(btn, 'data-job', row.id);
      dom.setAttribute(btn, 'data-slot', b.slot);
      if (b.pressed !== undefined) {
        dom.setAttribute(btn, 'aria-pressed', String(b.pressed));
      }
      dom.appendChild(btn, dom.createText(b.label));
      const onClick = (evt: MouseEvent) => {
        evt.stopPropagation(); // not a row click
        this.act(row.id, b.act);
      };
      // Enter/Space belong to the button, not to the table's keyboard handling
      const onKey = (evt: KeyboardEvent) => {
        if (evt.key === 'Enter' || evt.key === ' ') {
          evt.stopPropagation();
        }
      };
      btn.addEventListener('click', onClick);
      btn.addEventListener('keydown', onKey);
      cleanups.push(() => {
        btn.removeEventListener('click', onClick);
        btn.removeEventListener('keydown', onKey);
      });
      dom.appendChild(cellDiv, btn);
    }
    return () => cleanups.forEach((c) => c());
  }
}

class JobBodyModel extends AreaModelObjectArrayWithColumndefs<JobRow> {
  constructor(
    columnDefs: ColumnDefIf[],
    private readonly selected: () => string | null,
  ) {
    super('body', [], columnDefs, ROW_HEIGHT);
  }

  override getCustomClassesAt(rowIndex: number, columnIndex: number): string[] {
    const row = this.getRowByIndex(rowIndex) as JobRow | undefined;
    if (row === undefined) {
      return []; // G13: never ask the core for a missing row
    }
    const classes = super.getCustomClassesAt(rowIndex, columnIndex);
    if (row.finished) {
      classes.push('fnf-job-finished');
    }
    if (row.id === this.selected()) {
      classes.push('fnf-grid-active');
    }
    return classes;
  }
}

/**
 * The task list as a GuiExpert Table (Marc, 2026-10-24): status | amount + speed |
 * progress bar | task + current file | buttons. Rows are swapped in with `setRows`
 * (10×/s while copying); a focused button gets its focus back after each repaint.
 * The task column's tooltip lists what the task works on (`JobRow.tooltip`).
 * A repaint rebuilds all cells, and a button replaced between press and release gets no
 * `click` – so new rows wait while a button is held (`holdWhilePressed`).
 */
@Component({
  selector: 'app-job-table',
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
  styleUrl: './job-table.css',
  // the cells are built by the table core: component styles would not reach them
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // the cells' `data-tip` as floating tooltips that survive the repaints
  hostDirectives: [Tips],
})
export class JobTable {
  readonly rows = input.required<readonly JobRow[]>();
  readonly selectedId = input<string | null>(null);
  /** A button of a row. */
  readonly act = output<{ id: string; act: JobAct }>();
  /** A click on a row (not on a button). */
  readonly rowClick = output<string>();

  protected readonly api = signal<TableApi | undefined>(undefined);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly model: TableModelIf;
  protected readonly options: TableOptionsIf;
  /** A button is held down: its element must survive until the click. */
  private held = false;
  /** Rows arrived while held. */
  private stale = false;

  constructor() {
    this.holdWhilePressed();
    const t = JOB_TEXTS;
    const start = ['ge-table-text-align-start'];
    const columnDefs = [
      ColumnDef.create({
        property: 'status',
        headerLabel: t.colStatus,
        width: px(150),
        bodyRenderer: new StatusRenderer(),
        headerClasses: start,
        bodyClasses: start,
      }),
      ColumnDef.create({
        property: 'amount',
        headerLabel: t.colProgress,
        width: px(200),
        bodyRenderer: new TwoLineRenderer(
          (r) => r.amount,
          (r) => r.speed,
        ),
        headerClasses: start,
        bodyClasses: start,
      }),
      ColumnDef.create({
        property: 'percent',
        headerLabel: t.colBar,
        width: px(170),
        bodyRenderer: new BarRenderer(),
        headerClasses: start,
        bodyClasses: start,
      }),
      ColumnDef.create({
        property: 'action',
        headerLabel: t.colAction,
        width: new Size(1, 'weight'),
        minWidth: px(220),
        bodyRenderer: new TwoLineRenderer(
          (r) => r.action,
          (r) => r.current,
          true,
          (r) => r.tooltip,
        ),
        headerClasses: start,
        bodyClasses: start,
      }),
      ColumnDef.create({
        property: 'buttons',
        headerLabel: t.colButtons,
        // Room for three single-line buttons, also in German ("Sofort starten", "Fortsetzen", "Abbrechen").
        width: px(320),
        bodyRenderer: new ButtonsRenderer((id, act) => this.act.emit({ id, act })),
        headerClasses: ['ge-table-text-align-end'],
        bodyClasses: ['ge-table-text-align-end'],
      }),
    ];
    this.options = {
      ...new TableOptions(),
      defaultRowHeights: { header: 30, body: ROW_HEIGHT, footer: 0 },
      hoverColumnVisible: false,
      hoverRowVisible: true,
      verticalBorderVisible: false,
      horizontalBorderVisible: true,
      headerSeparatorBorderVisible: true,
      getSelectionModel: () => new SelectionModel('none', 'single'),
      overlayOptions: { noRowsText: JOB_TEXTS.noJobs, loadingText: '…', loadingDelayInMs: 150 },
    };
    const body = new JobBodyModel(columnDefs, () => this.selectedId());
    this.model = TableFactory.createTableModel({
      bodyAreaModel: body,
      columnDefs,
      tableOptions: this.options,
    });

    effect((onCleanup) => {
      const api = this.api();
      if (!api) {
        return;
      }
      const unsubscribe = api.subscribe({
        onMouseClicked: (evt) => {
          if (evt.areaIdent === 'body' && evt.rowIndex >= 0) {
            const row = untracked(this.rows)[evt.rowIndex];
            if (row) {
              this.rowClick.emit(row.id);
            }
          }
        },
      });
      onCleanup(unsubscribe);
    });
    effect(() => {
      const api = this.api();
      const rows = this.rows();
      this.selectedId();
      if (api) {
        untracked(() => this.swapRows(api, rows));
      }
    });
  }

  /**
   * Mouse: `click` needs press and release on the same element. Space: the button activates
   * on key up. Listens in the capture phase: the table core must not be able to hide it.
   */
  private holdWhilePressed(): void {
    const el = this.host.nativeElement;
    const onWindow = (events: readonly string[], fn: (evt: Event) => void, add: boolean) =>
      events.forEach((e) =>
        add ? window.addEventListener(e, fn, true) : window.removeEventListener(e, fn, true),
      );
    let stopHolding = (): void => undefined;
    const hold = (target: EventTarget | null, releaseOn: readonly string[]): void => {
      if (this.held || !(target instanceof Element) || !target.closest('button[data-job]')) {
        return;
      }
      this.held = true;
      const release = (evt: Event): void => {
        // pressing moves the focus: the old element's blur passes here in the capture phase
        if (evt.type === 'blur' && evt.target instanceof Node) {
          return;
        }
        stopHolding();
        // after the click, which follows the release in the same input event
        setTimeout(() => this.releaseRows());
      };
      stopHolding = () => {
        onWindow(releaseOn, release, false);
        stopHolding = () => undefined;
      };
      onWindow(releaseOn, release, true);
    };
    const onPointerDown = (evt: Event): void =>
      hold(evt.target, ['pointerup', 'pointercancel', 'blur']);
    const onKeyDown = (evt: KeyboardEvent): void => {
      if (evt.key === ' ') {
        hold(evt.target, ['keyup', 'blur']);
      }
    };
    el.addEventListener('pointerdown', onPointerDown, true);
    el.addEventListener('keydown', onKeyDown, true);
    inject(DestroyRef).onDestroy(() => {
      stopHolding();
      el.removeEventListener('pointerdown', onPointerDown, true);
      el.removeEventListener('keydown', onKeyDown, true);
    });
  }

  /** The hold ended: show what came in the meantime. */
  private releaseRows(): void {
    this.held = false;
    const api = this.api();
    if (this.stale && api) {
      this.swapRows(api, this.rows());
    }
    this.stale = false;
  }

  /** New rows, the keyboard focus stays on "the same" button (job + slot, Pause ⇄ Resume). */
  private swapRows(api: TableApi, rows: readonly JobRow[]): void {
    if (this.held) {
      this.stale = true;
      return;
    }
    const el = this.host.nativeElement;
    const focused = document.activeElement as HTMLElement | null;
    const keep =
      focused && el.contains(focused) && focused.dataset['job']
        ? { job: focused.dataset['job'], slot: focused.dataset['slot'] }
        : null;
    api.setRows([...rows]);
    api.repaintHard();
    if (keep) {
      const again = [...el.querySelectorAll<HTMLButtonElement>('button[data-job]')].find(
        (b) => b.dataset['job'] === keep.job && b.dataset['slot'] === keep.slot,
      );
      again?.focus();
    }
  }
}
