import { EditorApi } from '../app/core/editor/editor-api';
import type { EditorEvent, EditorFile, SaveRequest, Stamp } from '../app/core/editor/editor.models';
import type { EncodingId } from '../app/core/preview/preview.models';

/** One file in memory. `disk` is what `check` sees; a save with another `expected` is refused. */
export class FakeEditorApi extends EditorApi {
  file: EditorFile = {
    path: '/data/config.yml',
    name: 'config.yml',
    text: 'a: 1\n',
    encoding: 'utf-8',
    bom: false,
    lossy: false,
    readOnly: false,
    stamp: { size: 5, modifiedNs: '100' },
  };
  disk: Stamp | null = this.file.stamp;
  /** The next call of this name fails with it. */
  readonly fail = new Map<'open' | 'load' | 'save' | 'check', unknown>();
  readonly opened: string[] = [];
  readonly loads: (EncodingId | null)[] = [];
  readonly saves: SaveRequest[] = [];
  readonly states: { dirty: boolean; asking: boolean }[] = [];
  closed = 0;
  /** Holds saves back until it resolves. */
  slow: Promise<void> = Promise.resolve();
  private listener: (event: EditorEvent) => void = () => undefined;
  private written = 100;

  emit(event: EditorEvent): void {
    this.listener(event);
  }

  /** Another program writes the file. */
  touch(text: string): void {
    this.disk = { size: text.length, modifiedNs: String(++this.written) };
    this.file = { ...this.file, text, stamp: this.disk };
  }

  async open(path: string): Promise<void> {
    this.throwIf('open');
    this.opened.push(path);
  }

  async subscribe(onEvent: (event: EditorEvent) => void): Promise<void> {
    this.listener = onEvent;
  }

  async load(encoding: EncodingId | null): Promise<EditorFile> {
    this.loads.push(encoding);
    this.throwIf('load');
    return structuredClone({ ...this.file, encoding: encoding ?? this.file.encoding });
  }

  async save(req: SaveRequest): Promise<Stamp> {
    this.saves.push(structuredClone(req));
    await this.slow;
    this.throwIf('save');
    if (!req.overwrite && JSON.stringify(req.expected) !== JSON.stringify(this.disk)) {
      throw { code: 'changed_on_disk', message: 'changed', path: this.file.path };
    }
    this.touch(req.text);
    return this.disk!;
  }

  async check(): Promise<Stamp | null> {
    this.throwIf('check');
    return this.disk;
  }

  async state(dirty: boolean, asking: boolean): Promise<void> {
    this.states.push({ dirty, asking });
  }

  async close(): Promise<void> {
    this.closed++;
  }

  private throwIf(name: 'open' | 'load' | 'save' | 'check'): void {
    if (this.fail.has(name)) {
      const error = this.fail.get(name);
      this.fail.delete(name);
      throw error;
    }
  }
}
