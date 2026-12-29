import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Bera saman: ${left} ↔ ${right}`,
  loading: 'Ber saman …',
  ignoreWhitespace: 'Hunsa bil',
  ignoreCase: 'Hunsa mun á há- og lágstöfum',
  wholeFile: 'Öll skráin',
  previous: 'Fyrra',
  next: 'Næsta',
  external: (tool: string) => `Opna í ${tool}`,
  close: 'Loka',
  colLine: '#',
  identical: 'Innihaldið er eins.',
  identicalWith: 'Innihaldið er eins (með völdum valkostum).',
  changes: (n: number) => `${n} frávik`,
  position: (i: number, n: number) => `frávik ${i} af ${n}`,
  skipped: (n: number) => `… ${n} ${form(n, { one: 'eins lína', other: 'eins línur' })} …`,
  truncated: 'Sýnin er stytt – notaðu utanaðkomandi verkfæri til að sjá afganginn.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Skrárnar eru eins (bæti fyrir bæti).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} bæti ${form(bytes, { one: 'er ólíkt', other: 'eru ólík' })} á ${ranges} ${form(
      ranges,
      { one: 'bili', other: 'bilum' },
    )}`,
  binarySizes: 'Stærðirnar eru ólíkar.',
  firstAt: (offset: string) => `Fyrsta frávik í hliðrun ${offset}`,
  needTwo: 'Merktu nákvæmlega tvær skrár eða settu bendilinn á skrá á hvorri hlið',
  noOtherFile: 'Á hinni hliðinni er engin skrá undir bendlinum',
  notFiles: 'Aðeins er hægt að bera saman skrár',
  same: 'Þetta er sama skráin',
};
