import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, files, filesGen, form } from './words';

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Sukurti kontrolines sumas – ${entries(n)}`,
  algo: 'Algoritmas',
  output: 'Įrašyti',
  outputList: 'Vieną kontrolinių sumų failą visiems',
  outputPerFile: 'Po kontrolinės sumos failą šalia kiekvieno failo',
  name: 'Failo pavadinimas',
  inFolder: 'Vieta',
  exists: 'Toks failas jau yra – pakeisti jį nauju',
  perFileHelp: 'Esami kontrolinių sumų failai paliekami.',
  foldersHelp: 'Aplankai įtraukiami su visais juose esančiais failais; nuorodos praleidžiamos.',
  cancel: 'Atšaukti',
  create: 'Sukurti',
  close: 'Uždaryti',
  noFolder: 'Šioje pusėje nerodomas joks aplankas',
  nothingSelected: 'Niekas nepasirinkta',
  noFile: 'Žymeklis yra ne ant failo',
  noChecksumFile:
    'Žymeklis yra ne ant kontrolinių sumų failo (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `${filesGen(n)} kontrolinės sumos įrašytos į ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `Įrašyta kontrolinių sumų failų: ${n}` + (skipped > 0 ? `, palikta esamų: ${skipped}` : ''),
  copied: (algo: string, name: string) => `${name} ${algo} nukopijuota`,
  failed: (reason: string) => `Kontrolinių sumų sukurti nepavyko: ${reason}`,
  resultTitle: (name: string) => `Kontrolinės sumos: ${name}`,
  resultOk: (n: number) => `${files(n)} – gerai`,
  resultAllOk: (n: number) => `Visi failai geri (${n}).`,
  resultProblems: (n: number) =>
    `${n} ${form(n, { one: 'problema', few: 'problemos', other: 'problemų' })}`,
  moreProblems: (n: number) => `… ir dar ${n} (neišvardyta)`,
  colName: 'Pavadinimas',
  colStatus: 'Būsena',
  status: {
    mismatch: 'pakeistas',
    missing: 'nėra',
    unreadable: 'neperskaitomas',
    invalid: 'ne kontrolinės sumos eilutė',
    refused: 'už aplanko ribų – neskaityta',
  },
  markChanged: 'Pažymėti pakeistus failus',
  marked: (n: number) =>
    `${form(n, { one: 'Pažymėtas', few: 'Pažymėti', other: 'Pažymėta' })} ${files(n)}`,
  cancelled: 'Kontrolinių sumų tikrinimas atšauktas',
};
