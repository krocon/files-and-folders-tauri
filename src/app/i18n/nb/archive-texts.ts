import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pakk',
  unpackTitle: 'Pakk ut',
  extractTitle: 'Pakk ut fra arkivet',
  entries: (n: number) => (n === 1 ? '1 element' : `${n} elementer`),
  archives: (n: number) => (n === 1 ? '1 arkiv' : `${n} arkiver`),
  name: 'Arkivnavn',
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
    n === 0 ? '0 (bare lagre)' : n === 1 ? '1 (raskest)' : n === 9 ? '9 (minst)' : `${n}`,
  to: 'Til mappe',
  suggestions: 'Forslag',
  intoSubfolder: (name: string) => `I en undermappe «${name}»`,
  intoSubfolderMany: 'Hvert arkiv i en undermappe med arkivets navn',
  ifExists: 'Hvis en fil finnes',
  linksHint: 'Lenker pakkes ikke (de blir rapportert).',
  unpackHint: 'Lenker og elementer med utrygge navn (.., absolutte baner) pakkes aldri ut.',
  pack: 'Pakk',
  unpack: 'Pakk ut',
  cancel: 'Avbryt',
  emptyName: 'Skriv inn et navn.',
  emptyTarget: 'Skriv inn en målmappe.',
  targetIsFile: 'Målet er en fil – velg en mappe.',
  noArchive:
    'Ingen arkiv er valgt – sett markøren på en .zip-, .7z-, .rar-, .tar- eller .tar.gz-fil.',
  readOnly: 'Ikke mulig inne i et arkiv – pakk ut elementene først (F5).',
  intoArchive: 'Kan ikke kopiere til et 7z- eller RAR-arkiv – bare ZIP, TAR og TAR.GZ kan endres.',
  readOnlyFormat: '7z- og RAR-arkiver kan bare leses – ZIP, TAR og TAR.GZ kan endres.',
  noRenameInto: 'Et nytt navn er ikke mulig ved kopiering til et arkiv.',
  linkIntoArchive: 'Lenker kan ikke opprettes i et arkiv.',
  deleteNoTrash: 'Elementer i et arkiv fjernes for godt – et arkiv har ingen papirkurv.',
  unsafeHidden: (n: number) =>
    n === 1 ? '1 utrygt element er skjult' : `${n} utrygge elementer er skjult`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · skrivebeskyttet`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'kryptert',
  password: 'Passord',
  passwordOptional: 'Passord (hvis kryptert)',
  packPassword: 'Passord (valgfritt)',
  passwordRepeat: 'Gjenta passordet',
  passwordTitle: 'Kryptert arkiv',
  passwordIntro: (path: string) => `«${path}» er kryptert. Skriv inn passordet:`,
  passwordWrongBefore: 'Passordet var feil – prøv igjen.',
  passwordKept: 'Beholdes i minnet til appen avsluttes – lagres aldri.',
  open: 'Åpne',
  emptyPassword: 'Skriv inn passordet.',
  passwordsDiffer: 'De to passordene er ulike.',
  passwordTooLongRar: (n: number) => `RAR-passord kan ha høyst ${n} tegn.`,
  passwordNeeded: (path: string) =>
    `«${path}» er kryptert – prøv igjen for å skrive inn passordet.`,
  zipAesHint:
    'ZIP med passord bruker AES-256: Windows Explorer og Arkivverktøy i macOS kan ikke åpne det (7-Zip, WinZip og Keka kan).',
  sevenZHint: '7z med passord krypterer også filnavnene.',
};
