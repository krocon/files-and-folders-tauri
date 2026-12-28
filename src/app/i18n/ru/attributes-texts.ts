import type { PartialTranslation } from '../../core/i18n/i18n';
import type { AT_EN } from '../../features/attributes/attributes-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const entries = (n: number) => ru(n, 'элемент', 'элемента', 'элементов');
const entriesGen = (n: number) =>
  Math.abs(n) % 10 === 1 && Math.abs(n) % 100 !== 11 ? `${n} элемента` : `${n} элементов`;

function ruSkipped(n: number): string {
  if (n === 0) return '';
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return ` (пропущена ${n} ссылка или другой диск)`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return ` (пропущены ${n} ссылки или другие диски)`;
  }
  return ` (пропущено ${n} ссылок или других дисков)`;
}

/** Русские тексты окна «Изменить атрибуты» (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n, first) =>
    n === 1 ? `Изменить атрибуты – ${first}` : `Изменить атрибуты – ${entries(n)}`,
  permissions: 'Права доступа',
  who: { owner: 'Владелец', group: 'Группа', others: 'Остальные' },
  what: { read: 'Чтение', write: 'Запись', exec: 'Выполнение' },
  bitLabel: (who, what) => `${who}: ${what}`,
  special: { setuid: 'Set user ID', setgid: 'Set group ID', sticky: 'Sticky-бит' },
  specialWarning:
    'Set user/group ID позволяет программе запускаться с правами её владельца или группы – устанавливайте только если знаете зачем.',
  octal: 'Восьмеричное',
  octalHint: '3 цифры (rwx) или 4 (с set-ID/sticky); пусто, если значения различаются',
  octalInvalid: 'Введите 3 или 4 цифры от 0 до 7',
  attributes: 'Атрибуты',
  flags: { readonly: 'Только чтение', hidden: 'Скрытый', system: 'Системный', archive: 'Архивный' },
  times: 'Время',
  time: { modified: 'Изменён', accessed: 'Открыт', created: 'Создан' },
  change: (what) => `Изменить время «${what}»`,
  now: 'Сейчас',
  at: 'Дата и время',
  timeInvalid: 'Введите корректные дату и время',
  recursive: 'Также изменить содержимое выбранных папок',
  applyTo: 'Применить к',
  applyToOptions: {
    all: 'Файлам и папкам',
    files: 'Только файлам',
    dirs: 'Только папкам',
  },
  mixedHint: 'Дефис означает, что выбранные элементы различаются – это значение останется прежним.',
  loading: 'Чтение текущих значений…',
  summary: (n, changes, recursive) =>
    `${entries(n)}${recursive ? ' с содержимым папок' : ''} · ${ru(
      changes,
      'изменение',
      'изменения',
      'изменений',
    )}`,
  links: (n) =>
    ru(
      n,
      'ссылка остаётся без изменений',
      'ссылки остаются без изменений',
      'ссылок остаются без изменений',
    ),
  nothing: 'Пока ничего не изменено',
  cancel: 'Отмена',
  run: 'Изменить',
  failed: (msg) => `Не удалось изменить атрибуты: ${msg}`,
  withErrors: (n) => `Атрибуты изменены – не удалось изменить ${entries(n)} (см. Задачи)`,
  done: (n, skipped) => `Атрибуты ${entriesGen(n)} изменены${ruSkipped(skipped)}`,
};
