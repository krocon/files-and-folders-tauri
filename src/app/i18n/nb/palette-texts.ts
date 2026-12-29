import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Filer, mapper, handlinger… (> bare handlinger, ~/ bane, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Filer og mapper… (~/ bane, ext:pdf, in:, size>, modified:)',
  groupActions: 'Handlinger',
  groupFolders: 'Mapper',
  groupFiles: 'Filer',
  groupEntries: 'I denne mappen',
  more: (n: number) => `${n} til…`,
  goTo: (path: string) => `Gå til ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} av ${total.toLocaleString('nb-NO')}` : `${shown}`,
  searching: 'Søker…',
  results: (n: number) => `${n} treff`,
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ingenting funnet',
  marked: (n: number) => `${n} merket`,
  hitActions: 'Handlinger for treffet',
  hitActionsFor: (name: string) => `Handlinger for ${name}`,
  hitActionsHint: 'Tab eller → viser hva du kan gjøre med treffet',
  previewTitle: 'Forhåndsvisning',
  previewNone: 'Ingen forhåndsvisning for dette elementet',
  previewHint: 'F3: forhåndsvisning',
  index: {
    off: 'Indeksen er av',
    waiting: 'Indeksen starter snart',
    building: 'Indeksen bygges – søker direkte i mappene',
    ready: (entries: number) =>
      `Indeks: ${entries.toLocaleString('nb-NO')} ${entries === 1 ? 'element' : 'elementer'}`,
    truncated: 'Indeksen er full (minnegrense) – resten søkes direkte',
  },
  sources: {
    index: 'Indeks',
    live: 'Mappe',
    system: 'Systemsøk',
    path: 'Bane',
  } as Readonly<Record<string, string>>,
  noFolder: 'Dette elementet ligger ikke i en mappe som kan vises',
  oneOnly: 'Bare for ett treff',
  resultLabel: (text: string) => `Palett: ${text}`,
  similarLabel: (name: string) => `Ligner på ${name}`,
};
