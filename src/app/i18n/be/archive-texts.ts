import type { ArchiveFormat } from '../../core/fs/fs.models';
import { ARCHIVE_TEXTS, type ARCHIVE_EN } from '../../features/archive/archive-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, form } from './words';

/** Texts of pack/unpack (design 016). */
export const archive: PartialTranslation<typeof ARCHIVE_EN> = {
  packTitle: 'Запакаваць',
  unpackTitle: 'Распакаваць',
  extractTitle: 'Выняць з архіва',
  entries: (n: number) => entries(n),
  archives: (n: number) => counted('архіў', 'архівы', 'архіваў')(n),
  name: 'Назва архіва',
  format: 'Фармат',
  formats: {
    zip: 'ZIP',
    tar: 'TAR',
    tarGz: 'TAR.GZ',
    sevenZ: '7Z',
    rar: 'RAR',
  } as Readonly<Record<ArchiveFormat, string>>,
  level: 'Сцісканне',
  levelHint: (n: number) =>
    n === 0
      ? '0 (без сціскання)'
      : n === 1
        ? '1 (найхутчэй)'
        : n === 9
          ? '9 (найменшы памер)'
          : `${n}`,
  to: 'У папку',
  suggestions: 'Прапановы',
  intoSubfolder: (name: string) => `Ва ўкладзеную папку «${name}»`,
  intoSubfolderMany: 'Кожны архіў ва ўкладзеную папку з яго назвай',
  ifExists: 'Калі файл ужо існуе',
  linksHint: 'Спасылкі не пакуюцца (пра іх паведамляецца).',
  unpackHint:
    'Спасылкі і элементы з небяспечнымі назвамі (.., абсалютныя шляхі) ніколі не распакоўваюцца.',
  pack: 'Запакаваць',
  unpack: 'Распакаваць',
  cancel: 'Скасаваць',
  emptyName: 'Увядзіце назву.',
  emptyTarget: 'Увядзіце папку прызначэння.',
  targetIsFile: 'Прызначэнне – гэта файл. Выберыце папку.',
  noArchive: 'Архіў не выбраны – пастаўце курсор на файл .zip, .7z, .rar, .tar або .tar.gz.',
  readOnly: 'Унутры архіва гэта немагчыма – спачатку распакуйце элементы (F5).',
  intoArchive:
    'Нельга капіяваць у архіў 7z або RAR – змяняць можна толькі архівы ZIP, TAR і TAR.GZ.',
  readOnlyFormat: 'Архівы 7z і RAR можна толькі чытаць – змяняць можна ZIP, TAR і TAR.GZ.',
  noRenameInto: 'Пры капіяванні ў архіў нельга задаць новую назву.',
  linkIntoArchive: 'У архіве нельга ствараць спасылкі.',
  deleteNoTrash: 'Элементы ў архіве выдаляюцца назаўсёды – у архіва няма сметніцы.',
  unsafeHidden: (n: number) =>
    `${form(n, { one: 'схаваны', few: 'схаваны', other: 'схавана' })} ${counted('небяспечны элемент', 'небяспечныя элементы', 'небяспечных элементаў')(n)}`,
  archiveBadge: (format: ArchiveFormat) =>
    // ZIP, TAR and TAR.GZ can be changed since design 035
    format === 'sevenZ' || format === 'rar'
      ? `${ARCHIVE_TEXTS.formats[format]} · толькі для чытання`
      : ARCHIVE_TEXTS.formats[format],
  encryptedBadge: 'зашыфраваны',
  password: 'Пароль',
  passwordOptional: 'Пароль (калі зашыфраваны)',
  packPassword: 'Пароль (неабавязкова)',
  passwordRepeat: 'Паўтарыце пароль',
  passwordTitle: 'Зашыфраваны архіў',
  passwordIntro: (path: string) => `Архіў «${path}» зашыфраваны. Увядзіце пароль:`,
  passwordWrongBefore: 'Пароль не падышоў – паспрабуйце яшчэ раз.',
  passwordKept: 'Захоўваецца ў памяці да выхаду з праграмы і ніколі не запісваецца на дыск.',
  open: 'Адкрыць',
  emptyPassword: 'Увядзіце пароль.',
  passwordsDiffer: 'Паролі не супадаюць.',
  passwordTooLongRar: (n: number) =>
    `Пароль RAR можа мець не больш за ${counted('сімвал', 'сімвалы', 'сімвалаў')(n)}.`,
  passwordNeeded: (path: string) =>
    `Архіў «${path}» зашыфраваны – паспрабуйце яшчэ раз, каб увесці пароль.`,
  zipAesHint:
    'ZIP з паролем выкарыстоўвае AES-256: Explorer у Windows і Archive Utility у macOS яго не адкрыюць (7-Zip, WinZip, Keka – адкрыюць).',
  sevenZHint: '7z з паролем шыфруе і назвы файлаў.',
};
