import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Filer, mapper, handlinger… (> kun handlinger, ~/ sti, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Filer og mapper… (~/ sti, ext:pdf, in:, size>, modified:)',
  groupActions: 'Handlinger',
  groupFolders: 'Mapper',
  groupFiles: 'Filer',
  groupEntries: 'I denne mappe',
  more: (n: number) => `${n} mere…`,
  goTo: (path: string) => `Gå til ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} af ${total.toLocaleString()}` : `${shown}`,
  searching: 'Søger…',
  results: (n: number) => (n === 1 ? '1 resultat' : `${n} resultater`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Intet fundet',
  marked: (n: number) => (n === 1 ? '1 markeret' : `${n} markeret`),
  hitActions: 'Handlinger for resultatet',
  hitActionsFor: (name: string) => `Handlinger for ${name}`,
  hitActionsHint: 'Tab eller → viser, hvad du kan gøre med resultatet',
  previewTitle: 'Forhåndsvisning',
  previewNone: 'Ingen forhåndsvisning af dette element',
  previewHint: 'F3: forhåndsvisning',
  index: {
    off: 'Indeks slået fra',
    waiting: 'Indekset starter snart',
    building: 'Indekset opbygges – mapperne gennemsøges direkte',
    ready: (entries: number) => `Indeks: ${entries.toLocaleString()} elementer`,
    truncated: 'Indekset er fuldt (hukommelsesgrænse) – resten gennemsøges direkte',
  },
  sources: {
    index: 'Indeks',
    live: 'Mappe',
    system: 'Systemsøgning',
    path: 'Sti',
  } as Readonly<Record<string, string>>,
  noFolder: 'Dette element ligger ikke i en mappe, der kan vises',
  oneOnly: 'Kun for ét resultat',
  resultLabel: (text: string) => `Palet: ${text}`,
  similarLabel: (name: string) => `Ligner ${name}`,
};
