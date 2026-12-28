import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Jämför: ${left} ↔ ${right}`,
  loading: 'Jämför …',
  ignoreWhitespace: 'Ignorera blanktecken',
  ignoreCase: 'Ignorera skiftläge',
  wholeFile: 'Hela filen',
  previous: 'Föregående',
  next: 'Nästa',
  external: (tool: string) => `Öppna i ${tool}`,
  close: 'Stäng',
  colLine: '#',
  identical: 'Innehållet är identiskt.',
  identicalWith: 'Innehållet är identiskt (med de valda alternativen).',
  changes: (n: number) => (n === 1 ? '1 skillnad' : `${n} skillnader`),
  position: (i: number, n: number) => `skillnad ${i} av ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 lika rad …' : `… ${n} lika rader …`),
  truncated: 'Visningen är avkortad – använd det externa verktyget för resten.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Filerna är identiska (byte för byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} byte skiljer sig åt i ${ranges === 1 ? '1 område' : `${ranges} områden`}`,
  binarySizes: 'Storlekarna skiljer sig åt.',
  firstAt: (offset: string) => `Första skillnaden vid offset ${offset}`,
  needTwo: 'Markera exakt två filer eller placera markören på en fil på varje sida',
  noOtherFile: 'Den andra sidan har ingen fil vid markören',
  notFiles: 'Det går bara att jämföra filer',
  same: 'Det är samma fil',
};
