import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Comparar: ${left} ↔ ${right}`,
  loading: 'Comparando …',
  ignoreWhitespace: 'Ignorar os espazos en branco',
  ignoreCase: 'Ignorar maiúsculas e minúsculas',
  wholeFile: 'Ficheiro completo',
  previous: 'Anterior',
  next: 'Seguinte',
  external: (tool: string) => `Abrir en ${tool}`,
  close: 'Pechar',
  colLine: '#',
  identical: 'Os contidos son idénticos.',
  identicalWith: 'Os contidos son idénticos (coas opcións escollidas).',
  changes: (n: number) => (n === 1 ? '1 diferenza' : `${n} diferenzas`),
  position: (i: number, n: number) => `diferenza ${i} de ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 liña igual …' : `… ${n} liñas iguais …`),
  truncated: 'A vista está recortada: use a ferramenta externa para o resto.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Os ficheiros son idénticos (byte a byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? 'Difire 1 byte' : `Difiren ${bytes} bytes`} en ${ranges === 1 ? '1 intervalo' : `${ranges} intervalos`}`,
  binarySizes: 'Os tamaños son distintos.',
  firstAt: (offset: string) => `Primeira diferenza na posición ${offset}`,
  needTwo: 'Marque exactamente dous ficheiros ou poña o cursor nun ficheiro en cada lado',
  noOtherFile: 'O outro lado non ten ningún ficheiro no cursor',
  notFiles: 'Só se poden comparar ficheiros',
  same: 'É o mesmo ficheiro',
};
