import { translatable } from '../../core/i18n/i18n';

/** Texts of the universal palette (design 043). */
export const PALETTE_EN = {
  placeholder: 'Files, folders, actions… (> actions only, ~/ path, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Files and folders… (~/ path, ext:pdf, in:, size>, modified:)',
  groupActions: 'Actions',
  groupFolders: 'Folders',
  groupFiles: 'Files',
  groupEntries: 'In this folder',
  more: (n: number) => `${n} more…`,
  goTo: (path: string) => `Go to ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} of ${total.toLocaleString()}` : `${shown}`,
  searching: 'Searching…',
  results: (n: number) => (n === 1 ? '1 hit' : `${n} hits`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Nothing found',
  marked: (n: number) => (n === 1 ? '1 marked' : `${n} marked`),
  hitActions: 'Actions for the hit',
  hitActionsFor: (name: string) => `Actions for ${name}`,
  hitActionsHint: 'Tab or → shows what you can do with the hit',
  previewTitle: 'Preview',
  previewNone: 'No preview for this entry',
  previewHint: 'F3: preview',
  index: {
    off: 'Index off',
    waiting: 'Index starts soon',
    building: 'Index is being built – searching the folders directly',
    ready: (entries: number) => `Index: ${entries.toLocaleString()} entries`,
    truncated: 'Index is full (memory limit) – the rest is searched directly',
  },
  sources: {
    index: 'Index',
    live: 'Folder',
    system: 'System search',
    path: 'Path',
  } as Readonly<Record<string, string>>,
  noFolder: 'This entry is not in a folder that can be shown',
  oneOnly: 'Only for one hit',
  resultLabel: (text: string) => `Palette: ${text}`,
  similarLabel: (name: string) => `Like ${name}`,
};

export const PALETTE_TEXTS = translatable('palette', PALETTE_EN);
