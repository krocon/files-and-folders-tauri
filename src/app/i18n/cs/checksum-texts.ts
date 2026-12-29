import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, form } from './words';

/** Texty dialogů a hlášení kontrolních součtů. */
export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Vytvořit kontrolní součty – ${entries(n)}`,
  algo: 'Algoritmus',
  output: 'Zapsat',
  outputList: 'Jeden soubor součtů pro všechny',
  outputPerFile: 'Jeden soubor součtu vedle každého souboru',
  name: 'Název souboru',
  inFolder: 'V',
  exists: 'Soubor existuje – nahradit ho',
  perFileHelp: 'Existující soubory součtů se ponechají.',
  foldersHelp: 'Složky se zahrnou se všemi soubory uvnitř; odkazy se přeskočí.',
  cancel: 'Zrušit',
  create: 'Vytvořit',
  close: 'Zavřít',
  noFolder: 'Tato strana nezobrazuje žádnou složku',
  nothingSelected: 'Nic není vybráno',
  noFile: 'Kurzor není na souboru',
  noChecksumFile:
    'Kurzor není na souboru kontrolních součtů (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Kontrolní součty pro ${files(n)} zapsány do ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${form(n, { one: 'Zapsán', few: 'Zapsány', other: 'Zapsáno' })} ${n} ${form(n, { one: 'soubor součtu', few: 'soubory součtů', other: 'souborů součtů' })}` +
    (skipped > 0
      ? `, ${skipped} ${form(skipped, { one: 'ponechán', few: 'ponechány', other: 'ponecháno' })}`
      : ''),
  copied: (algo: string, name: string) => `${algo} souboru ${name} zkopírován`,
  failed: (reason: string) => `Kontrolní součty se nezdařily: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrolní součty z ${name}`,
  resultOk: (n: number) => `${files(n)} v pořádku`,
  resultAllOk: (n: number) =>
    n === 1 ? '1 soubor je v pořádku.' : `Všechny soubory (${n}) jsou v pořádku.`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'problém', few: 'problémy', other: 'problémů' })}`,
  moreProblems: (n: number) =>
    `… a ${n} ${form(n, { one: 'další (neuveden)', few: 'další (neuvedeny)', other: 'dalších (neuvedeno)' })}`,
  colName: 'Název',
  colStatus: 'Stav',
  status: {
    mismatch: 'změněn',
    missing: 'chybí',
    unreadable: 'nelze přečíst',
    invalid: 'není řádek kontrolního součtu',
    refused: 'mimo složku – nenačteno',
  },
  markChanged: 'Označit změněné soubory',
  marked: (n: number) =>
    `${form(n, { one: 'Označen', few: 'Označeny', other: 'Označeno' })} ${files(n)}`,
  cancelled: 'Ověřování kontrolních součtů bylo zrušeno',
};
