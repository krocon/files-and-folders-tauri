import type { ArchiveFormat } from '../../core/fs/fs.models';
import type { PartialTranslation } from '../../core/i18n/i18n';
import type { ARCHIVE_EN } from '../../features/archive/archive-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

function ruHidden(n: number): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `Скрыт ${n} небезопасный элемент`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `Скрыто ${n} небезопасных элемента`;
  }
  return `Скрыто ${n} небезопасных элементов`;
}

/** Русские тексты упаковки и распаковки архивов (design 016, 015). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Упаковать',
  unpackTitle: 'Распаковать',
  extractTitle: 'Извлечь из архива',
  entries: (n) => ru(n, 'элемент', 'элемента', 'элементов'),
  archives: (n) => ru(n, 'архив', 'архива', 'архивов'),
  name: 'Имя архива',
  format: 'Формат',
  formats: { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' },
  level: 'Сжатие',
  levelHint: (n) =>
    n === 0
      ? '0 (без сжатия)'
      : n === 1
        ? '1 (быстрее всего)'
        : n === 9
          ? '9 (меньше всего)'
          : `${n}`,
  to: 'В папку',
  suggestions: 'Подсказки',
  intoSubfolder: (name) => `В подпапку «${name}»`,
  intoSubfolderMany: 'Каждый архив в подпапку с его именем',
  ifExists: 'Если файл уже существует',
  linksHint: 'Ссылки не упаковываются (о них будет сообщено).',
  unpackHint:
    'Ссылки и элементы с небезопасными именами (.., абсолютные пути) никогда не извлекаются.',
  pack: 'Упаковать',
  unpack: 'Распаковать',
  cancel: 'Отмена',
  emptyName: 'Введите имя.',
  emptyTarget: 'Введите целевую папку.',
  targetIsFile: 'Цель является файлом – выберите папку.',
  noArchive: 'Архив не выбран – наведите курсор на файл .zip, .7z, .rar, .tar или .tar.gz.',
  readOnly: 'Невозможно внутри архива – сначала извлеките элементы (F5).',
  intoArchive: 'Нельзя копировать в архив 7z или RAR – изменять можно только ZIP, TAR и TAR.GZ.',
  readOnlyFormat:
    'Архивы 7z и RAR доступны только для чтения – изменять можно только ZIP, TAR и TAR.GZ.',
  noRenameInto: 'При копировании в архив нельзя задать новое имя.',
  linkIntoArchive: 'В архиве нельзя создавать ссылки.',
  deleteNoTrash: 'Элементы в архиве удаляются безвозвратно – в архиве нет корзины.',
  unsafeHidden: (n) => ruHidden(n),
  archiveBadge: (format: ArchiveFormat) => {
    const name = { zip: 'ZIP', tar: 'TAR', tarGz: 'TAR.GZ', sevenZ: '7Z', rar: 'RAR' }[format];
    return format === 'sevenZ' || format === 'rar' ? `${name} · только чтение` : name;
  },
  encryptedBadge: 'зашифрован',
  password: 'Пароль',
  passwordOptional: 'Пароль (если зашифрован)',
  packPassword: 'Пароль (необязательно)',
  passwordRepeat: 'Повторите пароль',
  passwordTitle: 'Зашифрованный архив',
  passwordIntro: (path) => `«${path}» зашифрован. Введите пароль:`,
  passwordWrongBefore: 'Пароль не подошёл – попробуйте снова.',
  passwordKept: 'Хранится в памяти до закрытия приложения – никогда не сохраняется.',
  open: 'Открыть',
  emptyPassword: 'Введите пароль.',
  passwordsDiffer: 'Пароли не совпадают.',
  passwordTooLongRar: (n) =>
    `Пароли RAR могут содержать не более ${n} ${Math.abs(n) % 10 === 1 && Math.abs(n) % 100 !== 11 ? 'символа' : 'символов'}.`,
  passwordNeeded: (path) => `«${path}» зашифрован – повторите попытку, чтобы ввести пароль.`,
  zipAesHint:
    'ZIP с паролем использует AES-256: Проводник Windows и Утилита архивирования macOS не могут открыть его (7-Zip, WinZip и Keka могут).',
  sevenZHint: '7z с паролем также шифрует имена файлов.',
};
