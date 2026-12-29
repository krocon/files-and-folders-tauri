import { computed } from '@angular/core';
import { afterEach } from 'vitest';
import { setLanguage, useLanguage } from '../../../core/i18n/i18n';
import { SelectionModel } from '@guiexpert/table';
import { dir, entry } from '../../../../testing/fs-fixtures';
import { arrivingRow, DirEntry, parentRow } from '../../../core/fs/fs.models';
import { createFileTable, FILE_LIST_SHORTCUTS, ROW_HEIGHT } from './file-table-model';

describe('createFileTable', () => {
  it('creates a compact table without table selection and with file-list shortcuts', () => {
    const { options, body, model } = createFileTable('path-1');
    expect(options.defaultRowHeights.body).toBe(ROW_HEIGHT);
    expect(options.hoverColumnVisible).toBe(false);
    expect(options.tableTopBorderVisible).toBe(false);
    expect((options.getSelectionModel?.() as SelectionModel).selectionType).toBe('none');
    expect(options.shortcutActionIdMapping).toEqual(FILE_LIST_SHORTCUTS);
    expect(options.ariaLabelledBy).toBe('path-1');
    expect(model.getBodyModel()).toBe(body);
  });
});

describe('FileBodyModel.maxSize', () => {
  it('is the largest known size of the rows shown, without ".."', () => {
    const { body } = createFileTable('x');
    expect(body.maxSize()).toBe(0);
    body.setRows([
      { ...parentRow('/'), size: 9999 } as DirEntry,
      dir('d', { path: '/d' }),
      entry('a', { path: '/a', size: 100 }),
      entry('.big', { path: '/.big', size: 5000, hidden: true }),
    ]);
    expect(body.maxSize()).toBe(5000);
    // filtered out rows do not count: the largest row shown fills the column
    body.externalFilterChanged((row: DirEntry) => !row.hidden);
    expect(body.maxSize()).toBe(100);
  });

  it('follows rows replaced in place (a file being written, a calculated folder)', () => {
    const { body } = createFileTable('x');
    const d = dir('d', { path: '/d' });
    body.setRows([d, entry('a', { path: '/a', size: 100 })]);
    expect(body.maxSize()).toBe(100);
    body.replaceRows([{ ...d, size: 4096 }]);
    expect(body.maxSize()).toBe(4096);
    // sorting keeps the scale
    body.sort((a, b) => (a.size ?? 0) - (b.size ?? 0));
    expect(body.maxSize()).toBe(4096);
  });
});

describe('FileBodyModel.getCustomClassesAt', () => {
  it('adds cursor, marked, hidden and symlink classes per row', () => {
    const { body } = createFileTable('x');
    const rows = [
      dir('a', { path: '/a' }),
      entry('.h', { path: '/.h', hidden: true }),
      entry('l', { path: '/l', kind: 'symlink', targetKind: 'file' }),
      entry('u', { path: '/u', kind: 'unknown' }),
    ];
    body.setRows(rows);
    body.setRowState({ cursorRow: () => 0, isMarked: (p) => p === '/.h' });
    expect(body.getCustomClassesAt(0, 0)).toContain('fnf-cursor');
    expect(body.getCustomClassesAt(0, 0)).not.toContain('fnf-marked');
    expect(body.getCustomClassesAt(1, 2)).toEqual(
      expect.arrayContaining(['fnf-marked', 'fnf-hidden']),
    );
    expect(body.getCustomClassesAt(1, 2)).not.toContain('fnf-cursor');
    expect(body.getCustomClassesAt(2, 0)).toContain('fnf-symlink');
    expect(body.getCustomClassesAt(3, 0)).toContain('fnf-unreadable');
    expect(body.getCustomClassesAt(9, 0)).not.toContain('fnf-cursor');
  });

  it('marks entries a running delete/move takes away (design 033 follow-up)', () => {
    const { body } = createFileTable('x');
    body.setRows([dir('a', { path: '/a' }), dir('b', { path: '/b' })]);
    body.setRowState({
      cursorRow: () => -1,
      isMarked: () => false,
      removing: (p) => (p === '/a' ? 0.4 : undefined),
    });
    expect(body.getCustomClassesAt(0, 0)).toContain('fnf-removing');
    expect(body.getCustomClassesAt(1, 0)).not.toContain('fnf-removing');
    expect(body.removingOf('/a')).toBe(0.4);
  });
});

describe('the row of a file a download is writing (view.downloadRows)', () => {
  it('is styled as arriving and hands its progress to the size cell', () => {
    const { body } = createFileTable('x');
    const row = arrivingRow('j1', 'a.mp4');
    body.setRows([entry('b.txt', { path: '/b.txt' }), row]);
    const progress = { percent: 40, bytesDone: 4, bytesTotal: 10, processing: false };
    body.setRowState({
      cursorRow: () => -1,
      isMarked: () => false,
      arriving: (p) => (p === row.path ? progress : undefined),
    });
    expect(body.getCustomClassesAt(1, 0)).toContain('fnf-arriving');
    expect(body.getCustomClassesAt(0, 0)).not.toContain('fnf-arriving');
    expect(body.arrivingOf(row.path)).toBe(progress);
    expect(body.arrivingOf('/b.txt')).toBeUndefined();
    // it has no size: the scale of the size bars is that of the entries
    expect(body.maxSize()).toBe(1);
  });
});

describe('FileBodyModel.replaceRows (review 012 #5)', () => {
  it('replaces rows by path in place and tells whether one of them is displayed', () => {
    const { body } = createFileTable('x');
    const a = entry('a.txt', { path: '/w/a.txt', size: 1 });
    const h = entry('.h', { path: '/w/.h', size: 1, hidden: true });
    body.setRows([a, h]);
    body.externalFilterChanged((r: { hidden: boolean }) => !r.hidden);
    expect(body.getFilteredRows()).toEqual([a]);
    const h2 = { ...h, size: 2 };
    expect(body.replaceRows([h2])).toEqual({ found: 1, visible: false });
    const a2 = { ...a, size: 3 };
    expect(body.replaceRows([a2, entry('x', { path: '/w/x' })])).toEqual({
      found: 1,
      visible: true,
    });
    expect(body.getFilteredRows()[0]).toBe(a2);
    expect(body.getRowByIndex(0)).toBe(a2);
  });
});

describe('createFileTable and the language (design 015)', () => {
  afterEach(() => setLanguage('en'));

  it('reads no signal: a language switch must not re-create the table (titles change in place)', async () => {
    const table = computed(() => createFileTable('label'));
    const first = table();
    await useLanguage('de');
    expect(table()).toBe(first);
  });
});
