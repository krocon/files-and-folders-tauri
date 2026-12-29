import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Packa',
  unpackTitle: 'Packa upp',
  extractTitle: 'Extrahera från arkivet',
  entries: (n: number) => `${n} objekt`,
  archives: (n: number) => `${n} arkiv`,
  name: 'Arkivnamn',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Komprimering',
  levelHint: (n: number) =>
    n === 0 ? '0 (endast lagring)' : n === 1 ? '1 (snabbast)' : n === 9 ? '9 (minst)' : `${n}`,
  to: 'Till mapp',
  suggestions: 'Förslag',
  intoSubfolder: (name: string) => `Till en undermapp ”${name}”`,
  intoSubfolderMany: 'Varje arkiv till en undermapp med arkivets namn',
  ifExists: 'Om en fil redan finns',
  linksHint: 'Länkar packas inte (de rapporteras).',
  unpackHint: 'Länkar och objekt med osäkra namn (.., absoluta sökvägar) extraheras aldrig.',
  pack: 'Packa',
  unpack: 'Packa upp',
  cancel: 'Avbryt',
  emptyName: 'Ange ett namn.',
  emptyTarget: 'Ange en målmapp.',
  targetIsFile: 'Målet är en fil – välj en mapp.',
  noArchive:
    'Inget arkiv är valt – placera markören på en .zip-, .7z-, .rar-, .tar- eller .tar.gz-fil.',
  readOnly: 'Inte möjligt i ett arkiv – extrahera objekten först (F5).',
  intoArchive:
    'Det går inte att kopiera till ett 7z- eller RAR-arkiv – bara ZIP, TAR och TAR.GZ kan ändras.',
  readOnlyFormat: '7z- och RAR-arkiv kan bara läsas – ZIP, TAR och TAR.GZ kan ändras.',
  noRenameInto: 'Det går inte att ange ett nytt namn vid kopiering till ett arkiv.',
  linkIntoArchive: 'Länkar kan inte skapas i ett arkiv.',
  deleteNoTrash: 'Objekt i ett arkiv tas bort för alltid – ett arkiv har ingen papperskorg.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 osäkert objekt är dolt' : `${n} osäkra objekt är dolda`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · skrivskyddat`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'krypterat',
  password: 'Lösenord',
  passwordOptional: 'Lösenord (om krypterat)',
  packPassword: 'Lösenord (valfritt)',
  passwordRepeat: 'Upprepa lösenordet',
  passwordTitle: 'Krypterat arkiv',
  passwordIntro: (path: string) => `”${path}” är krypterat. Ange lösenordet:`,
  passwordWrongBefore: 'Lösenordet stämde inte – försök igen.',
  passwordKept: 'Behålls i minnet tills appen avslutas – sparas aldrig.',
  open: 'Öppna',
  emptyPassword: 'Ange lösenordet.',
  passwordsDiffer: 'De två lösenorden är olika.',
  passwordTooLongRar: (n: number) => `RAR-lösenord har högst ${n} tecken.`,
  passwordNeeded: (path: string) => `”${path}” är krypterat – försök igen för att ange lösenordet.`,
  zipAesHint:
    'ZIP med lösenord använder AES-256: Utforskaren i Windows och Arkiveringsverktyg i macOS kan inte öppna det (det kan 7-Zip, WinZip och Keka).',
  sevenZHint: '7z med lösenord krypterar även filnamnen.',
};
