import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Võrdlus: ${left} ↔ ${right}`,
  loading: 'Võrdlemine …',
  ignoreWhitespace: 'Eira tühimärke',
  ignoreCase: 'Ära erista suur- ja väiketähti',
  wholeFile: 'Kogu fail',
  previous: 'Eelmine',
  next: 'Järgmine',
  external: (tool: string) => `Ava tööriistaga ${tool}`,
  close: 'Sule',
  colLine: '#',
  identical: 'Sisu on identne.',
  identicalWith: 'Sisu on identne (valitud suvanditega).',
  changes: (n: number) => (n === 1 ? '1 erinevus' : `${n} erinevust`),
  position: (i: number, n: number) => `erinevus ${i} / ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 võrdne rida …' : `… ${n} võrdset rida …`),
  truncated: 'Vaade on kärbitud – ülejäänu jaoks kasutage välist tööriista.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Failid on identsed (bait-baidilt).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `Erineb ${bytes === 1 ? '1 bait' : `${bytes} baiti`} (${ranges === 1 ? '1 vahemik' : `${ranges} vahemikku`})`,
  binarySizes: 'Suurused on erinevad.',
  firstAt: (offset: string) => `Esimene erinevus nihkel ${offset}`,
  needTwo: 'Märkige täpselt kaks faili või viige kursor kummalgi poolel failile',
  noOtherFile: 'Teisel poolel pole kursori all faili',
  notFiles: 'Võrrelda saab ainult faile',
  same: 'See on sama fail',
};
