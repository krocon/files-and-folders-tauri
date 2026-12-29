import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { differences, form } from './words';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Usporedba: ${left} ↔ ${right}`,
  loading: 'Uspoređivanje …',
  ignoreWhitespace: 'Zanemari praznine',
  ignoreCase: 'Zanemari razliku velikih i malih slova',
  wholeFile: 'Cijela datoteka',
  previous: 'Prethodna',
  next: 'Sljedeća',
  external: (tool) => `Otvori u programu ${tool}`,
  close: 'Zatvori',
  colLine: '#',
  identical: 'Sadržaji su jednaki.',
  identicalWith: 'Sadržaji su jednaki (uz odabrane mogućnosti).',
  changes: (n) => differences(n),
  position: (i, n) => `razlika ${i} od ${n}`,
  skipped: (n) =>
    `… ${n} ${form(n, { one: 'jednak redak', few: 'jednaka retka', other: 'jednakih redaka' })} …`,
  truncated: 'Prikaz je odrezan – za ostatak upotrijebite vanjski alat.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Datoteke su jednake (bajt po bajt).',
  binaryDiffer: (bytes, ranges) =>
    `${bytes} ${form(bytes, { one: 'bajt se razlikuje', few: 'bajta se razlikuju', other: 'bajtova se razlikuje' })} u ${ranges} ${form(ranges, { one: 'rasponu', few: 'raspona', other: 'raspona' })}`,
  binarySizes: 'Veličine se razlikuju.',
  firstAt: (offset) => `Prva razlika na odmaku ${offset}`,
  needTwo: 'Označite točno dvije datoteke ili postavite kursor na datoteku na svakoj strani',
  noOtherFile: 'Na drugoj strani pod kursorom nema datoteke',
  notFiles: 'Uspoređivati se mogu samo datoteke',
  same: 'To je ista datoteka',
};
