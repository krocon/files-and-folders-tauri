import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Архивиране',
  unpackTitle: 'Разархивиране',
  extractTitle: 'Извличане от архива',
  entries: (n: number) => entries(n),
  archives: (n: number) => `${n} ${form(n, { one: 'архив', other: 'архива' })}`,
  name: 'Име на архива',
  format: 'Формат',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Компресия',
  levelHint: (n: number) =>
    n === 0
      ? '0 (без компресия)'
      : n === 1
        ? '1 (най-бързо)'
        : n === 9
          ? '9 (най-малък размер)'
          : `${n}`,
  to: 'В папка',
  suggestions: 'Предложения',
  intoSubfolder: (name: string) => `В подпапка „${name}“`,
  intoSubfolderMany: 'Всеки архив в подпапка с неговото име',
  ifExists: 'Ако файлът съществува',
  linksHint: 'Връзките не се архивират (съобщава се за тях).',
  unpackHint: 'Връзки и елементи с опасни имена (.., абсолютни пътища) никога не се извличат.',
  pack: 'Архивиране',
  unpack: 'Разархивиране',
  cancel: 'Отказ',
  emptyName: 'Въведете име.',
  emptyTarget: 'Въведете целева папка.',
  targetIsFile: 'Целта е файл – изберете папка.',
  noArchive: 'Не е избран архив – поставете курсора върху файл .zip, .7z, .rar, .tar или .tar.gz.',
  readOnly: 'Не е възможно в архив – първо извлечете елементите (F5).',
  intoArchive:
    'Не може да се копира в архив 7z или RAR – само ZIP, TAR и TAR.GZ могат да се променят.',
  readOnlyFormat:
    'Архивите 7z и RAR могат само да се четат – ZIP, TAR и TAR.GZ могат да се променят.',
  noRenameInto: 'При копиране в архив не може да се зададе ново име.',
  linkIntoArchive: 'В архив не могат да се създават връзки.',
  deleteNoTrash: 'Елементите в архив се премахват окончателно – архивът няма кошче.',
  unsafeHidden: (n: number) =>
    `${n} ${form(n, { one: 'опасен елемент е скрит', other: 'опасни елемента са скрити' })}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · само за четене`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'шифрован',
  password: 'Парола',
  passwordOptional: 'Парола (ако е шифрован)',
  packPassword: 'Парола (по желание)',
  passwordRepeat: 'Повторете паролата',
  passwordTitle: 'Шифрован архив',
  passwordIntro: (path: string) => `„${path}“ е шифрован. Въведете паролата му:`,
  passwordWrongBefore: 'Паролата не беше вярна – опитайте отново.',
  passwordKept: 'Пази се в паметта до затварянето на програмата – никога не се записва.',
  open: 'Отваряне',
  emptyPassword: 'Въведете паролата.',
  passwordsDiffer: 'Двете пароли се различават.',
  passwordTooLongRar: (n: number) => `Паролите за RAR са най-много ${n} знака.`,
  passwordNeeded: (path: string) =>
    `„${path}“ е шифрован – опитайте отново, за да въведете паролата му.`,
  zipAesHint:
    'ZIP с парола използва AES-256: Windows Explorer и Archive Utility на macOS не могат да го отворят (7-Zip, WinZip и Keka могат).',
  sevenZHint: '7z с парола шифрова и имената на файловете.',
};
