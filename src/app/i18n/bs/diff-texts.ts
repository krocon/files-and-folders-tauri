import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Poređenje: ${left} ↔ ${right}`,
  loading: 'Poređenje …',
  ignoreWhitespace: 'Zanemari razmake',
  ignoreCase: 'Zanemari velika/mala slova',
  wholeFile: 'Cijela datoteka',
  previous: 'Prethodna',
  next: 'Sljedeća',
  external: (tool: string) => `Otvori u programu ${tool}`,
  close: 'Zatvori',
  colLine: '#',
  identical: 'Sadržaj je identičan.',
  identicalWith: 'Sadržaj je identičan (uz izabrane opcije).',
  changes: (n: number) => `${n} ${form(n, { one: 'razlika', few: 'razlike', other: 'razlika' })}`,
  position: (i: number, n: number) => `razlika ${i} od ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'jednak red', few: 'jednaka reda', other: 'jednakih redova' })} …`,
  truncated: 'Prikaz je skraćen – za ostatak upotrijebite vanjski alat.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Datoteke su identične (bajt po bajt).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, {
      one: 'bajt se razlikuje',
      few: 'bajta se razlikuju',
      other: 'bajtova se razlikuje',
    })} u ${ranges} ${form(ranges, { one: 'području', few: 'područja', other: 'područja' })}`,
  binarySizes: 'Veličine se razlikuju.',
  firstAt: (offset: string) => `Prva razlika na poziciji ${offset}`,
  needTwo: 'Označite tačno dvije datoteke ili na svakoj strani postavite kursor na datoteku',
  noOtherFile: 'Na drugoj strani kursor nije na datoteci',
  notFiles: 'Porediti se mogu samo datoteke',
  same: 'To je ista datoteka',
};
