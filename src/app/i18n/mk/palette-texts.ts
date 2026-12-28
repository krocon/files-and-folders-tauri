import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Датотеки, папки, дејства… (> само дејства, ~/ патека, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Датотеки и папки… (~/ патека, ext:pdf, in:, size>, modified:)',
  groupActions: 'Дејства',
  groupFolders: 'Папки',
  groupFiles: 'Датотеки',
  groupEntries: 'Во оваа папка',
  more: (n: number) => `уште ${n}…`,
  goTo: (path: string) => `Оди на ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} од ${total.toLocaleString()}` : `${shown}`,
  searching: 'Се пребарува…',
  results: (n: number) => `${n} ${form(n, { one: 'резултат', other: 'резултати' })}`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ништо не е најдено',
  marked: (n: number) => `${n} ${form(n, { one: 'означен', other: 'означени' })}`,
  hitActions: 'Дејства за резултатот',
  hitActionsFor: (name: string) => `Дејства за ${name}`,
  hitActionsHint: 'Tab или → покажува што можете да направите со резултатот',
  previewTitle: 'Преглед',
  previewNone: 'Нема преглед за оваа ставка',
  previewHint: 'F3: преглед',
  index: {
    off: 'Индексот е исклучен',
    waiting: 'Индексот наскоро почнува',
    building: 'Индексот се гради – папките се пребаруваат директно',
    ready: (entries: number) =>
      `Индекс: ${entries.toLocaleString()} ${form(entries, { one: 'ставка', other: 'ставки' })}`,
    truncated: 'Индексот е полн (граница на меморијата) – остатокот се пребарува директно',
  },
  sources: {
    index: 'Индекс',
    live: 'Папка',
    system: 'Системско пребарување',
    path: 'Патека',
  } as Readonly<Record<string, string>>,
  noFolder: 'Оваа ставка не е во папка што може да се прикаже',
  oneOnly: 'Само за еден резултат',
  resultLabel: (text: string) => `Палета: ${text}`,
  similarLabel: (name: string) => `Слично на ${name}`,
};
