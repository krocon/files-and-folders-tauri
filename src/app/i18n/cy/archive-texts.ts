import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pacio',
  unpackTitle: 'Dadbacio',
  extractTitle: 'Echdynnu o’r archif',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} archif`,
  name: 'Enw’r archif',
  format: 'Fformat',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Cywasgu',
  levelHint: (n: number) =>
    n === 0 ? '0 (storio yn unig)' : n === 1 ? '1 (cyflymaf)' : n === 9 ? '9 (lleiaf)' : `${n}`,
  to: 'I ffolder',
  suggestions: 'Awgrymiadau',
  intoSubfolder: (name: string) => `I is-ffolder “${name}”`,
  intoSubfolderMany: 'Pob archif i is-ffolder o’r un enw',
  ifExists: 'Os yw ffeil yn bodoli',
  linksHint: 'Ni chaiff dolenni eu pacio (rhoddir gwybod amdanynt).',
  unpackHint:
    'Ni chaiff dolenni na chofnodion ag enwau anniogel (.., llwybrau absoliwt) byth eu hechdynnu.',
  pack: 'Pacio',
  unpack: 'Dadbacio',
  cancel: 'Canslo',
  emptyName: 'Rhowch enw.',
  emptyTarget: 'Rhowch ffolder darged.',
  targetIsFile: 'Ffeil yw’r targed – dewiswch ffolder.',
  noArchive:
    'Dim archif wedi’i dewis – rhowch y cyrchwr ar ffeil .zip, .7z, .rar, .tar neu .tar.gz.',
  readOnly: 'Nid yw’n bosibl y tu mewn i archif – echdynnwch y cofnodion yn gyntaf (F5).',
  intoArchive:
    'Nid oes modd copïo i archif 7z neu RAR – dim ond ZIP, TAR a TAR.GZ y gellir eu newid.',
  readOnlyFormat: 'Dim ond darllen archifau 7z a RAR sy’n bosibl – gellir newid ZIP, TAR a TAR.GZ.',
  noRenameInto: 'Nid oes modd rhoi enw newydd wrth gopïo i archif.',
  linkIntoArchive: 'Nid oes modd creu dolenni mewn archif.',
  deleteNoTrash:
    'Caiff cofnodion mewn archif eu tynnu am byth – nid oes gan archif sbwriel i’w hadfer ohono.',
  unsafeHidden: (n: number) => `Cuddiwyd ${entries(n)} anniogel`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · darllen yn unig`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'wedi’i hamgryptio',
  password: 'Cyfrinair',
  passwordOptional: 'Cyfrinair (os yw wedi’i hamgryptio)',
  packPassword: 'Cyfrinair (dewisol)',
  passwordRepeat: 'Ailadrodd y cyfrinair',
  passwordTitle: 'Archif wedi’i hamgryptio',
  passwordIntro: (path: string) => `Mae “${path}” wedi’i hamgryptio. Rhowch ei chyfrinair:`,
  passwordWrongBefore: 'Nid oedd y cyfrinair yn gywir – rhowch gynnig arall arni.',
  passwordKept: 'Cedwir yn y cof nes i’r ap gau – ni chaiff byth ei gadw i ffeil.',
  open: 'Agor',
  emptyPassword: 'Rhowch y cyfrinair.',
  passwordsDiffer: 'Nid yw’r ddau gyfrinair yr un fath.',
  passwordTooLongRar: (n: number) => `Gall cyfrineiriau RAR gynnwys ${n} nod ar y mwyaf.`,
  passwordNeeded: (path: string) =>
    `Mae “${path}” wedi’i hamgryptio – rhowch gynnig arall arni er mwyn rhoi ei chyfrinair.`,
  zipAesHint:
    'Mae ZIP â chyfrinair yn defnyddio AES-256: ni all Windows Explorer na’r macOS Archive Utility ei hagor (gall 7-Zip, WinZip a Keka).',
  sevenZHint: 'Mae 7z â chyfrinair yn amgryptio enwau’r ffeiliau hefyd.',
};
