import { inject, Injectable, signal } from '@angular/core';
import { DragDropApi, OsDragEvent } from '../../core/dnd/drag-drop-api';
import { DragImageApi, DraggedImage } from '../../core/dnd/drag-image-api';
import { OsDragApi } from '../../core/dnd/os-drag-api';
import { isRemotePath } from '../../core/remote/remote-path';
import { REMOTE_TEXTS } from '../remote/remote-texts';
import { errorText, toFsError } from '../../core/fs/fs-error';
import { DirEntry } from '../../core/fs/fs.models';
import { JobInfo } from '../../core/jobs/jobs.models';
import { JobsStore } from '../../core/jobs/jobs.store';
import { McpGuardService } from '../../core/mcp/mcp-guard.service';
import { Side } from '../../core/session/session.models';
import { WatchApi } from '../../core/watch/watch-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { ArchiveStore } from '../archive/archive.store';
import { MCP_TEXTS } from '../mcp/mcp-texts';
import { OpsStore } from '../ops/ops.store';
import { WorkspaceStore } from '../workspace/workspace.store';
import {
  DND_TEXTS,
  DragKind,
  DragOrigin,
  DropTarget,
  resolveDropTarget,
  ZoneHit,
} from './dnd-logic';

/** A drop zone: a panel's file list or tab bar. */
export interface DropZone {
  readonly element: HTMLElement;
  /** What lies under the pointer (`target` is inside `element`); null = nothing to drop on. */
  hit(target: Element): ZoneHit | null;
}

/** A running drag – from a panel or from the system. */
export interface DragState {
  readonly origin: DragOrigin;
  readonly fromSystem: boolean;
  readonly kind: DragKind;
  /** Entries dragged inside the app (empty for a drag from the system). */
  readonly sources: readonly DirEntry[];
  /** Paths dragged from the system. */
  readonly paths: readonly string[];
  /** The entries lie inside an archive (virtual paths) – not for other apps (design 028). */
  readonly inArchive: boolean;
  /** A picture dragged out of a browser: no paths, an address Rust reads (design 088). */
  readonly image: boolean;
  readonly x: number;
  readonly y: number;
  readonly target: DropTarget | null;
}

/**
 * Drag and drop of design 012 E5/E6: one drag at a time, the drop zones of
 * both panels, and the hand-over to the copy/move dialog (never a direct
 * operation). Drags from the system arrive through {@link DragDropApi}.
 *
 * The one exception (design 088): a picture dragged out of a browser is saved at
 * once, as the job `fetchImage` – it never replaces a file, so there is nothing to ask.
 */
@Injectable({ providedIn: 'root' })
export class DragStore {
  private readonly ops = inject(OpsStore);
  private readonly dialogs = inject(DialogService);
  private readonly jobs = inject(JobsStore);
  private readonly watchApi = inject(WatchApi, { optional: true });
  private readonly osDragApi = inject(OsDragApi, { optional: true });
  private readonly imageApi = inject(DragImageApi, { optional: true });
  private readonly archive = inject(ArchiveStore);
  private readonly ws = inject(WorkspaceStore);
  private readonly mcpGuard = inject(McpGuardService);
  /** Bumped with every drag from the system: an older answer about a picture is dropped. */
  private imageSeq = 0;
  private readonly zones = new Set<DropZone>();

  readonly drag = signal<DragState | null>(null);

  /** Hit test (replaced in unit tests – jsdom has no layout). */
  elementAt: (x: number, y: number) => Element | null = (x, y) =>
    typeof document.elementFromPoint === 'function' ? document.elementFromPoint(x, y) : null;

  constructor() {
    const api = inject(DragDropApi, { optional: true });
    void api?.listen((e) => void this.onSystemDrag(e)).catch(() => undefined);
  }

  /** Several zones per side: the list and the tab bar (their elements do not overlap). */
  registerZone(zone: DropZone): () => void {
    this.zones.add(zone);
    return () => this.zones.delete(zone);
  }

