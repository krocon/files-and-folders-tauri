import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of "Compare files" (design 037). */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Porovnanie: ${left} ↔ ${right}`,
  loading: 'Porovnáva sa …',
  ignoreWhitespace: 'Ignorovať medzery',
  ignoreCase: 'Nerozlišovať veľkosť písmen',
  wholeFile: 'Celý súbor',
  previous: 'Predchádzajúci',
  next: 'Nasledujúci',
  external: (tool: string) => `Otvoriť v nástroji ${tool}`,
  close: 'Zavrieť',
  colLine: '#',
  identical: 'Obsah je zhodný.',
  identicalWith: 'Obsah je zhodný (s vybranými možnosťami).',
  changes: (n: number) =>
    `${n} ${form(n, { one: 'rozdiel', few: 'rozdiely', other: 'rozdielov' })}`,
  position: (i: number, n: number) => `rozdiel ${i} z ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'zhodný riadok', few: 'zhodné riadky', other: 'zhodných riadkov' })} …`,
  truncated: 'Zobrazenie je skrátené – na zvyšok použite externý nástroj.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Súbory sú zhodné (bajt po bajte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${form(bytes, {
      one: `Líši sa ${bytes} bajt`,
      few: `Líšia sa ${bytes} bajty`,
      other: `Líši sa ${bytes} bajtov`,
    })} v ${ranges} ${form(ranges, { one: 'rozsahu', other: 'rozsahoch' })}`,
  binarySizes: 'Veľkosti sa líšia.',
  firstAt: (offset: string) => `Prvý rozdiel na pozícii ${offset}`,
  needTwo: 'Označte presne dva súbory alebo na každej strane umiestnite kurzor na súbor',
  noOtherFile: 'Na druhej strane nie je pod kurzorom žiadny súbor',
  notFiles: 'Porovnávať možno iba súbory',
  same: 'To je ten istý súbor',
};
