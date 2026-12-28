import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, form } from './words';

export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Промяна на атрибутите – ${first}` : `Промяна на атрибутите – ${entries(n)}`,
  permissions: 'Права за достъп',
  who: { owner: 'Собственик', group: 'Група', others: 'Други' } satisfies Record<Who, string>,
  what: { read: 'Четене', write: 'Запис', exec: 'Изпълнение' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Задаване на потребител (setuid)',
    setgid: 'Задаване на група (setgid)',
    sticky: 'Лепкав бит (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Със setuid/setgid програмата се изпълнява с правата на своя собственик или група – задавайте ги само ако знаете защо.',
  octal: 'Осмично',
  octalHint:
    '3 цифри (rwx) или 4 (със setuid/setgid/sticky); празно, докато стойностите се различават',
  octalInvalid: 'Въведете 3 или 4 цифри от 0 до 7',
  attributes: 'Атрибути',
  flags: {
    readonly: 'Само за четене',
    hidden: 'Скрит',
    system: 'Системен',
    archive: 'Архивен',
  } satisfies Record<FlagName, string>,
  times: 'Дата и час',
  time: {
    modified: 'Промяна',
    accessed: 'Достъп',
    created: 'Създаване',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Задаване на време: ${what.toLowerCase()}`,
  now: 'Сега',
  at: 'Дата и час',
  timeInvalid: 'Въведете валидни дата и час',
  recursive: 'Промяна и на съдържанието на избраните папки',
  applyTo: 'Прилагане към',
  applyToOptions: {
    all: 'Файлове и папки',
    files: 'Само файлове',
    dirs: 'Само папки',
  },
  mixedHint: 'Тире означава: избраните елементи се различават – това остава както е.',
  loading: 'Прочитане на текущите стойности…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' със съдържанието на папките' : ''} · ${changes} ${form(changes, {
      one: 'промяна',
      other: 'промени',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, { one: 'връзка остава непроменена', other: 'връзки остават непроменени' })}`,
  nothing: 'Още няма промени',
  cancel: 'Отказ',
  run: 'Промяна',
  failed: (msg: string) => `Промяната на атрибутите е неуспешна: ${msg}`,
  withErrors: (n: number) =>
    `Атрибутите са променени – ${entries(n)} не ${form(n, { one: 'можа да се промени', other: 'можаха да се променят' })} (вижте „Задачи“)`,
  done: (n: number, skipped: number) =>
    `Атрибутите на ${entries(n)} са променени${
      skipped === 0
        ? ''
        : ` (${form(skipped, { one: 'пропуснат е', other: 'пропуснати са' })} ${skipped} ${form(skipped, { one: 'елемент – връзка или друго устройство', other: 'елемента – връзки или други устройства' })})`
    }`,
};
