import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Vergläichen: ${left} ↔ ${right}`,
  loading: 'Gëtt verglach …',
  ignoreWhitespace: 'Espacen ignoréieren',
  ignoreCase: 'Grouss-/Klengschreiwung ignoréieren',
  wholeFile: 'Ganze Fichier',
  previous: 'Vireg',
  next: 'Nächst',
  external: (tool: string) => `An ${tool} opmaachen`,
  close: 'Zoumaachen',
  colLine: '#',
  identical: 'D’Inhalter sinn identesch.',
  identicalWith: 'D’Inhalter sinn identesch (mat de gewielten Optiounen).',
  changes: (n: number) => (n === 1 ? '1 Ënnerscheed' : `${n} Ënnerscheeder`),
  position: (i: number, n: number) => `Ënnerscheed ${i} vun ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 gläich Zeil …' : `… ${n} gläich Zeilen …`),
  truncated: 'D’Usiicht ass ofgeschnidden – benotzt den externen Tool fir de Rescht.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'D’Fichiere sinn identesch (Byte fir Byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 Byte ass' : `${bytes} Bytes sinn`} ënnerschiddlech an ${ranges === 1 ? '1 Beräich' : `${ranges} Beräicher`}`,
  binarySizes: 'D’Gréisste sinn ënnerschiddlech.',
  firstAt: (offset: string) => `Éischten Ënnerscheed beim Offset ${offset}`,
  needTwo: 'Markéiert genee zwee Fichieren oder setzt de Cursor op all Säit op e Fichier',
  noOtherFile: 'Op der anerer Säit steet de Cursor op kengem Fichier',
  notFiles: 'Nëmme Fichiere kënne verglach ginn',
  same: 'Dat ass dee selwechte Fichier',
};
