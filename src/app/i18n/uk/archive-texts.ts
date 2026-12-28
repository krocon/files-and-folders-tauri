import type { ArchiveFormat } from '../../core/fs/fs.models';
import type { ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

const FORMATS: Readonly<Record<ArchiveFormat, string>> = {
  zip: 'ZIP',
  tar: 'TAR',
  tarGz: 'TAR.GZ',
  sevenZ: '7Z',
  rar: 'RAR',
};

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Запакувати',
  unpackTitle: 'Розпакувати',
  extractTitle: 'Розпакувати з архіву',
  entries: (n: number) => entries(n),
  archives: (n: number) => counted('архів', 'архіви', 'архівів')(n),
  name: 'Назва архіву',
  format: 'Формат',
  formats: FORMATS,
  level: 'Стиснення',
  levelHint: (n: number) =>
    n === 0
      ? '0 (без стиснення)'
      : n === 1
        ? '1 (найшвидше)'
        : n === 9
          ? '9 (найменший розмір)'
          : `${n}`,
  to: 'До папки',
  suggestions: 'Пропозиції',
  intoSubfolder: (name: string) => `У підпапку «${name}»`,
  intoSubfolderMany: 'Кожен архів – у підпапку з його назвою',
  ifExists: 'Якщо файл уже існує',
  linksHint: 'Посилання не пакуються (про них буде повідомлено).',
  unpackHint:
    'Посилання та елементи з небезпечними назвами (.., абсолютні шляхи) ніколи не розпаковуються.',
  pack: 'Запакувати',
  unpack: 'Розпакувати',
  cancel: 'Скасувати',
  emptyName: 'Введіть назву.',
  emptyTarget: 'Введіть цільову папку.',
  targetIsFile: 'Призначення – це файл. Виберіть папку.',
  noArchive: 'Архів не вибрано – поставте курсор на файл .zip, .7z, .rar, .tar або .tar.gz.',
  readOnly: 'Усередині архіву це неможливо – спочатку розпакуйте елементи (F5).',
  intoArchive: 'Копіювати в архів 7z або RAR не можна – змінювати можна лише ZIP, TAR і TAR.GZ.',
  readOnlyFormat: 'Архіви 7z і RAR можна лише читати – змінювати можна ZIP, TAR і TAR.GZ.',
  noRenameInto: 'Під час копіювання в архів не можна задати нову назву.',
  linkIntoArchive: 'В архіві не можна створювати посилання.',
  deleteNoTrash: 'Елементи в архіві видаляються остаточно – в архіві немає смітника.',
  unsafeHidden: (n: number) =>
    `Приховано ${counted('небезпечний елемент', 'небезпечні елементи', 'небезпечних елементів')(n)}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${FORMATS[format]} · лише для читання`
      : FORMATS[format],
  encryptedBadge: 'зашифровано',
  password: 'Пароль',
  passwordOptional: 'Пароль (якщо зашифровано)',
  packPassword: 'Пароль (необов’язково)',
  passwordRepeat: 'Повторіть пароль',
  passwordTitle: 'Зашифрований архів',
  passwordIntro: (path: string) => `«${path}» зашифровано. Введіть пароль:`,
  passwordWrongBefore: 'Пароль не підійшов – спробуйте ще раз.',
  passwordKept: 'Зберігається в пам’яті до завершення роботи застосунку – ніколи не записується.',
  open: 'Відкрити',
  emptyPassword: 'Введіть пароль.',
  passwordsDiffer: 'Паролі не збігаються.',
  passwordTooLongRar: (n: number) =>
    `Паролі RAR мають щонайбільше ${counted('символ', 'символи', 'символів')(n)}.`,
  passwordNeeded: (path: string) => `«${path}» зашифровано – спробуйте ще раз, щоб ввести пароль.`,
  zipAesHint:
    'ZIP із паролем використовує AES-256: Провідник Windows і «Архіватор» macOS не можуть його відкрити (7-Zip, WinZip, Keka можуть).',
  sevenZHint: '7z із паролем шифрує також назви файлів.',
};
