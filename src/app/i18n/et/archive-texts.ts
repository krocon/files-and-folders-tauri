import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pakkimine',
  unpackTitle: 'Lahtipakkimine',
  extractTitle: 'Arhiivist lahtipakkimine',
  entries: (n: number) => (n === 1 ? '1 kirje' : `${n} kirjet`),
  archives: (n: number) => (n === 1 ? '1 arhiiv' : `${n} arhiivi`),
  name: 'Arhiivi nimi',
  format: 'Vorming',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Tihendamine',
  levelHint: (n: number) =>
    n === 0
      ? '0 (ainult talletamine)'
      : n === 1
        ? '1 (kiireim)'
        : n === 9
          ? '9 (väikseim)'
          : `${n}`,
  to: 'Sihtkaust',
  suggestions: 'Soovitused',
  intoSubfolder: (name: string) => `Alamkausta „${name}”`,
  intoSubfolderMany: 'Iga arhiiv omanimelisse alamkausta',
  ifExists: 'Kui fail on juba olemas',
  linksHint: 'Linke ei pakita (nendest teatatakse).',
  unpackHint: 'Linke ja ohtlike nimedega kirjeid (.., absoluutsed teed) ei pakita kunagi lahti.',
  pack: 'Paki',
  unpack: 'Paki lahti',
  cancel: 'Loobu',
  emptyName: 'Sisestage nimi.',
  emptyTarget: 'Sisestage sihtkaust.',
  targetIsFile: 'Siht on fail – valige kaust.',
  noArchive:
    'Ühtegi arhiivi pole valitud – viige kursor .zip-, .7z-, .rar-, .tar- või .tar.gz-failile.',
  readOnly: 'Arhiivi sees pole see võimalik – pakkige kirjed enne lahti (F5).',
  intoArchive:
    '7z- ja RAR-arhiivi ei saa kopeerida – muuta saab ainult ZIP-, TAR- ja TAR.GZ-arhiive.',
  readOnlyFormat:
    '7z- ja RAR-arhiive saab ainult lugeda – muuta saab ZIP-, TAR- ja TAR.GZ-arhiive.',
  noRenameInto: 'Arhiivi kopeerimisel ei saa uut nime anda.',
  linkIntoArchive: 'Arhiivi ei saa linke luua.',
  deleteNoTrash: 'Arhiivi kirjed eemaldatakse jäädavalt – arhiivil pole prügikasti.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 ohtlik kirje peidetud' : `${n} ohtlikku kirjet peidetud`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · ainult lugemiseks`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'krüptitud',
  password: 'Parool',
  passwordOptional: 'Parool (kui on krüptitud)',
  packPassword: 'Parool (valikuline)',
  passwordRepeat: 'Korrake parooli',
  passwordTitle: 'Krüptitud arhiiv',
  passwordIntro: (path: string) => `„${path}” on krüptitud. Sisestage selle parool:`,
  passwordWrongBefore: 'Parool ei sobinud – proovige uuesti.',
  passwordKept: 'Hoitakse mälus kuni rakenduse sulgemiseni – ei salvestata kunagi.',
  open: 'Ava',
  emptyPassword: 'Sisestage parool.',
  passwordsDiffer: 'Paroolid on erinevad.',
  passwordTooLongRar: (n: number) => `RAR-i paroolis võib olla kuni ${n} märki.`,
  passwordNeeded: (path: string) =>
    `„${path}” on krüptitud – parooli sisestamiseks proovige uuesti.`,
  zipAesHint:
    'Parooliga ZIP kasutab AES-256-krüptimist: Windows Explorer ja macOS-i Archive Utility ei saa seda avada (7-Zip, WinZip ja Keka saavad).',
  sevenZHint: 'Parooliga 7z krüptib ka failinimed.',
};
