import { formatCount } from '../../shared/format';
import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { entries, hits } from './words';

export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Datoteke, fascikle, akcije… (> samo akcije, ~/ putanja, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Datoteke i fascikle… (~/ putanja, ext:pdf, in:, size>, modified:)',
  groupActions: 'Akcije',
  groupFolders: 'Fascikle',
  groupFiles: 'Datoteke',
  groupEntries: 'U ovoj fascikli',
  more: (n: number) => `još ${n}…`,
  goTo: (path: string) => `Idi na ${path}`,
  counted: (shown: number, total: number) =>
    total > shown ? `${shown} od ${formatCount(total)}` : `${shown}`,
  searching: 'Traženje…',
  results: (n: number) => hits(n),
  took: (ms: number) => `${ms} ms`,
  noHits: 'Ništa nije pronađeno',
  marked: (n: number) => `označeno: ${n}`,
  hitActions: 'Akcije za rezultat',
  hitActionsFor: (name: string) => `Akcije za ${name}`,
  hitActionsHint: 'Tab ili → prikazuje šta možete uraditi s rezultatom',
  previewTitle: 'Pregled',
  previewNone: 'Za ovu stavku nema pregleda',
  previewHint: 'F3: pregled',
  index: {
    off: 'Indeks isključen',
    waiting: 'Indeks uskoro počinje',
    building: 'Indeks se izrađuje – fascikle se pretražuju direktno',
    ready: (n: number) => `Indeks: ${entries(n, formatCount(n))}`,
    truncated: 'Indeks je pun (granica memorije) – ostatak se pretražuje direktno',
  },
  sources: {
    index: 'Indeks',
    live: 'Fascikla',
    system: 'Sistemska pretraga',
    path: 'Putanja',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ova stavka nije u fascikli koja se može prikazati',
  oneOnly: 'Samo za jedan rezultat',
  resultLabel: (text: string) => `Paleta: ${text}`,
  similarLabel: (name: string) => `Slično kao ${name}`,
};
