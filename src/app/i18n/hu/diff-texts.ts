import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Összehasonlítás: ${left} ↔ ${right}`,
  loading: 'Összehasonlítás …',
  ignoreWhitespace: 'Szóközök figyelmen kívül hagyása',
  ignoreCase: 'Kis- és nagybetűk azonosak',
  wholeFile: 'Teljes fájl',
  previous: 'Előző',
  next: 'Következő',
  external: (tool: string) => `Megnyitás ezzel: ${tool}`,
  close: 'Bezárás',
  colLine: '#',
  identical: 'A tartalom azonos.',
  identicalWith: 'A tartalom azonos (a választott beállításokkal).',
  changes: (n: number) => `${n} eltérés`,
  position: (i: number, n: number) => `eltérés: ${i} / ${n}`,
  skipped: (n: number) => `… ${n} azonos sor …`,
  truncated: 'A nézet le van vágva – a többihez használja a külső eszközt.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'A fájlok azonosak (bájtról bájtra).',
  binaryDiffer: (bytes: number, ranges: number) => `${bytes} bájt tér el, ${ranges} tartományban`,
  binarySizes: 'A méretek eltérnek.',
  firstAt: (offset: string) => `Az első eltérés helye (eltolás): ${offset}`,
  needTwo: 'Jelöljön ki pontosan két fájlt, vagy vigye a kurzort mindkét panelen egy fájlra',
  noOtherFile: 'A másik panelen nem fájlon áll a kurzor',
  notFiles: 'Csak fájlok hasonlíthatók össze',
  same: 'Ez ugyanaz a fájl',
};
