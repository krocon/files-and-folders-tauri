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
    n === 0
      ? '0 (bez kompresije)'
      : n === 1
        ? '1 (najbrže)'
        : n === 9
          ? '9 (najmanja veličina)'
          : `${n}`,
  to: 'U fasciklu',
  suggestions: 'Prijedlozi',
  intoSubfolder: (name: string) => `U podfasciklu „${name}”`,
  intoSubfolderMany: 'Svaku arhivu u podfasciklu s njenim imenom',
  ifExists: 'Ako datoteka postoji',
  linksHint: 'Linkovi se ne pakuju (navode se u izvještaju).',
  unpackHint:
    'Linkovi i stavke s nesigurnim imenima (.., apsolutne putanje) nikada se ne izdvajaju.',
  pack: 'Spakuj',
  unpack: 'Raspakuj',
  cancel: 'Otkaži',
  emptyName: 'Unesite ime.',
  emptyTarget: 'Unesite odredišnu fasciklu.',
  targetIsFile: 'Odredište je datoteka – izaberite fasciklu.',
  noArchive:
    'Nije izabrana arhiva – postavite kursor na datoteku .zip, .7z, .rar, .tar ili .tar.gz.',
  readOnly: 'Nije moguće unutar arhive – prvo izdvojite stavke (F5).',
  intoArchive:
    'Kopiranje u 7z ili RAR arhivu nije moguće – mijenjati se mogu samo ZIP, TAR i TAR.GZ.',
  readOnlyFormat: '7z i RAR arhive mogu se samo čitati – mijenjati se mogu ZIP, TAR i TAR.GZ.',
  noRenameInto: 'Novo ime nije moguće pri kopiranju u arhivu.',
  linkIntoArchive: 'U arhivi se ne mogu kreirati linkovi.',
  deleteNoTrash: 'Stavke u arhivi uklanjaju se trajno – arhiva nema smeće.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, {
      one: 'nesigurna stavka skrivena',
      few: 'nesigurne stavke skrivene',
      other: 'nesigurnih stavki skriveno',
    })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · samo za čitanje`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrirano',
  password: 'Lozinka',
  passwordOptional: 'Lozinka (ako je šifrirano)',
  packPassword: 'Lozinka (nije obavezno)',
  passwordRepeat: 'Ponovite lozinku',
  passwordTitle: 'Šifrirana arhiva',
  passwordIntro: (path: string) => `„${path}” je šifrirana arhiva. Unesite njenu lozinku:`,
  passwordWrongBefore: 'Lozinka nije odgovarala – pokušajte ponovo.',
  passwordKept: 'Zadržava se u memoriji dok se aplikacija ne zatvori – nikada se ne čuva na disku.',
  open: 'Otvori',
  emptyPassword: 'Unesite lozinku.',
  passwordsDiffer: 'Lozinke se razlikuju.',
  passwordTooLongRar: (n: number) =>
    `RAR lozinke imaju najviše ${n} ${form(n, { one: 'znak', few: 'znaka', other: 'znakova' })}.`,
  passwordNeeded: (path: string) =>
    `„${path}” je šifrirana arhiva – pokušajte ponovo kako biste unijeli lozinku.`,
  zipAesHint:
    'ZIP s lozinkom koristi AES-256: Windows Explorer i macOS Archive Utility ne mogu ga otvoriti (7-Zip, WinZip i Keka mogu).',
  sevenZHint: '7z s lozinkom šifrira i imena datoteka.',
};
