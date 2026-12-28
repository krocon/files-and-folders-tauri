import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { EditorApi } from '../../../core/editor/editor-api';
import { FakeEditorApi } from '../../../../testing/fake-editor-api';
import { EditorStore, TextArea } from './editor.store';
import type { LineEnding } from './line-ending';

/**
 * The text component as the real engine is: every edit is a new revision, also undo; a text that
 * is loaded starts at 0 again; an edit is told some time later ({@link typeFast}), but before
 * anything that asks for the text gets it.
 */
class FakeArea implements TextArea {
  content = '';
  language = '';
  revision = 0;
  focused = 0;
  private untold = false;
  /** Typed while the text is being fetched. */
  duringText: (() => void) | null = null;
  private loaded = '';
  constructor(private readonly store: () => EditorStore) {}

  async load(text: string, name: string): Promise<void> {
    this.content = this.loaded = text;
    this.language = name;
    this.revision = 0;
    this.tell();
  }
  async settled(): Promise<void> {
    if (this.untold) {
      this.tell();
    }
  }
  async text(): Promise<string> {
    await this.settled();
    const now = this.content;
    const during = this.duringText;
    this.duringText = null;
    during?.();
    return now;
  }
  async setLineEnding(to: LineEnding): Promise<void> {
    const eol = { lf: '\n', crlf: '\r\n', cr: '\r' }[to];
    this.type(this.content.replace(/\r\n|\r|\n/g, eol));
  }
  focus(): void {
    this.focused++;
  }
  type(content: string): void {
    this.typeFast(content);
    this.tell();
  }
  /** The next key comes before the component has told of this one. */
  typeFast(content: string): void {
    this.content = content;
    this.revision++;
    this.untold = true;
  }
  private tell(): void {
    this.untold = false;
    this.store().changed({ revision: this.revision, dirty: this.content !== this.loaded });
  }
}

let api: FakeEditorApi;
let store: EditorStore;
let area: FakeArea;

beforeEach(async () => {
  api = new FakeEditorApi();
  TestBed.configureTestingModule({
    providers: [EditorStore, { provide: EditorApi, useValue: api }],
  });
  store = TestBed.inject(EditorStore);
  area = new FakeArea(() => store);
  await store.open(area);
});

/** Another window, whose file cannot be read at first. */
async function openFailing(error: unknown): Promise<void> {
  store = TestBed.runInInjectionContext(() => new EditorStore());
  area = new FakeArea(() => store);
  api.fail.set('load', error);
  await store.open(area);
}

describe('EditorStore: reading', () => {
  it('shows the file, named after it so the right grammar colours it', () => {
    expect(store.phase()).toBe('ready');
    expect(area.content).toBe('a: 1\n');
    expect(area.language).toBe('config.yml');
    expect(store.dirty()).toBe(false);
    expect(store.lineEnding()).toBe('lf');
  });

  it('says why a file cannot be shown, and reads it again on request', async () => {
    await openFailing({ code: 'not_text', message: 'binary', path: '/data/a.bin' });
    expect(store.phase()).toBe('failed');
    expect(store.error()?.code).toBe('not_text');
    await store.reload();
    expect(store.phase()).toBe('ready');
    expect(store.error()).toBeNull();
  });

  it('cannot save what was never shown', async () => {
    await openFailing({ code: 'io', message: 'x', path: null });
    store.changed({ revision: 99, dirty: true });
    expect(await store.save()).toBe(false);
    expect(api.saves).toEqual([]);
  });

  it('is an error, not an empty file, when the text component does not start', async () => {
    area.load = () => Promise.reject(new Error('no engine'));
    await store.reload();
    expect(store.phase()).toBe('failed');
    store.changed({ revision: 99, dirty: true });
    expect(await store.save()).toBe(false);
    expect(api.saves).toEqual([]);
    await store.close(); // there is no text to ask about
    expect(api.closed).toBe(1);
  });

  it('keeps the text when the file cannot be read again', async () => {
    area.type('mine');
    store.readAs('latin-1');
    api.fail.set('load', { code: 'not_found', message: '', path: null });
    await store.discard();
    expect(store.phase()).toBe('ready');
    expect(store.saveError()?.code).toBe('not_found');
    expect([area.content, store.encoding(), store.dirty()]).toEqual(['mine', 'utf-8', true]);
    await store.close();
    await store.saveAndClose();
    expect(api.saves.at(-1)?.text).toBe('mine');
    expect(api.closed).toBe(1);
  });

  it('is read-only when saving would lose bytes, until a fitting encoding is chosen', async () => {
    api.file = { ...api.file, lossy: true };
    await store.reload();
    expect(store.readOnly()).toBe(true);
    api.file = { ...api.file, lossy: false };
    store.readAs('windows-1252');
    await vi.waitFor(() => expect(store.readOnly()).toBe(false));
    expect(api.loads).toEqual([null, null, 'windows-1252']);
  });

  it('keeps the chosen encoding when it reads the file again', async () => {
    store.readAs('latin-1');
    await vi.waitFor(() => expect(store.encoding()).toBe('latin-1'));
    await store.reload();
    expect(api.loads).toEqual([null, 'latin-1', 'latin-1']);
  });
});

