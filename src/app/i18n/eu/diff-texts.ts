import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Konparatu: ${left} ↔ ${right}`,
  loading: 'Konparatzen …',
  ignoreWhitespace: 'Ez hartu zuriuneak kontuan',
  ignoreCase: 'Ez bereizi maiuskulak eta minuskulak',
  wholeFile: 'Fitxategi osoa',
  previous: 'Aurrekoa',
  next: 'Hurrengoa',
  external: (tool: string) => `Ireki honekin: ${tool}`,
  close: 'Itxi',
  colLine: '#',
  identical: 'Edukiak berdinak dira.',
  identicalWith: 'Edukiak berdinak dira (aukeratutako aukerekin).',
  changes: (n: number) => (n === 1 ? 'desberdintasun 1' : `${n} desberdintasun`),
  position: (i: number, n: number) => `desberdintasuna ${i} / ${n}`,
  skipped: (n: number) => (n === 1 ? '… lerro berdin 1 …' : `… ${n} lerro berdin …`),
  truncated: 'Ikuspegia moztuta dago – erabili kanpoko tresna gainerakoa ikusteko.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Fitxategiak berdinak dira (bytez byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? 'byte 1 desberdina da' : `${bytes} byte desberdinak dira`} (${ranges === 1 ? 'tarte 1' : `${ranges} tarte`})`,
  binarySizes: 'Tamainak desberdinak dira.',
  firstAt: (offset: string) => `Lehen desberdintasuna, desplazamendua: ${offset}`,
  needTwo: 'Markatu zehazki bi fitxategi, edo jarri kurtsorea fitxategi batean alde bakoitzean',
  noOtherFile: 'Beste aldean ez dago fitxategirik kurtsorearen azpian',
  notFiles: 'Fitxategiak bakarrik konpara daitezke',
  same: 'Fitxategi bera da',
};
