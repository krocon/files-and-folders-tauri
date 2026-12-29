import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Filer, mappar, åtgärder… (> endast åtgärder, ~/ sökväg, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Filer och mappar… (~/ sökväg, ext:pdf, in:, size>, modified:)',
  groupActions: 'Åtgärder',
  groupFolders: 'Mappar',
  groupFiles: 'Filer',
  groupEntries: 'I den här mappen',
  more: (n: number) => `${n} till…`,
  goTo: (path: string) => `Gå till ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} av ${total.toLocaleString()}` : `${shown}`,
  searching: 'Söker…',
  results: (n: number) => (n === 1 ? '1 träff' : `${n} träffar`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Inget hittades',
  marked: (n: number) => (n === 1 ? '1 markerad' : `${n} markerade`),
  hitActions: 'Åtgärder för träffen',
  hitActionsFor: (name: string) => `Åtgärder för ${name}`,
  hitActionsHint: 'Tab eller → visar vad du kan göra med träffen',
  previewTitle: 'Förhandsgranskning',
  previewNone: 'Ingen förhandsgranskning för det här objektet',
  previewHint: 'F3: förhandsgranska',
  index: {
    off: 'Index av',
    waiting: 'Indexeringen startar snart',
    building: 'Indexet skapas – mapparna söks igenom direkt',
    ready: (entries: number) => `Index: ${entries.toLocaleString()} objekt`,
    truncated: 'Indexet är fullt (minnesgräns) – resten söks igenom direkt',
  },
  sources: {
    index: 'Index',
    live: 'Mapp',
    system: 'Systemsökning',
    path: 'Sökväg',
  } as Readonly<Record<string, string>>,
  noFolder: 'Det här objektet ligger inte i en mapp som kan visas',
  oneOnly: 'Endast för en träff',
  resultLabel: (text: string) => `Palett: ${text}`,
  similarLabel: (name: string) => `Liknar ${name}`,
};
