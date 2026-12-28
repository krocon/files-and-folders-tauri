import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { EditorApi } from '../../../core/editor/editor-api';
import type { EditorFile, Stamp } from '../../../core/editor/editor.models';
import { toFsError } from '../../../core/fs/fs-error';
import type { FsError } from '../../../core/fs/fs.models';
import type { EncodingId } from '../../../core/preview/preview.models';
import { LineEnding, lineEndingOf } from './line-ending';

/** What the window needs of the text component (`editor-area.ts`). */
export interface TextArea {
  /** Replaces the text; rejects when the component does not run. */
  load(text: string, name: string): Promise<void>;
  text(): Promise<string>;
  setLineEnding(to: LineEnding): Promise<void>;
  focus(): void;
}

/** What the user is asked: about closing, about a file that changed, about losing the text. */
export type Question = 'close' | 'conflict' | 'reload';

type FileInfo = Omit<EditorFile, 'text'>;

/**
 * One text file in one window (design 090 E4/E6/E7): reading, saving, and every question
 * before something is lost. The text itself lives in the component – it is fetched only to
 * be written.
 */
@Injectable()
export class EditorStore {
  private readonly api = inject(EditorApi);

  readonly phase = signal<'loading' | 'ready' | 'failed'>('loading');
  /** Why the file cannot be shown. */
  readonly error = signal<FsError | null>(null);
  /** Why it was not saved, or the window not closed. */
  readonly saveError = signal<FsError | null>(null);
  readonly file = signal<FileInfo | null>(null);
  readonly question = signal<Question | null>(null);
  readonly disk = signal<'same' | 'changed' | 'gone'>('same');
  readonly saving = signal(false);
  readonly encoding = signal<EncodingId>('utf-8');
  readonly lineEnding = signal<LineEnding>('lf');
  readonly mixedLineEndings = signal(false);

  readonly readOnly = computed(() => {
    const file = this.file();
    return !file || file.readOnly || file.lossy;
  });
  /** The text differs from the file. */
  private readonly edited = signal(false);
  readonly dirty = computed(
    () => this.edited() || (!!this.file() && this.encoding() !== this.file()!.encoding),
  );

  /** The window is about to close: it asks, or saves first. */
  private readonly closing = signal(false);
  private area: TextArea | null = null;
  /** The encoding the user reads the file with; null = found out. */
  private chosen: EncodingId | null = null;
  private revision = 0;
  /** The revision on disk; null = none since the file was read (the component knows). */
  private savedRevision: number | null = null;
  /** The file as it was looked at last, and a state the user does not want to hear of again. */
  private seen = '';
  private ignored: string | null = null;
  /** The encoding to read with when the user says yes. */
  private wanted: EncodingId | null = null;
  private sequence = 0;
  private saves: Promise<unknown> = Promise.resolve();

  constructor() {
    let told = 'false/false';
    effect(() => {
      const [dirty, asking] = [this.dirty(), this.closing()];
      if (told !== `${dirty}/${asking}`) {
        told = `${dirty}/${asking}`;
        this.api.state(dirty, asking).catch(() => undefined);
      }
    });
  }

  open(area: TextArea): Promise<void> {
    this.area = area;
    return this.reload();
  }

  /** Reads the file; unsaved text is gone ({@link askReload} asks before). */
  async reload(encoding = this.chosen): Promise<void> {
    const mine = ++this.sequence;
    this.chosen = encoding;
    this.question.set(null);
    this.saveError.set(null);
    this.phase.set('loading');
    try {
      const { text, ...file } = await this.api.load(encoding);
      if (mine !== this.sequence) {
        return;
      }
      await this.area!.load(text, file.name);
      if (mine !== this.sequence) {
        return;
      }
      this.savedRevision = null;
      this.edited.set(false);
      this.file.set(file);
      this.encoding.set(file.encoding);
      this.noteLineEndings(text);
      this.disk.set('same');
      this.ignored = null;
      this.error.set(null);
      this.phase.set('ready');
      this.area!.focus();
    } catch (e) {
      if (mine === this.sequence) {
        this.error.set(toFsError(e));
        this.phase.set('failed');
      }
    }
  }

  /** The component reports an edit. */
  changed(change: { readonly revision: number; readonly dirty: boolean }): void {
    this.revision = change.revision;
    // after a save the component's own mark still means the text it was given
    this.edited.set(
      this.savedRevision === null ? change.dirty : change.revision !== this.savedRevision,
    );
  }

  /** Writes the text if there is anything to write; false = it is not on disk. */
  save(): Promise<boolean> {
    return this.enqueue(false);
  }

  /** The answer to `conflict`: my text wins. */
  async overwrite(): Promise<void> {
    this.question.set(null);
    await this.closeIf(await this.enqueue(true));
  }

