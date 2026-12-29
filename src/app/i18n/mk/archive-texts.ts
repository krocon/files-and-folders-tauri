import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Спакувај',
  unpackTitle: 'Отпакувај',
  extractTitle: 'Извади од архивата',
  entries,
  archives: (n: number) => `${n} ${form(n, { one: 'архива', other: 'архиви' })}`,
  name: 'Име на архивата',
  format: 'Формат',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Компресија',
  levelHint: (n: number) =>
    n === 0
      ? '0 (без компресија)'
      : n === 1
        ? '1 (најбрзо)'
        : n === 9
          ? '9 (најмала датотека)'
          : `${n}`,
  to: 'Во папка',
  suggestions: 'Предлози',
  intoSubfolder: (name: string) => `Во потпапка „${name}“`,
  intoSubfolderMany: 'Секоја архива во потпапка со нејзиното име',
  ifExists: 'Ако датотеката постои',
  linksHint: 'Врските не се пакуваат (ќе бидат наведени во извештајот).',
  unpackHint:
    'Врските и ставките со небезбедни имиња (.., апсолутни патеки) никогаш не се отпакуваат.',
  pack: 'Спакувај',
  unpack: 'Отпакувај',
  cancel: 'Откажи',
  emptyName: 'Внесете име.',
  emptyTarget: 'Внесете целна папка.',
  targetIsFile: 'Целта е датотека – изберете папка.',
  noArchive:
    'Не е избрана архива – поставете го курсорот на датотека .zip, .7z, .rar, .tar или .tar.gz.',
  readOnly: 'Не е можно во архива – прво извадете ги ставките (F5).',
  intoArchive:
    'Не може да се копира во архива 7z или RAR – може да се менуваат само ZIP, TAR и TAR.GZ.',
  readOnlyFormat:
    'Архивите 7z и RAR може само да се читаат – може да се менуваат ZIP, TAR и TAR.GZ.',
  noRenameInto: 'При копирање во архива не е можно ново име.',
  linkIntoArchive: 'Во архива не може да се создаваат врски.',
  deleteNoTrash: 'Ставките во архива се отстрануваат трајно – архивата нема корпа за отпадоци.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, { one: 'небезбедна ставка е скриена', other: 'небезбедни ставки се скриени' })}`,
  archiveBadge: (format: ArchiveFormat) =>
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · само за читање`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'шифрирана',
  password: 'Лозинка',
  passwordOptional: 'Лозинка (ако е шифрирана)',
  packPassword: 'Лозинка (незадолжително)',
  passwordRepeat: 'Повторете ја лозинката',
  passwordTitle: 'Шифрирана архива',
  passwordIntro: (path: string) => `„${path}“ е шифрирана. Внесете ја лозинката:`,
  passwordWrongBefore: 'Лозинката не беше точна – обидете се повторно.',
  passwordKept: 'Се чува во меморијата додека работи апликацијата – никогаш не се зачувува.',
  open: 'Отвори',
  emptyPassword: 'Внесете ја лозинката.',
  passwordsDiffer: 'Двете лозинки се разликуваат.',
  passwordTooLongRar: (n: number) => `Лозинките за RAR имаат најмногу ${n} знаци.`,
  passwordNeeded: (path: string) =>
    `„${path}“ е шифрирана – обидете се повторно за да ја внесете лозинката.`,
  zipAesHint:
    'ZIP со лозинка користи AES-256: Windows Explorer и Archive Utility на macOS не може да ја отворат (7-Zip, WinZip, Keka можат).',
  sevenZHint: '7z со лозинка ги шифрира и имињата на датотеките.',
};
