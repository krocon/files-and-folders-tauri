import { moleReport, moleRow, moleStatus } from '../../../testing/fake-mole-api';
import {
  canClean,
  canProtect,
  confirmFacts,
  phaseAfterStatus,
  phaseOfRun,
  tableRows,
  tailLines,
} from './mole-logic';

describe('mole logic (design 082)', () => {
  it('turns what is installed into the state of the dialog', () => {
    expect(phaseAfterStatus(moleStatus({ state: 'ok' }))).toBe('idle');
    expect(phaseAfterStatus(moleStatus({ state: 'missing', brew: true }))).toBe('missing');
    expect(phaseAfterStatus(moleStatus({ state: 'missing', brew: false }))).toBe('missingNoBrew');
    expect(phaseAfterStatus(moleStatus({ state: 'tooOld' }))).toBe('tooOld');
    expect(phaseAfterStatus(moleStatus({ state: 'broken' }))).toBe('tooOld');
    expect(phaseAfterStatus(moleStatus({ state: 'unsupported', supported: false }))).toBe(
      'unsupported',
    );
    // "supported" is what counts, whatever else the answer says
    expect(phaseAfterStatus(moleStatus({ state: 'ok', supported: false }))).toBe('unsupported');
    expect(phaseOfRun('preview')).toBe('scanning');
    expect(phaseOfRun('clean')).toBe('cleaning');
    expect(phaseOfRun('install')).toBe('installing');
  });

  it('allows the cleanup only after a preview that skipped the system caches (E11)', () => {
    expect(canClean(moleReport({ system: 'skipped' }))).toBe(true);
    expect(canClean(moleReport({ system: 'included' }))).toBe(false);
    expect(canClean(moleReport({ system: 'unknown' }))).toBe(false);
    expect(canClean(null)).toBe(false);
    // text instead of a table is no obstacle – the gate is the system line
    expect(canClean(moleReport({ recognised: false, rows: [], system: 'skipped' }))).toBe(true);
  });

  it('offers "protect" for a row of a recognised preview', () => {
    const report = moleReport({
      rows: [moleRow('/a'), moleRow('/Users/d/.Trash', { trash: true })],
    });
    expect(canProtect(report, 0)).toBe(true);
    expect(canProtect(report, 1)).toBe(true);
    expect(canProtect(report, 2)).toBe(false);
    expect(canProtect(report, -1)).toBe(false);
    expect(canProtect(null, 0)).toBe(false);
    expect(canProtect(moleReport({ recognised: false, rows: [] }), 0)).toBe(false);
  });

  it('says what the confirmation has to warn about', () => {
    const base = confirmFacts(moleReport());
    expect(base).toEqual({ trash: 'maybe', trashItems: null, runsTools: false, spaceText: '1KB' });
    expect(confirmFacts(moleReport({ trashItems: 12 }))).toMatchObject({
      trash: 'count',
      trashItems: 12,
    });
    // only the literal entry in the whitelist takes the warning away (E7)
    expect(confirmFacts(moleReport({ trashItems: 12, trashProtected: true })).trash).toBe(
      'protected',
    );
    expect(confirmFacts(moleReport({ runsTools: true })).runsTools).toBe(true);
    expect(confirmFacts(moleReport({ summary: null })).spaceText).toBeNull();
  });

  it('lists the rows largest first and keeps their index in the report', () => {
    const report = moleReport({
      trashItems: 3,
      rows: [
        moleRow('/small', { sizeBytes: 10, sizeText: '10B' }),
        moleRow('/unknown', { sizeBytes: null, sizeText: 'size unknown' }),
        moleRow('/big', { sizeBytes: 5000, sizeText: '4.9KB' }),
        moleRow('/Users/d/.Trash', { sizeBytes: 300, sizeText: '', trash: true }),
        moleRow('/same', { sizeBytes: 10, sizeText: '10B' }),
      ],
    });
    const rows = tableRows(report);
    expect(rows.map((r) => r.path)).toEqual([
      '/big',
      '/Users/d/.Trash',
      '/small',
      '/same',
      '/unknown',
    ]);
    expect(rows.map((r) => r.index)).toEqual([2, 3, 0, 4, 1]);
    expect(rows[1]).toMatchObject({ trash: true, trashItems: 3 });
    expect(rows[0].trashItems).toBeNull();
    expect(tableRows(moleReport({ recognised: false, rows: [moleRow('/a')] }))).toEqual([]);
  });

  it('keeps the newest lines', () => {
    expect(tailLines(['a', 'b'], ['c'], 5)).toEqual(['a', 'b', 'c']);
    expect(tailLines(['a', 'b'], ['c', 'd'], 3)).toEqual(['b', 'c', 'd']);
    expect(tailLines([], ['a', 'b', 'c'], 2)).toEqual(['b', 'c']);
    expect(tailLines(['a'], [], 2)).toEqual(['a']);
  });
});
