import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Krahaso: ${left} ↔ ${right}`,
  loading: 'Po krahasohet …',
  ignoreWhitespace: 'Shpërfill hapësirat',
  ignoreCase: 'Shpërfill shkronjat e mëdha/të vogla',
  wholeFile: 'I gjithë skedari',
  previous: 'I mëparshmi',
  next: 'Tjetri',
  external: (tool: string) => `Hap në ${tool}`,
  close: 'Mbyll',
  colLine: '#',
  identical: 'Përmbajtjet janë identike.',
  identicalWith: 'Përmbajtjet janë identike (me opsionet e zgjedhura).',
  changes: (n: number) => (n === 1 ? '1 dallim' : `${n} dallime`),
  position: (i: number, n: number) => `dallimi ${i} nga ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 rresht i njëjtë …' : `… ${n} rreshta të njëjtë …`),
  truncated: 'Pamja është e shkurtuar – për pjesën tjetër përdorni mjetin e jashtëm.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Skedarët janë identikë (bajt për bajt).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 bajt dallon' : `${bytes} bajte dallojnë`} në ${ranges === 1 ? '1 zonë' : `${ranges} zona`}`,
  binarySizes: 'Madhësitë janë të ndryshme.',
  firstAt: (offset: string) => `Dallimi i parë në pozicionin ${offset}`,
  needTwo: 'Shënoni saktësisht dy skedarë ose vendosni kursorin te një skedar në secilën anë',
  noOtherFile: 'Ana tjetër nuk ka skedar nën kursor',
  notFiles: 'Mund të krahasohen vetëm skedarë',
  same: 'Është i njëjti skedar',
};