  private enqueue(overwrite: boolean): Promise<boolean> {
    const next = this.saves.then(() => this.write(overwrite));
    this.saves = next;
    return next;
  }

  private async write(overwrite: boolean): Promise<boolean> {
    const file = this.file();
    if (this.phase() !== 'ready' || !file || this.readOnly()) {
      return false;
    }
    if (!overwrite && !this.dirty() && this.disk() === 'same') {
      return true;
    }
    const encoding = this.encoding();
    // as the file had it; UTF-16 cannot be told apart without its mark
    const bom = encoding === file.encoding ? file.bom : encoding.startsWith('utf-16');
    this.saving.set(true);
    try {
      const { text, revision } = await this.snapshot();
      const stamp = await this.api.save({ text, encoding, bom, expected: file.stamp, overwrite });
      this.file.set({ ...file, encoding, bom, stamp });
      this.chosen = encoding;
      this.savedRevision = revision;
      this.edited.set(this.revision !== revision);
      this.noteLineEndings(text);
      this.disk.set('same');
      this.ignored = null;
      this.saveError.set(null);
      return true;
    } catch (e) {
      const error = toFsError(e);
      if (error.code === 'changed_on_disk') {
        this.question.set('conflict');
      } else {
        this.saveError.set(error);
      }
      return false;
    } finally {
      this.saving.set(false);
    }
  }

  /** The text and the revision it is – typing goes on while it is fetched. */
  private async snapshot(): Promise<{ text: string; revision: number }> {
    for (let i = 0; ; i++) {
      const revision = this.revision;
      const text = await this.area!.text();
      if (revision === this.revision || i === 3) {
        return { text, revision };
      }
    }
  }

  private noteLineEndings(text: string): void {
    const { kind, mixed } = lineEndingOf(text);
    this.lineEnding.set(kind);
    this.mixedLineEndings.set(mixed);
  }

  // ---- encoding and line endings ----

  /** The bytes of the file mean something else: reads it again. */
  readAs(encoding: EncodingId): void {
    this.askReload(encoding);
  }

  /** The next save writes this encoding. */
  saveAs(encoding: EncodingId): void {
    if (!this.readOnly()) {
      this.encoding.set(encoding);
      this.saveError.set(null);
    }
  }

  async setLineEnding(to: LineEnding): Promise<void> {
    if (this.readOnly() || this.phase() !== 'ready') {
      return;
    }
    await this.area!.setLineEnding(to);
    this.lineEnding.set(to);
    this.mixedLineEndings.set(false);
  }

  // ---- the file on disk ----

  /** Is it still the file that was read? Asked when the window gets the focus. */
  async look(): Promise<void> {
    if (this.phase() !== 'ready' || this.saving()) {
      return;
    }
    const mine = this.file();
    let now: Stamp | null;
    try {
      now = await this.api.check();
    } catch {
      return; // saving will tell
    }
    if (mine !== this.file() || this.saving()) {
      return; // read or written meanwhile
    }
    const same = now !== null && key(now) === key(mine!.stamp);
    const quiet = same || key(now) === this.ignored;
    this.disk.set(quiet ? 'same' : now === null ? 'gone' : 'changed');
    this.seen = key(now);
  }

  /** The banner goes; saving still asks, for the file is not the one that was read. */
  keepMine(): void {
    this.ignored = this.seen;
    this.disk.set('same');
  }

  askReload(encoding = this.chosen): void {
    this.wanted = encoding;
    if (this.dirty()) {
      this.question.set('reload');
    } else {
      void this.reload(encoding);
    }
  }

  // ---- questions ----

  /** The window is to close. */
  async close(): Promise<void> {
    if (this.dirty()) {
      this.closing.set(true);
      this.question.set('close');
    } else {
      await this.leave();
    }
  }

  async saveAndClose(): Promise<void> {
    this.question.set(null);
    await this.closeIf(await this.save());
  }

  /** Goes on with the close that was asked about, unless there is something left to say. */
  private async closeIf(saved: boolean): Promise<void> {
    if (this.closing() && saved && !this.dirty()) {
      await this.leave();
    } else if (this.question() === null) {
      this.closing.set(false);
    }
  }

  /** My changes may go: closes the window, or reads the file again. */
  async discard(): Promise<void> {
    const question = this.question();
    this.question.set(null);
    if (question === 'close') {
      await this.leave();
    } else {
      this.closing.set(false);
      await this.reload(question === 'reload' ? this.wanted : this.chosen);
    }
  }

  /** Back to the text. */
  stay(): void {
    this.question.set(null);
    this.closing.set(false);
    this.area?.focus();
  }

  private async leave(): Promise<void> {
    try {
      await this.api.close();
    } catch (e) {
      this.closing.set(false);
      this.saveError.set(toFsError(e));
    }
  }
}

function key(stamp: Stamp | null): string {
  return stamp ? `${stamp.size}/${stamp.modifiedNs}` : 'gone';
}
