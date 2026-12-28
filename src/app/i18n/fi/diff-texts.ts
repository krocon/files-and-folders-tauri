import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, word } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Vertailu: ${left} ↔ ${right}`,
  loading: 'Vertaillaan …',
  ignoreWhitespace: 'Ohita tyhjämerkit',
  ignoreCase: 'Ohita kirjainkoko',
  wholeFile: 'Koko tiedosto',
  previous: 'Edellinen',
  next: 'Seuraava',
  external: (tool: string) => `Avaa työkalulla ${tool}`,
  close: 'Sulje',
  colLine: '#',
  identical: 'Sisällöt ovat samat.',
  identicalWith: 'Sisällöt ovat samat (valituilla asetuksilla).',
  changes: (n: number) => count(n, 'ero', 'eroa'),
  position: (i: number, n: number) => `ero ${i}/${n}`,
  skipped: (n: number) => `… ${count(n, 'sama rivi', 'samaa riviä')} …`,
  truncated: 'Näkymä on katkaistu – katso loput ulkoisella työkalulla.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Tiedostot ovat samat (tavu tavulta).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${word(bytes, 'tavu', 'tavua')} eroaa ${ranges} alueella`,
  binarySizes: 'Koot eroavat.',
  firstAt: (offset: string) => `Ensimmäinen ero siirtymässä ${offset}`,
  needTwo: 'Valitse tasan kaksi tiedostoa tai siirrä kohdistin tiedostoon kummassakin paneelissa',
  noOtherFile: 'Toisen paneelin kohdistin ei ole tiedostossa',
  notFiles: 'Vain tiedostoja voi verrata',
  same: 'Tämä on sama tiedosto',
};
