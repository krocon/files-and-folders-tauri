import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Zbaliť',
  unpackTitle: 'Rozbaliť',
  extractTitle: 'Extrahovať z archívu',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} ${form(n, { one: 'archív', few: 'archívy', other: 'archívov' })}`,
  name: 'Názov archívu',
  format: 'Formát',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Kompresia',
  levelHint: (n: number) =>
    n === 0
      ? '0 (iba uložiť)'
      : n === 1
        ? '1 (najrýchlejšia)'
        : n === 9
          ? '9 (najmenší súbor)'
          : `${n}`,
  to: 'Do priečinka',
  suggestions: 'Návrhy',
  intoSubfolder: (name: string) => `Do podpriečinka „${name}“`,
  intoSubfolderMany: 'Každý archív do podpriečinka s jeho názvom',
  ifExists: 'Ak súbor existuje',
  linksHint: 'Odkazy sa nezbalia (budú uvedené v hlásení).',
  unpackHint: 'Odkazy a položky s nebezpečnými názvami (.., absolútne cesty) sa nikdy neextrahujú.',
  pack: 'Zbaliť',
  unpack: 'Rozbaliť',
  cancel: 'Zrušiť',
  emptyName: 'Zadajte názov.',
  emptyTarget: 'Zadajte cieľový priečinok.',
  targetIsFile: 'Cieľom je súbor – vyberte priečinok.',
  noArchive:
    'Nie je vybraný žiadny archív – umiestnite kurzor na súbor .zip, .7z, .rar, .tar alebo .tar.gz.',
  readOnly: 'V archíve to nie je možné – najprv položky extrahujte (F5).',
  intoArchive:
    'Do archívu 7z ani RAR sa kopírovať nedá – meniť možno iba archívy ZIP, TAR a TAR.GZ.',
  readOnlyFormat: 'Archívy 7z a RAR možno iba čítať – meniť možno archívy ZIP, TAR a TAR.GZ.',
  noRenameInto: 'Pri kopírovaní do archívu nie je možné zadať nový názov.',
  linkIntoArchive: 'V archíve nemožno vytvárať odkazy.',
  deleteNoTrash: 'Položky v archíve sa odstránia natrvalo – archív nemá kôš.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, {
      one: 'nebezpečná položka skrytá',
      few: 'nebezpečné položky skryté',
      other: 'nebezpečných položiek skrytých',
    })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · iba na čítanie`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'šifrovaný',
  password: 'Heslo',
  passwordOptional: 'Heslo (ak je šifrovaný)',
  packPassword: 'Heslo (voliteľné)',
  passwordRepeat: 'Zopakujte heslo',
  passwordTitle: 'Šifrovaný archív',
  passwordIntro: (path: string) => `Archív „${path}“ je šifrovaný. Zadajte jeho heslo:`,
  passwordWrongBefore: 'Heslo nebolo správne – skúste to znova.',
  passwordKept: 'Uchová sa v pamäti do ukončenia aplikácie – nikdy sa neuloží.',
  open: 'Otvoriť',
  emptyPassword: 'Zadajte heslo.',
  passwordsDiffer: 'Heslá sa nezhodujú.',
  passwordTooLongRar: (n: number) =>
    `Heslá archívov RAR majú najviac ${n} ${form(n, { one: 'znak', few: 'znaky', other: 'znakov' })}.`,
  passwordNeeded: (path: string) =>
    `Archív „${path}“ je šifrovaný – skúste to znova a zadajte jeho heslo.`,
  zipAesHint:
    'ZIP s heslom používa AES-256: Prieskumník systému Windows ani Archivačná utilita v macOS ho neotvoria (7-Zip, WinZip a Keka áno).',
  sevenZHint: '7z s heslom šifruje aj názvy súborov.',
};
