import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Primerjava: ${left} ↔ ${right}`,
  loading: 'Primerjanje …',
  ignoreWhitespace: 'Prezri presledke',
  ignoreCase: 'Prezri velikost črk',
  wholeFile: 'Cela datoteka',
  previous: 'Prejšnja',
  next: 'Naslednja',
  external: (tool) => `Odpri z orodjem ${tool}`,
  close: 'Zapri',
  colLine: '#',
  identical: 'Vsebini sta enaki.',
  identicalWith: 'Vsebini sta enaki (z izbranimi možnostmi).',
  changes: (n) => counted({ one: 'razlika', two: 'razliki', few: 'razlike', other: 'razlik' })(n),
  position: (i, n) => `razlika ${i} od ${n}`,
  skipped: (n) =>
    `… ${counted({
      one: 'enaka vrstica',
      two: 'enaki vrstici',
      few: 'enake vrstice',
      other: 'enakih vrstic',
    })(n)} …`,
  truncated: 'Prikaz je odrezan – za preostanek uporabite zunanje orodje.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Datoteki sta enaki (bajt za bajtom).',
  binaryDiffer: (bytes, ranges) =>
    `${counted({
      one: 'bajt se razlikuje',
      two: 'bajta se razlikujeta',
      few: 'bajti se razlikujejo',
      other: 'bajtov se razlikuje',
    })(bytes)} v ${counted({ one: 'obsegu', other: 'obsegih' })(ranges)}`,
  binarySizes: 'Velikosti se razlikujeta.',
  firstAt: (offset) => `Prva razlika pri odmiku ${offset}`,
  needTwo: 'Označite natanko dve datoteki ali pa na vsaki strani postavite kazalec na datoteko',
  noOtherFile: 'Na drugi strani kazalec ni na datoteki',
  notFiles: 'Primerjati je mogoče samo datoteke',
  same: 'To je ista datoteka',
};
