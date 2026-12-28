import type { CS_EN } from '../../features/checksum/checksum-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

const files = (n: number) => (n === 1 ? 'fitxategi 1' : `${n} fitxategi`);

export const checksum: PartialTranslation<typeof CS_EN> = {
  title: (n: number) => `Sortu kontrol-baturak – ${n === 1 ? 'sarrera 1' : `${n} sarrera`}`,
  algo: 'Algoritmoa',
  output: 'Idatzi',
  outputList: 'Kontrol-baturen fitxategi bakarra guztientzat',
  outputPerFile: 'Kontrol-baturaren fitxategi bat fitxategi bakoitzaren ondoan',
  name: 'Fitxategi-izena',
  inFolder: 'Non',
  exists: 'Fitxategia badago lehendik – ordeztu',
  perFileHelp: 'Lehendik dauden kontrol-baturen fitxategiak mantentzen dira.',
  foldersHelp: 'Karpetak barruko fitxategi guztiekin sartzen dira; estekak saltatzen dira.',
  cancel: 'Utzi',
  create: 'Sortu',
  close: 'Itxi',
  noFolder: 'Panel honek ez du karpetarik erakusten',
  nothingSelected: 'Ez da ezer hautatu',
  noFile: 'Kurtsorea ez dago fitxategi batean',
  noChecksumFile:
    'Kurtsorea ez dago kontrol-baturen fitxategi batean (.md5, .sha1, .sha256, .sha512, *SUMS)',
  written: (n: number, file: string) => `Kontrol-baturak idatzi dira (${files(n)}): ${file}`,
  writtenPerFile: (n: number, skipped: number) =>
    `${n === 1 ? 'kontrol-baturaren fitxategi 1 idatzi da' : `kontrol-baturen ${n} fitxategi idatzi dira`}` +
    (skipped > 0 ? `, ${skipped} mantendu ${skipped === 1 ? 'da' : 'dira'}` : ''),
  copied: (algo: string, name: string) => `${algo} kopiatu da: ${name}`,
  failed: (reason: string) => `Kontrol-baturek huts egin dute: ${reason}`,
  // verify
  resultTitle: (name: string) => `Kontrol-baturak: ${name}`,
  resultOk: (n: number) => `${files(n)} ondo`,
  resultAllOk: (n: number) => `Dena ondo: ${files(n)}.`,
  resultProblems: (n: number) => (n === 1 ? 'arazo 1' : `${n} arazo`),
  moreProblems: (n: number) => `… eta beste ${n} (zerrendatu gabe)`,
  colName: 'Izena',
  colStatus: 'Egoera',
  status: {
    mismatch: 'aldatuta',
    missing: 'falta da',
    unreadable: 'ezin da irakurri',
    invalid: 'ez da kontrol-baturen lerro bat',
    refused: 'karpetatik kanpo – irakurri gabe',
  },
  markChanged: 'Markatu aldatutako fitxategiak',
  marked: (n: number) => (n === 1 ? 'fitxategi 1 markatu da' : `${n} fitxategi markatu dira`),
  cancelled: 'Kontrol-baturen egiaztapena bertan behera utzi da',
};
