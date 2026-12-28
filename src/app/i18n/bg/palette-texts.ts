import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Файлове, папки, действия… (> само действия, ~/ път, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Файлове и папки… (~/ път, ext:pdf, in:, size>, modified:)',
  groupActions: 'Действия',
  groupFolders: 'Папки',
  groupFiles: 'Файлове',
  groupEntries: 'В тази папка',
  more: (n: number) => `още ${n}…`,
  goTo: (path: string) => `Отиване в ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} от ${total.toLocaleString()}` : `${shown}`,
  searching: 'Търсене…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Няма намерено нищо',
  marked: (n: number) => `${n} ${form(n, { one: 'маркиран', other: 'маркирани' })}`,
  hitActions: 'Действия за резултата',
  hitActionsFor: (name: string) => `Действия за ${name}`,
  hitActionsHint: 'Tab или → показва какво можете да направите с резултата',
  previewTitle: 'Преглед',
  previewNone: 'За този елемент няма преглед',
  previewHint: 'F3: преглед',
  index: {
    off: 'Индексът е изключен',
    waiting: 'Индексирането започва скоро',
    building: 'Индексът се създава – търси се направо в папките',
    ready: (entries: number) =>
      `Индекс: ${entries.toLocaleString()} ${form(entries, { one: 'елемент', other: 'елемента' })}`,
    truncated: 'Индексът е пълен (ограничение на паметта) – останалото се търси директно',
  },
  sources: {
    index: 'Индекс',
    live: 'Папка',
    system: 'Системно търсене',
    path: 'Път',
  } as Readonly<Record<string, string>>,
  noFolder: 'Този елемент не е в папка, която може да се покаже',
  oneOnly: 'Само за един резултат',
  resultLabel: (text: string) => `Палитра: ${text}`,
  similarLabel: (name: string) => `Подобни на ${name}`,
};
