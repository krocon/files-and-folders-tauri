import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Vergelijken: ${left} ↔ ${right}`,
  loading: 'Vergelijken …',
  ignoreWhitespace: 'Witruimte negeren',
  ignoreCase: 'Hoofdletters/kleine letters negeren',
  wholeFile: 'Hele bestand',
  previous: 'Vorige',
  next: 'Volgende',
  external: (tool: string) => `Openen in ${tool}`,
  close: 'Sluiten',
  colLine: '#',
  identical: 'De inhoud is identiek.',
  identicalWith: 'De inhoud is identiek (met de gekozen opties).',
  changes: (n: number) => (n === 1 ? '1 verschil' : `${n} verschillen`),
  position: (i: number, n: number) => `verschil ${i} van ${n}`,
  skipped: (n: number) => (n === 1 ? '… 1 gelijke regel …' : `… ${n} gelijke regels …`),
  truncated: 'De weergave is afgekapt – gebruik het externe hulpprogramma voor de rest.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'De bestanden zijn identiek (byte voor byte).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes === 1 ? '1 byte verschilt' : `${bytes} bytes verschillen`} in ${ranges === 1 ? '1 bereik' : `${ranges} bereiken`}`,
  binarySizes: 'De groottes verschillen.',
  firstAt: (offset: string) => `Eerste verschil op offset ${offset}`,
  needTwo: 'Markeer precies twee bestanden of plaats de cursor in elk paneel op een bestand',
  noOtherFile: 'In het andere paneel staat de cursor niet op een bestand',
  notFiles: 'Alleen bestanden kunnen worden vergeleken',
  same: 'Dat is hetzelfde bestand',
};