  /** A press in a panel became a drag. */
  begin(args: {
    side: Side;
    sourceDir: string | null;
    sources: readonly DirEntry[];
    kind: DragKind;
    x: number;
    y: number;
    inArchive?: boolean;
  }): void {
    const origin: DragOrigin = {
      side: args.side,
      dir: args.sourceDir,
      paths: new Set(args.sources.map((e) => e.path)),
    };
    this.drag.set({
      origin,
      fromSystem: false,
      kind: args.kind,
      sources: args.sources,
      paths: [],
      inArchive: args.inArchive ?? false,
      image: false,
      x: args.x,
      y: args.y,
      target: this.targetAt(args.x, args.y, origin),
    });
  }

  move(x: number, y: number, kind?: DragKind): void {
    const d = this.drag();
    if (!d) {
      return;
    }
    const target = this.targetAt(x, y, d.origin);
    this.drag.set({ ...d, x, y, kind: kind ?? d.kind, target });
  }

  cancel(): void {
    this.drag.set(null);
  }

  /** Released inside the app: opens the copy/move dialog for the target (if any). */
  async drop(x: number, y: number, kind?: DragKind): Promise<void> {
    this.move(x, y, kind);
    const d = this.drag();
    this.drag.set(null);
    if (!d || !d.target || d.fromSystem || d.origin.side === null) {
      return;
    }
    try {
      await this.ops.openCopyMoveFor({
        kind: d.kind,
        side: d.origin.side,
        sourceDir: d.origin.dir ?? '',
        sources: d.sources,
        target: d.target.dir,
      });
    } catch (err) {
      this.jobs.report(errorText(toFsError(err)));
    }
  }

  /**
   * The pointer left the window (design 028 E1): the drag from a panel goes on
   * as a system drag ("copy", E3) with the same entries – into Finder, Explorer,
   * Mail … Dragged back in, it arrives as a drop from the system (012 E6).
   */
  async handOff(): Promise<void> {
    const d = this.drag();
    this.drag.set(null);
    if (!d || d.fromSystem || d.sources.length === 0 || !this.osDragApi) {
      return;
    }
    if (d.inArchive) {
      this.jobs.report(DND_TEXTS.notFromArchive);
      return;
    }
    // server entries are no local files (design 034 §4.6): copy them first
    if (d.sources.some((e) => isRemotePath(e.path))) {
      this.jobs.report(REMOTE_TEXTS.offOnServer);
      return;
    }
    try {
      await this.osDragApi.startOsDrag(d.sources.map((e) => e.path));
    } catch (err) {
      const e = toFsError(err);
      // released just before the start: nothing to say, the user let go (review 028 #1)
      if (e.code !== 'drag_not_held') {
        this.jobs.report(errorText(e));
      }
    }
  }

  /** The label next to the pointer. */
  label(d: DragState): string {
    if (d.fromSystem) {
      // no paths: a picture from a browser, or nothing we can take (text, a link)
      const what = d.image
        ? DND_TEXTS.saveImageHere
        : d.paths.length > 0
          ? DND_TEXTS.dropFromSystem(d.paths.length)
          : '';
      return d.target && what !== '' ? `${what} → ${d.target.name}` : '';
    }
    return DND_TEXTS.label(d.kind, d.sources.length, d.sources[0]?.name ?? '', d.target);
  }

  private targetAt(x: number, y: number, origin: DragOrigin): DropTarget | null {
    const el = this.elementAt(x, y);
    if (!el) {
      return null;
    }
    for (const zone of this.zones) {
      if (zone.element.contains(el)) {
        return resolveDropTarget(zone.hit(el), origin);
      }
    }
    return null;
  }

  /** Files dragged from Finder/Explorer/… over the window (design 012 E6). */
  private async onSystemDrag(e: OsDragEvent): Promise<void> {
    if (this.dialogs.open() !== null) {
      this.imageSeq++;
      this.drag.set(null);
      return;
    }
    switch (e.type) {
      case 'enter': {
        const seq = ++this.imageSeq;
        const origin: DragOrigin = { side: null, dir: null, paths: new Set(e.paths) };
        this.drag.set({
          origin,
          fromSystem: true,
          kind: 'copy',
          sources: [],
          paths: e.paths,
          inArchive: false,
          image: false,
          x: e.x,
          y: e.y,
          target: this.targetAt(e.x, e.y, origin),
        });
        if (e.paths.length === 0) {
          void this.askForImage(seq);
        }
        break;
      }
      case 'over':
        this.move(e.x, e.y);
        break;
      case 'leave':
        this.imageSeq++;
        this.drag.set(null);
        break;
      case 'drop':
        this.imageSeq++;
        if (e.paths.length === 0) {
          await this.dropImage(e.x, e.y);
        } else {
          await this.dropFromSystem(e.paths, e.x, e.y);
        }
        break;
    }
  }

