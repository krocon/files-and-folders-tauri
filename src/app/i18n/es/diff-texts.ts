import type { PartialTranslation } from '../../core/i18n/i18n';
import type { DIFF_EN } from '../../features/diff/diff-texts';

/** Textos en español de «Comparar archivos» (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left, right) => `Comparar: ${left} ↔ ${right}`,
  loading: 'Comparando…',
  ignoreWhitespace: 'Ignorar espacios en blanco',
  ignoreCase: 'Ignorar mayúsculas/minúsculas',
  wholeFile: 'Archivo completo',
  previous: 'Anterior',
  next: 'Siguiente',
  external: (tool) => `Abrir en ${tool}`,
  close: 'Cerrar',
  colLine: 'N.º',
  identical: 'Los contenidos son idénticos.',
  identicalWith: 'Los contenidos son idénticos (con las opciones elegidas).',
  changes: (n) => (n === 1 ? '1 diferencia' : `${n} diferencias`),
  position: (i, n) => `diferencia ${i} de ${n}`,
  skipped: (n) => (n === 1 ? '… 1 línea igual …' : `… ${n} líneas iguales …`),
  truncated: 'La vista está recortada – usa la herramienta externa para ver el resto.',
  side: (size, encoding, eol) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Los archivos son idénticos (byte a byte).',
  binaryDiffer: (bytes, ranges) =>
    `${bytes === 1 ? '1 byte difiere' : `${bytes} bytes difieren`} en ${
      ranges === 1 ? '1 rango' : `${ranges} rangos`
    }`,
  binarySizes: 'Los tamaños difieren.',
  firstAt: (offset) => `Primera diferencia en el desplazamiento ${offset}`,
  needTwo: 'Marca exactamente dos archivos o coloca el cursor sobre un archivo en cada lado',
  noOtherFile: 'En el otro panel no hay ningún archivo bajo el cursor',
  notFiles: 'Solo se pueden comparar archivos',
  same: 'Es el mismo archivo',
};
