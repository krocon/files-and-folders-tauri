import { MetadataApi } from '../app/core/metadata/metadata-api';
import { MetaRecord, MetaRow, MetaTool, ReadSlot } from '../app/core/metadata/metadata.models';

export function metaTool(over: Partial<MetaTool['tool']> = {}, securityHint = false): MetaTool {
  return {
    tool: {
      state: 'ok',
      version: '13.68',
      path: '/opt/homebrew/bin/exiftool',
      name: null,
      configured: false,
      ...over,
    },
    securityHint,
    canInstall: false,
  };
}

export const EXIFTOOL_MISSING: MetaTool = metaTool({
  state: 'missing',
  version: null,
  path: null,
});

export function metaRow(path: string, over: Partial<MetaRow> = {}): MetaRow {
  return { path, state: 'ok', values: [], matches: [], ...over };
}

/** In-memory MetadataApi; a file without a record is `unreadable`, like Rust. */
export class FakeMetadataApi extends MetadataApi {
  statusAnswer: MetaTool | { error: unknown } = metaTool();
  statusCalls = 0;
  /** When set, `status` waits for it; the answer is the one set at call time. */
  gate: Promise<void> | null = null;
  records: Record<string, MetaRecord> = {};
  readonly reads: string[] = [];
  /** The slot of every read. */
  readonly slots: ReadSlot[] = [];
  homepageCalls = 0;
  /** When set, `openHomepage` rejects with it. */
  homepageError: unknown = null;

  openHomepage(): Promise<void> {
    this.homepageCalls++;
    return this.homepageError ? Promise.reject(this.homepageError) : Promise.resolve();
  }

  async status(): Promise<MetaTool> {
    this.statusCalls++;
    const answer = this.statusAnswer;
    const gate = this.gate;
    if (gate) {
      await gate;
    }
    if ('error' in answer) {
      throw answer.error;
    }
    return answer;
  }

  read(path: string, slot: ReadSlot): Promise<MetaRecord> {
    this.reads.push(path);
    this.slots.push(slot);
    return Promise.resolve(this.records[path] ?? { state: 'unreadable', tags: [] });
  }
}