  /** A drag without paths entered: is it a picture from a browser? (design 088 E9) */
  private async askForImage(seq: number): Promise<void> {
    let image: DraggedImage | null;
    try {
      image = (await this.imageApi?.dragged()) ?? null;
    } catch {
      return; // only the hint is missing; the drop asks again
    }
    const d = this.drag();
    if (image && seq === this.imageSeq && d?.fromSystem) {
      this.drag.set({ ...d, image: true });
    }
  }

  /**
   * A drag without paths was dropped (design 088): if it is a picture from a browser,
   * the job `fetchImage` loads it into the target folder – read again from the drag, not
   * from what the hint knew. Afterwards the panel shows the file under the cursor.
   */
  private async dropImage(x: number, y: number): Promise<void> {
    const target = this.targetAt(x, y, { side: null, dir: null, paths: new Set() });
    this.drag.set(null);
    if (!target || !this.imageApi) {
      return;
    }
    // as it was when the user let go – not when Rust has answered
    const locked = this.mcpGuard.locked();
    const cursor = this.ws.panel(target.side)?.store.cursorPath() ?? null;
    try {
      const image = await this.imageApi.dragged();
      if (!image) {
        return;
      }
      if (locked) {
        // an MCP client just changed the view: the folder under the pointer may not be the
        // one the user aimed at, and no dialog would show it (review 088 #1, as 079)
        this.jobs.report(`${DND_TEXTS.saveImageHere}: ${MCP_TEXTS.viewLocked}`);
        return;
      }
      if (isRemotePath(target.dir) || this.archive.isArchivePath(target.dir)) {
        this.jobs.report(DND_TEXTS.imageLocalOnly);
        return;
      }
      const id = await this.jobs.start({
        kind: 'fetchImage',
        url: image.url,
        targetDir: target.dir,
      });
      void this.jobs.whenFinished(id).then((job) => this.afterImage(job, target, cursor));
    } catch (err) {
      this.jobs.report(DND_TEXTS.imageFailed(errorText(toFsError(err))));
    }
  }

  /** `cursorAtDrop`: where the panel's cursor was when the picture was dropped. */
  private afterImage(job: JobInfo, target: DropTarget, cursorAtDrop: string | null): void {
    if (job.state === 'done') {
      // the engine reported the folder already; this puts the cursor on the new file –
      // unless the user moved it meanwhile (a load can take a while)
      const untouched = this.ws.panel(target.side)?.store.cursorPath() === cursorAtDrop;
      const saved = job.summary?.fetched ?? null;
      this.ops.refreshFolder(target.dir, target.side, untouched ? saved : null);
    } else if (job.state === 'failed' && job.summary?.error) {
      this.jobs.report(DND_TEXTS.imageFailed(errorText(job.summary.error)));
    }
  }

  private async dropFromSystem(paths: readonly string[], x: number, y: number): Promise<void> {
    const origin: DragOrigin = { side: null, dir: null, paths: new Set(paths) };
    const target = this.targetAt(x, y, origin);
    this.drag.set(null);
    if (!target || paths.length === 0 || !this.watchApi) {
      return;
    }
    try {
      const described = await this.watchApi.describePaths(paths);
      if (described.entries.length === 0) {
        this.jobs.report(DND_TEXTS.nothingDropped);
        return;
      }
      if (described.parent === target.dir) {
        return; // dropped where it already is
      }
      if (described.missing > 0) {
        this.jobs.report(DND_TEXTS.missingDropped(described.missing));
      }
      await this.ops.openCopyMoveFor({
        kind: 'copy',
        side: target.side,
        sourceDir: described.parent ?? '',
        sources: described.entries,
        target: target.dir,
      });
    } catch (err) {
      this.jobs.report(errorText(toFsError(err)));
    }
  }
}
