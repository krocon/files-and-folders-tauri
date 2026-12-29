import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Salīdzināt: ${left} ↔ ${right}`,
  loading: 'Salīdzina …',
  ignoreWhitespace: 'Neievērot atstarpes',
  ignoreCase: 'Neatšķirt lielos/mazos burtus',
  wholeFile: 'Viss fails',
  previous: 'Iepriekšējā',
  next: 'Nākamā',
  external: (tool: string) => `Atvērt ar ${tool}`,
  close: 'Aizvērt',
  colLine: '#',
  identical: 'Saturs ir vienāds.',
  identicalWith: 'Saturs ir vienāds (ar izvēlētajām opcijām).',
  changes: (n: number) =>
    `${n} ${form(n, { zero: 'atšķirību', one: 'atšķirība', other: 'atšķirības' })}`,
  position: (i: number, n: number) => `${i}. atšķirība no ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { zero: 'vienādu rindu', one: 'vienāda rinda', other: 'vienādas rindas' })} …`,
  truncated: 'Skats ir saīsināts – pārējam izmantojiet ārējo rīku.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Faili ir identiski (baits baitā).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${form(bytes, {
      zero: `Atšķiras ${bytes} baitu`,
      one: `Atšķiras ${bytes} baits`,
      other: `Atšķiras ${bytes} baiti`,
    })} ${ranges} ${form(ranges, { one: 'diapazonā', other: 'diapazonos' })}`,
  binarySizes: 'Lielums atšķiras.',
  firstAt: (offset: string) => `Pirmā atšķirība nobīdē ${offset}`,
  needTwo: 'Atzīmējiet tieši divus failus vai novietojiet kursoru uz faila katrā pusē',
  noOtherFile: 'Otrā pusē zem kursora nav faila',
  notFiles: 'Salīdzināt var tikai failus',
  same: 'Tas ir viens un tas pats fails',
};
