import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Comparar: ${left} ↔ ${right}`,
  loading: 'A comparar …',
  ignoreWhitespace: 'Ignorar espaços em branco',
  ignoreCase: 'Ignorar maiúsculas/minúsculas',
  wholeFile: 'Ficheiro completo',
  previous: 'Anterior',
  next: 'Seguinte',
  external: (tool: string) => `Abrir em ${tool}`,
  close: 'Fechar',
  colLine: '#',
  identical: 'Os conteúdos são idênticos.',
  identicalWith: 'Os conteúdos são idênticos (com as opções escolhidas).',
  changes: (n: number) => count(n, 'diferença', 'diferenças'),
  position: (i: number, n: number) => `diferença ${i} de ${n}`,
  skipped: (n: number) => `… ${count(n, 'linha igual', 'linhas iguais')} …`,
  truncated: 'A vista está cortada – use a ferramenta externa para o resto.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Os ficheiros são idênticos (byte a byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${count(bytes, 'byte diferente', 'bytes diferentes')} em ${count(ranges, 'intervalo', 'intervalos')}`,
  binarySizes: 'Os tamanhos são diferentes.',
  firstAt: (offset: string) => `Primeira diferença na posição ${offset}`,
  needTwo: 'Marque exatamente dois ficheiros ou coloque o cursor num ficheiro em cada lado',
  noOtherFile: 'O outro lado não tem nenhum ficheiro sob o cursor',
  notFiles: 'Só é possível comparar ficheiros',
  same: 'É o mesmo ficheiro',
};