describe('EditorStore: saving', () => {
  it('writes the text with the encoding, the mark and the stamp it was read with', async () => {
    area.type('a: 2\n');
    expect(store.dirty()).toBe(true);
    expect(await store.save()).toBe(true);
    expect(api.saves).toEqual([
      {
        text: 'a: 2\n',
        encoding: 'utf-8',
        bom: false,
        expected: { size: 5, modifiedNs: '100' },
        overwrite: false,
      },
    ]);
    expect(store.dirty()).toBe(false);
    area.type('a: 3\n');
    expect(await store.save()).toBe(true);
    expect(api.saves[1].expected).toEqual({ size: 5, modifiedNs: '101' });
  });

  it('does not write a file nobody changed', async () => {
    expect(await store.save()).toBe(true);
    expect(api.saves).toEqual([]);
  });

  it('writes the first edit even when it was not told of yet', async () => {
    area.typeFast('a: 2\n');
    expect(store.dirty()).toBe(false);
    expect(await store.save()).toBe(true);
    expect(api.saves.map((s) => s.text)).toEqual(['a: 2\n']);
  });

  it('reads the file again only after a save that still runs', async () => {
    area.type('a: 2\n');
    let done!: () => void;
    api.slow = new Promise((r) => (done = r));
    const saving = store.save();
    await vi.waitFor(() => expect(api.saves).toHaveLength(1));
    const reading = store.reload();
    await Promise.resolve();
    expect(api.loads).toEqual([null]);
    done();
    await saving;
    await reading;
    expect(area.content).toBe('a: 2\n');
    area.type('a: 3\n'); // the revisions started again: this is the number that was saved
    expect(store.dirty()).toBe(true);
    expect(await store.save()).toBe(true);
    expect(store.question()).toBeNull();
  });

  it('knows that undoing back over a save is a change', async () => {
    area.type('a: 2\n');
    await store.save();
    area.type('a: 1\n'); // undo: the text as it was read, no longer the one on disk
    expect(store.dirty()).toBe(true);
  });

  it('writes what was typed while it fetched the text', async () => {
    area.type('a: 2\n');
    area.duringText = () => area.type('a: 22\n');
    await store.save();
    expect(api.saves.at(-1)?.text).toBe('a: 22\n');
    expect(store.dirty()).toBe(false);
  });

  it('stays unsaved when something was typed while it wrote', async () => {
    area.type('a: 2\n');
    let done!: () => void;
    api.slow = new Promise((r) => (done = r));
    const saving = store.save();
    await vi.waitFor(() => expect(api.saves).toHaveLength(1));
    expect(store.saving()).toBe(true);
    area.type('a: 22\n');
    done();
    expect(await saving).toBe(true);
    expect(store.saving()).toBe(false);
    expect(store.dirty()).toBe(true);
  });

  it('saves one after the other: the second one knows the stamp of the first', async () => {
    area.type('a: 2\n');
    let done!: () => void;
    api.slow = new Promise((r) => (done = r));
    const first = store.save();
    await vi.waitFor(() => expect(api.saves).toHaveLength(1));
    area.type('a: 3\n');
    const second = store.save();
    done();
    expect([await first, await second]).toEqual([true, true]);
    expect(api.saves.map((s) => s.text)).toEqual(['a: 2\n', 'a: 3\n']);
    expect(store.question()).toBeNull();
  });

  it('keeps the text and says so when saving fails', async () => {
    area.type('a: 2\n');
    api.fail.set('save', { code: 'disk_full', message: 'full', path: null });
    expect(await store.save()).toBe(false);
    expect(store.saveError()?.code).toBe('disk_full');
    expect(store.dirty()).toBe(true);
    expect(area.content).toBe('a: 2\n');
    expect(await store.save()).toBe(true);
    expect(store.saveError()).toBeNull();
  });

  it('offers UTF-8 for a character the encoding does not have', async () => {
    store.saveAs('latin-1');
    expect(store.dirty()).toBe(true);
    area.type('€\n');
    api.fail.set('save', { code: 'unmappable_char', message: '€ (1:1)', path: null });
    expect(await store.save()).toBe(false);
    expect(store.saveError()?.code).toBe('unmappable_char');
    store.saveAs('utf-8');
    expect(await store.save()).toBe(true);
    expect(api.saves.at(-1)).toMatchObject({ encoding: 'utf-8', bom: false });
  });

  it('writes UTF-16 with the mark that tells it apart, UTF-8 as the file had it', async () => {
    store.saveAs('utf-16le');
    await store.save();
    expect(api.saves.at(-1)).toMatchObject({ encoding: 'utf-16le', bom: true });
    api.file = { ...api.file, encoding: 'utf-8', bom: true };
    store.readAs('utf-8');
    await vi.waitFor(() => expect(store.encoding()).toBe('utf-8'));
    area.type('b');
    await store.save();
    expect(api.saves.at(-1)).toMatchObject({ encoding: 'utf-8', bom: true });
  });

  it('is clean again when the encoding is set back', () => {
    store.saveAs('latin-1');
    store.saveAs('utf-8');
    expect(store.dirty()).toBe(false);
  });

  it('changes line endings as an edit of the text', async () => {
    await store.setLineEnding('crlf');
    expect(store.lineEnding()).toBe('crlf');
    await store.save();
    expect(api.saves.at(-1)?.text).toBe('a: 1\r\n');
  });

  it('shows the line endings the text has after undo', async () => {
    api.touch('a\r\nb\n');
    await store.reload();
    expect([store.lineEnding(), store.mixedLineEndings()]).toEqual(['lf', true]);
    await store.setLineEnding('crlf');
    expect([store.lineEnding(), store.mixedLineEndings()]).toEqual(['crlf', false]);
    area.type('a\r\nb\n'); // undo
    await vi.waitFor(() => expect(store.mixedLineEndings()).toBe(true));
    expect(store.lineEnding()).toBe('lf');
  });

  it('never writes a read-only file', async () => {
    api.file = { ...api.file, readOnly: true };
    await store.reload();
    store.changed({ revision: 50, dirty: true });
    store.saveAs('latin-1');
    expect(await store.save()).toBe(false);
    expect(api.saves).toEqual([]);
  });
});

