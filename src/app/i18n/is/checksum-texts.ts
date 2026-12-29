import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { fileWord, form } from './words';

const files = (n: number) => `${n} ${fileWord(n)}`;

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Búa til gátsummur – ${n} atriði`,
  algo: 'Reiknirit',
  output: 'Skrifa',
  outputList: 'Eina gátsummuskrá fyrir allt',
  outputPerFile: 'Eina gátsummuskrá við hlið hverrar skrár',
  name: 'Skráarheiti',
  inFolder: 'Í',
  exists: 'Skráin er þegar til – skipta henni út',
  perFileHelp: 'Gátsummuskrár sem eru þegar til eru látnar halda sér.',
  foldersHelp: 'Möppur eru teknar með ásamt öllum skrám í þeim; tenglum er sleppt.',
  cancel: 'Hætta við',
  create: 'Búa til',
  close: 'Loka',
  noFolder: 'Þessi hlið sýnir enga möppu',
  nothingSelected: 'Ekkert valið',
  noFile: 'Bendillinn er ekki á skrá',
  noChecksumFile: 'Bendillinn er ekki á gátsummuskrá (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Gátsummur skrifaðar í ${file} (${files(n)})`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n} ${form(n, { one: 'gátsummuskrá skrifuð', other: 'gátsummuskrár skrifaðar' })}` +
    (skipped > 0
      ? `, ${skipped} ${form(skipped, { one: 'látin', other: 'látnar' })} halda sér`
      : ''),
  copied: (algo: string, name: string) => `${algo} fyrir ${name} afritað`,
  failed: (reason: string) => `Gátsummur mistókust: ${reason}`,
  // verify
  resultTitle: (name: string) => `Gátsummur í ${name}`,
  resultOk: (n: number) => `${files(n)} í lagi`,
  resultAllOk: (n: number) => `Allt í lagi: ${files(n)}.`,
  resultProblems: (n: number) => `${n} vandamál`,
  moreProblems: (n: number) => `… og ${n} í viðbót (ekki á listanum)`,
  colName: 'Nafn',
  colStatus: 'Staða',
  status: {
    mismatch: 'breytt',
    missing: 'vantar',
    unreadable: 'ólæsileg',
    invalid: 'ekki gátsummulína',
    refused: 'utan möppunnar – ekki lesin',
  },
  markChanged: 'Merkja breyttar skrár',
  marked: (n: number) => `${files(n)} ${form(n, { one: 'merkt', other: 'merktar' })}`,
  cancelled: 'Hætt var við að sannreyna gátsummurnar',
};
