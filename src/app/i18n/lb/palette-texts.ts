import { localeFor, type PartialTranslation } from '../../core/i18n/i18n';
import type { PALETTE_EN } from '../../features/palette/palette-texts';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Fichieren, Dossieren, Aktiounen… (> nëmmen Aktiounen, ~/ Pad, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Fichieren an Dossieren… (~/ Pad, ext:pdf, in:, size>, modified:)',
  groupActions: 'Aktiounen',
  groupFolders: 'Dossieren',
  groupFiles: 'Fichieren',
  groupEntries: 'An dësem Dossier',
  more: (n: number) => `nach ${n}…`,
  goTo: (path: string) => `Op ${path} goen`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} vun ${total.toLocaleString(localeFor('lb'))}` : `${shown}`,
  searching: 'D’Sich leeft…',
  results: (n: number) => (n === 1 ? '1 Treffer' : `${n} Treffer`),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Näischt fonnt',
  marked: (n: number) => (n === 1 ? '1 markéiert' : `${n} markéiert`),
  hitActions: 'Aktioune fir den Treffer',
  hitActionsFor: (name: string) => `Aktioune fir ${name}`,
  hitActionsHint: 'Tab oder → weist, wat Dir mam Treffer maache kënnt',
  previewTitle: 'Virschau',
  previewNone: 'Keng Virschau fir dëst Element',
  previewHint: 'F3: Virschau',
  index: {
    off: 'Index aus',
    waiting: 'Den Index fänkt geschwënn un',
    building: 'Den Index gëtt opgebaut – d’Dossiere ginn direkt duerchsicht',
    ready: (entries: number) =>
      `Index: ${entries.toLocaleString(localeFor('lb'))} ${entries === 1 ? 'Element' : 'Elementer'}`,
    truncated: 'Den Index ass voll (Späicherlimitt) – de Rescht gëtt direkt duerchsicht',
  },
  sources: {
    index: 'Index',
    live: 'Dossier',
    system: 'Systemsich',
    path: 'Pad',
  } as Readonly<Record<string, string>>,
  noFolder: 'Dëst Element läit net an engem Dossier, dee gewise ka ginn',
  oneOnly: 'Nëmme fir een Treffer',
  resultLabel: (text: string) => `Palett: ${text}`,
  similarLabel: (name: string) => `Wéi ${name}`,
};
