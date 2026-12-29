import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { bytes as countBytes, differences, noun } from './words';

const equalLines = noun(
  'líne chomhionann',
  'líne chomhionanna',
  'líne chomhionanna',
  'líne chomhionann',
);
const ranges = noun('raon', 'raon', 'raon', 'raon');

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Comparáid: ${left} ↔ ${right}`,
  loading: 'Ag cur i gcomparáid …',
  ignoreWhitespace: 'Déan neamhaird den spás bán',
  ignoreCase: 'Déan neamhaird den chás',
  wholeFile: 'An comhad iomlán',
  previous: 'Siar',
  next: 'Ar aghaidh',
  external: (tool: string) => `Oscail le ${tool}`,
  close: 'Dún',
  colLine: '#',
  identical: 'Tá an t-ábhar mar an gcéanna.',
  identicalWith: 'Tá an t-ábhar mar an gcéanna (leis na roghanna atá socraithe).',
  changes: (n: number) => differences(n),
  position: (i: number, n: number) => `difríocht ${i} as ${n}`,
  skipped: (n: number) => `… ${equalLines(n)} …`,
  truncated: 'Tá an t-amharc gearrtha – úsáid an uirlis sheachtrach don chuid eile.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Tá na comhaid mar an gcéanna (beart ar bheart).',
  binaryDiffer: (bytes: number, n: number) =>
    `Difríocht idir na comhaid: ${countBytes(bytes)}, ${ranges(n)}`,
  binarySizes: 'Ní hionann na méideanna.',
  firstAt: (offset: string) => `An chéad difríocht ag fritháireamh ${offset}`,
  needTwo: 'Marcáil dhá chomhad go beacht, nó cuir an cúrsóir ar chomhad ar an dá thaobh',
  noOtherFile: 'Níl comhad faoin gcúrsóir ar an taobh eile',
  notFiles: 'Ní féidir ach comhaid a chur i gcomparáid',
  same: 'Is é an comhad céanna é',
};
