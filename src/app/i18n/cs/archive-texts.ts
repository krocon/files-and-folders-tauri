import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texty balení a rozbalování. */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Zabalit',
  unpackTitle: 'Rozbalit',
  extractTitle: 'Rozbalit z archivu',
  entries,
  archives: (n: number) => `${n} ${form(n, { one: 'archiv', few: 'archivy', other: 'archivů' })}`,
  name: 'Název archivu',
  format: 'Formát',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Komprese',
  levelHint: (n: number) =>
    n === 0 ? '0 (jen uložit)' : n === 1 ? '1 (nejrychlejší)' : n === 9 ? '9 (nejmenší)' : `${n}`,
  to: 'Do složky',
  suggestions: 'Návrhy',
  intoSubfolder: (name: string) => `Do podsložky „${name}“`,
  intoSubfolderMany: 'Každý archiv do podsložky s jeho názvem',
  ifExists: 'Pokud soubor existuje',
  linksHint: 'Odkazy se nebalí (budou nahlášeny).',
  unpackHint: 'Odkazy a položky s nebezpečnými názvy (.., absolutní cesty) se nikdy nerozbalují.',
  pack: 'Zabalit',
  unpack: 'Rozbalit',
  cancel: 'Zrušit',
  emptyName: 'Zadejte název.',
  emptyTarget: 'Zadejte cílovou složku.',
  targetIsFile: 'Cíl je soubor – vyberte složku.',
  noArchive:
    'Není vybrán žádný archiv – umístěte kurzor na soubor .zip, .7z, .rar, .tar nebo .tar.gz.',
  readOnly: 'V archivu to není možné – položky nejprve rozbalte (F5).',
  intoArchive: 'Do archivu 7z nebo RAR nelze kopírovat – měnit lze pouze ZIP, TAR a TAR.GZ.',
  readOnlyFormat: 'Archivy 7z a RAR lze pouze číst – měnit lze ZIP, TAR a TAR.GZ.',
  noRenameInto: 'Při kopírování do archivu nelze zadat nový název.',
  linkIntoArchive: 'V archivu nelze vytvářet odkazy.',
  deleteNoTrash: 'Položky v archivu se odstraní trvale – archiv nemá koš.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, { one: 'nebezpečná položka skryta', few: 'nebezpečné položky skryty', other: 'nebezpečných položek skryto' })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · jen pro čtení`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrovaný',
  password: 'Heslo',
  passwordOptional: 'Heslo (pokud je archiv šifrovaný)',
  packPassword: 'Heslo (nepovinné)',
  passwordRepeat: 'Heslo znovu',
  passwordTitle: 'Šifrovaný archiv',
  passwordIntro: (path: string) => `„${path}“ je šifrovaný. Zadejte heslo:`,
  passwordWrongBefore: 'Heslo nesouhlasilo – zkuste to znovu.',
  passwordKept: 'Uchováno v paměti do ukončení aplikace – nikdy se neukládá.',
  open: 'Otevřít',
  emptyPassword: 'Zadejte heslo.',
  passwordsDiffer: 'Hesla se neshodují.',
  passwordTooLongRar: (n: number) =>
    `Hesla RAR mají nejvýše ${n} ${form(n, { one: 'znak', few: 'znaky', other: 'znaků' })}.`,
  passwordNeeded: (path: string) =>
    `„${path}“ je šifrovaný – zkuste to znovu a zadejte jeho heslo.`,
  zipAesHint:
    'ZIP s heslem používá AES-256: Průzkumník Windows a Archivační utilita v macOS ho neotevřou (7-Zip, WinZip a Keka ano).',
  sevenZHint: '7z s heslem šifruje i názvy souborů.',
};
