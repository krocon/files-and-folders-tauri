import type { MOLE_EN } from '../../features/mole/mole-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries } from './words';

/**
 * Texts of the Mole dialog (design 082). What Mole itself prints (areas, notes, sizes)
 * stays as Mole wrote it – English.
 */
export const mole: PartialTranslation<typeof MOLE_EN> = {
  title: 'Очищення Mac (Mole)',
  checking: 'Пошук Mole…',
  unsupported: 'Mole доступний лише в macOS.',
  missing: 'Mole не встановлено.',
  installInfo:
    'Mole – безкоштовна програма для очищення Mac (GPL-3.0, автор tw93). Files and Folders може встановити її через Homebrew із homebrew-core. Files and Folders не постачає Mole і не оновлює його – оновлення залишаються за Homebrew.',
  noBrew:
    'Homebrew не знайдено, тому встановити Mole звідси неможливо. Спочатку встановіть Homebrew або виконайте в терміналі:',
  install: 'Встановити через Homebrew',
  homepage: 'Відкрити сторінку проєкту',
  copyCommand: 'Копіювати команду',
  installing: 'Встановлення Mole через Homebrew…',
  tooOld: (version: string | null) =>
    version
      ? `Mole ${version} застарий – Files and Folders потребує 1.53.0 або новішої версії. Оновіть його в терміналі:`
      : 'Цей Mole не повідомляє свою версію – Files and Folders потребує 1.53.0 або новішої. Оновіть його в терміналі:',
  scanning:
    'Крок 1 з 2 – попередній перегляд. Mole шукає, що можна очистити; поки що нічого не видаляється.',
  stepsLabel: 'Розділи, які Mole уже пройшов',
  stepDone: 'готово',
  stepRunning: 'виконується',
  starting: 'Запуск…',
  idle: 'Попереднього перегляду ще немає.',
  makePreview: 'Створити попередній перегляд',
  refresh: 'Оновити попередній перегляд',
  version: (version: string) => `Mole ${version}`,
  colSection: 'Розділ',
  colPath: 'Шлях',
  colSize: 'Розмір',
  tableLabel: 'Що видалив би Mole',
  trashEntries: (n: number) => `(${entries(n)})`,
  notesTitle: 'Також, без шляху',
  systemSkipped: 'Системні кеші залишаться недоторканими (для них потрібен sudo).',
  summary: (space: string, items: number) => `Можна звільнити: ${space} · ${entries(items)}`,
  protectedCount: (n: number) => `Захищено ${counted('маску', 'маски', 'масок')(n)}`,
  showWhitelist: 'Показати білий список',
  notRecognised:
    'Files and Folders не розпізнав формат цього попереднього перегляду. Ось текст самого Mole:',
  adminSession:
    'Можливо, Mole має на цьому Mac права адміністратора (sudo без пароля). Тоді він очистив би й системні кеші – Files and Folders цього не робить. Натомість виконайте в терміналі:',
  reveal: 'Показати на панелі',
  protect: 'Захистити',
  protectHint:
    '«Захистити» додає шлях до білого списку Mole. Після цього Mole може залишити більше, ніж цей один елемент (папки над ним).',
  clean: 'Очистити…',
  close: 'Закрити',
  cancel: 'Скасувати',
  cleaning: 'Крок 2 з 2 – Mole виконує очищення…',
  done: 'Mole завершив роботу.',
  cancelledClean: 'Скасовано. Те, що Mole встиг видалити, залишається видаленим.',
  newPreview: 'Новий попередній перегляд',
  retry: 'Спробувати ще раз',
  failed: 'Не вийшло.',
  confirmTitle: 'Очистити зараз?',
  confirmPermanent: 'Mole видаляє остаточно, а не до смітника.',
  confirmTrashCount: (n: number) => `Mole спорожнить смітник (${entries(n)}).`,
  confirmTrashMaybe: 'Mole спорожнить смітник, якщо до того часу він не буде порожнім.',
  confirmDecides:
    'Під час запуску Mole вирішує заново. Видалено може бути більше або менше, ніж у попередньому перегляді.',
  confirmTools: 'Для цього Mole запускає також інші програми (наприклад, Homebrew, npm).',
  confirmSpace: (space: string) => `Попередній перегляд знайшов приблизно ${space}.`,
  confirmClean: 'Очистити',
};
