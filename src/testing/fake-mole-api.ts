import { MoleApi } from '../app/core/mole/mole-api';
import {
  MoleProtected,
  MoleReport,
  MoleRow,
  MoleRowLocation,
  MoleStatus,
} from '../app/core/mole/mole.models';

export function moleRow(path: string, over: Partial<MoleRow> = {}): MoleRow {
  return {
    section: 'Developer tools',
    path,
    sizeText: '1KB',
    sizeBytes: 1024,
    note: null,
    trash: false,
    ...over,
  };
}

export function moleReport(over: Partial<MoleReport> = {}): MoleReport {
  return {
    id: 'r1',
    recognised: true,
    rows: [moleRow('/Users/demo/Library/Caches/a')],
    notes: [],
    summary: { spaceText: '1KB', items: 1, categories: 1 },
    protected: ['/keep/*'],
    system: 'skipped',
    trashItems: null,
    trashProtected: false,
    runsTools: false,
    raw: ['Clean Your Mac'],
    ...over,
  };
}

export function moleStatus(over: Partial<MoleStatus> = {}): MoleStatus {
  return {
    supported: true,
    state: 'ok',
    version: '1.53.0',
    brew: true,
    whitelistPath: '/Users/demo/.config/mole/whitelist',
    whitelistDir: '/Users/demo/.config/mole',
    running: null,
    lastReport: null,
    ...over,
  };
}

/** In-memory MoleApi: answers are fields, calls are recorded. */
export class FakeMoleApi extends MoleApi {
  answer: MoleStatus = moleStatus();
  /** Answers of the following `status` calls, first in first out (then `answer`). */
  next: MoleStatus[] = [];
  statusError: unknown = null;
  protectError: unknown = null;
  locateError: unknown = null;
  statusCalls = 0;
  protectCalls: [string, number][] = [];
  locateCalls: [string, number][] = [];
  homepage = 0;
  /** When set, `status` waits for this promise before answering. */
  gate: Promise<void> | null = null;

  async status(): Promise<MoleStatus> {
    this.statusCalls++;
    const answer = this.next.shift() ?? this.answer;
    const error = this.statusError;
    if (this.gate) {
      await this.gate;
    }
    if (error) {
      throw error;
    }
    return answer;
  }

  async protect(reportId: string, row: number): Promise<MoleProtected> {
    this.protectCalls.push([reportId, row]);
    if (this.protectError) {
      throw this.protectError;
    }
    return { added: true, protected: 2 };
  }

  async locateRow(reportId: string, row: number): Promise<MoleRowLocation> {
    this.locateCalls.push([reportId, row]);
    if (this.locateError) {
      throw this.locateError;
    }
    return { dir: '/Users/demo/Library/Caches', path: '/Users/demo/Library/Caches/a' };
  }

  async openHomepage(): Promise<void> {
    this.homepage++;
  }
}
