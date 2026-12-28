import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Датотеке, фасцикле, радње… (> само радње, ~/ путања, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Датотеке и фасцикле… (~/ путања, ext:pdf, in:, size>, modified:)',
  groupActions: 'Радње',
  groupFolders: 'Фасцикле',
  groupFiles: 'Датотеке',
  groupEntries: 'У овој фасцикли',
  more: (n: number) => `још ${n}…`,
  goTo: (path: string) => `Иди на ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} од ${total.toLocaleString()}` : `${shown}`,
  searching: 'Претраживање…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ништа није пронађено',
  marked: (n: number) => `означено: ${n}`,
  hitActions: 'Радње за погодак',
  hitActionsFor: (name: string) => `Радње за ${name}`,
  hitActionsHint: 'Tab или → показује шта можете да урадите са поготком',
  previewTitle: 'Преглед',
  previewNone: 'Нема прегледа за ову ставку',
  previewHint: 'F3: преглед',
  index: {
    off: 'Индекс је искључен',
    waiting: 'Индекс ускоро почиње',
    building: 'Индекс се прави – фасцикле се претражују директно',
    ready: (n: number) => `Индекс: ${entries(n, n.toLocaleString())}`,
    truncated: 'Индекс је пун (ограничење меморије) – остатак се претражује директно',
  },
  sources: {
    index: 'Индекс',
    live: 'Фасцикла',
    system: 'Системска претрага',
    path: 'Путања',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ова ставка није у фасцикли која може да се прикаже',
  oneOnly: 'Само за један погодак',
  resultLabel: (text: string) => `Палета: ${text}`,
  similarLabel: (name: string) => `Слично као ${name}`,
};
