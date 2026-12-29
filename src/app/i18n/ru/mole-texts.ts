import type { PartialTranslation } from '../../core/i18n/i18n';
import type { MOLE_EN } from '../../features/mole/mole-texts';

/** Русские тексты диалога Mole (дизайн 082). */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Очистить Mac (Mole)',
  checking: 'Поиск Mole…',
  unsupported: 'Mole доступен только в macOS.',
  missing: 'Mole не установлен.',
  installInfo:
    'Mole – свободная программа очистки для Mac (GPL-3.0, автор tw93). Files and Folders может установить её через Homebrew из homebrew-core. Приложение не поставляет Mole и не обновляет его – обновления остаются за Homebrew.',
  noBrew:
    'Homebrew не найден, поэтому установить Mole отсюда нельзя. Сначала установите Homebrew или выполните это в терминале:',
  install: 'Установить через Homebrew',
  homepage: 'Открыть страницу проекта',
  copyCommand: 'Копировать команду',
  installing: 'Установка Mole через Homebrew…',
  tooOld: (version) =>
    version
      ? `Mole ${version} слишком старый – Files and Folders нужна версия 1.53.0 или новее. Обновите его в терминале:`
      : 'Этот Mole не сообщает свою версию – Files and Folders нужна версия 1.53.0 или новее. Обновите его в терминале:',
  scanning: 'Шаг 1 из 2 – предпросмотр. Mole ищет, что можно очистить; пока ничего не удаляется.',
  stepsLabel: 'Области, которые Mole уже прошёл',
  stepDone: 'готово',
  stepRunning: 'выполняется',
  starting: 'Запуск…',
  idle: 'Предпросмотра пока нет.',
  makePreview: 'Создать предпросмотр',
  refresh: 'Обновить предпросмотр',
  version: (version) => `Mole ${version}`,
  colSection: 'Область',
  colPath: 'Путь',
  colSize: 'Размер',
  tableLabel: 'Что удалил бы Mole',
  trashEntries: (n) => `(элементов: ${n})`,
  notesTitle: 'Кроме того, без пути',
  systemSkipped: 'Системные кэши не затрагиваются (для них нужен sudo).',
  summary: (space, items) => `Возможно: ${space} · элементов: ${items}`,
  protectedCount: (n) => `защищено шаблонов: ${n}`,
  showWhitelist: 'Показать список защиты',
  notRecognised:
    'Files and Folders не распознал формат этого предпросмотра. Это собственный текст Mole:',
  adminSession:
    'Возможно, у Mole на этом Mac есть права администратора (sudo без пароля). Тогда он очистил бы и системные кэши – Files and Folders этого не делает. Вместо этого выполните в терминале:',
  reveal: 'Показать в панели',
  protect: 'Защитить',
  protectHint:
    '«Защитить» добавляет путь в список защиты Mole. Тогда Mole может сохранить больше, чем этот один элемент (папки выше).',
  clean: 'Очистить…',
  close: 'Закрыть',
  cancel: 'Отмена',
  cleaning: 'Шаг 2 из 2 – Mole выполняет очистку…',
  done: 'Mole закончил.',
  cancelledClean: 'Отменено. То, что Mole удалил до этого, остаётся удалённым.',
  newPreview: 'Новый предпросмотр',
  retry: 'Повторить',
  failed: 'Не получилось.',
  confirmTitle: 'Очистить сейчас?',
  confirmPermanent: 'Mole удаляет окончательно – не в корзину.',
  confirmTrashCount: (n) => `Mole очищает корзину (элементов: ${n}).`,
  confirmTrashMaybe: 'Mole очищает корзину, если к тому времени она не пуста.',
  confirmDecides:
    'Mole принимает решение заново при запуске. Может оказаться больше или меньше, чем в предпросмотре.',
  confirmTools: 'При этом Mole запускает и другие программы (например, Homebrew, npm).',
  confirmSpace: (space) => `Предпросмотр нашёл около ${space}.`,
  confirmClean: 'Очистить',
};
