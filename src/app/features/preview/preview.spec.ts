import { Component, input, output } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActionService } from '../../core/actions/action.service';
import { KeymapApi } from '../../core/actions/keymap-api';
import { FsApi } from '../../core/fs/fs-api';
import { DirEntry } from '../../core/fs/fs.models';
import { JobsApi } from '../../core/jobs/jobs-api';
import { JobsStore } from '../../core/jobs/jobs.store';
import { PreviewApi } from '../../core/preview/preview-api';
import { Format, Properties } from '../../core/preview/preview.models';
import { SettingsStore } from '../../core/settings/settings.store';
import { SessionApi } from '../../core/session/session-api';
import { DialogService } from '../../shared/dialog/dialog.service';
import { FakeJobsApi } from '../../../testing/fake-jobs-api';
import { FakeKeymapApi } from '../../../testing/fake-keymap-api';
import { FakePreviewApi, textPreview } from '../../../testing/fake-preview-api';
import { FakeSessionApi } from '../../../testing/fake-session-api';
import { dir, entry, FakeFsApi, listing } from '../../../testing/fs-fixtures';
import { FileBrowserStore } from '../browser/file-browser.store';
import { FileListController } from '../browser/file-list/file-list-controller';
import { WorkspaceStore } from '../workspace/workspace.store';
import { registerPreviewActions } from './preview-actions';
import { previewNotes } from './preview-notes';
import { PREVIEW_PROVIDERS, providerFor } from './preview-providers';
import { propertiesText, propertyRows } from './properties-dialog';
import { PV_TEXTS } from './preview-texts';
import { PropertiesStore } from './properties.store';
import { QuickViewStore } from './quick-view.store';
import { QuickView } from './quick-view';
import { ViewerStore } from './viewer.store';
import { TextView } from './views/text-view';
import { DEFAULT_CONTEXT } from './preview-providers';
import { findMatches } from './text-search';
import { MetadataApi } from '../../core/metadata/metadata-api';
import { PreviewGrid } from '../../shared/preview-grid/preview-grid';
import { FakeMetadataApi } from '../../../testing/fake-metadata-api';
import { PropertiesDialog } from './properties-dialog';
import { ViewerDialog } from './viewer-dialog';
import { MetadataView } from './views/metadata-view';

const flush = () => new Promise((r) => setTimeout(r));

/** The GuiExpert Table needs a layout (ResizeObserver) – jsdom has none. */
@Component({ selector: 'app-preview-grid', template: '{{ rows().length }} rows' })
class StubGrid {
  readonly rows = input.required<readonly unknown[]>();
  readonly columns = input<unknown>();
  readonly activeIndex = input(-1);
  readonly labelledBy = input<string | null>(null);
  readonly rowClick = output<{ index: number }>();
}
const PNG: Format = {
  id: 'png',
  label: 'PNG image',
  mime: 'image/png',
  family: 'image',
  displayableImage: true,
};