describe('EditorStore: another program changed the file', () => {
  it('notices it when the window gets the focus, and that the file is gone', async () => {
    api.touch('b: 1\n');
    await store.look();
    expect(store.disk()).toBe('changed');
    api.disk = null;
    await store.look();
    expect(store.disk()).toBe('gone');
  });

  it('reads it again without a question when nothing would be lost', async () => {
    api.touch('b: 1\n');
    await store.look();
    store.askReload();
    await vi.waitFor(() => expect(area.content).toBe('b: 1\n'));
    expect(store.question()).toBeNull();
    expect(store.disk()).toBe('same');
  });

  it('asks first when unsaved text would be lost', async () => {
    area.type('mine');
    api.touch('b: 1\n');
    await store.look();
    store.askReload();
    expect(store.question()).toBe('reload');
    expect(area.content).toBe('mine');
    await store.discard();
    expect(area.content).toBe('b: 1\n');
    expect(store.dirty()).toBe(false);
  });

  it('asks before other people’s text is lost, and overwrites only on demand', async () => {
    area.type('mine');
    api.touch('theirs');
    expect(await store.save()).toBe(false);
    expect(store.question()).toBe('conflict');
    expect(store.saveError()).toBeNull();
    await store.overwrite();
    expect(api.saves.at(-1)).toMatchObject({ text: 'mine', overwrite: true });
    expect(store.question()).toBeNull();
    expect(store.dirty()).toBe(false);
  });

  it('asks when the encoding is read again over unsaved text', async () => {
    area.type('mine');
    store.readAs('latin-1');
    expect(store.question()).toBe('reload');
    store.stay();
    expect(store.question()).toBeNull();
    expect(area.content).toBe('mine');
    expect(store.encoding()).toBe('utf-8');
    store.askReload(); // the wish for another encoding is gone with the answer
    await store.discard();
    expect(api.loads).toEqual([null, null]);
  });

  it('keeps quiet after "keep mine", until the file changes once more', async () => {
    api.touch('b');
    await store.look();
    store.keepMine();
    expect(store.disk()).toBe('same');
    expect(area.focused).toBe(1);
    await store.look();
    expect(store.disk()).toBe('same');
    api.touch('c');
    await store.look();
    expect(store.disk()).toBe('changed');
    area.type('mine');
    expect(await store.save()).toBe(false); // the file is still not the one that was read
    expect(store.question()).toBe('conflict');
  });

  it('counts a text the file does not have as unsaved, also when nothing was typed', async () => {
    expect(store.dirty()).toBe(false);
    api.touch('theirs');
    await store.look();
    expect(store.dirty()).toBe(false); // not decided yet: theirs is on disk, mine was only read
    store.keepMine();
    expect(store.dirty()).toBe(true);
    await store.close();
    expect(store.question()).toBe('close');
    await store.saveAndClose();
    expect(store.question()).toBe('conflict');
    await store.overwrite();
    expect(api.saves.at(-1)).toMatchObject({ text: 'a: 1\n', overwrite: true });
    expect(api.closed).toBe(1);
  });

  it('has nothing to save any more when the file is again the one that was read', async () => {
    const read = api.disk;
    api.touch('theirs');
    await store.look();
    store.keepMine();
    api.disk = read;
    await store.look();
    expect(store.dirty()).toBe(false);
  });

  it('asks before the only copy of a deleted file is lost', async () => {
    api.disk = null;
    await store.look();
    await store.close();
    expect(store.question()).toBe('close');
    expect(api.closed).toBe(0);
  });

  it('writes a file that is gone when the text is to be kept', async () => {
    api.disk = null;
    await store.look();
    expect(await store.save()).toBe(false);
    expect(store.question()).toBe('conflict');
    await store.overwrite();
    expect(api.saves.at(-1)?.overwrite).toBe(true);
    expect(store.disk()).toBe('same');
  });

  it('is not disturbed by a look at the file that fails', async () => {
    api.fail.set('check', { code: 'server_unreachable', message: '', path: null });
    await store.look();
    expect(store.disk()).toBe('same');
    expect(store.phase()).toBe('ready');
  });
});

