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
    n === 1 ? `Промени атрибути – ${first}` : `Промени атрибути – ${entries(n)}`,
  permissions: 'Дозволи',
  who: { owner: 'Сопственик', group: 'Група', others: 'Други' } satisfies Record<Who, string>,
  what: { read: 'Читање', write: 'Запишување', exec: 'Извршување' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Постави ID на корисник (setuid)',
    setgid: 'Постави ID на група (setgid)',
    sticky: 'Леплив бит (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Поставениот ID на корисник/група дозволува програмата да работи со правата на својот сопственик или група – поставете го само ако знаете зошто.',
  octal: 'Октално',
  octalHint:
    '3 цифри (rwx) или 4 (со setuid/setgid/sticky); празно додека вредностите се разликуваат',
  octalInvalid: 'Внесете 3 или 4 цифри од 0 до 7',
  attributes: 'Атрибути',
  flags: {
    readonly: 'Само за читање',
    hidden: 'Скриено',
    system: 'Системско',
    archive: 'Архива',
  } satisfies Record<FlagName, string>,
  times: 'Времиња',
  time: {
    modified: 'Изменето',
    accessed: 'Пристапено',
    created: 'Создадено',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Промени време: ${what.toLowerCase()}`,
  now: 'Сега',
  at: 'Датум и време',
  timeInvalid: 'Внесете важечки датум и време',
  recursive: 'Промени ја и содржината на избраните папки',
  applyTo: 'Примени на',
  applyToOptions: {
    all: 'Датотеки и папки',
    files: 'Само датотеки',
    dirs: 'Само папки',
  },
  mixedHint: 'Цртичка значи: избраните ставки се разликуваат – ова останува како што е.',
  loading: 'Се читаат тековните вредности…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' со содржината на папките' : ''} · ${changes} ${form(changes, {
      one: 'промена',
      other: 'промени',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, { one: 'врска останува непроменета', other: 'врски остануваат непроменети' })}`,
  nothing: 'Сѐ уште ништо не е променето',
  cancel: 'Откажи',
  run: 'Промени',
  failed: (msg: string) => `Промената на атрибутите не успеа: ${msg}`,
  withErrors: (n: number) =>
    `Атрибутите се променети – ${entries(n)} не ${form(n, { one: 'можеше да се промени', other: 'можеа да се променат' })} (видете Задачи)`,
  done: (n: number, skipped: number) =>
    `Променети се атрибутите на ${entries(n)}${
      skipped === 0
        ? ''
        : ` (${form(skipped, {
            one: `прескокната е ${skipped} врска или друг диск`,
            other: `прескокнати се ${skipped} врски или други дискови`,
          })})`
    }`,
};
