import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Spakuj',
  unpackTitle: 'Raspakuj',
  extractTitle: 'Izdvoj iz arhive',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} ${form(n, { one: 'arhiva', few: 'arhive', other: 'arhiva' })}`,
  name: 'Ime arhive',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Kompresija',
  levelHint: (n: number) =>
    n === 0 ? '0 (bez kompresije)' : n === 1 ? '1 (najbrže)' : n === 9 ? '9 (najmanje)' : `${n}`,
  to: 'U fasciklu',
  suggestions: 'Predlozi',
  intoSubfolder: (name: string) => `U potfasciklu „${name}“`,
  intoSubfolderMany: 'Svaku arhivu u potfasciklu sa njenim imenom',
  ifExists: 'Ako datoteka postoji',
  linksHint: 'Veze se ne pakuju (biće navedene u izvještaju).',
  unpackHint:
    'Veze i stavke sa nebezbjednim imenima (.., apsolutne putanje) nikada se ne izdvajaju.',
  pack: 'Spakuj',
  unpack: 'Raspakuj',
  cancel: 'Otkaži',
  emptyName: 'Unesite ime.',
  emptyTarget: 'Unesite odredišnu fasciklu.',
  targetIsFile: 'Odredište je datoteka – izaberite fasciklu.',
  noArchive:
    'Nijedna arhiva nije izabrana – postavite kursor na datoteku .zip, .7z, .rar, .tar ili .tar.gz.',
  readOnly: 'Nije moguće unutar arhive – najprije izdvojite stavke (F5).',
  intoArchive:
    'Nije moguće kopirati u 7z ili RAR arhivu – mogu se mijenjati samo ZIP, TAR i TAR.GZ.',
  readOnlyFormat: '7z i RAR arhive mogu se samo čitati – mijenjati se mogu ZIP, TAR i TAR.GZ.',
  noRenameInto: 'Novo ime nije moguće zadati pri kopiranju u arhivu.',
  linkIntoArchive: 'U arhivi nije moguće praviti veze.',
  deleteNoTrash: 'Stavke u arhivi se uklanjaju zauvijek – arhiva nema korpu za otpatke.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, {
      one: 'nebezbjedna stavka je sakrivena',
      few: 'nebezbjedne stavke su sakrivene',
      other: 'nebezbjednih stavki je sakriveno',
    })}`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · samo za čitanje`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrovano',
  password: 'Lozinka',
  passwordOptional: 'Lozinka (ako je šifrovano)',
  packPassword: 'Lozinka (opcionalno)',
  passwordRepeat: 'Ponovite lozinku',
  passwordTitle: 'Šifrovana arhiva',
  passwordIntro: (path: string) => `Arhiva „${path}“ je šifrovana. Unesite njenu lozinku:`,
  passwordWrongBefore: 'Lozinka nije odgovarala – pokušajte ponovo.',
  passwordKept: 'Čuva se u memoriji dok se aplikacija ne zatvori – nikada se ne snima.',
  open: 'Otvori',
  emptyPassword: 'Unesite lozinku.',
  passwordsDiffer: 'Dvije lozinke se razlikuju.',
  passwordTooLongRar: (n: number) =>
    `RAR lozinke imaju najviše ${n} ${form(n, { one: 'znak', few: 'znaka', other: 'znakova' })}.`,
  passwordNeeded: (path: string) =>
    `Arhiva „${path}“ je šifrovana – pokušajte ponovo da biste unijeli njenu lozinku.`,
  zipAesHint:
    'ZIP sa lozinkom koristi AES-256: Windows Explorer i macOS Archive Utility ne mogu ga otvoriti (7-Zip, WinZip i Keka mogu).',
  sevenZHint: '7z sa lozinkom šifruje i imena datoteka.',
};
