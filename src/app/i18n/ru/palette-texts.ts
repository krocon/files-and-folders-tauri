import type { PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

const ruForm = (n: number, one: string, few: string, many: string): string => {
  const abs = Math.abs(n);
  const mod10 = abs % 10;
  const mod100 = abs % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

/** Русские тексты универсальной палитры (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Файлы, папки, действия… (> только действия, ~/ путь, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Файлы и папки… (~/ путь, ext:pdf, in:, size>, modified:)',
  groupActions: 'Действия',
  groupFolders: 'Папки',
  groupFiles: 'Файлы',
  groupEntries: 'В этой папке',
  more: (n) => `ещё ${n}…`,
  goTo: (path) => `Перейти к ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} из ${total.toLocaleString('ru-RU')}` : `${shown}`,
  searching: 'Поиск…',
  results: (n) => `${n} ${ruForm(n, 'совпадение', 'совпадения', 'совпадений')}`,
  took: (ms) => `${ms} мс`,
  noHits: 'Ничего не найдено',
  marked: (n) => `отмечено: ${n}`,
  hitActions: 'Действия для результата',
  hitActionsFor: (name) => `Действия для ${name}`,
  hitActionsHint: 'Tab или → показывает доступные действия для результата',
  previewTitle: 'Предпросмотр',
  previewNone: 'Нет предпросмотра для этого элемента',
  previewHint: 'F3: предпросмотр',
  index: {
    off: 'Индекс выключен',
    waiting: 'Индекс скоро запустится',
    building: 'Идёт построение индекса – поиск ведётся напрямую по папкам',
    ready: (entries) =>
      `Индекс: ${entries.toLocaleString('ru-RU')} ${ruForm(entries, 'запись', 'записи', 'записей')}`,
    truncated: 'Индекс заполнен (предел памяти) – остальное ищется напрямую',
  },
  sources: {
    index: 'Индекс',
    live: 'Папка',
    system: 'Системный поиск',
    path: 'Путь',
  },
  noFolder: 'Этот элемент не находится в папке, которую можно отобразить',
  oneOnly: 'Только для одного результата',
  resultLabel: (text) => `Палитра: ${text}`,
  similarLabel: (name) => `Как ${name}`,
};