describe('viewer, quick view and properties (design 010)', () => {
  let fsApi: FakeFsApi;
  let api: FakePreviewApi;
  let meta: FakeMetadataApi;
  let jobsApi: FakeJobsApi;
  let actions: ActionService;
  let dialogs: DialogService;
  let ws: WorkspaceStore;
  let viewer: ViewerStore;
  let quick: QuickViewStore;
  let props: PropertiesStore;
  let left: FileBrowserStore;
  let right: FileBrowserStore;
  let moved: string[];
  const entries: DirEntry[] = [
    dir('Ordner', { path: '/src/Ordner' }),
    entry('a.txt', { path: '/src/a.txt' }),
    dir('Zwischen', { path: '/src/Zwischen' }),
    entry('bild.txt', { path: '/src/bild.txt' }),
    entry('link', { path: '/src/link', kind: 'symlink', targetKind: 'file' }),
  ];

  beforeEach(async () => {
    moved = [];
    fsApi = new FakeFsApi();
    fsApi.handler = (path?: string) => Promise.resolve(listing(path ?? '/src', entries));
    api = new FakePreviewApi();
    jobsApi = new FakeJobsApi();
    TestBed.configureTestingModule({
      providers: [
        { provide: FsApi, useValue: fsApi },
        { provide: PreviewApi, useValue: api },
        { provide: JobsApi, useValue: jobsApi },
        { provide: SessionApi, useValue: new FakeSessionApi() },
        { provide: KeymapApi, useValue: new FakeKeymapApi() },
        { provide: MetadataApi, useValue: (meta = new FakeMetadataApi()) },
      ],
    });
    TestBed.overrideComponent(MetadataView, {
      remove: { imports: [PreviewGrid] },
      add: { imports: [StubGrid] },
    });
    // a component remembers its children from its first use – in the same worker that may
    // have been another spec, with the real table; an override makes it look again
    for (const parent of [QuickView, PropertiesDialog, ViewerDialog]) {
      TestBed.overrideComponent(parent, {
        remove: { imports: [MetadataView] },
        add: { imports: [MetadataView] },
      });
    }
    actions = TestBed.inject(ActionService);
    dialogs = TestBed.inject(DialogService);
    ws = TestBed.inject(WorkspaceStore);
    viewer = TestBed.inject(ViewerStore);
    quick = TestBed.inject(QuickViewStore);
    props = TestBed.inject(PropertiesStore);
    quick.debounceMs = 0;
    await TestBed.inject(JobsStore).init();
    left = TestBed.runInInjectionContext(() => new FileBrowserStore());
    right = TestBed.runInInjectionContext(() => new FileBrowserStore());
    const controller = {
      displayedEntries: () => left.visibleEntries(),
      moveCursorTo: (path: string) => {
        moved.push(path);
        left.setCursor(path);
        return true;
      },
    } as unknown as FileListController;
    ws.registerPanel('left', { store: left, controller: () => controller });
    ws.registerPanel('right', { store: right, controller: () => undefined });
    registerPreviewActions(actions, ws, viewer, quick, props);
    await left.load('/src');
  });

  it('F3 needs a file under the cursor, properties anything but ".."', () => {
    left.setCursor('/src/Ordner');
    expect(actions.state('OPEN_VIEW_DLG')).toBe('disabled');
    expect(actions.state('OPEN_ATTRIBUTE_DLG')).toBe('ready');
    expect(actions.state('QUICK_VIEW')).toBe('ready');
    left.setCursor('/src/link');
    expect(actions.state('OPEN_VIEW_DLG')).toBe('ready');
    left.setCursor('/');
    expect(actions.state('OPEN_ATTRIBUTE_DLG')).toBe('disabled');
  });

  it('opens the viewer, steps through files only and moves the panel cursor', async () => {
    left.setCursor('/src/a.txt');
    await actions.run('OPEN_VIEW_DLG');
    await flush();
    expect(dialogs.open()).toBe('viewer');
    expect(api.reads[0]).toEqual({
      path: '/src/a.txt',
      options: { encoding: 'auto', mode: 'auto', imageSlot: 'viewer' },
    });
    expect(viewer.position()).toEqual({ index: 1, count: 3 });
    viewer.step(1); // skips the folder "Zwischen"
    await flush();
    expect(viewer.entry()?.path).toBe('/src/bild.txt');
    expect(moved).toEqual(['/src/bild.txt']);
    expect(left.cursorPath()).toBe('/src/bild.txt');
    viewer.step(1);
    viewer.step(1); // already the last file
    expect(viewer.entry()?.path).toBe('/src/link');
    viewer.step(-1);
    viewer.step(-1);
    viewer.step(-1);
    expect(viewer.entry()?.path).toBe('/src/a.txt');
    viewer.close();
    expect(dialogs.open()).toBeNull();
    expect(left.cursorPath()).toBe('/src/a.txt');
  });

  it('reloads with another encoding or mode and drops stale answers', async () => {
    left.setCursor('/src/a.txt');
    viewer.open();
    await flush();
    viewer.setEncoding('windows-1252');
    viewer.setMode('hex');
    expect(api.reads.at(-1)?.options).toEqual({
      encoding: 'windows-1252',
      mode: 'hex',
      imageSlot: 'viewer',
    });
    api.hold = true;
    api.previews.set('/src/a.txt', textPreview('old'));
    viewer.setEncoding('latin-1');
    api.previews.set('/src/a.txt', textPreview('new'));
    viewer.setEncoding('utf-8');
    api.release('lifo'); // the newer answer arrives first
    await flush();
    const p = viewer.preview();
    expect(p?.kind === 'text' && p.text).toBe('new');
  });

  it('searches the text and wraps around', async () => {
    api.previews.set('/src/a.txt', textPreview('Ab ab\nkein\nAB'));
    left.setCursor('/src/a.txt');
    viewer.open();
    await flush();
    viewer.setQuery('ab');
    expect(viewer.matches()).toHaveLength(3);
    expect(viewer.current()).toBe(0);
    viewer.findNext(-1);
    expect(viewer.current()).toBe(2);
    viewer.findNext(1);
    expect(viewer.current()).toBe(0);
    viewer.setQuery('zz');
    expect(viewer.current()).toBe(-1);
  });

  it('quick view: the × in its head closes it', async () => {
    await actions.run('QUICK_VIEW');
    const fixture = TestBed.createComponent(QuickView);
    fixture.detectChanges();
    const close = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>(
      '.close',
    )!;
    expect(close.getAttribute('aria-label')).toBe('Close quick view');
    close.click();
    expect(quick.shownOn()).toBeNull();
  });

  it('quick view: the other panel previews the cursor, debounced, stale answers dropped', async () => {
    left.setCursor('/src/a.txt');
    await actions.run('QUICK_VIEW');
    expect(quick.shownOn()).toBe('right');
    await flush();
    await flush();
    expect(api.reads.map((r) => r.path)).toEqual(['/src/a.txt']);
    expect(api.reads[0].options.maxTextBytes).toBe(256 * 1024);
    quick.debounceMs = 5;
    left.setCursor('/src/bild.txt');
    TestBed.tick();
    left.setCursor('/src/link');
    TestBed.tick();
    await new Promise((r) => setTimeout(r, 20));
    expect(api.reads.map((r) => r.path)).toEqual(['/src/a.txt', '/src/link']);
    // a slow answer for an old cursor does not replace the new one
    quick.debounceMs = 0;
    api.previews.set('/src/Ordner', { kind: 'directory' });
    api.hold = true;
    left.setCursor('/src/a.txt');
    TestBed.tick();
    await flush();
    left.setCursor('/src/Ordner');
    TestBed.tick();
    await flush();
    api.release('lifo');
    await flush();
    expect(quick.entry()?.path).toBe('/src/Ordner');
    expect(quick.preview()?.kind).toBe('directory');
    await actions.run('QUICK_VIEW');
    TestBed.tick();
    expect(quick.shownOn()).toBeNull();
    expect(quick.preview()).toBeNull();
  });

  it('quick view: down/up within the debounce while loading does not hang in loading (review 1)', async () => {
    left.setCursor('/src/a.txt');
    await actions.run('QUICK_VIEW');
    await flush();
    await flush();
    quick.debounceMs = 5;
    api.hold = true; // slow answer for bild.txt
    left.setCursor('/src/bild.txt');
    TestBed.tick();
    await new Promise((r) => setTimeout(r, 15));
    expect(quick.loading()).toBe(true);
    left.setCursor('/src/link'); // ↓
    TestBed.tick();
    left.setCursor('/src/bild.txt'); // ↑ within the debounce
    TestBed.tick();
    await new Promise((r) => setTimeout(r, 15));
    api.release();
    await flush();
    await flush();
    expect(quick.entry()?.path).toBe('/src/bild.txt');
    expect(quick.loading()).toBe(false);
    expect(quick.preview()?.kind).toBe('text');
    expect(api.reads.map((r) => r.path)).toEqual(['/src/a.txt', '/src/bild.txt']);
  });

  it('properties: counts a folder by itself and shows the running totals', async () => {
    api.properties = (path) => ({ ...props_(path), kind: 'directory', size: null, format: null });
    left.setCursor('/src/Ordner');
    await actions.run('OPEN_ATTRIBUTE_DLG');
    await flush();
    expect(dialogs.open()).toBe('properties');
    expect(props.props()?.path).toBe('/src/Ordner');
    await flush();
    expect(jobsApi.started[0].spec).toEqual({ kind: 'dirSize', path: '/src/Ordner' });
    expect(props.size().state).toBe('running');
    await props.calcSize(); // already running: no second job
    expect(jobsApi.started.length).toBe(1);
    jobsApi.emit({
      type: 'progress',
      id: jobsApi.started[0].id,
      progress: {
        bytesDone: 1024,
        bytesTotal: 0,
        itemsDone: 5,
        itemsTotal: 0,
        dirsDone: 2,
        current: null,
        rateBps: 0,
      },
    });
    expect(props.counted()).toEqual({ bytes: 1024, files: 3, dirs: 2 });
    jobsApi.emit({
      type: 'finished',
      id: jobsApi.started[0].id,
      state: 'done',
      summary: {
        itemsDone: 0,
        itemsSkipped: 0,
        itemsFailed: 0,
        bytesDone: 0,
        errors: [],
        error: null,
        dirSize: { files: 2, dirs: 1, bytes: 2048, unreadable: 0, cancelled: false },
      },
    });
    await flush();
    expect(props.counted()).toBeNull();
    expect(props.size()).toEqual({
      state: 'done',
      size: { files: 2, dirs: 1, bytes: 2048, unreadable: 0, cancelled: false },
    });
    props.close();
    expect(dialogs.open()).toBeNull();
  });

  it('properties: without the setting a folder is counted only on request', async () => {
    TestBed.inject(SettingsStore).set('behavior.propertiesAutoCount', false);
    api.properties = (path) => ({ ...props_(path), kind: 'directory', size: null, format: null });
    left.setCursor('/src/Ordner');
    await actions.run('OPEN_ATTRIBUTE_DLG');
    await flush();
    expect(props.props()?.path).toBe('/src/Ordner');
    expect(jobsApi.started.length).toBe(0);
    expect(props.size().state).toBe('idle');
    void props.calcSize();
    await flush();
    expect(jobsApi.started.length).toBe(1);
    props.close();
  });

  it('Copy in the properties dialog: name, path and every row as plain text', () => {
    const rows = propertyRows(props_('/x/f.png'));
    const text = propertiesText('f.png', rows, null);
    const lines = text.split('\n');
    expect(lines[0]).toBe('f.png');
    expect(lines).toContain('Permissions: rw-r--r-- (644)');
    expect(lines.length).toBe(rows.length + 1);
    // a folder size calculated in the dialog is part of it
    expect(propertiesText('d', [], '3 files')).toBe('d\nSize: 3 files');
    // counts are grouped, the size breaks after the bytes (one line in the clipboard)
    const size = PV_TEXTS.dirSize(2048, 1127837, 69241, 6);
    expect(size).toBe('2.0 KB (2,048 bytes)\nin 1,127,837 files, 69,241 folders, 6 unreadable');
    expect(propertiesText('d', [], size).split('\n').length).toBe(2);
  });

  it('rows of the properties dialog are platform-specific', () => {
    const rows = (p: Properties) =>
      Object.fromEntries(propertyRows(p).map((r) => [r.label, r.value]));
    const unix = rows(props_('/x/f.png'));
    expect(unix['Permissions']).toBe('rw-r--r-- (644)');
    expect(unix['Owner']).toBe('u : g');
    expect(unix['Type']).toBe('File · PNG image (image/png)');
    expect(unix['Size']).toContain('2.0 KB');
    const win = rows({
      ...props_('C:\\x'),
      unix: null,
      windows: { readonly: true, hidden: true, system: false, archive: true },
    });
    expect(win['Attributes']).toBe('Read-only, Hidden, Archive');
    expect(win['Permissions']).toBeUndefined();
    const link = rows({
      ...props_('/l'),
      kind: 'symlink',
      targetKind: null,
      linkTarget: 'nowhere',
    });
    expect(link['Link target']).toBe('nowhere (target missing)');
  });

  it('notes and providers', () => {
    const img = { kind: 'image' as const, size: 9, format: PNG, extMismatch: true, token: 't' };
    expect(previewNotes(img, 'bild.txt')).toEqual([
      'Content is PNG image, although the extension says .txt',
    ]);
    expect(previewNotes(textPreview('abc', { truncated: true, size: 2048 }), 'a')).toEqual([
      'Showing the first 3 B of 2.0 KB',
    ]);
    expect(providerFor(img).id).toBe('image');
    expect(providerFor(textPreview('')).id).toBe('text');
    expect(providerFor({ kind: 'directory' }).id).toBe('info');
    expect(PREVIEW_PROVIDERS.at(-1)?.id).toBe('info');
  });

  it('the text view builds lines with textContent only and marks matches', () => {
    const text = '<img src=x onerror="alert(1)">\nzwei <b>fett</b>\ndrei';
    const fixture = TestBed.createComponent(TextView);
    fixture.componentRef.setInput('preview', textPreview(text));
    fixture.componentRef.setInput('context', DEFAULT_CONTEXT);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const lines = [...el.querySelectorAll('.ln')];
    expect(lines.map((l) => l.textContent)).toEqual(text.split('\n'));
    expect(lines.map((l) => (l as HTMLElement).dataset['n'])).toEqual(['1', '2', '3']);
    expect(el.querySelector('img, b')).toBeNull();
    const matches = findMatches(text.split('\n'), 'b');
    fixture.componentRef.setInput('context', { ...DEFAULT_CONTEXT, matches, current: 1 });
    fixture.detectChanges();
    expect(el.querySelectorAll('mark')).toHaveLength(2);
    expect(el.querySelector('mark.current')?.textContent).toBe('b');
    expect(lines[1].textContent).toBe('zwei <b>fett</b>');
    expect(el.querySelector('b')).toBeNull();
    fixture.componentRef.setInput('context', DEFAULT_CONTEXT);
    fixture.detectChanges();
    expect(el.querySelectorAll('mark')).toHaveLength(0);
  });

  it('the text view fills blocks lazily and only once splits lines (review 3)', () => {
    const observed: Element[] = [];
    let fire: (els: Element[]) => void = () => undefined;
    class FakeIO {
      constructor(cb: (entries: { target: Element; isIntersecting: boolean }[]) => void) {
        fire = (els) => cb(els.map((target) => ({ target, isIntersecting: true })));
      }
      observe(el: Element) {
        observed.push(el);
      }
      unobserve = (): void => undefined;
      disconnect = (): void => undefined;
    }
    const g = globalThis as { IntersectionObserver?: unknown };
    const saved = g.IntersectionObserver;
    g.IntersectionObserver = FakeIO;
    try {
      const lines = Array.from({ length: 1200 }, (_, i) => `Zeile ${i + 1}`);
      const fixture = TestBed.createComponent(TextView);
      fixture.componentRef.setInput('preview', textPreview('ignored'));
      fixture.componentRef.setInput('context', { ...DEFAULT_CONTEXT, lines });
      fixture.detectChanges();
      const el = fixture.nativeElement as HTMLElement;
      const blocks = [...el.querySelectorAll<HTMLElement>('.block')];
      expect(blocks).toHaveLength(3);
      expect(el.querySelectorAll('.ln')).toHaveLength(500); // only the first block
      expect(observed).toEqual([blocks[1], blocks[2]]);
      fire([blocks[2]]);
      expect(el.querySelectorAll('.ln')).toHaveLength(700);
      expect(blocks[2].querySelector('.ln')?.textContent).toBe('Zeile 1001');
      // a match in a block not filled yet: marked once the block is filled
      const matches = findMatches(lines, 'Zeile 900');
      fixture.componentRef.setInput('context', { ...DEFAULT_CONTEXT, lines, matches, current: 0 });
      fixture.detectChanges();
      expect(el.querySelector('mark.current')?.textContent).toBe('Zeile 900');
      expect(el.querySelectorAll('.ln')).toHaveLength(1200);
    } finally {
      g.IntersectionObserver = saved;
    }
  });

  it('the viewer splits the text once and hands the lines to the view (review 3)', async () => {
    api.previews.set('/src/a.txt', textPreview('a\nb\nab'));
    left.setCursor('/src/a.txt');
    viewer.open();
    await flush();
    const lines = viewer.context().lines;
    expect(lines).toEqual(['a', 'b', 'ab']);
    viewer.setQuery('a');
    expect(viewer.context().lines).toBe(lines);
  });

  describe('metadata (design 083 E-m)', () => {
    const key = (target: Element, k: string) =>
      target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

    beforeEach(() => {
      meta.records['/src/a.txt'] = { state: 'ok', tags: [] };
    });

    async function settle(fixture: ComponentFixture<unknown>): Promise<void> {
      for (let i = 0; i < 3; i++) {
        fixture.detectChanges();
        await flush();
      }
      fixture.detectChanges();
    }

    it('Alt+F3 opens the viewer on the metadata pane, F3 and closing go back to the content', async () => {
      left.setCursor('/src/Ordner');
      expect(actions.state('OPEN_METADATA_VIEW')).toBe('disabled');
      left.setCursor('/src/a.txt');
      await actions.run('OPEN_METADATA_VIEW');
      expect(dialogs.open()).toBe('viewer');
      expect(viewer.pane()).toBe('metadata');
      viewer.step(1); // stepping keeps the pane
      expect(viewer.pane()).toBe('metadata');
      viewer.close();
      expect(viewer.pane()).toBe('content');
      await actions.run('OPEN_METADATA_VIEW');
      viewer.close();
      await actions.run('OPEN_VIEW_DLG');
      expect(viewer.pane()).toBe('content');
    });

    it('viewer: M and the toolbar button switch, M does not fire in the filter', async () => {
      left.setCursor('/src/a.txt');
      const fixture = TestBed.createComponent(ViewerDialog);
      const el = fixture.nativeElement as HTMLElement;
      document.body.appendChild(el);
      viewer.open();
      await settle(fixture);
      const content = el.querySelector<HTMLElement>('.content')!;
      expect(el.querySelector('app-metadata-view')).toBeNull();
      expect(meta.reads).toEqual([]);
      expect(meta.statusCalls).toBe(0);
      content.focus();
      key(content, 'm');
      await settle(fixture);
      expect(el.querySelector('app-metadata-view')).not.toBeNull();
      expect(el.querySelector('app-preview-content')).toBeNull();
      expect(meta.reads).toEqual(['/src/a.txt']);
      expect(meta.slots).toEqual(['viewer']);
      const toggle = el.querySelector<HTMLButtonElement>('.pane-toggle')!;
      expect(toggle.getAttribute('aria-pressed')).toBe('true');
      const filter = el.querySelector<HTMLInputElement>('input[type="search"]')!;
      filter.focus();
      key(filter, 'm');
      expect(viewer.pane()).toBe('metadata');
      // from inside the view: the focus stays in the dialog
      const grid = el.querySelector<HTMLElement>('app-metadata-view .grid')!;
      grid.focus();
      key(grid, 'm');
      await settle(fixture);
      expect(viewer.pane()).toBe('content');
      expect(document.activeElement).toBe(content);
      toggle.click();
      expect(viewer.pane()).toBe('metadata');
      viewer.close();
      el.remove();
    });

    const two = {
      state: 'ok' as const,
      tags: ['Model', 'Artist'].map((name) => ({
        group0: 'EXIF',
        group1: 'IFD0',
        name,
        text: name.toLowerCase(),
        raw: null,
        binary: false,
        truncated: false,
      })),
    };
    const rest = () => new Promise((r) => setTimeout(r, 350));

    it('viewer: the arrows move the row from where the focus is after Alt+F3 and M', async () => {
      meta.records['/src/a.txt'] = two;
      left.setCursor('/src/a.txt');
      const fixture = TestBed.createComponent(ViewerDialog);
      const el = fixture.nativeElement as HTMLElement;
      document.body.appendChild(el);
      await actions.run('OPEN_METADATA_VIEW');
      await settle(fixture);
      const content = el.querySelector<HTMLElement>('.content')!;
      const active = () =>
        (
          fixture.debugElement.query((d) => d.componentInstance instanceof StubGrid)
            .componentInstance as StubGrid
        ).activeIndex();
      expect(document.activeElement).toBe(content);
      key(document.activeElement!, 'ArrowDown');
      await settle(fixture);
      expect(active()).toBe(1);
      key(content, 'Home');
      await settle(fixture);
      expect(active()).toBe(0);
      key(content, 'End');
      await settle(fixture);
      expect(active()).toBe(1);
      key(content, 'ArrowUp');
      await settle(fixture);
      expect(active()).toBe(0);
      key(content, 'm');
      key(content, 'm');
      await settle(fixture);
      expect(document.activeElement).toBe(content);
      key(content, 'ArrowDown');
      await settle(fixture);
      expect(active()).toBe(1);
      viewer.close();
      el.remove();
    });

    it('viewer: stepping through files reads only where it rests', async () => {
      left.setCursor('/src/a.txt');
      const fixture = TestBed.createComponent(ViewerDialog);
      await actions.run('OPEN_METADATA_VIEW');
      await settle(fixture);
      viewer.step(1);
      await settle(fixture);
      viewer.step(1);
      await settle(fixture);
      expect(meta.reads).toEqual(['/src/a.txt']);
      await rest();
      await settle(fixture);
      expect(meta.reads).toEqual(['/src/a.txt', '/src/link']);
      viewer.close();
    });

    it('quick view reads metadata only on the metadata pane, after the cursor rested', async () => {
      left.setCursor('/src/a.txt');
      await actions.run('QUICK_VIEW');
      const fixture = TestBed.createComponent(QuickView);
      const el = fixture.nativeElement as HTMLElement;
      await settle(fixture);
      expect(meta.reads).toEqual([]);
      expect(meta.statusCalls).toBe(0);

      el.querySelector<HTMLButtonElement>('.pane-toggle')!.click();
      await settle(fixture);
      expect(meta.reads).toEqual(['/src/a.txt']);
      expect(meta.slots).toEqual(['quick']);

      left.setCursor('/src/bild.txt');
      await settle(fixture);
      left.setCursor('/src/link');
      await settle(fixture);
      await rest(); // one quiet of 300 ms, not two in a row
      await settle(fixture);
      expect(meta.reads).toEqual(['/src/a.txt', '/src/link']);

      left.setCursor('/src/Ordner');
      await settle(fixture);
      expect(el.textContent).toContain('Metadata is not available here.');
      await rest();
      expect(meta.reads).toHaveLength(2);

      el.querySelector<HTMLButtonElement>('.pane-toggle')!.click();
      left.setCursor('/src/a.txt');
      await rest();
      await settle(fixture);
      expect(el.querySelector('app-metadata-view')).toBeNull();
      expect(meta.reads).toHaveLength(2);
    });

    it('quick view: no row of the old file once the cursor moved on', async () => {
      meta.records['/src/a.txt'] = two;
      left.setCursor('/src/a.txt');
      await actions.run('QUICK_VIEW');
      quick.togglePane();
      const fixture = TestBed.createComponent(QuickView);
      const el = fixture.nativeElement as HTMLElement;
      await settle(fixture);
      expect(el.querySelector('app-preview-grid')).not.toBeNull();
      left.setCursor('/src/bild.txt');
      await settle(fixture);
      expect(el.querySelector('app-preview-grid')).toBeNull();
      expect(el.querySelector('.copy-value')!.getAttribute('aria-disabled')).toBe('true');
    });

    it('quick view: its buttons give the focus back to the list, table and filter keep it', async () => {
      meta.records['/src/a.txt'] = two;
      left.setCursor('/src/a.txt');
      await actions.run('QUICK_VIEW');
      const fixture = TestBed.createComponent(QuickView);
      const el = fixture.nativeElement as HTMLElement;
      await settle(fixture);
      const asked = () => ws.focusRequest()?.seq ?? 0;
      const click = async (selector: string) => {
        const before = asked();
        el.querySelector<HTMLElement>(selector)!.click();
        await settle(fixture);
        return asked() > before ? ws.focusRequest()!.side : null;
      };
      expect(await click('.pane-toggle')).toBe('left');
      expect(await click('input[type="search"]')).toBeNull();
      expect(await click('app-metadata-view .grid')).toBeNull();
      expect(await click('button.order')).toBe('left');
      expect(await click('.close')).toBe('left');
    });

    it('properties: two tabs, metadata read when its tab is selected, none for a folder', async () => {
      left.setCursor('/src/a.txt');
      const fixture = TestBed.createComponent(PropertiesDialog);
      const el = fixture.nativeElement as HTMLElement;
      document.body.appendChild(el);
      await actions.run('OPEN_ATTRIBUTE_DLG');
      await settle(fixture);
      const tabs = () => [...el.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
      const selected = () => tabs().map((t) => t.getAttribute('aria-selected'));
      expect(el.querySelector('[role="tablist"]')).not.toBeNull();
      expect(tabs().map((t) => t.textContent!.trim())).toEqual(['General', 'Metadata']);
      expect(selected()).toEqual(['true', 'false']);
      expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1]);
      expect(meta.reads).toEqual([]);
      expect(meta.statusCalls).toBe(0);
      tabs()[0].focus();
      key(tabs()[0], 'ArrowRight');
      await settle(fixture);
      expect(selected()).toEqual(['false', 'true']);
      expect(document.activeElement).toBe(tabs()[1]);
      const panel = el.querySelector('[role="tabpanel"]:not([hidden])')!;
      expect(panel.getAttribute('aria-labelledby')).toBe(tabs()[1].id);
      expect(panel.id).toBe(tabs()[1].getAttribute('aria-controls'));
      expect(meta.reads).toEqual(['/src/a.txt']);
      expect(meta.slots).toEqual(['properties']);
      const copy = () =>
        [...el.querySelectorAll<HTMLButtonElement>('.buttons button')].find(
          (b) => b.textContent!.trim() === 'Copy',
        )!;
      expect(copy().disabled).toBe(true); // it would copy the hidden general rows
      key(tabs()[1], 'ArrowRight'); // wraps
      await settle(fixture);
      expect(selected()).toEqual(['true', 'false']);
      expect(copy().disabled).toBe(false);
      props.close();

      left.setCursor('/src/Ordner');
      api.properties = (path) => ({ ...props_(path), kind: 'directory', size: null });
      await actions.run('OPEN_ATTRIBUTE_DLG');
      await settle(fixture);
      expect(selected()).toEqual(['true', 'false']); // every dialog starts on General
      tabs()[1].click();
      await settle(fixture);
      expect(el.textContent).toContain('Metadata is not available here.');
      expect(meta.reads).toHaveLength(1);
      props.close();
      el.remove();
    });
  });

  function props_(path: string): Properties {
    return {
      name: 'f.png',
      path,
      kind: 'file',
      targetKind: null,
      linkTarget: null,
      size: 2048,
      createdMs: null,
      modifiedMs: 0,
      accessedMs: null,
      readonly: false,
      format: PNG,
      unix: { mode: 0o644, uid: 1, gid: 1, owner: 'u', group: 'g', flagsHidden: null },
      windows: null,
    };
  }
});
