import type {
  Who,
  What,
  Special,
  FlagName,
  TimeName,
} from '../../features/attributes/attributes-logic';
import type { AT_EN } from '../../features/attributes/attributes-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { counted, entries, entriesGen, form } from './words';

/** Texts of the change-attributes dialog (design 024). */
export const attributes: PartialTranslation<typeof AT_EN> = {
  title: (n: number, first: string) =>
    n === 1 ? `Змяніць атрыбуты – ${first}` : `Змяніць атрыбуты – ${entries(n)}`,
  permissions: 'Правы доступу',
  who: { owner: 'Уладальнік', group: 'Група', others: 'Іншыя' } satisfies Record<Who, string>,
  what: { read: 'Чытанне', write: 'Запіс', exec: 'Выкананне' } satisfies Record<What, string>,
  bitLabel: (who: string, what: string) => `${who}: ${what}`,
  special: {
    setuid: 'Біт setuid (ID карыстальніка)',
    setgid: 'Біт setgid (ID групы)',
    sticky: 'Біт sticky',
  } satisfies Record<Special, string>,
  specialWarning:
    'Біты setuid/setgid дазваляюць праграме працаваць з правамі яе ўладальніка або групы – уключайце іх, толькі калі ведаеце, навошта.',
  octal: 'Васьмярковы запіс',
  octalHint: '3 лічбы (rwx) або 4 (з setuid/setgid/sticky); пуста, калі значэнні адрозніваюцца',
  octalInvalid: 'Увядзіце 3 або 4 лічбы ад 0 да 7',
  attributes: 'Атрыбуты',
  flags: {
    readonly: 'Толькі для чытання',
    hidden: 'Схаваны',
    system: 'Сістэмны',
    archive: 'Архіўны',
  } satisfies Record<FlagName, string>,
  times: 'Час',
  time: {
    modified: 'Змянення',
    accessed: 'Доступу',
    created: 'Стварэння',
  } satisfies Record<TimeName, string>,
  change: (what: string) => `Змяніць час ${what.toLowerCase()}`,
  now: 'Цяпер',
  at: 'Дата і час',
  timeInvalid: 'Увядзіце сапраўдную дату і час',
  recursive: 'Змяніць таксама змесціва выбраных папак',
  applyTo: 'Ужыць да',
  applyToOptions: {
    all: 'Файлы і папкі',
    files: 'Толькі файлы',
    dirs: 'Толькі папкі',
  },
  mixedHint: 'Рыска азначае: выбраныя элементы адрозніваюцца – гэта застаецца як ёсць.',
  loading: 'Чытанне бягучых значэнняў…',
  summary: (n: number, changes: number, recursive: boolean) =>
    `${entries(n)}${recursive ? ' са змесцівам папак' : ''} · ${counted('змяненне', 'змяненні', 'змяненняў')(changes)}`,
  links: (n: number) =>
    `${counted('спасылка', 'спасылкі', 'спасылак')(n)} ${form(n, { one: 'застаецца', few: 'застаюцца', other: 'застаецца' })} без змен`,
  nothing: 'Пакуль нічога не зменена',
  cancel: 'Скасаваць',
  run: 'Змяніць',
  failed: (msg: string) => `Не ўдалося змяніць атрыбуты: ${msg}`,
  withErrors: (n: number) => `Атрыбуты зменены – не ўдалося змяніць ${entries(n)} (гл. «Задачы»)`,
  done: (n: number, skipped: number) =>
    `Атрыбуты ${entriesGen(n)} зменены${
      skipped === 0 ? '' : ` (прапушчана спасылак або іншых дыскаў: ${skipped})`
    }`,
};
