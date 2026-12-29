// Made from ../sr/diff-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { DIFF_EN } from '../../features/diff/diff-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const diff: PartialTranslation<typeof DIFF_EN> = {
  title: (left: string, right: string) => `Upoređivanje: ${left} ↔ ${right}`,
  loading: 'Upoređivanje …',
  ignoreWhitespace: 'Zanemari razmake',
  ignoreCase: 'Zanemari razliku velikih i malih slova',
  wholeFile: 'Cela datoteka',
  previous: 'Prethodna',
  next: 'Sledeća',
  external: (tool: string) => `Otvori u: ${tool}`,
  close: 'Zatvori',
  colLine: '#',
  identical: 'Sadržaji su istovetni.',
  identicalWith: 'Sadržaji su istovetni (uz izabrane opcije).',
  changes: (n: number) => `${n} ${form(n, { one: 'razlika', few: 'razlike', other: 'razlika' })}`,
  position: (i: number, n: number) => `razlika ${i} od ${n}`,
  skipped: (n: number) =>
    `… ${n} ${form(n, { one: 'jednak red', few: 'jednaka reda', other: 'jednakih redova' })} …`,
  truncated: 'Prikaz je odsečen – za ostatak koristite spoljnu alatku.',
  side: (size: string, encoding: string | null, eol: string | null) =>
    [size, encoding, eol ? eol.toUpperCase() : null].filter(Boolean).join(' · '),
  binaryIdentical: 'Datoteke su istovetne (bajt po bajt).',
  binaryDiffer: (bytes: number, ranges: number) =>
    `${bytes} ${form(bytes, {
      one: 'bajt se razlikuje',
      few: 'bajta se razlikuju',
      other: 'bajtova se razlikuje',
    })} u ${ranges} ${form(ranges, { one: 'opsegu', few: 'opsega', other: 'opsega' })}`,
  binarySizes: 'Veličine se razlikuju.',
  firstAt: (offset: string) => `Prva razlika je na poziciji ${offset}`,
  needTwo: 'Označite tačno dve datoteke ili na svakoj strani postavite kursor na datoteku',
  noOtherFile: 'Na drugoj strani pod kursorom nema datoteke',
  notFiles: 'Mogu da se uporede samo datoteke',
  same: 'To je ista datoteka',
};
