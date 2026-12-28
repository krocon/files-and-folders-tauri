// Made from ../sr/palette-texts.ts by `pnpm i18n:sr-latn` – change the Cyrillic text instead.
import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Datoteke, fascikle, radnje… (> samo radnje, ~/ putanja, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Datoteke i fascikle… (~/ putanja, ext:pdf, in:, size>, modified:)',
  groupActions: 'Radnje',
  groupFolders: 'Fascikle',
  groupFiles: 'Datoteke',
  groupEntries: 'U ovoj fascikli',
  more: (n: number) => `još ${n}…`,
  goTo: (path: string) => `Idi na ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} od ${total.toLocaleString()}` : `${shown}`,
  searching: 'Pretraživanje…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ništa nije pronađeno',
  marked: (n: number) => `označeno: ${n}`,
  hitActions: 'Radnje za pogodak',
  hitActionsFor: (name: string) => `Radnje za ${name}`,
  hitActionsHint: 'Tab ili → pokazuje šta možete da uradite sa pogotkom',
  previewTitle: 'Pregled',
  previewNone: 'Nema pregleda za ovu stavku',
  previewHint: 'F3: pregled',
  index: {
    off: 'Indeks je isključen',
    waiting: 'Indeks uskoro počinje',
    building: 'Indeks se pravi – fascikle se pretražuju direktno',
    ready: (n: number) => `Indeks: ${entries(n, n.toLocaleString())}`,
    truncated: 'Indeks je pun (ograničenje memorije) – ostatak se pretražuje direktno',
  },
  sources: {
    index: 'Indeks',
    live: 'Fascikla',
    system: 'Sistemska pretraga',
    path: 'Putanja',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ova stavka nije u fascikli koja može da se prikaže',
  oneOnly: 'Samo za jedan pogodak',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Slično kao ${name}`,
};