describe('EditorStore: closing', () => {
  const last = () => api.states.at(-1);

  it('closes at once when nothing is unsaved', async () => {
    await store.close();
    expect(api.closed).toBe(1);
  });

  it('asks about an edit that was not told of yet', async () => {
    area.typeFast('x');
    await store.close();
    expect(store.question()).toBe('close');
    expect(api.closed).toBe(0);
  });

  it('has the caret in the text after every answer', async () => {
    area.type('mine');
    api.touch('theirs');
    await store.save();
    await store.overwrite();
    expect(area.focused).toBe(1);
    area.type('more');
    await store.close();
    api.fail.set('save', { code: 'disk_full', message: '', path: null });
    await store.saveAndClose();
    expect(area.focused).toBe(2);
    store.dismiss();
    expect(store.saveError()).toBeNull();
    expect(area.focused).toBe(3);
  });

  it('reports unsaved text, so closing the window can be held back', () => {
    area.type('x');
    TestBed.tick();
    expect(last()).toEqual({ dirty: true, asking: false });
  });

  it('asks when there is unsaved text; "go on" keeps the window', async () => {
    area.type('x');
    await store.close();
    TestBed.tick();
    expect(store.question()).toBe('close');
    expect(last()).toEqual({ dirty: true, asking: true });
    expect(api.closed).toBe(0);
    store.stay();
    TestBed.tick();
    expect(last()).toEqual({ dirty: true, asking: false });
    expect(api.closed).toBe(0);
  });

  it('closes without saving on demand', async () => {
    area.type('x');
    await store.close();
    await store.discard();
    expect(api.closed).toBe(1);
    expect(api.saves).toEqual([]);
  });

  it('saves and closes; the app that waits for it hears nothing else meanwhile', async () => {
    area.type('x');
    await store.close();
    TestBed.tick();
    let done!: () => void;
    api.slow = new Promise((r) => (done = r));
    const closing = store.saveAndClose();
    await vi.waitFor(() => expect(api.saves).toHaveLength(1));
    TestBed.tick();
    expect(last()?.asking).toBe(true);
    done();
    await closing;
    expect(api.closed).toBe(1);
  });

  it('does not close when saving fails – and no longer holds up the app', async () => {
    area.type('x');
    await store.close();
    api.fail.set('save', { code: 'disk_full', message: '', path: null });
    await store.saveAndClose();
    TestBed.tick();
    expect(api.closed).toBe(0);
    expect(store.question()).toBeNull();
    expect(store.saveError()?.code).toBe('disk_full');
    expect(last()).toEqual({ dirty: true, asking: false });
  });

  it('closes after the conflict on the way was answered', async () => {
    area.type('mine');
    api.touch('theirs');
    await store.close();
    await store.saveAndClose();
    expect(store.question()).toBe('conflict');
    expect(api.closed).toBe(0);
    await store.overwrite();
    expect(api.closed).toBe(1);
  });

  it('stays open when the conflict on the way was answered with "read again"', async () => {
    area.type('mine');
    api.touch('theirs');
    await store.close();
    await store.saveAndClose();
    await store.discard();
    expect(area.content).toBe('theirs');
    expect(api.closed).toBe(0);
    await store.close();
    expect(api.closed).toBe(1);
  });
});
