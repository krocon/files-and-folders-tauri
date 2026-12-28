import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Bestanden, mappen, acties… (> alleen acties, ~/ pad, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Bestanden en mappen… (~/ pad, ext:pdf, in:, size>, modified:)',
  groupActions: 'Acties',
  groupFolders: 'Mappen',
  groupFiles: 'Bestanden',
  groupEntries: 'In deze map',
  more: (n: number) => `nog ${n}…`,
  goTo: (path: string) => `Ga naar ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} van ${total.toLocaleString('nl-NL')}` : `${shown}`,
  searching: 'Zoeken…',
  results: (n: number) => (n === 1 ? '1 treffer' : `${n} treffers`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Niets gevonden',
  marked: (n: number) => (n === 1 ? '1 gemarkeerd' : `${n} gemarkeerd`),
  hitActions: 'Acties voor de treffer',
  hitActionsFor: (name: string) => `Acties voor ${name}`,
  hitActionsHint: 'Tab of → toont wat je met de treffer kunt doen',
  previewTitle: 'Voorvertoning',
  previewNone: 'Geen voorvertoning voor dit item',
  previewHint: 'F3: voorvertoning',
  index: {
    off: 'Index uit',
    waiting: 'Index begint zo',
    building: 'Index wordt opgebouwd – mappen worden rechtstreeks doorzocht',
    ready: (entries: number) =>
      `Index: ${entries.toLocaleString('nl-NL')} ${entries === 1 ? 'item' : 'items'}`,
    truncated: 'Index is vol (geheugenlimiet) – de rest wordt rechtstreeks doorzocht',
  },
  sources: {
    index: 'Index',
    live: 'Map',
    system: 'Systeemzoekfunctie',
    path: 'Pad',
  } as Readonly<Record<string, string>>,
  noFolder: 'Dit item staat niet in een map die kan worden getoond',
  oneOnly: 'Alleen voor één treffer',
  resultLabel: (text: string) => `Palet: ${text}`,
  similarLabel: (name: string) => `Zoals ${name}`,
};
