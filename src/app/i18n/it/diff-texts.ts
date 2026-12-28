import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Confronta: ${left} ↔ ${right}`,
  loading: 'Confronto in corso …',
  ignoreWhitespace: 'Ignora spazi bianchi',
  ignoreCase: 'Ignora maiuscole/minuscole',
  wholeFile: 'Intero file',
  previous: 'Precedente',
  next: 'Successiva',
  external: (tool: string) => `Apri in ${tool}`,
  close: 'Chiudi',
  colLine: '#',
  identical: 'I contenuti sono identici.',
  identicalWith: 'I contenuti sono identici (con le opzioni scelte).',
  changes: (n: number) => (n === 1 ? '1 differenza' : `${n} differenze`),
  position: (i: number, n: number) => `differenza ${i} di ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 riga uguale …' : `… ${n} righe uguali …`),
  truncated: 'La vista è troncata – per il resto usa lo strumento esterno.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'I file sono identici (byte per byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte diverso' : `${bytes} byte diversi`} in ${ranges === 1 ? '1 intervallo' : `${ranges} intervalli`}`,
  binarySizes: 'Le dimensioni sono diverse.',
  firstAt: (offset: string) => `Prima differenza all’offset ${offset}`,
  needTwo: 'Seleziona esattamente due file oppure posiziona il cursore su un file in ogni pannello',
  noOtherFile: 'Nell’altro pannello non c’è un file sotto il cursore',
  notFiles: 'Si possono confrontare solo file',
  same: 'È lo stesso file',
};
