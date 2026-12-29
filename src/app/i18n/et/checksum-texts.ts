import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => (n === 1 ? '1 fail' : `${n} faili`);

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Kontrollsummade loomine – ${n === 1 ? '1 kirje' : `${n} kirjet`}`,
  algo: 'Algoritm',
  output: 'Kirjuta',
  outputList: 'Üks kontrollsummafail kõigi jaoks',
  outputPerFile: 'Iga faili kõrvale oma kontrollsummafail',
  name: 'Faili nimi',
  inFolder: 'Kaustas',
  exists: 'Fail on olemas – asenda see',
  perFileHelp: 'Olemasolevad kontrollsummafailid jäävad alles.',
  foldersHelp:
    'Kaustad võetakse arvesse koos kõigi neis olevate failidega; lingid jäetakse vahele.',
  cancel: 'Loobu',
  create: 'Loo',
  close: 'Sule',
  noFolder: 'See pool ei näita ühtegi kausta',
  nothingSelected: 'Midagi pole valitud',
  noFile: 'Kursor ei ole failil',
  noChecksumFile: 'Kursor ei ole kontrollsummafailil (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Kontrollsummad (${files(n)}) kirjutati faili ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? 'Kirjutati 1 kontrollsummafail' : `Kirjutati ${n} kontrollsummafaili`}` +
    (skipped > 0 ? `, alles jäeti ${skipped}` : ''),
  copied: (algo: string, name: string) => `${algo} on kopeeritud (${name})`,
  failed: (reason: string) => `Kontrollsummade toiming nurjus: ${reason}`,
  resultTitle: (name: string) => `Kontrollsummad – ${name}`,
  resultOk: (n: number) => `korras: ${files(n)}`,
  resultAllOk: (n: number) => `Kõik korras: ${files(n)}.`,
  resultProblems: (n: number) => (n === 1 ? '1 probleem' : `${n} probleemi`),
  moreProblems: (n: number) => `… ja veel ${n} (loetlemata)`,
  colName: 'Nimi',
  colStatus: 'Olek',
  status: {
    mismatch: 'muutunud',
    missing: 'puudub',
    unreadable: 'pole loetav',
    invalid: 'ei ole kontrollsumma rida',
    refused: 'väljaspool kausta – ei loetud',
  },
  markChanged: 'Märgi muutunud failid',
  marked: (n: number) => `Märgitud: ${files(n)}`,
  cancelled: 'Kontrollsummade kontrollimine katkestati',
};
