import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Tömörítés',
  unpackTitle: 'Kibontás',
  extractTitle: 'Kibontás az archívumból',
  entries: (n: number) => `${n} elem`,
  archives: (n: number) => `${n} archívum`,
  name: 'Archívum neve',
  format: 'Formátum',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Tömörítési szint',
  levelHint: (n: number) =>
    n === 0 ? '0 (csak tárolás)' : n === 1 ? '1 (leggyorsabb)' : n === 9 ? '9 (legkisebb)' : `${n}`,
  to: 'Célmappa',
  suggestions: 'Javaslatok',
  intoSubfolder: (name: string) => `Almappába: „${name}”`,
  intoSubfolderMany: 'Minden archívum a saját nevű almappájába',
  ifExists: 'Ha egy fájl már létezik',
  linksHint: 'A hivatkozások nem kerülnek az archívumba (a jelentésben szerepelnek).',
  unpackHint:
    'A hivatkozások és a nem biztonságos nevű elemek (.., abszolút útvonalak) soha nem kerülnek kibontásra.',
  pack: 'Tömörítés',
  unpack: 'Kibontás',
  cancel: 'Mégse',
  emptyName: 'Adjon meg egy nevet.',
  emptyTarget: 'Adjon meg egy célmappát.',
  targetIsFile: 'A cél egy fájl – válasszon mappát.',
  noArchive:
    'Nincs archívum kijelölve – vigye a kurzort egy .zip, .7z, .rar, .tar vagy .tar.gz fájlra.',
  readOnly: 'Archívumon belül nem lehetséges – előbb bontsa ki az elemeket (F5).',
  intoArchive:
    '7z vagy RAR archívumba nem lehet másolni – csak a ZIP, TAR és TAR.GZ archívumok módosíthatók.',
  readOnlyFormat:
    'A 7z és RAR archívumok csak olvashatók – a ZIP, TAR és TAR.GZ archívumok módosíthatók.',
  noRenameInto: 'Archívumba másoláskor nem adható meg új név.',
  linkIntoArchive: 'Archívumban nem hozható létre hivatkozás.',
  deleteNoTrash: 'Az archívum elemei véglegesen törlődnek – az archívumnak nincs Kukája.',
  unsafeHidden: (n: number) => `${n} nem biztonságos elem elrejtve`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · csak olvasható`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'titkosított',
  password: 'Jelszó',
  passwordOptional: 'Jelszó (ha titkosított)',
  packPassword: 'Jelszó (nem kötelező)',
  passwordRepeat: 'Jelszó újra',
  passwordTitle: 'Titkosított archívum',
  passwordIntro: (path: string) => `„${path}” titkosított. Adja meg a jelszavát:`,
  passwordWrongBefore: 'A jelszó nem volt jó – próbálja újra.',
  passwordKept: 'Az alkalmazás bezárásáig a memóriában marad – soha nem kerül mentésre.',
  open: 'Megnyitás',
  emptyPassword: 'Adja meg a jelszót.',
  passwordsDiffer: 'A két jelszó nem egyezik.',
  passwordTooLongRar: (n: number) => `A RAR-jelszavak legfeljebb ${n} karakter hosszúak.`,
  passwordNeeded: (path: string) =>
    `„${path}” titkosított – próbálja újra, és adja meg a jelszavát.`,
  zipAesHint:
    'A jelszavas ZIP AES-256 titkosítást használ: a Windows Fájlkezelő és a macOS Archiváló segédprogramja nem tudja megnyitni (a 7-Zip, a WinZip és a Keka igen).',
  sevenZHint: 'A jelszavas 7z a fájlneveket is titkosítja.',
};
