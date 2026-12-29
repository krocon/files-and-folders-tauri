import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texty dialogu Porovnat soubory. */
export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Porovnání: ${left} ↔ ${right}`,
  loading: 'Porovnávání …',
  ignoreWhitespace: 'Ignorovat prázdné znaky',
  ignoreCase: 'Ignorovat velikost písmen',
  wholeFile: 'Celý soubor',
  previous: 'Předchozí',
  next: 'Další',
  external: (tool: string) => `Otevřít v ${tool}`,
  close: 'Zavřít',
  colLine: '#',
  identical: 'Obsah je shodný.',
  identicalWith: 'Obsah je shodný (se zvolenými možnostmi).',
  changes: (n: number) => `${n} ${form(n, { one: 'rozdíl', few: 'rozdíly', other: 'rozdílů' })}`,
  position: (i: number, n: number) => `rozdíl ${i} z ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'shodný řádek', few: 'shodné řádky', other: 'shodných řádků' })} …`,
  truncated: 'Zobrazení je zkrácené – zbytek si prohlédněte v externím nástroji.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Soubory jsou shodné (bajt po bajtu).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, { one: 'bajt se liší', few: 'bajty se liší', other: 'bajtů se liší' })} (${ranges} ${form(ranges, { one: 'úsek', few: 'úseky', other: 'úseků' })})`,
  binarySizes: 'Velikosti se liší.',
  firstAt: (offset: string) => `První rozdíl na pozici ${offset}`,
  needTwo: 'Označte právě dva soubory nebo umístěte kurzor na soubor na obou stranách',
  noOtherFile: 'Na druhé straně není pod kurzorem žádný soubor',
  notFiles: 'Porovnávat lze jen soubory',
  same: 'Je to tentýž soubor',
};
