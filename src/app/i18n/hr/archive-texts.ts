import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Zapakiraj',
  unpackTitle: 'Raspakiraj',
  extractTitle: 'Izdvoji iz arhive',
  entries: (n) => entries(n),
  archives: (n) => `${n} ${form(n, { one: 'arhiva', few: 'arhive', other: 'arhiva' })}`,
  name: 'Naziv arhive',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Kompresija',
  levelHint: (n) =>
    n === 0 ? '0 (bez kompresije)' : n === 1 ? '1 (najbrže)' : n === 9 ? '9 (najmanje)' : `${n}`,
  to: 'U mapu',
  suggestions: 'Prijedlozi',
  intoSubfolder: (name) => `U podmapu „${name}”`,
  intoSubfolderMany: 'Svaku arhivu u podmapu s njezinim nazivom',
  ifExists: 'Ako datoteka postoji',
  linksHint: 'Poveznice se ne pakiraju (bit će prijavljene).',
  unpackHint:
    'Poveznice i stavke s nesigurnim nazivima (.., apsolutne putanje) nikad se ne raspakiravaju.',
  pack: 'Zapakiraj',
  unpack: 'Raspakiraj',
  cancel: 'Odustani',
  emptyName: 'Unesite naziv.',
  emptyTarget: 'Unesite odredišnu mapu.',
  targetIsFile: 'Odredište je datoteka – odaberite mapu.',
  noArchive:
    'Nijedna arhiva nije odabrana – postavite kursor na datoteku .zip, .7z, .rar, .tar ili .tar.gz.',
  readOnly: 'Nije moguće u arhivi – najprije izdvojite stavke (F5).',
  intoArchive:
    'U arhivu 7z ili RAR nije moguće kopirati – mijenjati se mogu samo ZIP, TAR i TAR.GZ.',
  readOnlyFormat: 'Arhive 7z i RAR mogu se samo čitati – mijenjati se mogu ZIP, TAR i TAR.GZ.',
  noRenameInto: 'Pri kopiranju u arhivu novi naziv nije moguć.',
  linkIntoArchive: 'U arhivi se ne mogu stvarati poveznice.',
  deleteNoTrash: 'Stavke u arhivi uklanjaju se trajno – arhiva nema smeće.',
  unsafeHidden: (n) =>
    `${n} ${form(n, { one: 'nesigurna stavka skrivena', few: 'nesigurne stavke skrivene', other: 'nesigurnih stavki skriveno' })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · samo za čitanje`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrirano',
  password: 'Lozinka',
  passwordOptional: 'Lozinka (ako je šifrirano)',
  packPassword: 'Lozinka (neobavezno)',
  passwordRepeat: 'Ponovite lozinku',
  passwordTitle: 'Šifrirana arhiva',
  passwordIntro: (path) => `Arhiva „${path}” je šifrirana. Unesite njezinu lozinku:`,
  passwordWrongBefore: 'Lozinka nije odgovarala – pokušajte ponovno.',
  passwordKept: 'Čuva se u memoriji do zatvaranja aplikacije – nikad se ne sprema.',
  open: 'Otvori',
  emptyPassword: 'Unesite lozinku.',
  passwordsDiffer: 'Lozinke se razlikuju.',
  passwordTooLongRar: (n) =>
    `Lozinke za RAR mogu imati najviše ${n} ${form(n, { one: 'znak', few: 'znaka', other: 'znakova' })}.`,
  passwordNeeded: (path) =>
    `Arhiva „${path}” je šifrirana – pokušajte ponovno kako biste unijeli lozinku.`,
  zipAesHint:
    'ZIP s lozinkom upotrebljava AES-256: Windows Explorer i macOS Archive Utility ne mogu ga otvoriti (7-Zip, WinZip i Keka mogu).',
  sevenZHint: '7z s lozinkom šifrira i nazive datoteka.',
};
