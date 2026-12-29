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
    n === 1 ? `Промена атрибута – ${first}` : `Промена атрибута – ${entries(n)}`,
  permissions: 'Дозволе',
  who: { owner: 'Власник', group: 'Група', others: 'Остали' } satisfies Record<Who, string>,
  what: { read: 'Читање', write: 'Писање', exec: 'Извршавање' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Постави ИД корисника (setuid)',
    setgid: 'Постави ИД групе (setgid)',
    sticky: 'Лепљиви бит (sticky)',
  } satisfies Record<Special, string>,
  specialWarning:
    'Постављање ИД-а корисника или групе допушта програму да ради са правима свог власника или групе – укључите то само ако знате зашто.',
  octal: 'Октално',
  octalHint: '3 цифре (rwx) или 4 (са setuid/setgid/sticky); празно док се вредности разликују',
  octalInvalid: 'Унесите 3 или 4 цифре од 0 до 7',
  attributes: 'Атрибути',
  flags: {
    readonly: 'Само за читање',
    hidden: 'Скривено',
    system: 'Системско',
    archive: 'Архива',
  } satisfies Record<FlagName, string>,
  times: 'Времена',
  time: {
    modified: 'Измењено',
    accessed: 'Приступљено',
    created: 'Направљено',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Промени време: ${what.toLowerCase()}`,
  now: 'Сада',
  at: 'Датум и време',
  timeInvalid: 'Унесите исправан датум и време',
  recursive: 'Промени и садржај изабраних фасцикли',
  applyTo: 'Примени на',
  applyToOptions: {
    all: 'Датотеке и фасцикле',
    files: 'Само датотеке',
    dirs: 'Само фасцикле',
  },
  mixedHint: 'Цртица значи: изабране ставке се разликују – то остаје како јесте.',
  loading: 'Читање тренутних вредности…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' са садржајем фасцикли' : ''} · ${changes} ${form(changes, {
      one: 'измена',
      few: 'измене',
      other: 'измена',
    })}`,
  links: (n: number) =>
    `${n} ${form(n, {
      one: 'веза остаје непромењена',
      few: 'везе остају непромењене',
      other: 'веза остаје непромењено',
    })}`,
  nothing: 'Још ништа није измењено',
  cancel: 'Откажи',
  run: 'Промени',
  failed: (msg: string) => `Промена атрибута није успела: ${msg}`,
  withErrors: (n: number) =>
    `Атрибути су промењени – ${n} ${form(n, {
      one: 'ставку није било могуће променити',
      few: 'ставке није било могуће променити',
      other: 'ставки није било могуће променити',
    })} (погледајте „Задаци“)`,
  done: (n: number, skipped: number) =>
    `Промењени су атрибути за ${n} ${form(n, { one: 'ставку', few: 'ставке', other: 'ставки' })}${
      skipped === 0
        ? ''
        : ` (${form(skipped, {
            one: `прескочена је ${skipped} веза или други диск`,
            few: `прескочене су ${skipped} везе или други дискови`,
            other: `прескочено је ${skipped} веза или других дискова`,
          })})`
    }`,
};
