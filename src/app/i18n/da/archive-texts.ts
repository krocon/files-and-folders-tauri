import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pak',
  unpackTitle: 'Udpak',
  extractTitle: 'Udpak fra arkivet',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
  archives: (n: number) => (n === 1 ? '1 arkiv' : `${n} arkiver`),
  name: 'Arkivets navn',
  format: 'Format',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Komprimering',
  levelHint: (n: number) =>
    n === 0 ? '0 (kun lagring)' : n === 1 ? '1 (hurtigst)' : n === 9 ? '9 (mindst)' : `${n}`,
  to: 'Til mappe',
  suggestions: 'Forslag',
  intoSubfolder: (name: string) => `I en undermappe ”${name}”`,
  intoSubfolderMany: 'Hvert arkiv i en undermappe med dets navn',
  ifExists: 'Hvis en fil findes',
  linksHint: 'Links pakkes ikke (de rapporteres).',
  unpackHint: 'Links og elementer med usikre navne (.., absolutte stier) udpakkes aldrig.',
  pack: 'Pak',
  unpack: 'Udpak',
  cancel: 'Annullér',
  emptyName: 'Angiv et navn.',
  emptyTarget: 'Angiv en målmappe.',
  targetIsFile: 'Målet er en fil – vælg en mappe.',
  noArchive:
    'Intet arkiv er valgt – sæt markøren på en .zip-, .7z-, .rar-, .tar- eller .tar.gz-fil.',
  readOnly: 'Ikke muligt inde i et arkiv – udpak elementerne først (F5).',
  intoArchive:
    'Der kan ikke kopieres til et 7z- eller RAR-arkiv – kun ZIP, TAR og TAR.GZ kan ændres.',
  readOnlyFormat: '7z- og RAR-arkiver kan kun læses – ZIP, TAR og TAR.GZ kan ændres.',
  noRenameInto: 'Et nyt navn er ikke muligt, når der kopieres til et arkiv.',
  linkIntoArchive: 'Links kan ikke oprettes i et arkiv.',
  deleteNoTrash: 'Elementer i et arkiv fjernes permanent – et arkiv har ingen papirkurv.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 usikkert element skjult' : `${n} usikre elementer skjult`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · skrivebeskyttet`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'krypteret',
  password: 'Adgangskode',
  passwordOptional: 'Adgangskode (hvis krypteret)',
  packPassword: 'Adgangskode (valgfri)',
  passwordRepeat: 'Gentag adgangskode',
  passwordTitle: 'Krypteret arkiv',
  passwordIntro: (path: string) => `”${path}” er krypteret. Angiv adgangskoden:`,
  passwordWrongBefore: 'Adgangskoden passede ikke – prøv igen.',
  passwordKept: 'Beholdes i hukommelsen, til appen afsluttes – gemmes aldrig.',
  open: 'Åbn',
  emptyPassword: 'Angiv adgangskoden.',
  passwordsDiffer: 'De to adgangskoder er forskellige.',
  passwordTooLongRar: (n: number) => `RAR-adgangskoder har højst ${n} tegn.`,
  passwordNeeded: (path: string) =>
    `”${path}” er krypteret – prøv igen for at angive adgangskoden.`,
  zipAesHint:
    'ZIP med adgangskode bruger AES-256: Windows Explorer og Arkivværktøj i macOS kan ikke åbne det (det kan 7-Zip, WinZip og Keka).',
  sevenZHint: '7z med adgangskode krypterer også filnavnene.',
};
