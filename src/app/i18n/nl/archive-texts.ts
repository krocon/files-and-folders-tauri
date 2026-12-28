import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Inpakken',
  unpackTitle: 'Uitpakken',
  extractTitle: 'Uitpakken uit het archief',
  entries: (n: number) => (n === 1 ? '1 item' : `${n} items`),
  archives: (n: number) => (n === 1 ? '1 archief' : `${n} archieven`),
  name: 'Archiefnaam',
  format: 'Indeling',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Compressie',
  levelHint: (n: number) =>
    n === 0 ? '0 (alleen opslaan)' : n === 1 ? '1 (snelst)' : n === 9 ? '9 (kleinst)' : `${n}`,
  to: 'Naar map',
  suggestions: 'Suggesties',
  intoSubfolder: (name: string) => `In een submap “${name}”`,
  intoSubfolderMany: 'Elk archief in een submap met zijn naam',
  ifExists: 'Als een bestand bestaat',
  linksHint: 'Koppelingen worden niet ingepakt (ze worden gemeld).',
  unpackHint:
    'Koppelingen en items met onveilige namen (.., absolute paden) worden nooit uitgepakt.',
  pack: 'Inpakken',
  unpack: 'Uitpakken',
  cancel: 'Annuleren',
  emptyName: 'Voer een naam in.',
  emptyTarget: 'Voer een doelmap in.',
  targetIsFile: 'Het doel is een bestand – kies een map.',
  noArchive:
    'Geen archief geselecteerd – plaats de cursor op een .zip-, .7z-, .rar-, .tar- of .tar.gz-bestand.',
  readOnly: 'Niet mogelijk in een archief – pak de items eerst uit (F5).',
  intoArchive:
    'Kopiëren naar een 7z- of RAR-archief is niet mogelijk – alleen ZIP, TAR en TAR.GZ kunnen worden gewijzigd.',
  readOnlyFormat:
    '7z- en RAR-archieven kunnen alleen worden gelezen – ZIP, TAR en TAR.GZ kunnen worden gewijzigd.',
  noRenameInto: 'Een nieuwe naam is niet mogelijk bij het kopiëren naar een archief.',
  linkIntoArchive: 'In een archief kunnen geen koppelingen worden gemaakt.',
  deleteNoTrash:
    'Items in een archief worden definitief verwijderd – een archief heeft geen prullenbak.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 onveilig item verborgen' : `${n} onveilige items verborgen`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · alleen-lezen`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'versleuteld',
  password: 'Wachtwoord',
  passwordOptional: 'Wachtwoord (indien versleuteld)',
  packPassword: 'Wachtwoord (optioneel)',
  passwordRepeat: 'Wachtwoord herhalen',
  passwordTitle: 'Versleuteld archief',
  passwordIntro: (path: string) => `“${path}” is versleuteld. Voer het wachtwoord in:`,
  passwordWrongBefore: 'Het wachtwoord klopte niet – probeer het opnieuw.',
  passwordKept: 'Blijft in het geheugen tot de app wordt afgesloten – wordt nooit opgeslagen.',
  open: 'Openen',
  emptyPassword: 'Voer het wachtwoord in.',
  passwordsDiffer: 'De twee wachtwoorden verschillen.',
  passwordTooLongRar: (n: number) => `RAR-wachtwoorden hebben hoogstens ${n} tekens.`,
  passwordNeeded: (path: string) =>
    `“${path}” is versleuteld – probeer het opnieuw om het wachtwoord in te voeren.`,
  zipAesHint:
    'ZIP met wachtwoord gebruikt AES-256: Windows Verkenner en het archiefhulpprogramma van macOS kunnen het niet openen (7-Zip, WinZip en Keka wel).',
  sevenZHint: '7z met wachtwoord versleutelt ook de bestandsnamen.',
};
