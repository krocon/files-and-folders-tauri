import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { count, entries } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Pakkaa',
  unpackTitle: 'Pura',
  extractTitle: 'Pura arkistosta',
  entries,
  archives: (n: number) => count(n, 'arkisto', 'arkistoa'),
  name: 'Arkiston nimi',
  format: 'Muoto',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Pakkaustaso',
  levelHint: (n: number) =>
    n === 0
      ? '0 (vain tallennus)'
      : n === 1
        ? '1 (nopein)'
        : n === 9
          ? '9 (pienin tiedosto)'
          : `${n}`,
  to: 'Kohdekansio',
  suggestions: 'Ehdotukset',
  intoSubfolder: (name: string) => `Alikansioon ”${name}”`,
  intoSubfolderMany: 'Jokainen arkisto omannimiseensä alikansioon',
  ifExists: 'Jos tiedosto on jo olemassa',
  linksHint: 'Linkkejä ei pakata (niistä ilmoitetaan).',
  unpackHint:
    'Linkkejä ja kohteita, joiden nimi on vaarallinen (.., absoluuttiset polut), ei koskaan pureta.',
  pack: 'Pakkaa',
  unpack: 'Pura',
  cancel: 'Peruuta',
  emptyName: 'Anna nimi.',
  emptyTarget: 'Anna kohdekansio.',
  targetIsFile: 'Kohde on tiedosto – valitse kansio.',
  noArchive:
    'Arkistoa ei ole valittu – siirrä kohdistin .zip-, .7z-, .rar-, .tar- tai .tar.gz-tiedostoon.',
  readOnly: 'Ei onnistu arkiston sisällä – pura kohteet ensin (F5).',
  intoArchive:
    '7z- tai RAR-arkistoon ei voi kopioida – vain ZIP-, TAR- ja TAR.GZ-arkistoja voi muuttaa.',
  readOnlyFormat:
    '7z- ja RAR-arkistoja voi vain lukea – ZIP-, TAR- ja TAR.GZ-arkistoja voi muuttaa.',
  noRenameInto: 'Uutta nimeä ei voi antaa, kun kopioidaan arkistoon.',
  linkIntoArchive: 'Arkistoon ei voi luoda linkkejä.',
  deleteNoTrash: 'Arkistossa olevat kohteet poistetaan pysyvästi – arkistolla ei ole roskakoria.',
  unsafeHidden: (n: number) =>
    `${count(n, 'vaarallinen kohde', 'vaarallista kohdetta')} piilotettu`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · vain luku`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'salattu',
  password: 'Salasana',
  passwordOptional: 'Salasana (jos salattu)',
  packPassword: 'Salasana (valinnainen)',
  passwordRepeat: 'Toista salasana',
  passwordTitle: 'Salattu arkisto',
  passwordIntro: (path: string) => `”${path}” on salattu. Anna sen salasana:`,
  passwordWrongBefore: 'Salasana ei täsmännyt – yritä uudelleen.',
  passwordKept: 'Säilytetään muistissa, kunnes sovellus suljetaan – ei koskaan tallenneta.',
  open: 'Avaa',
  emptyPassword: 'Anna salasana.',
  passwordsDiffer: 'Salasanat eroavat toisistaan.',
  passwordTooLongRar: (n: number) => `RAR-salasanassa voi olla enintään ${n} merkkiä.`,
  passwordNeeded: (path: string) =>
    `”${path}” on salattu – yritä uudelleen, niin voit antaa sen salasanan.`,
  zipAesHint:
    'Salasanalla suojattu ZIP käyttää AES-256-salausta: Windowsin Resurssienhallinta ja macOS:n Arkistointityökalu eivät pysty avaamaan sitä (7-Zip, WinZip ja Keka pystyvät).',
  sevenZHint: 'Salasanalla suojattu 7z salaa myös tiedostojen nimet.',
};
