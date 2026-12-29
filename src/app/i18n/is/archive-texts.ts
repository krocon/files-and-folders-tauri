import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pakka',
  unpackTitle: 'Afpakka',
  extractTitle: 'Afpakka úr safnskránni',
  entries: (n: number) => `${n} atriði`,
  archives: (n: number) => `${n} ${form(n, { one: 'safnskrá', other: 'safnskrár' })}`,
  name: 'Heiti safnskrár',
  format: 'Snið',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Þjöppun',
  levelHint: (n: number) =>
    n === 0
      ? '0 (engin þjöppun)'
      : n === 1
        ? '1 (hraðast)'
        : n === 9
          ? '9 (minnsta skráin)'
          : `${n}`,
  to: 'Í möppu',
  suggestions: 'Tillögur',
  intoSubfolder: (name: string) => `Í undirmöppuna „${name}“`,
  intoSubfolderMany: 'Hver safnskrá í undirmöppu með sínu nafni',
  ifExists: 'Ef skrá er þegar til',
  linksHint: 'Tenglum er ekki pakkað (þeir eru tilkynntir).',
  unpackHint: 'Tenglum og atriðum með óörugg nöfn (.., algildar slóðir) er aldrei afpakkað.',
  pack: 'Pakka',
  unpack: 'Afpakka',
  cancel: 'Hætta við',
  emptyName: 'Sláðu inn nafn.',
  emptyTarget: 'Sláðu inn áfangamöppu.',
  targetIsFile: 'Áfangastaðurinn er skrá – veldu möppu.',
  noArchive: 'Engin safnskrá valin – settu bendilinn á .zip-, .7z-, .rar-, .tar- eða .tar.gz-skrá.',
  readOnly: 'Ekki hægt inni í safnskrá – afpakkaðu atriðunum fyrst (F5).',
  intoArchive:
    'Ekki er hægt að afrita inn í 7z- eða RAR-safnskrá – aðeins er hægt að breyta ZIP, TAR og TAR.GZ.',
  readOnlyFormat:
    '7z- og RAR-safnskrár er aðeins hægt að lesa – ZIP, TAR og TAR.GZ er hægt að breyta.',
  noRenameInto: 'Ekki er hægt að gefa nýtt nafn þegar afritað er inn í safnskrá.',
  linkIntoArchive: 'Ekki er hægt að búa til tengla í safnskrá.',
  deleteNoTrash: 'Atriði í safnskrá eru fjarlægð endanlega – safnskrá hefur enga ruslakörfu.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, { one: 'óöruggt atriði falið', other: 'óörugg atriði falin' })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · aðeins til lestrar`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'dulrituð',
  password: 'Lykilorð',
  passwordOptional: 'Lykilorð (ef dulritað)',
  packPassword: 'Lykilorð (valfrjálst)',
  passwordRepeat: 'Endurtaka lykilorð',
  passwordTitle: 'Dulrituð safnskrá',
  passwordIntro: (path: string) => `„${path}“ er dulrituð. Sláðu inn lykilorð hennar:`,
  passwordWrongBefore: 'Lykilorðið passaði ekki – reyndu aftur.',
  passwordKept: 'Geymt í minni þar til forritinu er lokað – aldrei vistað.',
  open: 'Opna',
  emptyPassword: 'Sláðu inn lykilorðið.',
  passwordsDiffer: 'Lykilorðin tvö eru ekki eins.',
  passwordTooLongRar: (n: number) =>
    `RAR-lykilorð mega vera að hámarki ${n} ${form(n, { one: 'stafur', other: 'stafir' })}.`,
  passwordNeeded: (path: string) =>
    `„${path}“ er dulrituð – reyndu aftur til að slá inn lykilorð hennar.`,
  zipAesHint:
    'ZIP með lykilorði notar AES-256: Windows Explorer og Archive Utility í macOS geta ekki opnað það (7-Zip, WinZip og Keka geta það).',
  sevenZHint: '7z með lykilorði dulritar skráarheitin líka.',
};
