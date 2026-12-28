import type { PALETTE_EN } from '../../features/palette/palette-texts';
import type { PartialTranslation } from '../../core/i18n/i18n';
import { form, hits } from './words';

/** Texts of the universal palette (design 043). */
export const palette: PartialTranslation<typeof PALETTE_EN> = {
  placeholder:
    'Datoteke, mape, radnje… (> samo radnje, ~/ putanja, ext:pdf, in:, size>, modified:)',
  placeholderGo: 'Datoteke i mape… (~/ putanja, ext:pdf, in:, size>, modified:)',
  groupActions: 'Radnje',
  groupFolders: 'Mape',
  groupFiles: 'Datoteke',
  groupEntries: 'U ovoj mapi',
  more: (n) => `još ${n}…`,
  goTo: (path) => `Idi na ${path}`,
  counted: (shown, total) =>
    total > shown ? `${shown} od ${total.toLocaleString('hr-HR')}` : `${shown}`,
  searching: 'Traženje…',
  results: (n) => hits(n),
  took: (ms) => `${ms} ms`,
  noHits: 'Ništa nije pronađeno',
  marked: (n) => `označeno: ${n}`,
  hitActions: 'Radnje za rezultat',
  hitActionsFor: (name) => `Radnje za ${name}`,
  hitActionsHint: 'Tab ili → prikazuje što možete učiniti s rezultatom',
  previewTitle: 'Pretpregled',
  previewNone: 'Za ovu stavku nema pretpregleda',
  previewHint: 'F3: pretpregled',
  index: {
    off: 'Indeks isključen',
    waiting: 'Indeks uskoro počinje',
    building: 'Indeks se izrađuje – mape se pretražuju izravno',
    ready: (entries) =>
      `Indeks: ${entries.toLocaleString('hr-HR')} ${form(entries, { one: 'stavka', few: 'stavke', other: 'stavki' })}`,
    truncated: 'Indeks je pun (ograničenje memorije) – ostatak se pretražuje izravno',
  },
  sources: {
    index: 'Indeks',
    live: 'Mapa',
    system: 'Pretraživanje sustava',
    path: 'Putanja',
  } as Readonly<Record<string, string>>,
  noFolder: 'Ova stavka nije u mapi koja se može prikazati',
  oneOnly: 'Samo za jedan rezultat',
  resultLabel: (text) => `Paleta: ${text}`,
  similarLabel: (name) => `Slično kao ${name}`,
};
