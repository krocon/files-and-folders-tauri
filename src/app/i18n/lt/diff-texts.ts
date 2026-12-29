import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Palyginti: ${left} ↔ ${right}`,
  loading: 'Lyginama …',
  ignoreWhitespace: 'Nepaisyti tarpų',
  ignoreCase: 'Nepaisyti raidžių dydžio',
  wholeFile: 'Visas failas',
  previous: 'Ankstesnis',
  next: 'Kitas',
  external: (tool: string) => `Atidaryti su ${tool}`,
  close: 'Uždaryti',
  colLine: '#',
  identical: 'Turinys vienodas.',
  identicalWith: 'Turinys vienodas (su pasirinktomis parinktimis).',
  changes: (n: number) =>
    `${n} ${form(n, { one: 'skirtumas', few: 'skirtumai', other: 'skirtumų' })}`,
  position: (i: number, n: number) => `skirtumas ${i} iš ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'vienoda eilutė', few: 'vienodos eilutės', other: 'vienodų eilučių' })} …`,
  truncated: 'Rodinys nukirptas – likusią dalį žiūrėkite išoriniu įrankiu.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Failai vienodi (baitas į baitą).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `Skiriasi ${bytes} ${form(bytes, { one: 'baitas', few: 'baitai', other: 'baitų' })}, ${ranges} ${form(
      ranges,
      { one: 'sritis', few: 'sritys', other: 'sričių' },
    )}`,
  binarySizes: 'Dydžiai skiriasi.',
  firstAt: (offset: string) => `Pirmas skirtumas poslinkyje ${offset}`,
  needTwo: 'Pažymėkite lygiai du failus arba kiekvienoje pusėje pastatykite žymeklį ant failo',
  noOtherFile: 'Kitoje pusėje žymeklis yra ne ant failo',
  notFiles: 'Palyginti galima tik failus',
  same: 'Tai tas pats failas',
};
