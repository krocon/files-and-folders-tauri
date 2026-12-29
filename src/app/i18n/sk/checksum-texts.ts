import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, fileWordGen, form } from './words';

/** Texts of the checksum dialogs and reports (design 039). */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Vytvorenie kontrolných súčtov – ${entries(n)}`,
  algo: 'Algoritmus',
  output: 'Zapísať',
  outputList: 'Jeden súbor kontrolných súčtov pre všetko',
  outputPerFile: 'Jeden súbor kontrolného súčtu vedľa každého súboru',
  name: 'Názov súboru',
  inFolder: 'V priečinku',
  exists: 'Súbor existuje – nahradiť ho',
  perFileHelp: 'Existujúce súbory kontrolných súčtov zostanú zachované.',
  foldersHelp: 'Priečinky sa zahrnú so všetkými súbormi v nich; odkazy sa preskočia.',
  cancel: 'Zrušiť',
  create: 'Vytvoriť',
  close: 'Zavrieť',
  noFolder: 'Táto strana nezobrazuje žiadny priečinok',
  nothingSelected: 'Nič nie je vybrané',
  noFile: 'Kurzor nie je na súbore',
  noChecksumFile:
    'Kurzor nie je na súbore kontrolných súčtov (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) =>
    `Kontrolné súčty ${n} ${fileWordGen(n)} zapísané do ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    form(n, {
      one: `Zapísaný ${n} súbor kontrolného súčtu`,
      few: `Zapísané ${n} súbory kontrolných súčtov`,
      other: `Zapísaných ${n} súborov kontrolných súčtov`,
    }) +
    (skipped > 0
      ? `, ${form(skipped, { one: 'ponechaný', few: 'ponechané', other: 'ponechaných' })} ${skipped}`
      : ''),
  copied: (algo: string, name: string) => `${algo} súboru ${name} skopírované`,
  failed: (reason: string) => `Kontrolné súčty zlyhali: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrolné súčty – ${name}`,
  resultOk: (n: number) => `${files(n)} v poriadku`,
  resultAllOk: (n: number) => `Všetko v poriadku (${files(n)}).`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'problém', few: 'problémy', other: 'problémov' })}`,
  moreProblems: (n: number) =>
    `… a ${n} ${form(n, { one: 'ďalší', few: 'ďalšie', other: 'ďalších' })} (${form(n, { one: 'neuvedený', few: 'neuvedené', other: 'neuvedených' })})`,
  colName: 'Názov',
  colStatus: 'Stav',
  status: {
    mismatch: 'zmenený',
    missing: 'chýba',
    unreadable: 'nedá sa prečítať',
    invalid: 'nie je riadok kontrolného súčtu',
    refused: 'mimo priečinka – neprečítaný',
  },
  markChanged: 'Označiť zmenené súbory',
  marked: (n: number) =>
    `${files(n)} ${form(n, { one: 'označený', few: 'označené', other: 'označených' })}`,
  cancelled: 'Kontrola kontrolných súčtov bola zrušená',
};
