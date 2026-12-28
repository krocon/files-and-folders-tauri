import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Comparació: ${left} ↔ ${right}`,
  loading: 'S’està comparant …',
  ignoreWhitespace: 'Ignora els espais en blanc',
  ignoreCase: 'Ignora majúscules i minúscules',
  wholeFile: 'Fitxer sencer',
  previous: 'Anterior',
  next: 'Següent',
  external: (tool: string) => `Obre amb ${tool}`,
  close: 'Tanca',
  colLine: '#',
  identical: 'Els continguts són idèntics.',
  identicalWith: 'Els continguts són idèntics (amb les opcions triades).',
  changes: (n: number) => (n === 1 ? '1 diferència' : `${n} diferències`),
  position: (i: number, n: number) => `diferència ${i} de ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 línia igual …' : `… ${n} línies iguals …`),
  truncated: 'La vista està retallada: feu servir l’eina externa per a la resta.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Els fitxers són idèntics (byte per byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte és diferent' : `${bytes} bytes són diferents`} en ${ranges === 1 ? '1 interval' : `${ranges} intervals`}`,
  binarySizes: 'Les mides són diferents.',
  firstAt: (offset: string) => `Primera diferència al desplaçament ${offset}`,
  needTwo: 'Marqueu exactament dos fitxers o situeu el cursor en un fitxer a cada costat',
  noOtherFile: 'L’altre costat no té cap fitxer sota el cursor',
  notFiles: 'Només es poden comparar fitxers',
  same: 'És el mateix fitxer',
};
