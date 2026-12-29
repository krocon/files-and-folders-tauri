import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Compară: ${left} ↔ ${right}`,
  loading: 'Se compară …',
  ignoreWhitespace: 'Ignoră spațiile albe',
  ignoreCase: 'Ignoră majusculele/minusculele',
  wholeFile: 'Tot fișierul',
  previous: 'Anterioara',
  next: 'Următoarea',
  external: (tool: string) => `Deschide în ${tool}`,
  close: 'Închide',
  colLine: '#',
  identical: 'Conținuturile sunt identice.',
  identicalWith: 'Conținuturile sunt identice (cu opțiunile alese).',
  changes: (n: number) => counted('diferență', 'diferențe')(n),
  position: (i: number, n: number) => `diferența ${i} din ${n}`,
  skipped: (n: number) => `… ${counted('linie identică', 'linii identice')(n)} …`,
  truncated: 'Vizualizarea este trunchiată – folosiți instrumentul extern pentru rest.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Fișierele sunt identice (octet cu octet).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${counted('octet diferă', 'octeți diferă')(bytes)} în ${counted('zonă', 'zone')(ranges)}`,
  binarySizes: 'Dimensiunile diferă.',
  firstAt: (offset: string) => `Prima diferență la poziția ${offset}`,
  needTwo: 'Selectați exact două fișiere sau puneți cursorul pe câte un fișier în fiecare panou',
  noOtherFile: 'În celălalt panou nu este niciun fișier sub cursor',
  notFiles: 'Se pot compara doar fișiere',
  same: 'Este același fișier',
};
