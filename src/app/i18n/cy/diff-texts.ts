import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Cymharu: ${left} ↔ ${right}`,
  loading: 'Yn cymharu …',
  ignoreWhitespace: 'Anwybyddu bylchau gwyn',
  ignoreCase: 'Anwybyddu priflythrennau/llythrennau bach',
  wholeFile: 'Y ffeil gyfan',
  previous: 'Blaenorol',
  next: 'Nesaf',
  external: (tool: string) => `Agor yn ${tool}`,
  close: 'Cau',
  colLine: '#',
  identical: 'Mae’r cynnwys yn union yr un fath.',
  identicalWith: 'Mae’r cynnwys yn union yr un fath (gyda’r opsiynau a ddewiswyd).',
  changes: (n: number) => `${n} ${form(n, { two: 'wahaniaeth', other: 'gwahaniaeth' })}`,
  position: (i: number, n: number) => `gwahaniaeth ${i} o ${n}`,
  skipped: (n: number) => `… ${n} ${form(n, { two: 'linell', other: 'llinell' })} yr un fath …`,
  truncated: 'Torrwyd yr olwg yn fyr – defnyddiwch yr offeryn allanol ar gyfer y gweddill.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Mae’r ffeiliau’n union yr un fath (beit wrth feit).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `Mae ${bytes} ${form(bytes, { two: 'feit', other: 'beit' })} yn wahanol mewn ${ranges} ystod`,
  binarySizes: 'Mae’r meintiau’n wahanol.',
  firstAt: (offset: string) => `Gwahaniaeth cyntaf yn safle ${offset}`,
  needTwo: 'Marciwch ddwy ffeil yn union, neu rhowch y cyrchwr ar ffeil ar bob ochr',
  noOtherFile: 'Nid oes ffeil dan y cyrchwr ar yr ochr arall',
  notFiles: 'Dim ond ffeiliau y gellir eu cymharu',
  same: 'Yr un ffeil yw honno',
};
