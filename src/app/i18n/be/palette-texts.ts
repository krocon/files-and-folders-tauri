import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries as countEntries, hits } from './words';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder: 'Файлы, папкі, дзеянні… (> толькі дзеянні, ~/ шлях, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Файлы і папкі… (~/ шлях, ext:pdf, in:, size>, modified:)',
  groupActions: 'Дзеянні',
  groupFolders: 'Папкі',
  groupFiles: 'Файлы',
  groupEntries: 'У гэтай папцы',
  more: (n: number) => `яшчэ ${n}…`,
  goTo: (path: string) => `Перайсці да ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} з ${total.toLocaleString()}` : `${shown}`,
  searching: 'Пошук…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} мс`,
  noHits: 'Нічога не знойдзена',
  marked: (n: number) => `пазначана: ${n}`,
  hitActions: 'Дзеянні з вынікам',
  hitActionsFor: (name: string) => `Дзеянні для ${name}`,
  hitActionsHint: 'Tab або → паказвае, што можна зрабіць з вынікам',
  previewTitle: 'Папярэдні прагляд',
  previewNone: 'Для гэтага элемента няма папярэдняга прагляду',
  previewHint: 'F3: папярэдні прагляд',
  index: {
    off: 'Індэкс выключаны',
    waiting: 'Індэксаванне хутка пачнецца',
    building: 'Індэкс ствараецца – пошук ідзе непасрэдна ў папках',
    ready: (entries: number) => `Індэкс: ${countEntries(entries, entries.toLocaleString())}`,
    truncated: 'Індэкс запоўнены (мяжа памяці) – астатняе шукаецца непасрэдна',
  },
  sources: {
    index: 'Індэкс',
    live: 'Папка',
    system: 'Сістэмны пошук',
    path: 'Шлях',
  } as Readonly<Record<string, string>>,
  noFolder: 'Гэты элемент не ляжыць у папцы, якую можна паказаць',
  oneOnly: 'Толькі для аднаго выніку',
  resultLabel: (text: string) => `Палітра: ${text}`,
  similarLabel: (name: string) => `Падобныя да ${name}`,
};
