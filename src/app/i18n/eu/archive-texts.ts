import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Paketatu',
  unpackTitle: 'Despaketatu',
  extractTitle: 'Erauzi artxibotik',
  entries: (n: number) => (n === 1 ? 'sarrera 1' : `${n} sarrera`),
  archives: (n: number) => (n === 1 ? 'artxibo 1' : `${n} artxibo`),
  name: 'Artxiboaren izena',
  format: 'Formatua',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Konpresioa',
  levelHint: (n: number) =>
    n === 0 ? '0 (konprimitu gabe)' : n === 1 ? '1 (azkarrena)' : n === 9 ? '9 (txikiena)' : `${n}`,
  to: 'Helburu-karpeta',
  suggestions: 'Iradokizunak',
  intoSubfolder: (name: string) => `Azpikarpeta batean: “${name}”`,
  intoSubfolderMany: 'Artxibo bakoitza bere izeneko azpikarpeta batean',
  ifExists: 'Fitxategia lehendik badago',
  linksHint: 'Estekak ez dira paketatzen (haien berri ematen da).',
  unpackHint:
    'Estekak eta izen arriskutsua duten sarrerak (.., bide-izen absolutuak) ez dira inoiz erauzten.',
  pack: 'Paketatu',
  unpack: 'Despaketatu',
  cancel: 'Utzi',
  emptyName: 'Idatzi izen bat.',
  emptyTarget: 'Idatzi helburu-karpeta.',
  targetIsFile: 'Helburua fitxategi bat da – aukeratu karpeta bat.',
  noArchive:
    'Ez da artxiborik hautatu – jarri kurtsorea .zip, .7z, .rar, .tar edo .tar.gz fitxategi batean.',
  readOnly: 'Ezin da artxibo baten barruan egin – erauzi sarrerak lehenik (F5).',
  intoArchive:
    'Ezin da 7z edo RAR artxibo batera kopiatu – ZIP, TAR eta TAR.GZ bakarrik alda daitezke.',
  readOnlyFormat:
    '7z eta RAR artxiboak irakurri bakarrik egin daitezke – ZIP, TAR eta TAR.GZ alda daitezke.',
  noRenameInto: 'Artxibo batera kopiatzean ezin da izen berririk eman.',
  linkIntoArchive: 'Ezin da estekarik sortu artxibo batean.',
  deleteNoTrash: 'Artxiboko sarrerak betiko ezabatzen dira – artxiboek ez dute zakarrontzirik.',
  unsafeHidden: (n: number) =>
    n === 1 ? 'sarrera arriskutsu 1 ezkutatuta' : `${n} sarrera arriskutsu ezkutatuta`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · irakurtzeko soilik`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'enkriptatuta',
  password: 'Pasahitza',
  passwordOptional: 'Pasahitza (enkriptatuta badago)',
  packPassword: 'Pasahitza (aukerakoa)',
  passwordRepeat: 'Errepikatu pasahitza',
  passwordTitle: 'Artxibo enkriptatua',
  passwordIntro: (path: string) => `“${path}” enkriptatuta dago. Idatzi pasahitza:`,
  passwordWrongBefore: 'Pasahitza ez da zuzena – saiatu berriro.',
  passwordKept: 'Memorian mantentzen da aplikazioa itxi arte – ez da inoiz diskoan gordetzen.',
  open: 'Ireki',
  emptyPassword: 'Idatzi pasahitza.',
  passwordsDiffer: 'Bi pasahitzak ez datoz bat.',
  passwordTooLongRar: (n: number) => `RAR pasahitzek gehienez ${n} karaktere izan ditzakete.`,
  passwordNeeded: (path: string) =>
    `“${path}” enkriptatuta dago – saiatu berriro pasahitza idazteko.`,
  zipAesHint:
    'Pasahitza duen ZIP artxiboak AES-256 erabiltzen du: Windows Explorer eta macOS Archive Utility aplikazioek ezin dute ireki (7-Zip, WinZip eta Keka aplikazioek bai).',
  sevenZHint: 'Pasahitza duen 7z artxiboak fitxategi-izenak ere enkriptatzen ditu.',
};
