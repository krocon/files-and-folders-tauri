import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Sammenlign: ${left} ↔ ${right}`,
  loading: 'Sammenligner …',
  ignoreWhitespace: 'Ignorér blanktegn',
  ignoreCase: 'Ignorér store/små bogstaver',
  wholeFile: 'Hele filen',
  previous: 'Forrige',
  next: 'Næste',
  external: (tool: string) => `Åbn i ${tool}`,
  close: 'Luk',
  colLine: '#',
  identical: 'Indholdet er identisk.',
  identicalWith: 'Indholdet er identisk (med de valgte indstillinger).',
  changes: (n: number) => (n === 1 ? '1 forskel' : `${n} forskelle`),
  position: (i: number, n: number) => `forskel ${i} af ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 ens linje …' : `… ${n} ens linjer …`),
  truncated: 'Visningen er afkortet – brug det eksterne værktøj til resten.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Filerne er identiske (byte for byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte er forskellig' : `${bytes} byte er forskellige`} i ${ranges === 1 ? '1 område' : `${ranges} områder`}`,
  binarySizes: 'Størrelserne er forskellige.',
  firstAt: (offset: string) => `Første forskel ved offset ${offset}`,
  needTwo: 'Markér præcis to filer, eller sæt markøren på en fil i begge sider',
  noOtherFile: 'Der er ingen fil under markøren på den anden side',
  notFiles: 'Kun filer kan sammenlignes',
  same: 'Det er den samme fil',
};
