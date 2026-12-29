import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, entriesGen } from './words';

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Змінити атрибути – ${first}` : `Змінити атрибути – ${entries(n)}`,
  permissions: 'Права доступу',
  who: { owner: 'Власник', group: 'Група', others: 'Інші' } satisfies Record<Who, string>,
  what: { read: 'Читання', write: 'Запис', exec: 'Виконання' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Установлення ID користувача',
    setgid: 'Установлення ID групи',
    sticky: 'Липкий біт',
  } satisfies Record<Special, string>,
  specialWarning:
    'З установленням ID користувача чи групи програма працює з правами свого власника або групи – вмикайте це, лише якщо знаєте навіщо.',
  octal: 'Вісімкове',
  octalHint: '3 цифри (rwx) або 4 (із set-ID/sticky); порожньо, якщо значення різні',
  octalInvalid: 'Введіть 3 або 4 цифри від 0 до 7',
  attributes: 'Атрибути',
  flags: {
    readonly: 'Лише для читання',
    hidden: 'Прихований',
    system: 'Системний',
    archive: 'Архівний',
  } satisfies Record<FlagName, string>,
  times: 'Час',
  time: {
    modified: 'Змінено',
    accessed: 'Останній доступ',
    created: 'Створено',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Змінити час «${what}»`,
  now: 'Зараз',
  at: 'Дата й час',
  timeInvalid: 'Введіть дійсні дату й час',
  recursive: 'Також змінити вміст вибраних папок',
  applyTo: 'Застосувати до',
  applyToOptions: {
    all: 'Файлів і папок',
    files: 'Лише файлів',
    dirs: 'Лише папок',
  },
  mixedHint: 'Риска означає: у вибраних елементів значення різні – воно залишиться без змін.',
  loading: 'Читання поточних значень…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' із вмістом папок' : ''} · ${counted('зміна', 'зміни', 'змін')(changes)}`,
  links: (n: number) =>
    counted(
      'посилання залишиться без змін',
      'посилання залишаться без змін',
      'посилань залишиться без змін',
    )(n),
  nothing: 'Ще нічого не змінено',
  cancel: 'Скасувати',
  run: 'Змінити',
  failed: (msg: string) => `Не вдалося змінити атрибути: ${msg}`,
  withErrors: (n: number) =>
    `Атрибути змінено – для ${entriesGen(n)} це не вдалося (див. «Завдання»)`,
  done: (n: number, skipped: number) =>
    `Змінено атрибути ${entriesGen(n)}${
      skipped === 0 ? '' : ` (пропущено посилань або інших дисків: ${skipped})`
    }`,
};
