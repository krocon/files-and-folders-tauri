import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Stisni',
  unpackTitle: 'Razširi',
  extractTitle: 'Razširi iz arhiva',
  entries: (n) => entries(n),
  archives: (n) => counted({ one: 'arhiv', two: 'arhiva', few: 'arhivi', other: 'arhivov' })(n),
  name: 'Ime arhiva',
  format: 'Oblika',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  },
  level: 'Stiskanje',
  levelHint: (n) =>
    n === 0
      ? '0 (brez stiskanja)'
      : n === 1
        ? '1 (najhitreje)'
        : n === 9
          ? '9 (najmanjša velikost)'
          : `${n}`,
  to: 'V mapo',
  suggestions: 'Predlogi',
  intoSubfolder: (name) => `V podmapo »${name}«`,
  intoSubfolderMany: 'Vsak arhiv v podmapo z njegovim imenom',
  ifExists: 'Če datoteka obstaja',
  linksHint: 'Povezave se ne stisnejo (navedene so v poročilu).',
  unpackHint: 'Povezave in elementi z nevarnimi imeni (.., absolutne poti) se nikoli ne razširijo.',
  pack: 'Stisni',
  unpack: 'Razširi',
  cancel: 'Prekliči',
  emptyName: 'Vnesite ime.',
  emptyTarget: 'Vnesite ciljno mapo.',
  targetIsFile: 'Cilj je datoteka – izberite mapo.',
  noArchive:
    'Noben arhiv ni izbran – postavite kazalec na datoteko .zip, .7z, .rar, .tar ali .tar.gz.',
  readOnly: 'V arhivu to ni mogoče – elemente najprej razširite (F5).',
  intoArchive:
    'V arhiv 7z ali RAR ni mogoče kopirati – spreminjati je mogoče samo ZIP, TAR in TAR.GZ.',
  readOnlyFormat:
    'Arhive 7z in RAR je mogoče samo brati – spreminjati je mogoče ZIP, TAR in TAR.GZ.',
  noRenameInto: 'Pri kopiranju v arhiv novo ime ni mogoče.',
  linkIntoArchive: 'V arhivu ni mogoče ustvariti povezav.',
  deleteNoTrash: 'Elementi v arhivu se odstranijo trajno – arhiv nima koša.',
  unsafeHidden: (n) =>
    counted({
      one: 'nevaren element je skrit',
      two: 'nevarna elementa sta skrita',
      few: 'nevarni elementi so skriti',
      other: 'nevarnih elementov je skritih',
    })(n),
  archiveBadge: (format) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · samo za branje`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrirano',
  password: 'Geslo',
  passwordOptional: 'Geslo (če je šifrirano)',
  packPassword: 'Geslo (neobvezno)',
  passwordRepeat: 'Ponovite geslo',
  passwordTitle: 'Šifriran arhiv',
  passwordIntro: (path) => `»${path}« je šifriran. Vnesite geslo:`,
  passwordWrongBefore: 'Geslo ni bilo pravilno – poskusite znova.',
  passwordKept: 'Ostane v pomnilniku, dokler se aplikacija ne konča – nikoli se ne shrani.',
  open: 'Odpri',
  emptyPassword: 'Vnesite geslo.',
  passwordsDiffer: 'Gesli se ne ujemata.',
  passwordTooLongRar: (n) =>
    `Gesla RAR imajo lahko največ ${n} ${form(n, { one: 'znak', two: 'znaka', few: 'znake', other: 'znakov' })}.`,
  passwordNeeded: (path) => `»${path}« je šifriran – poskusite znova in vnesite geslo.`,
  zipAesHint:
    'ZIP z geslom uporablja AES-256: Windows Explorer in Archive Utility v sistemu macOS ga ne moreta odpreti (7-Zip, WinZip in Keka ga lahko).',
  sevenZHint: '7z z geslom šifrira tudi imena datotek.',
};
