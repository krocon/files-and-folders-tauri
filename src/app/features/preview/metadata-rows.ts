import { MetaTag } from '../../core/metadata/metadata.models';
import { placeholderFor } from '../../core/metadata/meta-tokens';

/** One tag as the metadata table shows it (design 083 E-m). */
export interface MetaTableRow {
  /** ExifTool's family 1 (`IFD0`, `ExifIFD`, `XMP-dc` …). */
  readonly group: string;
  readonly tag: string;
  /** What the cell shows. */
  readonly value: string;
  readonly placeholder: string | null;
  /** Position in the record – ExifTool's order. */
  readonly index: number;
  readonly binary: boolean;
}

export type MetaOrder = 'file' | 'name';

/** The catalogue texts of a cell, handed in (the functions stay pure). */
export interface MetaCellTexts {
  readonly binary: string;
  readonly cut: (value: string) => string;
}

export function metaRows(tags: readonly MetaTag[], texts: MetaCellTexts): MetaTableRow[] {
  return tags.map((t, index) => ({
    group: t.group1,
    tag: t.name,
    value: t.binary ? texts.binary : t.truncated ? texts.cut(t.text) : t.text,
    placeholder: placeholderFor(tags, index),
    index,
    binary: t.binary,
  }));
}

/** Case-insensitive substring over group, tag and value; an empty query keeps all. */
export function filterRows(rows: readonly MetaTableRow[], query: string): readonly MetaTableRow[] {
  const q = query.toLowerCase();
  return q
    ? rows.filter((r) => [r.group, r.tag, r.value].some((s) => s.toLowerCase().includes(q)))
    : rows;
}

/** `'file'`: ExifTool's order; `'name'`: by tag name, then group (stable). */
export function orderRows(
  rows: readonly MetaTableRow[],
  order: MetaOrder,
): readonly MetaTableRow[] {
  if (order === 'file') {
    return rows;
  }
  const cmp = (a: string, b: string) => a.localeCompare(b, 'en', { sensitivity: 'base' });
  return [...rows].sort((a, b) => cmp(a.tag, b.tag) || cmp(a.group, b.group));
}
