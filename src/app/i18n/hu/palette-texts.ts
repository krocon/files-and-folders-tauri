import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fájlok, mappák, műveletek… (> csak műveletek, ~/ útvonal, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fájlok és mappák… (~/ útvonal, ext:pdf, in:, size>, modified:)',
  groupActions: 'Műveletek',
  groupFolders: 'Mappák',
  groupFiles: 'Fájlok',
  groupEntries: 'Ebben a mappában',
  more: (n: number) => `további ${n}…`,
  goTo: (path: string) => `Ugrás ide: ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} / ${total.toLocaleString('hu-HU')}` : `${shown}`,
  searching: 'Keresés…',
  results: (n: number) => `${n} találat`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nincs találat',
  marked: (n: number) => `${n} kijelölve`,
  hitActions: 'Műveletek a találattal',
  hitActionsFor: (name: string) => `Műveletek: ${name}`,
  hitActionsHint: 'A Tab vagy a → megmutatja, mit tehet a találattal',
  previewTitle: 'Előnézet',
  previewNone: 'Ehhez az elemhez nincs előnézet',
  previewHint: 'F3: előnézet',
  index: {
    off: 'Index kikapcsolva',
    waiting: 'Az index hamarosan elindul',
    building: 'Az index készül – addig a keresés közvetlenül a mappákban történik',
    ready: (entries: number) => `Index: ${entries.toLocaleString('hu-HU')} elem`,
    truncated: 'Az index megtelt (memóriahatár) – a többiben közvetlen a keresés',
  },
  sources: {
    index: 'Index',
    live: 'Mappa',
    system: 'Rendszerkeresés',
    path: 'Útvonal',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ez az elem nem megjeleníthető mappában van',
  oneOnly: 'Csak egyetlen találatnál',
  resultLabel: (text: string) => `Paletta: ${text}`,
  similarLabel: (name: string) => `Hasonló: ${name}`,
};
