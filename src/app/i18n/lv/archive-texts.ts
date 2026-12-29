import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pakot',
  unpackTitle: 'Izpakot',
  extractTitle: 'Izvilkt no arhīva',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} ${form(n, { zero: 'arhīvu', one: 'arhīvs', other: 'arhīvi' })}`,
  name: 'Arhīva nosaukums',
  format: 'Formāts',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Saspiešana',
  levelHint: (n: number) =>
    n === 0 ? '0 (nesaspiest)' : n === 1 ? '1 (ātrākā)' : n === 9 ? '9 (mazākais fails)' : `${n}`,
  to: 'Uz mapi',
  suggestions: 'Ieteikumi',
  intoSubfolder: (name: string) => `Apakšmapē „${name}”`,
  intoSubfolderMany: 'Katru arhīvu apakšmapē ar tā nosaukumu',
  ifExists: 'Ja fails jau pastāv',
  linksHint: 'Saites netiek pakotas (par tām tiek ziņots).',
  unpackHint:
    'Saites un vienumi ar nedrošiem nosaukumiem (.., absolūti ceļi) nekad netiek izvilkti.',
  pack: 'Pakot',
  unpack: 'Izpakot',
  cancel: 'Atcelt',
  emptyName: 'Ievadiet nosaukumu.',
  emptyTarget: 'Ievadiet mērķa mapi.',
  targetIsFile: 'Mērķis ir fails – izvēlieties mapi.',
  noArchive:
    'Nav izvēlēts neviens arhīvs – novietojiet kursoru uz .zip, .7z, .rar, .tar vai .tar.gz faila.',
  readOnly: 'Arhīvā tas nav iespējams – vispirms izvelciet vienumus (F5).',
  intoArchive: '7z vai RAR arhīvā nevar kopēt – mainīt var tikai ZIP, TAR un TAR.GZ arhīvus.',
  readOnlyFormat: '7z un RAR arhīvus var tikai lasīt – mainīt var ZIP, TAR un TAR.GZ arhīvus.',
  noRenameInto: 'Kopējot arhīvā, jaunu nosaukumu nevar norādīt.',
  linkIntoArchive: 'Arhīvā nevar izveidot saites.',
  deleteNoTrash: 'Arhīva vienumi tiek dzēsti neatgriezeniski – arhīvam nav atkritnes.',
  unsafeHidden: (n: number) =>
    form(n, {
      one: `${n} nedrošs vienums nav parādīts`,
      other: `${n} nedroši vienumi nav parādīti`,
    }),
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · tikai lasāms`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrēts',
  password: 'Parole',
  passwordOptional: 'Parole (ja šifrēts)',
  packPassword: 'Parole (nav obligāta)',
  passwordRepeat: 'Atkārtojiet paroli',
  passwordTitle: 'Šifrēts arhīvs',
  passwordIntro: (path: string) => `„${path}” ir šifrēts. Ievadiet tā paroli:`,
  passwordWrongBefore: 'Parole nederēja – mēģiniet vēlreiz.',
  passwordKept: 'Glabājas tikai atmiņā līdz lietotnes aizvēršanai – nekad netiek saglabāta.',
  open: 'Atvērt',
  emptyPassword: 'Ievadiet paroli.',
  passwordsDiffer: 'Paroles nesakrīt.',
  passwordTooLongRar: (n: number) =>
    form(n, {
      one: `RAR parolē drīkst būt ne vairāk kā ${n} rakstzīme.`,
      other: `RAR parolē drīkst būt ne vairāk kā ${n} rakstzīmes.`,
    }),
  passwordNeeded: (path: string) => `„${path}” ir šifrēts – mēģiniet vēlreiz, lai ievadītu paroli.`,
  zipAesHint:
    'ZIP ar paroli izmanto AES-256: Windows Explorer un macOS Archive Utility to nevar atvērt (7-Zip, WinZip un Keka var).',
  sevenZHint: '7z ar paroli šifrē arī failu nosaukumus.',
};
