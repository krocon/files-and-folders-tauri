import type { PartialTranslation } from '../../core/i18n/i18n';
import type { SYNC_EN } from '../../features/sync/sync-texts';

function ru(n: number, one: string, few: string, many: string): string {
  const a = Math.abs(n);
  const m10 = a % 10;
  const m100 = a % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}

const files = (n: number) => `${n} ${ru(n, 'элемент', 'элемента', 'элементов')}`;

/** Русские тексты сравнения и синхронизации папок (design 036). */
export const sync: PartialTranslation<typeof SYNC_EN> = {
  title: 'Синхронизация папок',
  left: 'Слева',
  right: 'Справа',
  swap: 'Поменять стороны',
  recursive: 'Подпапки',
  content: 'Сравнивать содержимое',
  ignoreDate: 'Игнорировать дату',
  tolerance: 'Допуск (с)',
  ignoreHour: 'Игнорировать разницу в 1 ч',
  ignoreCase: 'Без учёта регистра',
  hidden: 'Скрытые элементы',
  filter: 'Файлы',
  filterPlaceholder: '* (все)',
  exclude: 'Пропустить',
  direction: 'Направление',
  modeBoth: 'В обе стороны',
  modeLeftToRight: 'Слева → направо',
  modeRightToLeft: 'Справа → налево',
  mirror: 'Удалить лишние элементы на стороне назначения',
  compare: 'Сравнить',
  stop: 'Остановить',
  show: 'Показать',
  viewEqual: '= одинаковые',
  viewLeftNewer: '→ новее слева',
  viewRightNewer: '← новее справа',
  viewDiffers: '≠ различаются',
  viewOnlyLeft: 'только слева',
  viewOnlyRight: 'только справа',
  colLeft: 'Слева',
  colSize: 'Размер',
  colDate: 'Дата',
  colAction: 'Действие',
  colRight: 'Справа',
  listLabel: 'Результат сравнения',
  running: (rows) => `Сравнение … ${files(rows)}`,
  result: (rows, diff, shown) =>
    `${files(rows)}, ${diff} ${ru(diff, 'отличие', 'отличия', 'отличий')} · показано ${shown}`,
  truncated: 'Слишком много элементов – список обрезан.',
  unreadable: (n) =>
    `${n} ${ru(n, 'нечитаемый элемент', 'нечитаемых элемента', 'нечитаемых элементов')}`,
  noRows: 'Папки одинаковы.',
  deletesBlocked: 'внутри папок, которые не удалось прочитать, ничего не удаляется',
  notCompared: 'Нажмите «Сравнить», чтобы сравнить обе папки.',
  allTo: 'Показанные строки:',
  setRight: '→',
  setLeft: '←',
  setNone: 'ничего',
  setRightLabel: 'Копировать все показанные строки направо',
  setLeftLabel: 'Копировать все показанные строки налево',
  setNoneLabel: 'Ничего не делать с показанными строками',
  keysHelp: '→ / ← копировать · Del удалить · Пробел следующее действие · = ничего',
  sums: (r, rb, l, lb, dl, dr) =>
    `→ ${files(r)} (${rb}) · ← ${files(l)} (${lb}) · удалить слева ${dl} · справа ${dr}`,
  trash: 'Удалять в корзину',
  synchronise: 'Синхронизировать…',
  close: 'Закрыть',
  back: 'Назад',
  start: 'Запустить',
  confirmTitle: 'Синхронизировать сейчас?',
  confirmCopyRight: (n, bytes) => `Копировать ${files(n)} (${bytes}) направо`,
  confirmCopyLeft: (n, bytes) => `Копировать ${files(n)} (${bytes}) налево`,
  confirmDelete: (n, side, trash) =>
    `Удалить ${files(n)} ${side === 'left' ? 'слева' : 'справа'} ${trash ? '(в корзину)' : 'навсегда'}`,
  confirmNothing: 'Нечего выполнять.',
  confirmDeleted: 'Эти элементы будут удалены:',
  confirmMore: (n) => `… и ещё ${n}`,
  action: {
    copyToRight: 'копировать направо',
    copyToLeft: 'копировать налево',
    deleteLeft: 'удалить слева',
    deleteRight: 'удалить справа',
    none: 'ничего',
  },
  status: {
    equal: 'одинаковы',
    leftNewer: 'новее слева',
    rightNewer: 'новее справа',
    differs: 'различаются',
    onlyLeft: 'только слева',
    onlyRight: 'только справа',
    kindMismatch: 'файл вместо папки',
  },
  noFolders: 'Обе стороны должны показывать папку',
  notHere: 'Невозможно в архивах, на серверах или во вкладках результатов',
  quickEqual: 'Папки одинаковы (верхний уровень)',
  quickMarked: (l, r) => `Отмечено: ${l} слева, ${r} справа`,
  synced: (done, failed) =>
    `Синхронизировано: ${files(done)}` + (failed > 0 ? `, ошибок: ${failed}` : ''),
  syncFailed: (reason) => `Ошибка синхронизации: ${reason}`,
  compareFailed: (reason) => `Ошибка сравнения: ${reason}`,
};
