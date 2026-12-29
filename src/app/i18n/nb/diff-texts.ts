import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Sammenlign: ${left} ↔ ${right}`,
  loading: 'Sammenligner …',
  ignoreWhitespace: 'Ignorer blanktegn',
  ignoreCase: 'Ignorer store/små bokstaver',
  wholeFile: 'Hele filen',
  previous: 'Forrige',
  next: 'Neste',
  external: (tool: string) => `Åpne i ${tool}`,
  close: 'Lukk',
  colLine: '#',
  identical: 'Innholdet er identisk.',
  identicalWith: 'Innholdet er identisk (med de valgte alternativene).',
  changes: (n: number) => (n === 1 ? '1 forskjell' : `${n} forskjeller`),
  position: (i: number, n: number) => `forskjell ${i} av ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 lik linje …' : `… ${n} like linjer …`),
  truncated: 'Visningen er avkortet – bruk det eksterne verktøyet for resten.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Filene er identiske (byte for byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte er ulik' : `${bytes} byte er ulike`} i ${ranges === 1 ? '1 område' : `${ranges} områder`}`,
  binarySizes: 'Størrelsene er ulike.',
  firstAt: (offset: string) => `Første forskjell ved posisjon ${offset}`,
  needTwo: 'Merk nøyaktig to filer, eller sett markøren på en fil på hver side',
  noOtherFile: 'Den andre siden har ingen fil under markøren',
  notFiles: 'Bare filer kan sammenlignes',
  same: 'Det er den samme filen',
};
