import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted } from './words';

const differences = counted('differenza', 'differenzi');
const equalLines = counted('linja ugwali', 'linji ugwali');
const bytesOf = counted('byte', 'bytes');
const rangesOf = counted('medda', 'meded');

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Qabbel: ${left} ↔ ${right}`,
  loading: 'Qed iqabbel …',
  ignoreWhitespace: 'Injora l-ispazji bojod',
  ignoreCase: 'Injora l-ittri kbar/żgħar',
  wholeFile: 'Il-fajl kollu',
  previous: 'Preċedenti',
  next: 'Li jmiss',
  external: (tool: string) => `Iftaħ f’${tool}`,
  close: 'Agħlaq',
  colLine: '#',
  identical: 'Il-kontenut huwa identiku.',
  identicalWith: 'Il-kontenut huwa identiku (bl-għażliet magħżula).',
  changes: (n: number) => differences(n),
  position: (i: number, n: number) => `differenza ${i} minn ${n}`,
  skipped: (n: number) => `… ${equalLines(n)} …`,
  truncated: 'Id-dehra hija maqtugħa – għall-bqija uża l-għodda esterna.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Il-fajls huma identiċi (byte b’byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte huwa differenti' : `${bytesOf(bytes)} huma differenti`} f’${rangesOf(ranges)}`,
  binarySizes: 'Id-daqsijiet huma differenti.',
  firstAt: (offset: string) => `L-ewwel differenza fl-offset ${offset}`,
  needTwo: 'Immarka eżattament żewġ fajls, jew poġġi l-kursur fuq fajl f’kull naħa',
  noOtherFile: 'In-naħa l-oħra m’għandhiex fajl taħt il-kursur',
  notFiles: 'Jistgħu jitqabblu biss il-fajls',
  same: 'Dak huwa l-istess fajl',
};
