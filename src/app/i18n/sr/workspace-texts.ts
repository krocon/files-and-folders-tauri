import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import { formatCount } from '../../shared/format';
import type { TEXTS_EN } from '../../features/workspace/texts';
import { form } from './words';

export const workspace: PartialTranslation<typeof TEXTS_EN> = {
  sideName: (side: 'left' | 'right') => (side === 'left' ? 'Леви панел' : 'Десни панел'),
  pathLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Путања, леви панел' : 'Путања, десни панел',
  tabsLabel: (side: 'left' | 'right') =>
    side === 'left' ? 'Картице, леви панел' : 'Картице, десни панел',
  homeFolder: 'лична фасцикла',
  homeTitle: 'Лична фасцикла',
  favoriteAdd: 'Додај у омиљене',
  favoriteRemove: 'Уклони из омиљених',
  newTab: 'Дуплирај картицу',
  closeTab: 'Затвори картицу',
  tabMenu: {
    reload: 'Освежи',
    close: 'Затвори картицу',
    moveToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Премести картицу у десни панел' : 'Премести картицу у леви панел',
    cloneToOther: (side: 'left' | 'right') =>
      side === 'left' ? 'Дуплирај картицу у десни панел' : 'Дуплирај картицу у леви панел',
    moveLeft: 'Помери картицу улево',
    moveRight: 'Помери картицу удесно',
    history: 'Историја',
  },
  tabDrag: {
    label: (copy: boolean, title: string, side: 'left' | 'right', position: number) =>
      `${copy ? 'Копирај' : 'Премести'} картицу ${title} → ${side === 'left' ? 'лево' : 'десно'}, место ${position}`,
    noTarget: (title: string) => `Картица ${title} – овде нема одредишта`,
    lastTab: (isMac: boolean) =>
      `Последња картица стране остаје – ${isMac ? '⌥' : 'Ctrl'}: копирај је`,
    full: 'Та страна већ има највећи број картица',
    hint: (isMac: boolean) => `${isMac ? '⌥' : 'Ctrl'}: копирај · Esc: откажи`,
  },
  splitter: 'Раздвајач панела (двоклик: 50 / 50)',
  dismiss: 'Сакриј',
  missing: {
    volume: (name: string) => `Диск „${name}“ није повезан.`,
    network: 'Фасцикла није пронађена на мрежном диску – можда само тренутно није доступна.',
    removeFavorite: 'Уклони из омиљених',
    goTo: (name: string) => `Иди на „${name}“`,
    retry: 'Покушај поново',
  },
  sessionLoadFailed: 'Сачувану сесију није било могуће учитати.',
  sessionSaveFailed: 'Сесију није било могуће сачувати:',
  folderMemoryBroken: (bad: string | null) =>
    bad
      ? `Меморија фасцикли (folder-memory.json) није била исправна и сачувана је као ${bad}; почиње празна.`
      : 'Меморија фасцикли (folder-memory.json) није била исправна; почиње празна и не чува се у овој сесији.',
  folderMemoryUnreadable:
    'Меморију фасцикли (folder-memory.json) није било могуће прочитати; не чува се у овој сесији.',
  folderMemorySaveFailed: 'Меморију фасцикли није било могуће сачувати:',
  folderReplaced: (from: string, to: string) =>
    `Фасцикла више не постоји: ${from} – уместо ње је приказано ${to}.`,
  comingIn: (prompt: string) => `Стиже у промпту ${prompt}`,
  loading: 'Учитавање…',
  slowFolder: 'Фасцикла споро одговара…',
  cancelLoading: 'Откажи',
  cancelHint: 'Esc',
  openCancelled: 'Отварање фасцикле је отказано.',
  retry: 'Покушај поново',
  refreshing: 'освежавање…',
  cachedAt: (at: Date) =>
    `стање у ${at.toLocaleTimeString(localeFor('sr'), { hour: '2-digit', minute: '2-digit' })} · проверавање…`,
  cachedTitle: (at: Date) =>
    `Приказано из меморије (${at.toLocaleString(localeFor('sr'))}) – фасцикла се поново чита. Брисање, премештање и преименовање чекају док се то не заврши.`,
  cachedAnnounce: 'Приказано из меморије, фасцикла се проверава.',
  unchecked: 'фасцикла се још проверава – покушајте поново за тренутак',
  unreadable: (n: number) => `није читљиво: ${n}`,
  notWatched: (reason: string | null) =>
    reason === 'network' ? 'не освежава се аутоматски (мрежни диск)' : 'не освежава се аутоматски',
  slowWatched: 'аутоматско освежавање периодичном провером',
  watchHint: 'Освежите радњом „Освежи“ (Ctrl+R / ⌘R)',
  calculating: (n: number) =>
    n === 1
      ? 'Израчунавање величине фасцикле…'
      : `Израчунавање величине за ${n} ${form(n, {
          one: 'фасциклу',
          few: 'фасцикле',
          other: 'фасцикли',
        })}…`,
  hiddenMarked: (n: number) => `+${n} означено, али сакривено филтером`,
  removing: 'Уклања се…',
  arriving: {
    row: 'Преузима се – још није датотека',
    processing: 'Преузето – обрађује се…',
    of: (done: string, total: string) => `${done} од ${total}`,
    sofar: (done: string) => `до сада ${done}`,
  },
  runProgramTitle: 'Покренути програм?',
  runProgramMessage: 'Ова датотека је програм. Покрените га само ако му верујете.',
  runProgramConfirm: 'Покрени',
  pathInput: 'Иди на путању',
  pathPlaceholder: 'Фасцикла или датотека – датотека се отвара (Shift+Enter: само иди тамо)',
  pathFieldHint:
    'Enter: иди у фасциклу; путања датотеке уједно отвара датотеку као двоклик.\nShift+Enter: само иди тамо, ништа се не отвара.\nEsc: откажи.',
  enterPathHint: (shortcut: string) =>
    (shortcut ? `Кликните да бисте унели путању (${shortcut})` : 'Кликните да бисте унели путању') +
    ' – путања датотеке отвара датотеку',
  folderMenu: 'Фасцикле: лична, дискови, картице другог панела, омиљене, недавне',
  showHidden: 'Прикажи скривене датотеке',
  filter: 'Филтер',
  filterPlaceholder: '*.txt -draft',
  quickSearch: {
    label: 'Брза претрага',
    placeholder: 'Брза претрага…',
    prevMatch: 'Претходно подударање (↑)',
    nextMatch: 'Следеће подударање (↓)',
    toggleFilter: (isMac: boolean) =>
      isMac ? 'Филтрирај приказ (Ctrl+S / ⌘S)' : 'Филтрирај приказ (Ctrl+S)',
    close: 'Затвори брзу претрагу (Esc)',
    noMatch: 'Нема подударања',
    count: (current: number, total: number) => (current > 0 ? `${current} / ${total}` : `${total}`),
  },
  folderMenuFilter: 'Филтрирај фасцикле…',
  folderMenuNoMatch: 'Нема подударања',
  menuHome: 'Лична фасцикла',
  menuOtherTabs: (side: 'left' | 'right') =>
    side === 'left' ? 'Картице левог панела' : 'Картице десног панела',
  menuFavorites: 'Омиљено',
  menuRecent: 'Недавно',
  menuConnected: 'повезано',
  menuUnreachable: 'није доступно',
  menuEmpty: '(нема)',
  emptyFolder: 'Ова фасцикла је празна.',
  noHits: '(Још) нема погодака.',
  marked: 'означено, ',
  lossyName: 'Име садржи неисправне знакове – навигација још није подржана',
  columns: {
    name: 'Име',
    ext: 'Екст.',
    size: 'Величина',
    modified: 'Измењено',
    folder: 'Фасцикла',
    path: 'Путања',
    group: 'Група',
    created: 'Направљено',
    accessed: 'Приступљено',
    attrs: 'Атр.',
    type: 'Тип',
  },
  types: { folder: 'Фасцикла', link: 'Веза', file: 'Датотека' },
  bytesTitle: (marked: number, total: number) =>
    `${formatCount(marked)} / ${formatCount(total)} ${form(total, {
      one: 'бајт',
      few: 'бајта',
      other: 'бајтова',
    })}`,
  status: {
    in: 'у',
    // after "у" (locative)
    files: (n: number) =>
      `${n} ${form(n, { one: 'датотеци', few: 'датотеке', other: 'датотека' })}`,
    folders: (n: number) =>
      `${n} ${form(n, { one: 'фасцикли', few: 'фасцикле', other: 'фасцикли' })}`,
  },
};
